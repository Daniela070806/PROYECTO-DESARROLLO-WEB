const express = require('express');
const router = express.Router();
const auth = require('../middleware/auth');
const Proposal = require('../models/Proposal');
const Challenge = require('../models/Challenge');
const User = require('../models/User');

// @route   GET api/proposals
// @desc    Obtener todas las propuestas (superuser ve todas, estudiantes solo las suyas)
router.get('/', auth, async (req, res) => {
  try {
    const user = await User.findById(req.user.id);
    
    let query = {};
    if (user.role === 'student') {
      query.proposedBy = req.user.id;
    }
    // Si es superuser, ve todas las propuestas

    const proposals = await Proposal.find(query)
      .populate('proposedBy', 'name email avatar')
      .populate('reviewedBy', 'name')
      .sort({ createdAt: -1 });

    res.json(proposals);
  } catch (err) {
    console.error(err.message);
    res.status(500).send('Error del servidor');
  }
});

// @route   POST api/proposals
// @desc    Crear una propuesta de reto (solo estudiantes)
router.post('/', auth, async (req, res) => {
  try {
    const user = await User.findById(req.user.id);

    if (user.role !== 'student') {
      return res.status(403).json({ msg: 'Solo los estudiantes pueden proponer retos' });
    }

    const { name, description, points, difficulty, category } = req.body;

    const newProposal = new Proposal({
      name,
      description,
      points,
      difficulty,
      category,
      proposedBy: req.user.id,
      status: 'pending'
    });

    const proposal = await newProposal.save();
    res.json({ msg: 'Propuesta enviada exitosamente', proposal });
  } catch (err) {
    console.error(err.message);
    res.status(500).send('Error del servidor');
  }
});

// @route   PUT api/proposals/:id/approve
// @desc    Aprobar una propuesta y convertirla en reto (solo superuser)
router.put('/:id/approve', auth, async (req, res) => {
  try {
    const user = await User.findById(req.user.id);

    if (user.role !== 'superuser') {
      return res.status(403).json({ msg: 'Solo el super usuario puede aprobar propuestas' });
    }

    const proposal = await Proposal.findById(req.params.id);

    if (!proposal) {
      return res.status(404).json({ msg: 'Propuesta no encontrada' });
    }

    if (proposal.status !== 'pending') {
      return res.status(400).json({ msg: 'Esta propuesta ya fue revisada' });
    }

    // Crear el reto a partir de la propuesta
    const newChallenge = new Challenge({
      name: proposal.name,
      description: proposal.description,
      points: proposal.points,
      difficulty: proposal.difficulty,
      category: proposal.category,
      createdBy: proposal.proposedBy
    });

    await newChallenge.save();

    // Actualizar la propuesta
    proposal.status = 'approved';
    proposal.reviewedBy = req.user.id;
    proposal.reviewedAt = Date.now();
    proposal.reviewNote = req.body.note || 'Propuesta aprobada';

    await proposal.save();

    res.json({ 
      msg: 'Propuesta aprobada y reto creado', 
      proposal, 
      challenge: newChallenge 
    });
  } catch (err) {
    console.error(err.message);
    res.status(500).send('Error del servidor');
  }
});

// @route   PUT api/proposals/:id/reject
// @desc    Rechazar una propuesta (solo superuser)
router.put('/:id/reject', auth, async (req, res) => {
  try {
    const user = await User.findById(req.user.id);

    if (user.role !== 'superuser') {
      return res.status(403).json({ msg: 'Solo el super usuario puede rechazar propuestas' });
    }

    const proposal = await Proposal.findById(req.params.id);

    if (!proposal) {
      return res.status(404).json({ msg: 'Propuesta no encontrada' });
    }

    if (proposal.status !== 'pending') {
      return res.status(400).json({ msg: 'Esta propuesta ya fue revisada' });
    }

    proposal.status = 'rejected';
    proposal.reviewedBy = req.user.id;
    proposal.reviewedAt = Date.now();
    proposal.reviewNote = req.body.note || 'Propuesta rechazada';

    await proposal.save();

    res.json({ msg: 'Propuesta rechazada', proposal });
  } catch (err) {
    console.error(err.message);
    res.status(500).send('Error del servidor');
  }
});

module.exports = router;
const express = require('express');
const router = express.Router();
const auth = require('../middleware/auth');
const multer = require('multer');
const Evidence = require('../models/Evidence');
const User = require('../models/User');
const Challenge = require('../models/Challenge');

// Configuración de multer para evidencias
const storage = multer.diskStorage({
  destination: function (req, file, cb) {
    cb(null, 'uploads/evidence/');
  },
  filename: function (req, file, cb) {
    cb(null, Date.now() + '-' + file.originalname);
  }
});
const upload = multer({ storage: storage });

// @route   GET api/evidence
// @desc    Obtener todas las evidencias (docentes ven todas, estudiantes solo las suyas)
router.get('/', auth, async (req, res) => {
  try {
    const user = await User.findById(req.user.id);
    
    let query = {};
    if (user.role === 'student') {
      query.student = req.user.id;
    }

    const evidences = await Evidence.find(query)
      .populate('student', 'name email avatar')
      .populate('challenge', 'name points')
      .populate('reviewedBy', 'name')
      .sort({ createdAt: -1 });

    res.json(evidences);
  } catch (err) {
    console.error(err.message);
    res.status(500).send('Error del servidor');
  }
});

// @route   POST api/evidence
// @desc    Subir evidencia de un reto (estudiantes)
router.post('/', auth, upload.single('image'), async (req, res) => {
  try {
    const { challengeId, description } = req.body;

    const newEvidence = new Evidence({
      student: req.user.id,
      challenge: challengeId,
      image: req.file ? req.file.path : null,
      description: description || '',
      status: 'pending'
    });

    const evidence = await newEvidence.save();
    res.json(evidence);
  } catch (err) {
    console.error(err.message);
    res.status(500).send('Error del servidor');
  }
});

// @route   PUT api/evidence/:id/approve
// @desc    Aprobar evidencia (solo docentes)
router.put('/:id/approve', auth, async (req, res) => {
  try {
    const user = await User.findById(req.user.id);
    
    if (user.role !== 'teacher') {
      return res.status(403).json({ msg: 'No tienes permisos para aprobar evidencias' });
    }

    const evidence = await Evidence.findById(req.params.id);
    if (!evidence) {
      return res.status(404).json({ msg: 'Evidencia no encontrada' });
    }

    evidence.status = 'approved';
    evidence.reviewedBy = req.user.id;
    await evidence.save();

    // Actualizar puntos del estudiante
    const student = await User.findById(evidence.student);
    const challenge = await Challenge.findById(evidence.challenge);

    if (!student.completedChallenges.includes(challenge._id)) {
      student.completedChallenges.push(challenge._id);
      student.points += challenge.points;
      student.level = Math.floor(student.points / 100) + 1;
      await student.save();
    }

    res.json({ msg: 'Evidencia aprobada y puntos otorgados', evidence });
  } catch (err) {
    console.error(err.message);
    res.status(500).send('Error del servidor');
  }
});

// @route   PUT api/evidence/:id/reject
// @desc    Rechazar evidencia (solo docentes)
router.put('/:id/reject', auth, async (req, res) => {
  try {
    const user = await User.findById(req.user.id);
    
    if (user.role !== 'teacher') {
      return res.status(403).json({ msg: 'No tienes permisos para rechazar evidencias' });
    }

    const evidence = await Evidence.findById(req.params.id);
    if (!evidence) {
      return res.status(404).json({ msg: 'Evidencia no encontrada' });
    }

    evidence.status = 'rejected';
    evidence.reviewedBy = req.user.id;
    await evidence.save();

    res.json({ msg: 'Evidencia rechazada', evidence });
  } catch (err) {
    console.error(err.message);
    res.status(500).send('Error del servidor');
  }
});

module.exports = router;
const express = require('express');
const router = express.Router();
const auth = require('../middleware/auth');
const Challenge = require('../models/Challenge');

// @route   GET api/challenges
// @desc    Obtener todos los retos
router.get('/', async (req, res) => {
  try {
    const challenges = await Challenge.find().sort({ createdAt: -1 });
    res.json(challenges);
  } catch (err) {
    console.error(err.message);
    res.status(500).send('Error del servidor');
  }
});

// @route   POST api/challenges
// @desc    Crear un reto (solo docentes)
router.post('/', auth, async (req, res) => {
  const { name, description, points, difficulty, category } = req.body;

  try {
    const newChallenge = new Challenge({
      name,
      description,
      points,
      difficulty,
      category,
      createdBy: req.user.id
    });

    const challenge = await newChallenge.save();
    res.json(challenge);
  } catch (err) {
    console.error(err.message);
    res.status(500).send('Error del servidor');
  }
});

// @route   POST api/challenges/:id/participate
// @desc    Participar en un reto
router.post('/:id/participate', auth, async (req, res) => {
  try {
    const User = require('../models/User');
    const user = await User.findById(req.user.id);
    const challenge = await Challenge.findById(req.params.id);

    if (!challenge) {
      return res.status(404).json({ msg: 'Reto no encontrado' });
    }

    // Verificar si ya completó el reto
    const alreadyCompleted = user.completedChallenges.some(
      completedId => completedId.toString() === challenge._id.toString()
    );

    if (alreadyCompleted) {
      return res.status(400).json({ msg: 'Ya completaste este reto' });
    }

    // Agregar el reto a completedChallenges
    user.completedChallenges.push(challenge._id);
    user.points += challenge.points;
    user.level = Math.floor(user.points / 100) + 1;

    // IMPORTANTE: Guardar en la base de datos
    await user.save();

    console.log(`✅ Usuario ${user.name} completó el reto: ${challenge.name}`);
    console.log(`   Puntos actuales: ${user.points} | Nivel: ${user.level}`);

    res.json({ 
      msg: '¡Reto completado exitosamente! 🎉', 
      points: user.points, 
      level: user.level,
      completedChallenges: user.completedChallenges 
    });
  } catch (err) {
    console.error('❌ Error al participar en reto:', err.message);
    res.status(500).send('Error del servidor');
  }
});

module.exports = router;
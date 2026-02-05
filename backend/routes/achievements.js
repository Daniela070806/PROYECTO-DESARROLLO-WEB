const express = require('express');
const router = express.Router();
const Achievement = require('../models/Achievement');

// @route   GET api/achievements
// @desc    Obtener todos los logros
router.get('/', async (req, res) => {
  try {
    const achievements = await Achievement.find();
    res.json(achievements);
  } catch (err) {
    console.error(err.message);
    res.status(500).send('Error del servidor');
  }
});

module.exports = router;
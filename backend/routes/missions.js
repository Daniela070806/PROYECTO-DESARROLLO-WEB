const express = require('express');
const router = express.Router();
const Mission = require('../models/Mission');

// @route   GET api/missions
// @desc    Obtener todas las misiones
router.get('/', async (req, res) => {
  try {
    const missions = await Mission.find().populate('challenges');
    res.json(missions);
  } catch (err) {
    console.error(err.message);
    res.status(500).send('Error del servidor');
  }
});

module.exports = router;
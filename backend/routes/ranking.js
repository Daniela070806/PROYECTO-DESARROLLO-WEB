const express = require('express');
const router = express.Router();
const User = require('../models/User');

// @route   GET api/ranking
// @desc    Obtener ranking de usuarios
router.get('/', async (req, res) => {
  try {
    const users = await User.find()
      .select('name avatar points level')
      .sort({ points: -1 })
      .limit(10);
    res.json(users);
  } catch (err) {
    console.error(err.message);
    res.status(500).send('Error del servidor');
  }
});

module.exports = router;
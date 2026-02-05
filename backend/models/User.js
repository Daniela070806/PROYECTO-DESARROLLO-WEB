const mongoose = require('mongoose');

const userSchema = new mongoose.Schema({
  name: { type: String, required: true },
  email: { type: String, required: true, unique: true },
  password: { type: String, required: true },
  role: { 
    type: String, 
    enum: ['student', 'teacher', 'superuser'], // ⬅️ AGREGADO superuser
    default: 'student' 
  },
  avatar: { type: String },
  points: { type: Number, default: 0 },
  level: { type: Number, default: 1 },
  completedChallenges: [{ type: mongoose.Schema.Types.ObjectId, ref: 'Challenge' }], // ⬅️ IMPORTANTE
  achievements: [{ type: mongoose.Schema.Types.ObjectId, ref: 'Achievement' }],
  createdAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model('User', userSchema);
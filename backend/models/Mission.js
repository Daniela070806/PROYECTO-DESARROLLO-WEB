const mongoose = require('mongoose');

const missionSchema = new mongoose.Schema({
  name: { type: String, required: true },
  description: { type: String, required: true },
  challenges: [{ type: mongoose.Schema.Types.ObjectId, ref: 'Challenge' }],
  totalPoints: { type: Number, default: 0 },
  createdBy: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
  createdAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model('Mission', missionSchema);
import mongoose from 'mongoose';

const matchLogSchema = new mongoose.Schema({
  roleTitle: { type: String, required: true },
  matchScore: { type: Number, required: true, min: 0, max: 100 },
  summary: { type: String, required: true },
  createdAt: { type: Date, default: Date.now, expires: 30 * 24 * 60 * 60 },
});

export const MatchLog = mongoose.model('MatchLog', matchLogSchema);

import mongoose from 'mongoose';
import { STATUSES } from '../utils/constants.js';

const applicationSchema = new mongoose.Schema({
  user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true, index: true },
  company: { type: String, required: true, trim: true, maxlength: 80 },
  role: { type: String, required: true, trim: true, maxlength: 80 },
  status: { type: String, enum: STATUSES, default: 'Applied' },
  appliedOn: Date,
  nextDate: Date,
  link: { type: String, maxlength: 300, match: /^(https?:\/\/.*)?$/ },
  notes: { type: String, maxlength: 1000 },
}, { timestamps: true });

export const Application = mongoose.model('Application', applicationSchema);
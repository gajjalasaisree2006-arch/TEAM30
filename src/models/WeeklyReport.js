const mongoose = require('mongoose');

const weeklyReportSchema = new mongoose.Schema({
  weekId: {
    type: String,
    required: true,
    unique: true
  },
  weekNumber: {
    type: Number,
    required: true
  },
  year: {
    type: Number,
    required: true
  },
  startDate: {
    type: Date,
    required: true
  },
  endDate: {
    type: Date,
    required: true
  },
  updatedAt: {
    type: Date,
    default: Date.now
  },
  createdAt: {
    type: Date,
    default: Date.now
  }
});

module.exports = mongoose.model('WeeklyReport', weeklyReportSchema);

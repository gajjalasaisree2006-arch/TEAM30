const mongoose = require('mongoose');

const reportEntrySchema = new mongoose.Schema({
  weekId: {
    type: String,
    required: true
  },
  branch: {
    type: String,
    enum: ['CSE', 'ECE', 'EEE', 'IT', 'AI&ML'],
    required: true
  },
  section: {
    type: String,
    enum: [
      'generalPoints',
      'facultyJoinedRelieved',
      'facultyAchievements',
      'studentAchievements',
      'departmentAchievements',
      'facultyEventsConducted',
      'studentEventsConducted',
      'nonTechnicalEvents',
      'industryVisits',
      'hackathonParticipation',
      'facultyCertifications',
      'facultyVisits',
      'patents',
      'vedicPrograms',
      'placements',
      'mous',
      'skillDevelopmentPrograms'
    ],
    required: true
  },
  data: mongoose.Schema.Types.Mixed, // Can store array of objects or text
  addedBy: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  lastUpdatedBy: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  timestamp: {
    type: Date,
    default: Date.now
  },
  updatedAt: {
    type: Date,
    default: Date.now
  }
});

// Ensure unique section per week per branch
reportEntrySchema.index({ weekId: 1, branch: 1, section: 1 }, { unique: true });
reportEntrySchema.index({ weekId: 1, branch: 1 });

module.exports = mongoose.model('ReportEntry', reportEntrySchema);

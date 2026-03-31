const ReportEntry = require('../models/ReportEntry');
const WeeklyReport = require('../models/WeeklyReport');
const {
  BRANCHES,
  REPORT_SECTIONS,
  buildCompletion,
  buildEntryMap,
  normalizeRows,
  parseWeekMeta
} = require('../utils/reportUtils');

const ensureWeeklyReport = async (weekId) => {
  const meta = parseWeekMeta(weekId);

  return WeeklyReport.findOneAndUpdate(
    { weekId },
    { ...meta, updatedAt: new Date() },
    { upsert: true, new: true, setDefaultsOnInsert: true }
  );
};

const serializeEntry = (entry) => ({
  id: entry._id,
  weekId: entry.weekId,
  branch: entry.branch,
  section: entry.section,
  data: entry.data,
  addedBy: entry.addedBy,
  lastUpdatedBy: entry.lastUpdatedBy,
  timestamp: entry.timestamp,
  updatedAt: entry.updatedAt
});

const getBranchFromRequest = (req) => req.scopedBranch || req.query.branch || req.body.branch || req.userBranch;

const reportController = {
  saveEntry: async (req, res) => {
    try {
      const { weekId, section, data } = req.body;
      const branch = getBranchFromRequest(req);

      if (!weekId || !section || !branch) {
        return res.status(400).json({ message: 'weekId, branch, and section are required' });
      }

      const sectionConfig = REPORT_SECTIONS.find((item) => item.id === section);

      if (!sectionConfig) {
        return res.status(400).json({ message: 'Invalid section' });
      }

      await ensureWeeklyReport(weekId);

      const sanitizedData = sectionConfig.type === 'text' ? String(data ?? '').trim() : normalizeRows(section, data);

      const existingEntry = await ReportEntry.findOne({ weekId, branch, section });
      const entry = await ReportEntry.findOneAndUpdate(
        { weekId, branch, section },
        {
          weekId,
          branch,
          section,
          data: sanitizedData,
          addedBy: existingEntry?.addedBy || req.userId,
          lastUpdatedBy: req.userId,
          timestamp: existingEntry?.timestamp || new Date(),
          updatedAt: new Date()
        },
        { upsert: true, new: true, setDefaultsOnInsert: true }
      ).populate('addedBy', 'name email role branch').populate('lastUpdatedBy', 'name email role branch');

      res.json({
        message: 'Entry saved successfully',
        entry: serializeEntry(entry)
      });
    } catch (error) {
      res.status(500).json({ message: 'Error saving entry', error: error.message });
    }
  },

  getWeeklyEntries: async (req, res) => {
    try {
      const { weekId } = req.query;
      const branch = getBranchFromRequest(req);

      if (!weekId || !branch) {
        return res.status(400).json({ message: 'weekId and branch are required' });
      }

      const report = await ensureWeeklyReport(weekId);
      const entries = await ReportEntry.find({ weekId, branch })
        .populate('addedBy', 'name email role branch')
        .populate('lastUpdatedBy', 'name email role branch')
        .sort({ section: 1 });

      const entryMap = buildEntryMap(entries);

      res.json({
        report,
        branch,
        sections: REPORT_SECTIONS,
        entries: entries.map(serializeEntry),
        entryMap,
        completion: buildCompletion(entryMap)
      });
    } catch (error) {
      res.status(500).json({ message: 'Error fetching entries', error: error.message });
    }
  },

  getSection: async (req, res) => {
    try {
      const { weekId, section } = req.query;
      const branch = getBranchFromRequest(req);

      if (!weekId || !section || !branch) {
        return res.status(400).json({ message: 'weekId, branch, and section are required' });
      }

      const entry = await ReportEntry.findOne({ weekId, branch, section })
        .populate('addedBy', 'name email role branch')
        .populate('lastUpdatedBy', 'name email role branch');

      res.json({
        branch,
        weekId,
        section,
        entry: entry ? serializeEntry(entry) : null
      });
    } catch (error) {
      res.status(500).json({ message: 'Error fetching section', error: error.message });
    }
  },

  getCombinedReport: async (req, res) => {
    try {
      const { weekId } = req.query;

      if (!weekId) {
        return res.status(400).json({ message: 'weekId is required' });
      }

      const report = await ensureWeeklyReport(weekId);
      const entries = await ReportEntry.find({ weekId })
        .populate('addedBy', 'name email role branch')
        .populate('lastUpdatedBy', 'name email role branch')
        .sort({ branch: 1, section: 1 });

      const branches = {};
      BRANCHES.forEach((branch) => {
        const branchEntries = entries.filter((entry) => entry.branch === branch);
        const entryMap = buildEntryMap(branchEntries);
        branches[branch] = {
          entries: branchEntries.map(serializeEntry),
          entryMap,
          completion: buildCompletion(entryMap)
        };
      });

      res.json({
        report,
        sections: REPORT_SECTIONS,
        branches
      });
    } catch (error) {
      res.status(500).json({ message: 'Error fetching combined report', error: error.message });
    }
  },

  deleteEntry: async (req, res) => {
    try {
      const { weekId, section } = req.body;
      const branch = getBranchFromRequest(req);

      if (!weekId || !section || !branch) {
        return res.status(400).json({ message: 'weekId, branch, and section are required' });
      }

      await ReportEntry.deleteOne({ weekId, branch, section });
      res.json({ message: 'Entry deleted successfully' });
    } catch (error) {
      res.status(500).json({ message: 'Error deleting entry', error: error.message });
    }
  }
};

module.exports = reportController;

const { REPORT_SECTIONS, SECTION_IDS, BRANCHES } = require('../config/reportConfig');

const sectionMap = REPORT_SECTIONS.reduce((acc, section) => {
  acc[section.id] = section;
  return acc;
}, {});

const startOfDay = (value) => {
  const date = new Date(value);
  date.setHours(0, 0, 0, 0);
  return date;
};

const endOfDay = (value) => {
  const date = new Date(value);
  date.setHours(23, 59, 59, 999);
  return date;
};

const parseWeekMeta = (weekId) => {
  const startDate = startOfDay(weekId);

  if (Number.isNaN(startDate.getTime())) {
    throw new Error('Invalid weekId. Use YYYY-MM-DD');
  }

  const endDate = endOfDay(startDate);
  endDate.setDate(startDate.getDate() + 6);

  const yearStart = new Date(startDate.getFullYear(), 0, 1);
  const weekNumber = Math.ceil((((startDate - yearStart) / 86400000) + yearStart.getDay() + 1) / 7);

  return {
    weekId,
    weekNumber,
    year: startDate.getFullYear(),
    startDate,
    endDate
  };
};

const isMeaningfulText = (value) => typeof value === 'string' && value.trim().length > 0;

const normalizeRows = (sectionId, rows) => {
  const section = sectionMap[sectionId];

  if (!section || section.type !== 'table' || !Array.isArray(rows)) {
    return [];
  }

  return rows
    .map((row) => {
      const normalized = {};
      section.columns.forEach((column, columnIndex) => {
        normalized[`col${columnIndex}`] = String(row?.[`col${columnIndex}`] ?? '').trim();
      });
      return normalized;
    })
    .filter((row) => Object.values(row).some((cell) => cell));
};

const isEntryComplete = (sectionId, data) => {
  const section = sectionMap[sectionId];

  if (!section) {
    return false;
  }

  if (section.type === 'text') {
    return isMeaningfulText(data);
  }

  return normalizeRows(sectionId, data).length > 0;
};

const buildEntryMap = (entries) => {
  return entries.reduce((acc, entry) => {
    acc[entry.section] = entry;
    return acc;
  }, {});
};

const buildCompletion = (entryMap) => {
  const completed = SECTION_IDS.filter((sectionId) => isEntryComplete(sectionId, entryMap[sectionId]?.data)).length;
  const total = SECTION_IDS.length;

  return {
    completed,
    total,
    percentage: Math.round((completed / total) * 100)
  };
};

module.exports = {
  BRANCHES,
  REPORT_SECTIONS,
  SECTION_IDS,
  buildCompletion,
  buildEntryMap,
  isEntryComplete,
  normalizeRows,
  parseWeekMeta
};

const PDFDocument = require('pdfkit');
const ReportEntry = require('../models/ReportEntry');
const WeeklyReport = require('../models/WeeklyReport');
const { BRANCHES, REPORT_SECTIONS, buildEntryMap } = require('../utils/reportUtils');

const pageWidth = 515;
const leftMargin = 40;

const drawTable = (doc, columns, rows) => {
  const safeRows = rows.length ? rows : [columns.map((_, index) => (index === 0 ? 'NIL' : ''))];
  const columnWidth = pageWidth / columns.length;
  const rowHeight = 22;

  let y = doc.y;

  const ensureSpace = (requiredHeight) => {
    if (y + requiredHeight > doc.page.height - 50) {
      doc.addPage();
      y = 40;
    }
  };

  ensureSpace(rowHeight * (safeRows.length + 2));

  columns.forEach((column, index) => {
    const x = leftMargin + index * columnWidth;
    doc.rect(x, y, columnWidth, rowHeight).stroke();
    doc.font('Helvetica-Bold').fontSize(8).text(column, x + 4, y + 6, {
      width: columnWidth - 8,
      align: 'center'
    });
  });

  y += rowHeight;

  safeRows.forEach((row) => {
    columns.forEach((_, index) => {
      const x = leftMargin + index * columnWidth;
      doc.rect(x, y, columnWidth, rowHeight).stroke();
      doc.font('Helvetica').fontSize(8).text(row[index] || '', x + 4, y + 6, {
        width: columnWidth - 8,
        align: index === 0 ? 'center' : 'left'
      });
    });
    y += rowHeight;
  });

  doc.y = y + 6;
};

const renderSection = (doc, section, entry) => {
  doc.font('Helvetica-Bold').fontSize(10).text(section.title, leftMargin, doc.y, {
    width: pageWidth
  });
  doc.moveDown(0.4);

  if (section.type === 'text') {
    const content = typeof entry?.data === 'string' && entry.data.trim() ? entry.data.trim() : 'NIL';
    doc.font('Helvetica').fontSize(9).text(content, leftMargin, doc.y, {
      width: pageWidth,
      lineGap: 3
    });
    doc.moveDown(0.9);
    return;
  }

  const rows = Array.isArray(entry?.data)
    ? entry.data.map((row, rowIndex) => section.columns.map((_, columnIndex) => {
        if (columnIndex === 0) {
          return row[`col${columnIndex}`] || String(rowIndex + 1);
        }
        return row[`col${columnIndex}`] || '';
      }))
    : [];

  drawTable(doc, section.columns, rows);
};

const getBranchEntries = async (weekId, branch) => {
  const entries = await ReportEntry.find({ weekId, branch }).sort({ section: 1 });
  return buildEntryMap(entries);
};

const pdfController = {
  generatePDF: async (req, res) => {
    try {
      const { weekId, branch, scope = 'branch' } = req.query;

      if (!weekId) {
        return res.status(400).json({ message: 'weekId is required' });
      }

      const report = await WeeklyReport.findOne({ weekId });

      if (!report) {
        return res.status(404).json({ message: 'Weekly report not found for the given week' });
      }

      if (scope === 'combined') {
        const doc = new PDFDocument({ margin: 40, size: 'A4' });
        res.setHeader('Content-Type', 'application/pdf');
        res.setHeader('Content-Disposition', `attachment; filename="Combined_Report_${weekId}.pdf"`);
        doc.pipe(res);

        doc.font('Helvetica-Bold').fontSize(16).text('WEEKLY REPORT MANAGEMENT SYSTEM', { align: 'center' });
        doc.moveDown(0.2);
        doc.fontSize(11).text('Institutional Combined Weekly Report', { align: 'center' });
        doc.moveDown(0.2);
        doc.font('Helvetica').fontSize(9).text(`Week ID: ${weekId}`, { align: 'center' });
        doc.text(
          `Period: ${new Date(report.startDate).toLocaleDateString()} to ${new Date(report.endDate).toLocaleDateString()}`,
          { align: 'center' }
        );
        doc.moveDown();

        for (const branchName of BRANCHES) {
          doc.font('Helvetica-Bold').fontSize(12).text(`Branch: ${branchName}`, leftMargin, doc.y, { width: pageWidth });
          doc.moveDown(0.4);

          const entryMap = await getBranchEntries(weekId, branchName);
          REPORT_SECTIONS.forEach((section) => renderSection(doc, section, entryMap[section.id]));
          if (branchName !== BRANCHES[BRANCHES.length - 1]) {
            doc.addPage();
          }
        }

        doc.end();
        return;
      }

      if (!branch) {
        return res.status(400).json({ message: 'branch is required for branch-wise PDF export' });
      }

      const entryMap = await getBranchEntries(weekId, branch);
      const doc = new PDFDocument({ margin: 40, size: 'A4' });

      res.setHeader('Content-Type', 'application/pdf');
      res.setHeader('Content-Disposition', `attachment; filename="Report_${branch}_${weekId}.pdf"`);
      doc.pipe(res);

      doc.font('Helvetica-Bold').fontSize(16).text('WEEKLY REPORT MANAGEMENT SYSTEM', { align: 'center' });
      doc.moveDown(0.2);
      doc.fontSize(11).text(`Branch Weekly Report - ${branch}`, { align: 'center' });
      doc.moveDown(0.2);
      doc.font('Helvetica').fontSize(9).text(`Week ID: ${weekId}`, { align: 'center' });
      doc.text(
        `Period: ${new Date(report.startDate).toLocaleDateString()} to ${new Date(report.endDate).toLocaleDateString()}`,
        { align: 'center' }
      );
      doc.moveDown();

      REPORT_SECTIONS.forEach((section) => renderSection(doc, section, entryMap[section.id]));
      doc.end();
    } catch (error) {
      res.status(500).json({ message: 'Error generating PDF', error: error.message });
    }
  }
};

module.exports = pdfController;

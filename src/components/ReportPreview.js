import React from 'react';
import { REPORT_SECTIONS } from '../config/reportConfig';

const renderTable = (section, entry) => {
  const rows = Array.isArray(entry?.data) ? entry.data : [];

  return (
    <table className="preview-table">
      <thead>
        <tr>
          {section.columns.map((column) => (
            <th key={column}>{column}</th>
          ))}
        </tr>
      </thead>
      <tbody>
        {rows.length ? (
          rows.map((row, rowIndex) => (
            <tr key={`${section.id}-${rowIndex}`}>
              {section.columns.map((_, columnIndex) => (
                <td key={`${section.id}-${rowIndex}-${columnIndex}`}>
                  {row[`col${columnIndex}`] || (columnIndex === 0 ? rowIndex + 1 : '-')}
                </td>
              ))}
            </tr>
          ))
        ) : (
          <tr>
            <td colSpan={section.columns.length} className="empty-cell">
              No entries added
            </td>
          </tr>
        )}
      </tbody>
    </table>
  );
};

const ReportPreview = ({ title, branch, weekId, entryMap = {}, onlySection = null }) => {
  const sections = onlySection ? REPORT_SECTIONS.filter((section) => section.id === onlySection) : REPORT_SECTIONS;

  return (
    <div className="preview-card">
      <div className="preview-header">
        <div>
          <p className="eyebrow">Live Preview</p>
          <h3>{title}</h3>
        </div>
        <div className="preview-meta">
          <span>{branch}</span>
          <span>{weekId}</span>
        </div>
      </div>

      <div className="preview-sheet">
        <div className="preview-sheet-header">
          <h4>WEEKLY REPORT MANAGEMENT SYSTEM</h4>
          <p>Branch: {branch}</p>
          <p>Week ID: {weekId}</p>
        </div>

        {sections.map((section) => {
          const entry = entryMap[section.id];

          return (
            <section key={section.id} className="preview-section">
              <h5>{section.title}</h5>
              {section.type === 'text' ? (
                <p className="preview-text">{entry?.data?.trim() || 'No general points added'}</p>
              ) : (
                renderTable(section, entry)
              )}
            </section>
          );
        })}
      </div>
    </div>
  );
};

export default ReportPreview;

import React, { useEffect, useState } from 'react';
import '../styles/ReportForm.css';

const ReportForm = ({ section, currentEntry, onSave, onDelete, saving }) => {
  const [textValue, setTextValue] = useState('');
  const [rows, setRows] = useState([{}]);

  useEffect(() => {
    if (section.type === 'text') {
      setTextValue(typeof currentEntry?.data === 'string' ? currentEntry.data : '');
      setRows([{}]);
      return;
    }

    const currentRows = Array.isArray(currentEntry?.data) && currentEntry.data.length ? currentEntry.data : [{}];
    setRows(currentRows);
    setTextValue('');
  }, [currentEntry, section]);

  const updateRow = (rowIndex, columnIndex, value) => {
    setRows((previousRows) => {
      const nextRows = [...previousRows];
      const nextRow = { ...(nextRows[rowIndex] || {}) };
      nextRow[`col${columnIndex}`] = value;
      nextRows[rowIndex] = nextRow;
      return nextRows;
    });
  };

  const addRow = () => setRows((previousRows) => [...previousRows, {}]);

  const removeRow = (rowIndex) => {
    setRows((previousRows) => {
      const nextRows = previousRows.filter((_, index) => index !== rowIndex);
      return nextRows.length ? nextRows : [{}];
    });
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    onSave(section.type === 'text' ? textValue : rows);
  };

  return (
    <div className="panel">
      <div className="panel-heading">
        <div>
          <p className="eyebrow">Section Editor</p>
          <h2>{section.title}</h2>
        </div>
        {currentEntry?.updatedAt && (
          <p className="panel-meta">
            Last updated by {currentEntry.lastUpdatedBy?.name || currentEntry.addedBy?.name || 'User'}
          </p>
        )}
      </div>

      <form className="report-form" onSubmit={handleSubmit}>
        {section.type === 'text' ? (
          <label className="text-field">
            <span>General Points</span>
            <textarea
              rows="10"
              value={textValue}
              onChange={(event) => setTextValue(event.target.value)}
              placeholder="Enter the weekly general points exactly as required by the institution."
            />
          </label>
        ) : (
          <div className="table-form">
            <div className="table-scroll">
              <table className="editor-table">
                <thead>
                  <tr>
                    {section.columns.map((column) => (
                      <th key={column}>{column}</th>
                    ))}
                    <th>Action</th>
                  </tr>
                </thead>
                <tbody>
                  {rows.map((row, rowIndex) => (
                    <tr key={`${section.id}-${rowIndex}`}>
                      {section.columns.map((column, columnIndex) => (
                        <td key={`${section.id}-${rowIndex}-${columnIndex}`}>
                          <input
                            type="text"
                            value={row[`col${columnIndex}`] || (columnIndex === 0 ? String(rowIndex + 1) : '')}
                            onChange={(event) => updateRow(rowIndex, columnIndex, event.target.value)}
                            placeholder={column}
                          />
                        </td>
                      ))}
                      <td>
                        <button type="button" className="ghost-btn danger-btn" onClick={() => removeRow(rowIndex)}>
                          Remove
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <button type="button" className="ghost-btn" onClick={addRow}>
              Add Row
            </button>
          </div>
        )}

        <div className="form-toolbar">
          <button type="submit" className="primary-btn" disabled={saving}>
            {saving ? 'Saving...' : 'Save Section'}
          </button>
          <button type="button" className="ghost-btn" onClick={onDelete}>
            Clear Section
          </button>
        </div>
      </form>
    </div>
  );
};

export default ReportForm;

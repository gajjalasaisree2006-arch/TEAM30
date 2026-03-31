import React from 'react';
import { BRANCHES } from '../config/reportConfig';
import ReportPreview from './ReportPreview';
import '../styles/AdminDashboard.css';

const AdminDashboard = ({
  weekId,
  selectedBranch,
  onWeekChange,
  onBranchChange,
  onGenerateBranchPDF,
  onGenerateCombinedPDF,
  combinedData
}) => {
  const branchCards = BRANCHES.map((branch) => ({
    branch,
    completion: combinedData?.branches?.[branch]?.completion || { completed: 0, total: 17, percentage: 0 }
  }));

  const previewEntryMap = selectedBranch === 'ALL' ? {} : combinedData?.branches?.[selectedBranch]?.entryMap || {};

  return (
    <div className="admin-shell">
      <div className="panel">
        <div className="panel-heading">
          <div>
            <p className="eyebrow">Admin Workspace</p>
            <h2>Combined Weekly Reports</h2>
          </div>
        </div>

        <div className="admin-toolbar">
          <label>
            <span>Week</span>
            <input type="date" value={weekId} onChange={(event) => onWeekChange(event.target.value)} />
          </label>
          <label>
            <span>Branch Filter</span>
            <select value={selectedBranch} onChange={(event) => onBranchChange(event.target.value)}>
              <option value="ALL">All Branches</option>
              {BRANCHES.map((branch) => (
                <option key={branch} value={branch}>
                  {branch}
                </option>
              ))}
            </select>
          </label>
          <button className="primary-btn" onClick={onGenerateCombinedPDF}>
            Export Combined PDF
          </button>
          {selectedBranch !== 'ALL' && (
            <button className="ghost-btn" onClick={() => onGenerateBranchPDF(selectedBranch)}>
              Export {selectedBranch} PDF
            </button>
          )}
        </div>
      </div>

      <div className="admin-cards">
        {branchCards.map(({ branch, completion }) => (
          <article key={branch} className="branch-card">
            <div className="branch-card-top">
              <h3>{branch}</h3>
              <span>{completion.percentage}%</span>
            </div>
            <p>{completion.completed}/{completion.total} sections completed</p>
            <div className="progress-track">
              <div className="progress-fill" style={{ width: `${completion.percentage}%` }} />
            </div>
          </article>
        ))}
      </div>

      {selectedBranch === 'ALL' ? (
        <div className="admin-table panel">
          <div className="panel-heading">
            <div>
              <p className="eyebrow">Combined Snapshot</p>
              <h2>Branch Completion Summary</h2>
            </div>
          </div>
          <table className="summary-table">
            <thead>
              <tr>
                <th>Branch</th>
                <th>Completed</th>
                <th>Total</th>
                <th>Completion %</th>
              </tr>
            </thead>
            <tbody>
              {branchCards.map(({ branch, completion }) => (
                <tr key={branch}>
                  <td>{branch}</td>
                  <td>{completion.completed}</td>
                  <td>{completion.total}</td>
                  <td>{completion.percentage}%</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      ) : (
        <ReportPreview
          title={`${selectedBranch} Branch Preview`}
          branch={selectedBranch}
          weekId={weekId}
          entryMap={previewEntryMap}
        />
      )}
    </div>
  );
};

export default AdminDashboard;

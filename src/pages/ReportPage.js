import React, { useCallback, useEffect, useMemo, useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { REPORT_SECTIONS, sectionMap } from '../config/reportConfig';
import { reportService } from '../services/api';
import Sidebar from '../components/Sidebar';
import Dashboard from '../components/Dashboard';
import ReportForm from '../components/ReportForm';
import ReportPreview from '../components/ReportPreview';
import AdminDashboard from '../components/AdminDashboard';
import '../styles/Report.css';

const today = new Date().toISOString().split('T')[0];

const ReportPage = () => {
  const { user } = useAuth();
  const [weekId, setWeekId] = useState(today);
  const [selectedSection, setSelectedSection] = useState(REPORT_SECTIONS[0].id);
  const [mode, setMode] = useState('workspace');
  const [selectedAdminBranch, setSelectedAdminBranch] = useState('ALL');
  const [branchReport, setBranchReport] = useState({ entries: [], entryMap: {}, completion: { completed: 0, total: 17, percentage: 0 } });
  const [combinedReport, setCombinedReport] = useState({ branches: {} });
  const [saving, setSaving] = useState(false);
  const [loadingWorkspace, setLoadingWorkspace] = useState(false);
  const [loadingAdmin, setLoadingAdmin] = useState(false);

  const currentSection = sectionMap[selectedSection];
  const currentEntry = branchReport.entryMap?.[selectedSection] || null;

  const workspacePreviewMap = useMemo(() => ({ [selectedSection]: currentEntry }), [selectedSection, currentEntry]);

  const loadWorkspace = useCallback(async () => {
    setLoadingWorkspace(true);
    try {
      const response = await reportService.getWeeklyEntries(weekId, user.branch);
      setBranchReport(response.data);
    } finally {
      setLoadingWorkspace(false);
    }
  }, [user.branch, weekId]);

  const loadCombinedReport = useCallback(async () => {
    if (user.role !== 'Admin') {
      return;
    }

    setLoadingAdmin(true);
    try {
      const response = await reportService.getCombinedReport(weekId);
      setCombinedReport(response.data);
    } finally {
      setLoadingAdmin(false);
    }
  }, [user.role, weekId]);

  useEffect(() => {
    loadWorkspace();
  }, [loadWorkspace]);

  useEffect(() => {
    if (mode === 'admin') {
      loadCombinedReport();
    }
  }, [loadCombinedReport, mode]);

  const handleSave = async (data) => {
    setSaving(true);
    try {
      await reportService.saveEntry({
        weekId,
        branch: user.branch,
        section: selectedSection,
        data
      });
      await loadWorkspace();
      if (mode === 'admin') {
        await loadCombinedReport();
      }
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async () => {
    await reportService.deleteEntry({
      weekId,
      branch: user.branch,
      section: selectedSection
    });
    await loadWorkspace();
  };

  const downloadBlob = (data, fileName) => {
    const url = window.URL.createObjectURL(new Blob([data]));
    const link = document.createElement('a');
    link.href = url;
    link.setAttribute('download', fileName);
    document.body.appendChild(link);
    link.click();
    link.remove();
    window.URL.revokeObjectURL(url);
  };

  const handleGenerateBranchPDF = async (branch = user.branch) => {
    const response = await reportService.generateBranchPDF(weekId, branch);
    downloadBlob(response.data, `Report_${branch}_${weekId}.pdf`);
  };

  const handleGenerateCombinedPDF = async () => {
    const response = await reportService.generateCombinedPDF(weekId);
    downloadBlob(response.data, `Combined_Report_${weekId}.pdf`);
  };

  return (
    <div className="report-layout">
      <Sidebar
        sections={REPORT_SECTIONS}
        selectedSection={selectedSection}
        onSelectSection={setSelectedSection}
        completion={branchReport.completion || { completed: 0, total: 17, percentage: 0 }}
        onSwitchMode={setMode}
        mode={mode}
      />

      <main className="report-main">
        <header className="topbar">
          <div>
            <p className="eyebrow">Weekly Submission Workspace</p>
            <h2>{mode === 'admin' ? 'Institutional Combined View' : `Branch Workspace - ${user.branch}`}</h2>
          </div>
          <div className="topbar-actions">
            <label>
              <span>Week</span>
              <input type="date" value={weekId} onChange={(event) => setWeekId(event.target.value)} />
            </label>
            {mode === 'workspace' ? (
              <button className="primary-btn" onClick={() => handleGenerateBranchPDF()}>
                Export Branch PDF
              </button>
            ) : (
              <button className="primary-btn" onClick={handleGenerateCombinedPDF}>
                Export Combined PDF
              </button>
            )}
          </div>
        </header>

        {mode === 'admin' ? (
          loadingAdmin ? (
            <div className="panel">Loading combined reports...</div>
          ) : (
            <AdminDashboard
              weekId={weekId}
              selectedBranch={selectedAdminBranch}
              onWeekChange={setWeekId}
              onBranchChange={setSelectedAdminBranch}
              onGenerateBranchPDF={handleGenerateBranchPDF}
              onGenerateCombinedPDF={handleGenerateCombinedPDF}
              combinedData={combinedReport}
            />
          )
        ) : (
          <>
            <Dashboard branch={user.branch} weekId={weekId} completion={branchReport.completion || { completed: 0, total: 17, percentage: 0 }} />

            {loadingWorkspace ? (
              <div className="panel">Loading report workspace...</div>
            ) : (
              <div className="workspace-grid">
                <ReportForm
                  section={currentSection}
                  currentEntry={currentEntry}
                  onSave={handleSave}
                  onDelete={handleDelete}
                  saving={saving}
                />
                <ReportPreview
                  title={currentSection.title}
                  branch={user.branch}
                  weekId={weekId}
                  entryMap={workspacePreviewMap}
                  onlySection={selectedSection}
                />
              </div>
            )}
          </>
        )}
      </main>
    </div>
  );
};

export default ReportPage;

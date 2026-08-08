import React, { useState } from 'react';
import { useCms } from '../../context/CmsContext';
import { ApplicationRecord } from '../../types';
import {
  FileCheck2,
  Users2,
  Search,
  CheckCircle2,
  XCircle,
  Clock,
  Printer,
  Download,
  Filter,
  Plus,
  Trash2,
  Edit,
  Save,
  Check,
  X,
  FileText,
  Calendar,
  Phone,
  Mail,
  ShieldCheck,
  Building
} from 'lucide-react';

interface CmsAdmissionsApplicationsProps {
  initialTab?: 'admissions' | 'applications';
}

export const CmsAdmissionsApplications: React.FC<CmsAdmissionsApplicationsProps> = ({
  initialTab = 'applications'
}) => {
  const { applications, updateApplicationStatus, deleteApplication, addApplication } = useCms();

  const [activeSubTab, setActiveSubTab] = useState<'applications' | 'settings'>(
    initialTab === 'admissions' ? 'settings' : 'applications'
  );

  // Search & Filter State for Applications
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState<string>('all');
  const [gradeFilter, setGradeFilter] = useState<string>('all');
  const [selectedApp, setSelectedApp] = useState<ApplicationRecord | null>(null);
  const [noteInput, setNoteInput] = useState('');

  // New manual application modal
  const [showAddModal, setShowAddModal] = useState(false);
  const [newAppData, setNewAppData] = useState({
    studentName: '',
    parentName: '',
    parentPhone: '',
    parentEmail: '',
    gradeApplied: 'Grade 1',
    previousSchool: 'Wajir Primary',
    needsTransport: true,
    needsLunch: true,
    notes: 'Walk-in parent application at registry.'
  });

  // Admission Settings Editable State
  const [admissionsInfo, setAdmissionsInfo] = useState({
    openingDate: '2026-09-01',
    closingDate: '2026-10-15',
    requirements: [
      "Child's Official Birth Certificate (Copy & Original for verification)",
      "Parent/Guardian National ID or Passport Copy",
      '2 Passport-sized Colored Photographs',
      "Previous School Assessment Report / KPSEA Result Slip / Leaving Certificate",
      'Completed & Signed School Medical Fitness Form'
    ],
    instructions:
      'Fill out the online application form completely. Upload or attach clear copies of required documents. After submission, an admission reference number will be generated for status tracking.',
    confirmationMsg:
      'Thank you for submitting your child’s application to Elite Integrated Academy. Our Admissions Officer will review your submission and contact you within 2 business days.'
  });
  const [isSettingsSaved, setIsSettingsSaved] = useState(false);

  const filteredApps = applications.filter((app) => {
    const matchesSearch =
      app.studentName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      app.parentName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      app.refNumber.toLowerCase().includes(searchQuery.toLowerCase()) ||
      app.parentPhone.includes(searchQuery);
    const matchesStatus = statusFilter === 'all' || app.status === statusFilter;
    const matchesGrade = gradeFilter === 'all' || app.gradeApplied.includes(gradeFilter);
    return matchesSearch && matchesStatus && matchesGrade;
  });

  const handleExportCSV = () => {
    const headers = ['Ref Number', 'Student Name', 'Parent Name', 'Phone', 'Email', 'Grade', 'Status', 'Date'];
    const rows = filteredApps.map((a) => [
      a.refNumber,
      `"${a.studentName}"`,
      `"${a.parentName}"`,
      a.parentPhone,
      a.parentEmail,
      `"${a.gradeApplied}"`,
      a.status,
      a.submissionDate
    ]);

    const csvContent = 'data:text/csv;charset=utf-8,' + [headers.join(','), ...rows.map((e) => e.join(','))].join('\n');
    const encodedUri = encodeURI(csvContent);
    const link = document.createElement('a');
    link.setAttribute('href', encodedUri);
    link.setAttribute('download', `EIA_Admissions_Applications_${new Date().toISOString().split('T')[0]}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const handlePrintApplication = (app: ApplicationRecord) => {
    const printWindow = window.open('', '_blank');
    if (!printWindow) return;

    printWindow.document.write(`
      <html>
        <head>
          <title>Admission Application - ${app.refNumber}</title>
          <style>
            body { font-family: 'Helvetica Neue', Helvetica, Arial, sans-serif; padding: 40px; color: #1a1a1a; }
            .header { border-bottom: 2px solid #3D2314; padding-bottom: 20px; margin-bottom: 30px; display: flex; justify-content: space-between; align-items: center; }
            .title { font-size: 22px; font-weight: bold; color: #3D2314; }
            .sub { font-size: 13px; color: #666; }
            .status { font-weight: bold; padding: 6px 14px; border-radius: 20px; background: #f5f5f5; border: 1px solid #ccc; text-transform: uppercase; }
            .grid { display: grid; grid-template-columns: 1fr 1fr; gap: 20px; margin-bottom: 30px; }
            .field { font-size: 13px; margin-bottom: 12px; }
            .label { font-weight: bold; color: #555; }
            .notes { background: #fdfbf7; border: 1px solid #e0d0b0; padding: 15px; border-radius: 10px; font-size: 13px; }
            .footer { margin-top: 50px; font-size: 11px; text-align: center; color: #888; border-top: 1px solid #eee; padding-top: 15px; }
          </style>
        </head>
        <body>
          <div class="header">
            <div>
              <div class="title">Elite Integrated Academy</div>
              <div class="sub">Official Admission Application Summary • Wajir County, Kenya</div>
            </div>
            <div class="status">${app.status}</div>
          </div>

          <div class="grid">
            <div>
              <div class="field"><span class="label">Reference Number:</span> ${app.refNumber}</div>
              <div class="field"><span class="label">Learner Name:</span> ${app.studentName}</div>
              <div class="field"><span class="label">Grade Applied For:</span> ${app.gradeApplied}</div>
              <div class="field"><span class="label">Date of Birth:</span> ${app.dateOfBirth || 'N/A'}</div>
              <div class="field"><span class="label">Previous School:</span> ${app.previousSchool || 'N/A'}</div>
            </div>
            <div>
              <div class="field"><span class="label">Parent/Guardian Name:</span> ${app.parentName}</div>
              <div class="field"><span class="label">Parent Phone:</span> ${app.parentPhone}</div>
              <div class="field"><span class="label">Parent Email:</span> ${app.parentEmail}</div>
              <div class="field"><span class="label">Submission Date:</span> ${app.submissionDate}</div>
              <div class="field"><span class="label">Services Requested:</span> Transport (${app.needsTransport ? 'Yes' : 'No'}), Lunch (${app.needsLunch ? 'Yes' : 'No'})</div>
            </div>
          </div>

          <div class="notes">
            <strong>Internal Registry Notes:</strong><br/>
            ${app.notes || 'No notes attached.'}
          </div>

          <div class="footer">
            Printed on ${new Date().toLocaleString()} • Elite Integrated Academy Registry Office
          </div>
        </body>
      </html>
    `);
    printWindow.document.close();
    printWindow.focus();
    setTimeout(() => {
      printWindow.print();
    }, 500);
  };

  const handleManualAddSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newAppData.studentName || !newAppData.parentName) return;

    addApplication(newAppData);
    setShowAddModal(false);
    setNewAppData({
      studentName: '',
      parentName: '',
      parentPhone: '',
      parentEmail: '',
      gradeApplied: 'Grade 1',
      previousSchool: '',
      needsTransport: true,
      needsLunch: true,
      notes: ''
    });
  };

  return (
    <div className="space-y-8 animate-fadeIn pb-12">
      
      {/* Navigation Sub-Tabs Bar */}
      <div className="flex flex-col sm:flex-row justify-between sm:items-center gap-4 bg-white dark:bg-chocolate-900 border border-chocolate-800/10 dark:border-gold-500/20 rounded-3xl p-6 shadow-sm">
        <div>
          <h2 className="font-heading font-extrabold text-xl text-chocolate-900 dark:text-gold-300">
            Admissions & Student Applications Portal
          </h2>
          <p className="text-xs text-chocolate-600/80 dark:text-warm-bg/70 mt-1">
            Review live online parent applications, update application statuses, export PDF summaries, and edit requirements.
          </p>
        </div>

        <div className="flex items-center space-x-2 bg-soft-beige dark:bg-chocolate-950 p-1 rounded-2xl border border-chocolate-800/10 text-xs font-bold">
          <button
            type="button"
            onClick={() => setActiveSubTab('applications')}
            className={`px-4 py-2 rounded-xl transition-all cursor-pointer flex items-center space-x-1.5 ${
              activeSubTab === 'applications'
                ? 'bg-caramel-500 text-white shadow-xs'
                : 'text-chocolate-800 dark:text-warm-bg/70'
            }`}
          >
            <Users2 className="w-3.5 h-3.5" />
            <span>Applications List ({applications.length})</span>
          </button>

          <button
            type="button"
            onClick={() => setActiveSubTab('settings')}
            className={`px-4 py-2 rounded-xl transition-all cursor-pointer flex items-center space-x-1.5 ${
              activeSubTab === 'settings'
                ? 'bg-caramel-500 text-white shadow-xs'
                : 'text-chocolate-800 dark:text-warm-bg/70'
            }`}
          >
            <FileCheck2 className="w-3.5 h-3.5" />
            <span>Admission Settings</span>
          </button>
        </div>
      </div>

      {activeSubTab === 'applications' ? (
        <div className="space-y-6">
          
          {/* Applications Toolbar */}
          <div className="flex flex-col lg:flex-row justify-between gap-4 bg-white dark:bg-chocolate-900 p-4 rounded-3xl border border-chocolate-800/10 dark:border-gold-500/20 shadow-xs">
            
            {/* Search Input */}
            <div className="relative flex-1 max-w-md">
              <Search className="w-4 h-4 text-chocolate-500 absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search reference #, student name, parent phone..."
                className="w-full pl-10 pr-4 py-2 bg-soft-beige dark:bg-chocolate-950 border border-chocolate-800/10 dark:border-chocolate-800 rounded-xl text-xs text-chocolate-900 dark:text-warm-bg focus:ring-2 focus:ring-caramel-500"
              />
            </div>

            {/* Filters & Export */}
            <div className="flex flex-wrap items-center gap-2 text-xs">
              <select
                value={statusFilter}
                onChange={(e) => setStatusFilter(e.target.value)}
                className="px-3 py-2 bg-soft-beige dark:bg-chocolate-950 border border-chocolate-800/10 rounded-xl font-semibold text-chocolate-900 dark:text-warm-bg"
              >
                <option value="all">All Statuses</option>
                <option value="Pending">Pending</option>
                <option value="Under Review">Under Review</option>
                <option value="Approved">Approved</option>
                <option value="Rejected">Rejected</option>
              </select>

              <select
                value={gradeFilter}
                onChange={(e) => setGradeFilter(e.target.value)}
                className="px-3 py-2 bg-soft-beige dark:bg-chocolate-950 border border-chocolate-800/10 rounded-xl font-semibold text-chocolate-900 dark:text-warm-bg"
              >
                <option value="all">All Grades</option>
                <option value="PP1">PP1 / PP2</option>
                <option value="Grade 1">Grade 1 - 3</option>
                <option value="Grade 4">Grade 4 - 6</option>
                <option value="Grade 7">Grade 7 - 9 (JSS)</option>
              </select>

              <button
                type="button"
                onClick={handleExportCSV}
                className="px-3.5 py-2 bg-chocolate-900 dark:bg-chocolate-800 text-gold-300 font-bold rounded-xl flex items-center space-x-1 hover:bg-chocolate-800 cursor-pointer border border-gold-500/20"
              >
                <Download className="w-3.5 h-3.5" />
                <span>Export CSV</span>
              </button>

              <button
                type="button"
                onClick={() => setShowAddModal(true)}
                className="px-4 py-2 bg-caramel-500 hover:bg-caramel-600 text-white font-bold rounded-xl flex items-center space-x-1 shadow-md cursor-pointer"
              >
                <Plus className="w-3.5 h-3.5" />
                <span>New Record</span>
              </button>
            </div>
          </div>

          {/* Applications Table View */}
          <div className="bg-white dark:bg-chocolate-900 border border-chocolate-800/10 dark:border-gold-500/20 rounded-3xl overflow-hidden shadow-sm">
            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs">
                <thead className="bg-soft-beige/80 dark:bg-chocolate-950/80 border-b border-chocolate-800/10 text-chocolate-800 dark:text-gold-300 font-mono font-bold uppercase text-[10px]">
                  <tr>
                    <th className="p-4">Ref Number</th>
                    <th className="p-4">Learner Name</th>
                    <th className="p-4">Parent Details</th>
                    <th className="p-4">Grade Applied</th>
                    <th className="p-4">Submission Date</th>
                    <th className="p-4">Status</th>
                    <th className="p-4 text-right">Actions</th>
                  </tr>
                </thead>

                <tbody className="divide-y divide-soft-beige dark:divide-chocolate-800/50">
                  {filteredApps.length === 0 ? (
                    <tr>
                      <td colSpan={7} className="p-8 text-center text-chocolate-500 dark:text-warm-bg/50">
                        No applications found matching query filters.
                      </td>
                    </tr>
                  ) : (
                    filteredApps.map((app) => (
                      <tr
                        key={app.id}
                        className="hover:bg-soft-beige/50 dark:hover:bg-chocolate-950/50 transition-colors"
                      >
                        <td className="p-4 font-mono font-bold text-caramel-600 dark:text-gold-400">
                          {app.refNumber}
                        </td>

                        <td className="p-4 font-bold text-chocolate-900 dark:text-warm-bg">
                          {app.studentName}
                          {app.previousSchool && (
                            <div className="text-[10px] text-chocolate-500 font-normal">
                              Prev: {app.previousSchool}
                            </div>
                          )}
                        </td>

                        <td className="p-4 space-y-0.5">
                          <div className="font-semibold text-chocolate-800 dark:text-warm-bg/90">
                            {app.parentName}
                          </div>
                          <div className="text-[10px] text-chocolate-500 dark:text-warm-bg/60 font-mono">
                            {app.parentPhone} • {app.parentEmail}
                          </div>
                        </td>

                        <td className="p-4">
                          <span className="px-2.5 py-1 bg-chocolate-900/10 dark:bg-chocolate-950 text-chocolate-800 dark:text-warm-bg font-mono font-bold text-[11px] rounded-lg">
                            {app.gradeApplied}
                          </span>
                        </td>

                        <td className="p-4 font-mono text-chocolate-600 dark:text-warm-bg/70">
                          {app.submissionDate}
                        </td>

                        <td className="p-4">
                          <select
                            value={app.status}
                            onChange={(e) =>
                              updateApplicationStatus(
                                app.id,
                                e.target.value as ApplicationRecord['status']
                              )
                            }
                            className={`px-3 py-1 rounded-full text-[10px] font-bold font-mono border cursor-pointer ${
                              app.status === 'Approved'
                                ? 'bg-emerald-100 text-emerald-800 border-emerald-300 dark:bg-emerald-950 dark:text-emerald-300'
                                : app.status === 'Under Review'
                                ? 'bg-blue-100 text-blue-800 border-blue-300 dark:bg-blue-950 dark:text-blue-300'
                                : app.status === 'Rejected'
                                ? 'bg-rose-100 text-rose-800 border-rose-300 dark:bg-rose-950 dark:text-rose-300'
                                : 'bg-amber-100 text-amber-800 border-amber-300 dark:bg-amber-950 dark:text-amber-300'
                            }`}
                          >
                            <option value="Pending">Pending</option>
                            <option value="Under Review">Under Review</option>
                            <option value="Approved">Approved</option>
                            <option value="Rejected">Rejected</option>
                          </select>
                        </td>

                        <td className="p-4 text-right space-x-2">
                          <button
                            type="button"
                            onClick={() => setSelectedApp(app)}
                            className="px-2.5 py-1.5 bg-caramel-500/10 text-caramel-700 dark:text-gold-400 font-bold rounded-lg hover:bg-caramel-500/20 transition-colors"
                          >
                            Details
                          </button>

                          <button
                            type="button"
                            onClick={() => handlePrintApplication(app)}
                            title="Print Summary"
                            className="p-1.5 text-chocolate-600 hover:text-chocolate-900 dark:text-warm-bg/70 rounded-lg hover:bg-soft-beige dark:hover:bg-chocolate-800"
                          >
                            <Printer className="w-4 h-4" />
                          </button>

                          <button
                            type="button"
                            onClick={() => deleteApplication(app.id)}
                            title="Delete Record"
                            className="p-1.5 text-rose-600 hover:bg-rose-50 dark:hover:bg-rose-950/60 rounded-lg"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>
          </div>

        </div>
      ) : (
        /* Admissions Settings Module Editor */
        <div className="bg-white dark:bg-chocolate-900 border border-chocolate-800/10 dark:border-gold-500/20 rounded-3xl p-6 space-y-6 shadow-sm">
          <div className="flex justify-between items-center border-b border-soft-beige dark:border-chocolate-800 pb-4">
            <h3 className="font-heading font-bold text-base text-chocolate-900 dark:text-gold-300">
              Admission Requirements & Term Dates Configuration
            </h3>
            <button
              type="button"
              onClick={() => {
                setIsSettingsSaved(true);
                setTimeout(() => setIsSettingsSaved(false), 2500);
              }}
              className="px-5 py-2 bg-caramel-500 hover:bg-caramel-600 text-white font-bold text-xs rounded-xl shadow-md flex items-center space-x-2"
            >
              {isSettingsSaved ? <Check className="w-4 h-4" /> : <Save className="w-4 h-4" />}
              <span>{isSettingsSaved ? 'Settings Saved!' : 'Save Admission Rules'}</span>
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-xs">
            <div className="space-y-1.5">
              <label className="font-bold text-chocolate-800 dark:text-gold-300">Opening Intake Date</label>
              <input
                type="date"
                value={admissionsInfo.openingDate}
                onChange={(e) => setAdmissionsInfo({ ...admissionsInfo, openingDate: e.target.value })}
                className="w-full px-4 py-2.5 bg-soft-beige dark:bg-chocolate-950 border border-chocolate-800/10 rounded-xl font-mono text-chocolate-900 dark:text-warm-bg"
              />
            </div>

            <div className="space-y-1.5">
              <label className="font-bold text-chocolate-800 dark:text-gold-300">Closing Intake Date</label>
              <input
                type="date"
                value={admissionsInfo.closingDate}
                onChange={(e) => setAdmissionsInfo({ ...admissionsInfo, closingDate: e.target.value })}
                className="w-full px-4 py-2.5 bg-soft-beige dark:bg-chocolate-950 border border-chocolate-800/10 rounded-xl font-mono text-chocolate-900 dark:text-warm-bg"
              />
            </div>
          </div>

          <div className="space-y-2 text-xs">
            <label className="font-bold text-chocolate-800 dark:text-gold-300">
              Required Documents Checklist
            </label>
            <div className="space-y-2">
              {admissionsInfo.requirements.map((req, idx) => (
                <div key={idx} className="flex space-x-2">
                  <input
                    type="text"
                    value={req}
                    onChange={(e) => {
                      const updated = [...admissionsInfo.requirements];
                      updated[idx] = e.target.value;
                      setAdmissionsInfo({ ...admissionsInfo, requirements: updated });
                    }}
                    className="flex-1 px-3.5 py-2 bg-soft-beige dark:bg-chocolate-950 border border-chocolate-800/10 rounded-xl text-chocolate-900 dark:text-warm-bg"
                  />
                  <button
                    type="button"
                    onClick={() => {
                      const updated = admissionsInfo.requirements.filter((_, i) => i !== idx);
                      setAdmissionsInfo({ ...admissionsInfo, requirements: updated });
                    }}
                    className="p-2 text-rose-600 hover:bg-rose-50 rounded-xl"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              ))}
              <button
                type="button"
                onClick={() =>
                  setAdmissionsInfo({
                    ...admissionsInfo,
                    requirements: [...admissionsInfo.requirements, 'New Requirement Document']
                  })
                }
                className="px-3.5 py-1.5 bg-caramel-500/10 text-caramel-700 dark:text-gold-400 font-bold rounded-xl text-xs"
              >
                + Add Requirement
              </button>
            </div>
          </div>

          <div className="space-y-1.5 text-xs">
            <label className="font-bold text-chocolate-800 dark:text-gold-300">Confirmation Message for Parent Submissions</label>
            <textarea
              rows={3}
              value={admissionsInfo.confirmationMsg}
              onChange={(e) => setAdmissionsInfo({ ...admissionsInfo, confirmationMsg: e.target.value })}
              className="w-full px-4 py-2.5 bg-soft-beige dark:bg-chocolate-950 border border-chocolate-800/10 rounded-xl text-chocolate-900 dark:text-warm-bg"
            />
          </div>
        </div>
      )}

      {/* Detail View Modal for Application */}
      {selectedApp && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 backdrop-blur-xs p-4">
          <div className="bg-white dark:bg-chocolate-950 border border-chocolate-800/20 dark:border-gold-500/30 rounded-3xl max-w-xl w-full p-6 space-y-6 shadow-2xl relative max-h-[90vh] overflow-y-auto custom-scrollbar animate-scaleUp">
            <div className="flex justify-between items-center border-b border-soft-beige dark:border-chocolate-800 pb-4">
              <div>
                <span className="font-mono text-xs font-bold text-caramel-600 dark:text-gold-400">
                  {selectedApp.refNumber}
                </span>
                <h3 className="font-heading font-bold text-lg text-chocolate-900 dark:text-gold-300">
                  {selectedApp.studentName}
                </h3>
              </div>
              <button
                onClick={() => setSelectedApp(null)}
                className="p-2 text-chocolate-500 hover:text-chocolate-900 rounded-xl"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="space-y-4 text-xs">
              <div className="grid grid-cols-2 gap-3 p-4 bg-soft-beige/70 dark:bg-chocolate-900/70 rounded-2xl">
                <div>
                  <span className="text-chocolate-500 text-[10px] uppercase font-mono block">Grade Applied</span>
                  <span className="font-bold text-chocolate-900 dark:text-warm-bg">{selectedApp.gradeApplied}</span>
                </div>
                <div>
                  <span className="text-chocolate-500 text-[10px] uppercase font-mono block">Submission Date</span>
                  <span className="font-bold text-chocolate-900 dark:text-warm-bg">{selectedApp.submissionDate}</span>
                </div>
                <div>
                  <span className="text-chocolate-500 text-[10px] uppercase font-mono block">Parent Name</span>
                  <span className="font-bold text-chocolate-900 dark:text-warm-bg">{selectedApp.parentName}</span>
                </div>
                <div>
                  <span className="text-chocolate-500 text-[10px] uppercase font-mono block">Parent Phone</span>
                  <span className="font-bold text-chocolate-900 dark:text-warm-bg">{selectedApp.parentPhone}</span>
                </div>
              </div>

              <div className="space-y-1">
                <label className="font-bold text-chocolate-800 dark:text-gold-300">Add Internal Admin Notes</label>
                <textarea
                  rows={3}
                  value={noteInput || selectedApp.notes || ''}
                  onChange={(e) => setNoteInput(e.target.value)}
                  placeholder="Record verification notes or parent call feedback..."
                  className="w-full px-3.5 py-2.5 bg-soft-beige dark:bg-chocolate-900 border border-chocolate-800/10 rounded-xl text-chocolate-900 dark:text-warm-bg"
                />
              </div>
            </div>

            <div className="flex justify-between items-center pt-4 border-t border-soft-beige dark:border-chocolate-800">
              <button
                onClick={() => handlePrintApplication(selectedApp)}
                className="px-4 py-2 bg-chocolate-900 text-gold-300 font-bold rounded-xl flex items-center space-x-1.5 text-xs"
              >
                <Printer className="w-4 h-4" />
                <span>Print Application</span>
              </button>

              <button
                onClick={() => {
                  if (noteInput.trim()) {
                    updateApplicationStatus(selectedApp.id, selectedApp.status, noteInput);
                  }
                  setSelectedApp(null);
                }}
                className="px-5 py-2 bg-caramel-500 text-white font-bold rounded-xl text-xs shadow-md"
              >
                Save Notes & Close
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Manual Application Entry Modal */}
      {showAddModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 backdrop-blur-xs p-4">
          <div className="bg-white dark:bg-chocolate-950 border border-chocolate-800/20 rounded-3xl max-w-lg w-full p-6 space-y-4 shadow-2xl">
            <h3 className="font-heading font-bold text-base text-chocolate-900 dark:text-gold-300">
              New Manual Application Record
            </h3>
            <form onSubmit={handleManualAddSubmit} className="space-y-3 text-xs">
              <input
                type="text"
                required
                placeholder="Student Full Name *"
                value={newAppData.studentName}
                onChange={(e) => setNewAppData({ ...newAppData, studentName: e.target.value })}
                className="w-full px-3.5 py-2 bg-soft-beige dark:bg-chocolate-900 border rounded-xl"
              />
              <input
                type="text"
                required
                placeholder="Parent Full Name *"
                value={newAppData.parentName}
                onChange={(e) => setNewAppData({ ...newAppData, parentName: e.target.value })}
                className="w-full px-3.5 py-2 bg-soft-beige dark:bg-chocolate-900 border rounded-xl"
              />
              <div className="grid grid-cols-2 gap-2">
                <input
                  type="text"
                  placeholder="Parent Phone"
                  value={newAppData.parentPhone}
                  onChange={(e) => setNewAppData({ ...newAppData, parentPhone: e.target.value })}
                  className="w-full px-3.5 py-2 bg-soft-beige dark:bg-chocolate-900 border rounded-xl"
                />
                <input
                  type="text"
                  placeholder="Grade Applied"
                  value={newAppData.gradeApplied}
                  onChange={(e) => setNewAppData({ ...newAppData, gradeApplied: e.target.value })}
                  className="w-full px-3.5 py-2 bg-soft-beige dark:bg-chocolate-900 border rounded-xl"
                />
              </div>
              <div className="flex justify-end space-x-2 pt-2">
                <button
                  type="button"
                  onClick={() => setShowAddModal(false)}
                  className="px-4 py-2 bg-soft-beige dark:bg-chocolate-900 rounded-xl"
                >
                  Cancel
                </button>
                <button type="submit" className="px-5 py-2 bg-caramel-500 text-white font-bold rounded-xl">
                  Save Record
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

    </div>
  );
};

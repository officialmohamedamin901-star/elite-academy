import React, { useState } from 'react';
import { useCms } from '../../context/CmsContext';
import { useToast } from '../../context/ToastContext';
import { useFormAutosave } from '../../hooks/useFormAutosave';
import { FormAutosaveBanner } from '../../components/cms/FormAutosaveBanner';
import { CmsSeoSettings } from './CmsSeoSettings';
import {
  Phone,
  Mail,
  MapPin,
  Clock,
  MessageCircle,
  Search,
  ShieldCheck,
  Users,
  Database,
  Download,
  Upload,
  Save,
  Check,
  Activity,
  Trash2,
  Lock,
  Globe,
  Sparkles,
  Key
} from 'lucide-react';

export const CmsContactSeoSettings: React.FC = () => {
  const {
    schoolInfo,
    updateSchoolInfo,
    seoSettings,
    updateSeoSettings,
    activityLogs,
    currentAdmin,
    adminUsers,
    exportCmsBackup,
    importCmsBackup
  } = useCms();

  const toast = useToast();

  const [activeTab, setActiveTab] = useState<'contact' | 'whatsapp' | 'seo' | 'security' | 'backups' | 'logs'>('contact');

  // Contact Editable State
  const [contactData, setContactData] = useState(schoolInfo);
  const [isContactSaved, setIsContactSaved] = useState(false);

  // SEO Editable State
  const [seoData, setSeoData] = useState(seoSettings);
  const [isSeoSaved, setIsSeoSaved] = useState(false);

  // WhatsApp Widget Editable State
  const [whatsappData, setWhatsappData] = useState({
    enabled: true,
    phoneNumber: '+254722000112',
    welcomeMessage: 'Hello! Welcome to Elite Integrated Academy Admissions Office. How may we assist you today?',
    buttonLabel: 'Chat on WhatsApp'
  });
  const [isWaSaved, setIsWaSaved] = useState(false);

  // Autosave for Contact Info Form
  const contactAutosave = useFormAutosave({
    formId: 'contact_info_settings',
    formData: contactData,
    isOpen: activeTab === 'contact',
    onRestore: (restored) => setContactData(restored)
  });

  // Backup & Restore Modal State
  const [pendingBackupContent, setPendingBackupContent] = useState<string | null>(null);
  const [pendingBackupMeta, setPendingBackupMeta] = useState<{
    filename: string;
    timestamp: string;
    schoolName: string;
    teachersCount: number;
    programsCount: number;
    galleryCount: number;
    newsCount: number;
  } | null>(null);
  const [isRestoreModalOpen, setIsRestoreModalOpen] = useState(false);
  const [dragBackupActive, setDragBackupActive] = useState(false);

  const handleSaveContact = (e: React.FormEvent) => {
    e.preventDefault();
    updateSchoolInfo(contactData);
    contactAutosave.clearDraft();
    setIsContactSaved(true);
    toast.success('Contact Info Saved', 'Updated official contact details and location.');
    setTimeout(() => setIsContactSaved(false), 2500);
  };

  const handleSaveSeo = (e: React.FormEvent) => {
    e.preventDefault();
    updateSeoSettings(seoData);
    setIsSeoSaved(true);
    toast.success('SEO Settings Saved', 'Updated search engine meta tags & keywords.');
    setTimeout(() => setIsSeoSaved(false), 2500);
  };

  const handleSaveWhatsapp = (e: React.FormEvent) => {
    e.preventDefault();
    setIsWaSaved(true);
    toast.success('WhatsApp Widget Saved', 'Updated parent live chat widget configuration.');
    setTimeout(() => setIsWaSaved(false), 2500);
  };

  const handleBackupDownload = () => {
    const jsonStr = exportCmsBackup();
    const blob = new Blob([jsonStr], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `EIA_Website_Settings_Backup_${new Date().toISOString().split('T')[0]}.json`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    toast.success('Website Backup Exported', 'Downloaded website settings and database configuration JSON snapshot.');
  };

  const processBackupFileContent = (content: string, filename: string) => {
    try {
      const parsed = JSON.parse(content);
      if (!parsed || typeof parsed !== 'object') {
        toast.error('Invalid JSON File', 'The selected file does not contain valid JSON metadata.');
        return;
      }

      setPendingBackupContent(content);
      setPendingBackupMeta({
        filename,
        timestamp: parsed.timestamp || new Date().toLocaleString(),
        schoolName: parsed.schoolInfo?.name || 'Elite Integrated Academy',
        teachersCount: Array.isArray(parsed.teachers) ? parsed.teachers.length : 0,
        programsCount: Array.isArray(parsed.programs) ? parsed.programs.length : 0,
        galleryCount: Array.isArray(parsed.gallery) ? parsed.gallery.length : 0,
        newsCount: Array.isArray(parsed.news) ? parsed.news.length : 0
      });
      setIsRestoreModalOpen(true);
    } catch (e) {
      toast.error('JSON Parsing Error', 'Failed to read JSON backup content. Please select a valid JSON backup file.');
    }
  };

  const handleFileUploadBackup = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = (event) => {
      const content = event.target?.result as string;
      if (content) {
        processBackupFileContent(content, file.name);
      }
    };
    reader.readAsText(file);
  };

  const handleConfirmRestore = () => {
    if (!pendingBackupContent) return;

    const ok = importCmsBackup(pendingBackupContent);
    if (ok) {
      toast.success('Backup Restored Successfully', 'All website settings, programs, and gallery data have been restored.');
      setIsRestoreModalOpen(false);
      setPendingBackupContent(null);
      setPendingBackupMeta(null);
    } else {
      toast.error('Restore Error', 'Could not apply settings snapshot from JSON file.');
    }
  };

  return (
    <div className="space-y-8 animate-fadeIn pb-12">
      
      {/* Settings Navigation Header */}
      <div className="flex flex-col sm:flex-row justify-between sm:items-center gap-4 bg-white dark:bg-chocolate-900 border border-chocolate-800/10 dark:border-gold-500/20 rounded-3xl p-6 shadow-sm">
        <div>
          <h2 className="font-heading font-extrabold text-xl text-chocolate-900 dark:text-gold-300">
            School Contact, Search Engine (SEO), Security & Backups
          </h2>
          <p className="text-xs text-chocolate-600/80 dark:text-warm-bg/70 mt-1">
            Configure contact details, interactive map coordinates, WhatsApp chat widget, search indexing, and export database snapshots.
          </p>
        </div>

        {/* Sub-Tabs Switcher */}
        <div className="flex flex-wrap items-center gap-1.5 bg-soft-beige dark:bg-chocolate-950 p-1.5 rounded-2xl border border-chocolate-800/10 text-xs font-bold">
          <button
            type="button"
            onClick={() => setActiveTab('contact')}
            className={`px-3 py-1.5 rounded-xl transition-all cursor-pointer ${
              activeTab === 'contact' ? 'bg-caramel-500 text-white shadow-xs' : 'text-chocolate-800 dark:text-warm-bg/70'
            }`}
          >
            Contact Details
          </button>

          <button
            type="button"
            onClick={() => setActiveTab('whatsapp')}
            className={`px-3 py-1.5 rounded-xl transition-all cursor-pointer ${
              activeTab === 'whatsapp' ? 'bg-caramel-500 text-white shadow-xs' : 'text-chocolate-800 dark:text-warm-bg/70'
            }`}
          >
            WhatsApp Widget
          </button>

          <button
            type="button"
            onClick={() => setActiveTab('seo')}
            className={`px-3 py-1.5 rounded-xl transition-all cursor-pointer ${
              activeTab === 'seo' ? 'bg-caramel-500 text-white shadow-xs' : 'text-chocolate-800 dark:text-warm-bg/70'
            }`}
          >
            SEO & Meta
          </button>

          <button
            type="button"
            onClick={() => setActiveTab('security')}
            className={`px-3 py-1.5 rounded-xl transition-all cursor-pointer ${
              activeTab === 'security' ? 'bg-caramel-500 text-white shadow-xs' : 'text-chocolate-800 dark:text-warm-bg/70'
            }`}
          >
            Users & Roles
          </button>

          <button
            type="button"
            onClick={() => setActiveTab('backups')}
            className={`px-3 py-1.5 rounded-xl transition-all cursor-pointer ${
              activeTab === 'backups' ? 'bg-caramel-500 text-white shadow-xs' : 'text-chocolate-800 dark:text-warm-bg/70'
            }`}
          >
            Backups
          </button>

          <button
            type="button"
            onClick={() => setActiveTab('logs')}
            className={`px-3 py-1.5 rounded-xl transition-all cursor-pointer ${
              activeTab === 'logs' ? 'bg-caramel-500 text-white shadow-xs' : 'text-chocolate-800 dark:text-warm-bg/70'
            }`}
          >
            Audit Logs
          </button>
        </div>
      </div>

      {activeTab === 'contact' && (
        <form onSubmit={handleSaveContact} className="bg-white dark:bg-chocolate-900 border border-chocolate-800/10 dark:border-gold-500/20 rounded-3xl p-6 space-y-6 shadow-sm">
          <div className="flex justify-between items-center border-b pb-4">
            <h3 className="font-heading font-bold text-base text-chocolate-900 dark:text-gold-300">
              Official School Contact Info & Map Location
            </h3>
            <button
              type="submit"
              className="px-6 py-2 bg-caramel-500 hover:bg-caramel-600 text-white font-bold text-xs rounded-xl shadow-md flex items-center space-x-2 cursor-pointer"
            >
              {isContactSaved ? <Check className="w-4 h-4" /> : <Save className="w-4 h-4" />}
              <span>{isContactSaved ? 'Saved Contact Info!' : 'Save Contact Info'}</span>
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-xs">
            <div className="space-y-1.5">
              <label className="font-bold text-chocolate-800 dark:text-gold-300 flex items-center space-x-1.5">
                <Phone className="w-4 h-4 text-caramel-500" />
                <span>Primary Admissions Phone</span>
              </label>
              <input
                type="text"
                value={contactData.phone}
                onChange={(e) => setContactData({ ...contactData, phone: e.target.value })}
                className="w-full px-4 py-2.5 bg-soft-beige dark:bg-chocolate-950 border rounded-xl font-bold"
              />
            </div>

            <div className="space-y-1.5">
              <label className="font-bold text-chocolate-800 dark:text-gold-300 flex items-center space-x-1.5">
                <Phone className="w-4 h-4 text-caramel-500" />
                <span>Secondary Helpline Phone</span>
              </label>
              <input
                type="text"
                value={contactData.altPhone}
                onChange={(e) => setContactData({ ...contactData, altPhone: e.target.value })}
                className="w-full px-4 py-2.5 bg-soft-beige dark:bg-chocolate-950 border rounded-xl font-bold"
              />
            </div>

            <div className="space-y-1.5">
              <label className="font-bold text-chocolate-800 dark:text-gold-300 flex items-center space-x-1.5">
                <Mail className="w-4 h-4 text-caramel-500" />
                <span>Registry Email Address</span>
              </label>
              <input
                type="email"
                value={contactData.email}
                onChange={(e) => setContactData({ ...contactData, email: e.target.value })}
                className="w-full px-4 py-2.5 bg-soft-beige dark:bg-chocolate-950 border rounded-xl font-semibold"
              />
            </div>

            <div className="space-y-1.5">
              <label className="font-bold text-chocolate-800 dark:text-gold-300 flex items-center space-x-1.5">
                <Clock className="w-4 h-4 text-caramel-500" />
                <span>School Office Hours</span>
              </label>
              <input
                type="text"
                value={contactData.openingHours}
                onChange={(e) => setContactData({ ...contactData, openingHours: e.target.value })}
                className="w-full px-4 py-2.5 bg-soft-beige dark:bg-chocolate-950 border rounded-xl font-semibold"
              />
            </div>
          </div>

          <div className="space-y-1.5 text-xs">
            <label className="font-bold text-chocolate-800 dark:text-gold-300 flex items-center space-x-1.5">
              <MapPin className="w-4 h-4 text-caramel-500" />
              <span>Physical Campus Address (Wajir, Kenya)</span>
            </label>
            <input
              type="text"
              value={contactData.address}
              onChange={(e) => setContactData({ ...contactData, address: e.target.value })}
              className="w-full px-4 py-2.5 bg-soft-beige dark:bg-chocolate-950 border rounded-xl font-semibold"
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-xs">
            <div className="space-y-1.5">
              <label className="font-bold text-chocolate-800 dark:text-gold-300">Map Latitude Coordinate</label>
              <input
                type="number"
                step="any"
                value={contactData.mapCoordinates.lat}
                onChange={(e) =>
                  setContactData({
                    ...contactData,
                    mapCoordinates: { ...contactData.mapCoordinates, lat: parseFloat(e.target.value) || 0 }
                  })
                }
                className="w-full px-4 py-2.5 bg-soft-beige dark:bg-chocolate-950 border rounded-xl font-mono"
              />
            </div>

            <div className="space-y-1.5">
              <label className="font-bold text-chocolate-800 dark:text-gold-300">Map Longitude Coordinate</label>
              <input
                type="number"
                step="any"
                value={contactData.mapCoordinates.lng}
                onChange={(e) =>
                  setContactData({
                    ...contactData,
                    mapCoordinates: { ...contactData.mapCoordinates, lng: parseFloat(e.target.value) || 0 }
                  })
                }
                className="w-full px-4 py-2.5 bg-soft-beige dark:bg-chocolate-950 border rounded-xl font-mono"
              />
            </div>
          </div>
        </form>
      )}

      {activeTab === 'whatsapp' && (
        <form onSubmit={handleSaveWhatsapp} className="bg-white dark:bg-chocolate-900 border border-chocolate-800/10 dark:border-gold-500/20 rounded-3xl p-6 space-y-6 shadow-sm">
          <div className="flex justify-between items-center border-b pb-4">
            <div className="flex items-center space-x-2">
              <MessageCircle className="w-5 h-5 text-emerald-500" />
              <h3 className="font-heading font-bold text-base text-chocolate-900 dark:text-gold-300">
                WhatsApp Parent Live Chat Widget
              </h3>
            </div>
            <button
              type="submit"
              className="px-6 py-2 bg-caramel-500 hover:bg-caramel-600 text-white font-bold text-xs rounded-xl shadow-md flex items-center space-x-2 cursor-pointer"
            >
              {isWaSaved ? <Check className="w-4 h-4" /> : <Save className="w-4 h-4" />}
              <span>{isWaSaved ? 'Widget Saved!' : 'Save WhatsApp Rules'}</span>
            </button>
          </div>

          <div className="space-y-4 text-xs">
            <div className="flex items-center justify-between p-4 bg-soft-beige dark:bg-chocolate-950 rounded-2xl border">
              <div>
                <span className="font-bold text-chocolate-900 dark:text-gold-300 block">Enable Floating Floating WhatsApp Button</span>
                <span className="text-[11px] text-chocolate-600/80 dark:text-warm-bg/70">Displays a floating chat bubble at the bottom right of every public page</span>
              </div>
              <button
                type="button"
                onClick={() => setWhatsappData({ ...whatsappData, enabled: !whatsappData.enabled })}
                className={`px-4 py-2 rounded-xl font-bold font-mono ${
                  whatsappData.enabled ? 'bg-emerald-500 text-white' : 'bg-slate-300 text-slate-700'
                }`}
              >
                {whatsappData.enabled ? 'ENABLED' : 'DISABLED'}
              </button>
            </div>

            <div className="space-y-1.5">
              <label className="font-bold text-chocolate-800 dark:text-gold-300">WhatsApp Phone Number (with Country Code)</label>
              <input
                type="text"
                value={whatsappData.phoneNumber}
                onChange={(e) => setWhatsappData({ ...whatsappData, phoneNumber: e.target.value })}
                className="w-full px-4 py-2.5 bg-soft-beige dark:bg-chocolate-950 border rounded-xl font-mono"
              />
            </div>

            <div className="space-y-1.5">
              <label className="font-bold text-chocolate-800 dark:text-gold-300">Default Parent Greeting Message</label>
              <textarea
                rows={3}
                value={whatsappData.welcomeMessage}
                onChange={(e) => setWhatsappData({ ...whatsappData, welcomeMessage: e.target.value })}
                className="w-full px-4 py-2.5 bg-soft-beige dark:bg-chocolate-950 border rounded-xl text-chocolate-900 dark:text-warm-bg"
              />
            </div>
          </div>
        </form>
      )}

      {activeTab === 'seo' && <CmsSeoSettings />}

      {activeTab === 'security' && (
        <div className="bg-white dark:bg-chocolate-900 border border-chocolate-800/10 dark:border-gold-500/20 rounded-3xl p-6 space-y-6 shadow-sm">
          <div className="flex justify-between items-center border-b pb-4">
            <h3 className="font-heading font-bold text-base text-chocolate-900 dark:text-gold-300">
              Administrator Accounts & Access Permissions
            </h3>
            <span className="text-xs font-mono font-bold text-caramel-600 dark:text-gold-400">
              Logged in as: {currentAdmin.name} ({currentAdmin.role})
            </span>
          </div>

          <div className="space-y-3">
            {adminUsers.map((user) => (
              <div
                key={user.id}
                className="p-4 bg-soft-beige/70 dark:bg-chocolate-950/70 rounded-2xl border border-chocolate-800/10 flex items-center justify-between text-xs"
              >
                <div className="flex items-center space-x-3">
                  <div className="w-10 h-10 rounded-full bg-caramel-500 text-white font-bold flex items-center justify-center font-heading">
                    {user.name.charAt(0)}
                  </div>
                  <div>
                    <h4 className="font-bold text-chocolate-900 dark:text-gold-300">{user.name}</h4>
                    <p className="text-[11px] text-chocolate-500 dark:text-warm-bg/60 font-mono">{user.email}</p>
                  </div>
                </div>

                <div className="flex items-center space-x-3">
                  <span className="px-3 py-1 bg-chocolate-900 text-gold-300 font-mono text-[10px] font-bold rounded-lg uppercase">
                    {user.role}
                  </span>
                  <span className="text-[10px] text-emerald-600 dark:text-emerald-400 font-bold">
                    Last active: {user.lastLogin}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {activeTab === 'backups' && (
        <div className="bg-white dark:bg-chocolate-900 border border-chocolate-800/10 dark:border-gold-500/20 rounded-3xl p-6 space-y-6 shadow-sm">
          <div className="border-b pb-4">
            <h3 className="font-heading font-bold text-base text-chocolate-900 dark:text-gold-300">
              Website Configuration & Data Backup Center
            </h3>
            <p className="text-xs text-chocolate-600/80 dark:text-warm-bg/70 mt-1">
              Export the current website settings, homepage configuration, and database records to a JSON file or restore site state from an existing backup file.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            
            {/* Export Card */}
            <div className="p-6 bg-soft-beige/70 dark:bg-chocolate-950/70 rounded-3xl border border-chocolate-800/10 space-y-4 flex flex-col justify-between">
              <div className="space-y-3">
                <div className="w-12 h-12 rounded-2xl bg-caramel-500/10 text-caramel-500 flex items-center justify-center border border-caramel-500/20">
                  <Database className="w-6 h-6 text-caramel-500" />
                </div>
                <div>
                  <h4 className="font-heading font-bold text-sm text-chocolate-900 dark:text-gold-300">
                    Export Website Settings JSON
                  </h4>
                  <p className="text-xs text-chocolate-600/80 dark:text-warm-bg/70 mt-1">
                    Downloads all current school info, homepage section layouts, teachers, academic programs, news, events, and gallery items into a local `.json` configuration file.
                  </p>
                </div>
              </div>

              <button
                type="button"
                onClick={handleBackupDownload}
                className="w-full py-3 bg-gradient-to-r from-caramel-500 to-caramel-600 hover:from-caramel-600 text-white font-bold text-xs rounded-2xl shadow-md flex items-center justify-center space-x-2 cursor-pointer border border-gold-400/30 transition-transform active:scale-[0.99]"
              >
                <Download className="w-4 h-4" />
                <span>Export Configuration JSON</span>
              </button>
            </div>

            {/* Import Dropzone Card */}
            <div
              onDragOver={(e) => {
                e.preventDefault();
                setDragBackupActive(true);
              }}
              onDragLeave={() => setDragBackupActive(false)}
              onDrop={(e) => {
                e.preventDefault();
                setDragBackupActive(false);
                const file = e.dataTransfer.files?.[0];
                if (file) {
                  const reader = new FileReader();
                  reader.onload = (evt) => {
                    const content = evt.target?.result as string;
                    if (content) processBackupFileContent(content, file.name);
                  };
                  reader.readAsText(file);
                }
              }}
              className={`p-6 rounded-3xl border-2 transition-all flex flex-col justify-between ${
                dragBackupActive
                  ? 'border-caramel-500 bg-caramel-500/10 scale-[0.99]'
                  : 'border-dashed border-chocolate-800/20 dark:border-gold-500/20 bg-soft-beige/70 dark:bg-chocolate-950/70 hover:border-amber-500/50'
              }`}
            >
              <div className="space-y-3">
                <div className="w-12 h-12 rounded-2xl bg-amber-500/10 text-amber-500 flex items-center justify-center border border-amber-500/20">
                  <Upload className="w-6 h-6 text-amber-500" />
                </div>
                <div>
                  <h4 className="font-heading font-bold text-sm text-chocolate-900 dark:text-gold-300">
                    Import & Restore Settings JSON
                  </h4>
                  <p className="text-xs text-chocolate-600/80 dark:text-warm-bg/70 mt-1">
                    Drag & drop an exported `.json` configuration file here, or click to restore previous website settings.
                  </p>
                </div>
              </div>

              <label className="w-full mt-4 py-3 bg-chocolate-900 hover:bg-chocolate-800 text-gold-300 font-bold text-xs rounded-2xl flex items-center justify-center space-x-2 cursor-pointer border border-gold-500/20 transition-all">
                <Upload className="w-4 h-4 text-caramel-400" />
                <span>Select JSON Configuration File</span>
                <input type="file" accept=".json" onChange={handleFileUploadBackup} className="hidden" />
              </label>
            </div>

          </div>
        </div>
      )}

      {activeTab === 'logs' && (
        <div className="bg-white dark:bg-chocolate-900 border border-chocolate-800/10 dark:border-gold-500/20 rounded-3xl p-6 space-y-6 shadow-sm">
          <div className="border-b pb-4">
            <h3 className="font-heading font-bold text-base text-chocolate-900 dark:text-gold-300">
              Audit Trail Activity Logs
            </h3>
            <p className="text-xs text-chocolate-600/80 dark:text-warm-bg/70 mt-1">
              Real-time audit record of all updates, creations, deletions, and administrative actions performed.
            </p>
          </div>

          <div className="space-y-3">
            {activityLogs.map((log) => (
              <div
                key={log.id}
                className="p-4 bg-soft-beige/70 dark:bg-chocolate-950/70 rounded-2xl border border-chocolate-800/10 text-xs flex items-start justify-between gap-4"
              >
                <div className="space-y-1">
                  <div className="flex items-center space-x-2">
                    <span className="font-bold text-chocolate-900 dark:text-gold-300">{log.action}</span>
                    <span className="px-2 py-0.5 bg-chocolate-900/10 dark:bg-chocolate-800 text-[10px] font-mono font-bold rounded">
                      {log.user}
                    </span>
                  </div>
                  <p className="text-[11px] text-chocolate-600 dark:text-warm-bg/70">{log.details}</p>
                </div>

                <span className="text-[10px] font-mono text-chocolate-500 dark:text-warm-bg/50 shrink-0">
                  {log.timestamp}
                </span>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Restore Snapshot Preview Modal */}
      {isRestoreModalOpen && pendingBackupMeta && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm p-4 animate-fadeIn">
          <div className="bg-white dark:bg-chocolate-950 border border-chocolate-800/20 dark:border-gold-500/20 rounded-3xl max-w-lg w-full p-6 space-y-6 shadow-2xl">
            <div className="flex justify-between items-center border-b pb-4">
              <div className="flex items-center space-x-3">
                <div className="p-2.5 bg-amber-500/10 text-amber-500 rounded-2xl border border-amber-500/20">
                  <Database className="w-6 h-6" />
                </div>
                <div>
                  <h3 className="font-heading font-extrabold text-base text-chocolate-900 dark:text-gold-300">
                    Confirm Settings JSON Restore
                  </h3>
                  <p className="text-xs text-chocolate-600/80 dark:text-warm-bg/70 font-mono mt-0.5">
                    {pendingBackupMeta.filename}
                  </p>
                </div>
              </div>
            </div>

            <div className="space-y-3 text-xs bg-soft-beige/70 dark:bg-chocolate-900/60 p-4 rounded-2xl border border-chocolate-800/10">
              <h4 className="font-bold text-chocolate-900 dark:text-gold-300">Backup Snapshot Summary:</h4>
              <div className="grid grid-cols-2 gap-2 text-chocolate-800 dark:text-warm-bg/80 font-mono">
                <div>• Institution: <strong>{pendingBackupMeta.schoolName}</strong></div>
                <div>• Created: <strong>{pendingBackupMeta.timestamp}</strong></div>
                <div>• Teachers: <strong>{pendingBackupMeta.teachersCount}</strong></div>
                <div>• Programs: <strong>{pendingBackupMeta.programsCount}</strong></div>
                <div>• Gallery Photos: <strong>{pendingBackupMeta.galleryCount}</strong></div>
                <div>• News Posts: <strong>{pendingBackupMeta.newsCount}</strong></div>
              </div>
            </div>

            <div className="p-3 bg-amber-500/10 rounded-2xl border border-amber-500/20 text-[11px] text-amber-800 dark:text-amber-300">
              ⚠️ <strong>Warning:</strong> Restoring this JSON snapshot will update all current website settings and content to match the configuration in this backup file.
            </div>

            <div className="flex justify-end space-x-3 pt-2">
              <button
                type="button"
                onClick={() => setIsRestoreModalOpen(false)}
                className="px-5 py-2.5 bg-chocolate-800/20 hover:bg-chocolate-800/40 text-chocolate-900 dark:text-warm-bg font-bold text-xs rounded-xl cursor-pointer"
              >
                Cancel
              </button>

              <button
                type="button"
                onClick={handleConfirmRestore}
                className="px-6 py-2.5 bg-gradient-to-r from-caramel-500 to-caramel-600 hover:from-caramel-600 text-white font-bold text-xs rounded-xl shadow-md cursor-pointer border border-gold-400/30 flex items-center space-x-2"
              >
                <Check className="w-4 h-4" />
                <span>Confirm & Restore Settings</span>
              </button>
            </div>
          </div>
        </div>
      )}

    </div>
  );
};

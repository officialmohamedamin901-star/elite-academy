import React from 'react';
import { CmsSectionId } from '../../types';
import { useCms } from '../../context/CmsContext';
import {
  Users2,
  Newspaper,
  Calendar,
  Image as ImageIcon,
  Users,
  GraduationCap,
  Download,
  Activity,
  ArrowUpRight,
  Plus,
  Sparkles,
  CheckCircle2,
  Clock,
  ShieldCheck,
  Globe,
  FileCheck2
} from 'lucide-react';

interface CmsDashboardProps {
  setActiveSection: (sec: CmsSectionId) => void;
  onOpenPreviewModal: () => void;
}

export const CmsDashboard: React.FC<CmsDashboardProps> = ({
  setActiveSection,
  onOpenPreviewModal
}) => {
  const {
    applications,
    news,
    events,
    gallery,
    leadership,
    teachers,
    downloads,
    activityLogs,
    currentAdmin
  } = useCms();

  const pendingApps = applications.filter((a) => a.status === 'Pending');

  const statsCards = [
    {
      title: 'New Applications',
      value: applications.length.toString(),
      subtext: `${pendingApps.length} pending review`,
      icon: Users2,
      color: 'from-amber-500 to-amber-600',
      section: 'applications' as CmsSectionId,
      badge: pendingApps.length > 0 ? `${pendingApps.length} New` : null
    },
    {
      title: 'Published News',
      value: news.length.toString(),
      subtext: 'Latest articles & updates',
      icon: Newspaper,
      color: 'from-blue-500 to-blue-600',
      section: 'news' as CmsSectionId
    },
    {
      title: 'Upcoming Events',
      value: events.length.toString(),
      subtext: 'Scheduled school events',
      icon: Calendar,
      color: 'from-purple-500 to-purple-600',
      section: 'events' as CmsSectionId
    },
    {
      title: 'Gallery Assets',
      value: gallery.length.toString(),
      subtext: 'High-res photos & media',
      icon: ImageIcon,
      color: 'from-emerald-500 to-emerald-600',
      section: 'gallery' as CmsSectionId
    },
    {
      title: 'Leadership Members',
      value: leadership.length.toString(),
      subtext: 'Exec & Admin directors',
      icon: Users,
      color: 'from-caramel-500 to-caramel-600',
      section: 'leadership' as CmsSectionId
    },
    {
      title: 'Certified Teachers',
      value: teachers.length.toString(),
      subtext: 'CBC instructors',
      icon: GraduationCap,
      color: 'from-teal-500 to-teal-600',
      section: 'teachers' as CmsSectionId
    },
    {
      title: 'Downloadable Docs',
      value: downloads.length.toString(),
      subtext: 'Prospectus & Forms',
      icon: Download,
      color: 'from-indigo-500 to-indigo-600',
      section: 'downloads' as CmsSectionId
    },
    {
      title: 'Website Status',
      value: 'Online',
      subtext: '100% Operational',
      icon: Globe,
      color: 'from-emerald-600 to-teal-700',
      section: 'website-settings' as CmsSectionId
    }
  ];

  return (
    <div className="space-y-8 animate-fadeIn">
      
      {/* Welcome Hero Banner */}
      <div className="relative bg-gradient-to-r from-chocolate-950 via-chocolate-900 to-chocolate-950 text-warm-bg rounded-3xl p-6 sm:p-8 border border-gold-500/30 overflow-hidden shadow-xl">
        <div className="absolute right-0 top-0 bottom-0 w-1/3 bg-radial from-gold-500/10 via-transparent to-transparent pointer-events-none" />
        
        <div className="relative z-10 flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
          <div className="space-y-2">
            <div className="flex items-center space-x-2 text-gold-400 font-mono text-xs font-bold uppercase tracking-wider">
              <Sparkles className="w-4 h-4 text-caramel-400" />
              <span>Elite Integrated Academy Control Center</span>
            </div>
            <h1 className="font-heading font-extrabold text-2xl sm:text-3xl text-gold-300">
              Welcome back, {currentAdmin.name}!
            </h1>
            <p className="text-xs sm:text-sm text-warm-bg/80 max-w-2xl leading-relaxed">
              Every section of the public website is fully editable from this dashboard. Make real-time updates to leadership profiles, news articles, fees, applications, and gallery media without writing a single line of code.
            </p>
          </div>

          <div className="flex flex-wrap gap-3 shrink-0">
            <button
              type="button"
              onClick={onOpenPreviewModal}
              className="px-5 py-3 bg-gradient-to-r from-caramel-500 to-caramel-600 hover:from-caramel-600 hover:to-caramel-700 text-white rounded-2xl font-bold text-xs shadow-lg flex items-center space-x-2 transition-all cursor-pointer border border-gold-400/30"
            >
              <Sparkles className="w-4 h-4" />
              <span>Preview Live Site</span>
            </button>

            <button
              type="button"
              onClick={() => setActiveSection('homepage')}
              className="px-5 py-3 bg-chocolate-800 hover:bg-chocolate-700 text-gold-300 rounded-2xl font-bold text-xs border border-gold-500/20 flex items-center space-x-2 transition-colors cursor-pointer"
            >
              <span>Edit Homepage</span>
              <ArrowUpRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>

      {/* Analytics KPI Cards Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
        {statsCards.map((card, idx) => {
          const Icon = card.icon;
          return (
            <div
              key={idx}
              onClick={() => setActiveSection(card.section)}
              className="group bg-white dark:bg-chocolate-900 border border-chocolate-800/10 dark:border-gold-500/20 rounded-3xl p-5 hover:border-caramel-500/50 hover:shadow-xl hover:-translate-y-1 transition-all duration-300 ease-out cursor-pointer relative overflow-hidden"
            >
              <div className="flex items-start justify-between">
                <div className="space-y-1">
                  <span className="text-xs font-bold text-chocolate-600 dark:text-warm-bg/70 uppercase font-mono tracking-wider">
                    {card.title}
                  </span>
                  <div className="font-heading font-black text-2xl sm:text-3xl text-chocolate-900 dark:text-gold-300 group-hover:text-caramel-600 dark:group-hover:text-gold-200 transition-colors duration-200">
                    {card.value}
                  </div>
                </div>

                <div className={`w-11 h-11 rounded-2xl bg-gradient-to-br ${card.color} text-white flex items-center justify-center shadow-md group-hover:scale-115 group-hover:rotate-3 transition-all duration-300 ease-out`}>
                  <Icon className="w-5 h-5" />
                </div>
              </div>

              <div className="mt-4 pt-3 border-t border-soft-beige dark:border-chocolate-800 flex justify-between items-center text-[11px] text-chocolate-600/80 dark:text-warm-bg/60">
                <span>{card.subtext}</span>
                <ArrowUpRight className="w-3.5 h-3.5 text-caramel-500 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform duration-200" />
              </div>

              {card.badge && (
                <span className="absolute top-3 right-3 px-2 py-0.5 bg-amber-500 text-white font-mono text-[10px] font-bold rounded-full shadow-xs animate-pulse">
                  {card.badge}
                </span>
              )}
            </div>
          );
        })}
      </div>

      {/* Dashboard Main Split View: Applications & Recent Activity */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Pending Applications Alert Box */}
        <div className="lg:col-span-2 bg-white dark:bg-chocolate-900 border border-chocolate-800/10 dark:border-gold-500/20 rounded-3xl p-6 space-y-5 shadow-sm">
          <div className="flex items-center justify-between border-b border-soft-beige dark:border-chocolate-800 pb-4">
            <div className="flex items-center space-x-3">
              <div className="p-2.5 bg-amber-100 dark:bg-amber-950/80 text-amber-700 dark:text-amber-400 rounded-2xl">
                <FileCheck2 className="w-5 h-5" />
              </div>
              <div>
                <h3 className="font-heading font-bold text-base text-chocolate-900 dark:text-gold-300">
                  Admission Applications Portal
                </h3>
                <p className="text-xs text-chocolate-600/80 dark:text-warm-bg/70">
                  Applications submitted online from parent portal
                </p>
              </div>
            </div>

            <button
              type="button"
              onClick={() => setActiveSection('applications')}
              className="px-3.5 py-1.5 bg-caramel-500/10 text-caramel-700 dark:text-gold-400 font-bold text-xs rounded-xl hover:bg-caramel-500/20 transition-colors"
            >
              View All ({applications.length})
            </button>
          </div>

          <div className="space-y-3">
            {applications.length === 0 ? (
              <p className="text-xs text-center py-6 text-chocolate-600/60 dark:text-warm-bg/50">
                No admission applications recorded yet.
              </p>
            ) : (
              applications.slice(0, 4).map((app) => (
                <div
                  key={app.id}
                  onClick={() => setActiveSection('applications')}
                  className="p-4 rounded-2xl bg-soft-beige/70 dark:bg-chocolate-950/70 border border-chocolate-900/5 dark:border-chocolate-800 flex flex-col sm:flex-row justify-between sm:items-center gap-3 cursor-pointer hover:border-caramel-500/50 hover:bg-white dark:hover:bg-chocolate-800/80 hover:shadow-md hover:translate-x-1 transition-all duration-200 ease-out"
                >
                  <div className="space-y-1">
                    <div className="flex items-center space-x-2">
                      <span className="font-mono font-bold text-xs text-caramel-600 dark:text-gold-400">
                        {app.refNumber}
                      </span>
                      <span className="font-bold text-xs text-chocolate-900 dark:text-warm-bg">
                        {app.studentName}
                      </span>
                      <span className="px-2 py-0.5 bg-chocolate-900/10 dark:bg-chocolate-800 text-[10px] font-mono font-bold rounded-md">
                        {app.gradeApplied}
                      </span>
                    </div>
                    <p className="text-[11px] text-chocolate-600/80 dark:text-warm-bg/70">
                      Parent: {app.parentName} ({app.parentPhone})
                    </p>
                  </div>

                  <div className="flex items-center justify-between sm:justify-end space-x-3">
                    <span
                      className={`px-3 py-1 rounded-full text-[10px] font-bold font-mono ${
                        app.status === 'Approved'
                          ? 'bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300'
                          : app.status === 'Under Review'
                          ? 'bg-blue-100 text-blue-800 dark:bg-blue-950 dark:text-blue-300'
                          : app.status === 'Rejected'
                          ? 'bg-rose-100 text-rose-800 dark:bg-rose-950 dark:text-rose-300'
                          : 'bg-amber-100 text-amber-800 dark:bg-amber-950 dark:text-amber-300'
                      }`}
                    >
                      {app.status}
                    </span>
                    <span className="text-[10px] text-chocolate-500 dark:text-warm-bg/50 font-mono">
                      {app.submissionDate}
                    </span>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>

        {/* Audit Activity Stream Feed */}
        <div className="bg-white dark:bg-chocolate-900 border border-chocolate-800/10 dark:border-gold-500/20 rounded-3xl p-6 space-y-5 shadow-sm">
          <div className="flex items-center justify-between border-b border-soft-beige dark:border-chocolate-800 pb-4">
            <div className="flex items-center space-x-2">
              <Activity className="w-5 h-5 text-caramel-500" />
              <h3 className="font-heading font-bold text-base text-chocolate-900 dark:text-gold-300">
                Audit Trail Log
              </h3>
            </div>
            <button
              onClick={() => setActiveSection('activity-logs')}
              className="text-[11px] font-bold text-caramel-600 dark:text-gold-400 hover:underline cursor-pointer"
            >
              Full Log
            </button>
          </div>

          <div className="space-y-3">
            {activityLogs.slice(0, 5).map((log) => (
              <div
                key={log.id}
                className="p-3.5 bg-soft-beige/70 dark:bg-chocolate-950/70 rounded-2xl border border-chocolate-900/5 dark:border-chocolate-800 text-xs space-y-1 hover:border-gold-500/30 hover:shadow-xs transition-all duration-200 ease-out"
              >
                <div className="flex justify-between items-center text-[11px]">
                  <span className="font-bold text-chocolate-900 dark:text-gold-300">
                    {log.action}
                  </span>
                  <span className="text-[10px] font-mono text-chocolate-500 dark:text-warm-bg/50">
                    {log.timestamp}
                  </span>
                </div>
                <p className="text-[11px] text-chocolate-600 dark:text-warm-bg/70 line-clamp-2">
                  {log.details}
                </p>
                <div className="text-[10px] text-caramel-600 dark:text-gold-400 font-mono">
                  By: {log.user}
                </div>
              </div>
            ))}
          </div>
        </div>

      </div>

    </div>
  );
};

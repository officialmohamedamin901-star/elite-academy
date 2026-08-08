import React from 'react';
import { CmsSectionId } from '../../types';
import {
  LayoutDashboard,
  Home,
  Users,
  GraduationCap,
  BookOpen,
  FileCheck2,
  Users2,
  Image,
  Newspaper,
  Calendar,
  Download,
  Quote,
  Trophy,
  BarChart3,
  Phone,
  FolderOpen,
  Search,
  Settings,
  ShieldCheck,
  Lock,
  DatabaseBackup,
  History,
  Eye,
  LogOut,
  ChevronRight
} from 'lucide-react';
import { useCms } from '../../context/CmsContext';
import { useAuth } from '../../context/AuthContext';

interface CmsSidebarProps {
  activeSection: CmsSectionId;
  setActiveSection: (section: CmsSectionId) => void;
  onReturnToWebsite: () => void;
  isCollapsed?: boolean;
  setIsCollapsed?: (collapsed: boolean) => void;
  isMobileOpen?: boolean;
  setIsMobileOpen?: (open: boolean) => void;
  isOpenMobile?: boolean;
  setIsOpenMobile?: (open: boolean) => void;
}

export const CmsSidebar: React.FC<CmsSidebarProps> = ({
  activeSection,
  setActiveSection,
  onReturnToWebsite,
  isCollapsed = false,
  setIsCollapsed,
  isMobileOpen = false,
  setIsMobileOpen,
  isOpenMobile = false,
  setIsOpenMobile
}) => {
  const { applications, currentAdmin } = useCms();
  const { logout } = useAuth();

  const mobileOpen = isMobileOpen || isOpenMobile;
  const closeMobile = () => {
    if (setIsMobileOpen) setIsMobileOpen(false);
    if (setIsOpenMobile) setIsOpenMobile(false);
  };

  const handleToggleCollapse = () => {
    if (setIsCollapsed) {
      setIsCollapsed(!isCollapsed);
    }
    closeMobile();
  };

  const pendingAppsCount = applications.filter((a) => a.status === 'Pending').length;

  const menuGroups = [
    {
      group: 'Overview',
      items: [
        { id: 'dashboard' as CmsSectionId, label: 'Dashboard', icon: LayoutDashboard, badge: null }
      ]
    },
    {
      group: 'Content & Pages',
      items: [
        { id: 'homepage' as CmsSectionId, label: 'Homepage Editor', icon: Home, badge: null },
        { id: 'leadership' as CmsSectionId, label: 'Leadership', icon: Users, badge: null },
        { id: 'teachers' as CmsSectionId, label: 'Teachers', icon: GraduationCap, badge: null },
        { id: 'programs' as CmsSectionId, label: 'CBC Programs', icon: BookOpen, badge: null },
        { id: 'admissions' as CmsSectionId, label: 'Admissions & Fees', icon: FileCheck2, badge: null },
        {
          id: 'applications' as CmsSectionId,
          label: 'Applications',
          icon: Users2,
          badge: pendingAppsCount > 0 ? `${pendingAppsCount} New` : null,
          badgeColor: 'bg-amber-500 text-white'
        },
        { id: 'gallery' as CmsSectionId, label: 'Gallery', icon: Image, badge: null },
        { id: 'news' as CmsSectionId, label: 'News & Articles', icon: Newspaper, badge: null },
        { id: 'events' as CmsSectionId, label: 'School Events', icon: Calendar, badge: null },
        { id: 'downloads' as CmsSectionId, label: 'Downloads', icon: Download, badge: null },
        { id: 'testimonials' as CmsSectionId, label: 'Testimonials', icon: Quote, badge: null },
        { id: 'achievements' as CmsSectionId, label: 'Achievements', icon: Trophy, badge: null },
        { id: 'statistics' as CmsSectionId, label: 'School Statistics', icon: BarChart3, badge: null },
        { id: 'contact' as CmsSectionId, label: 'Contact Info', icon: Phone, badge: null }
      ]
    },
    {
      group: 'Assets & Optimization',
      items: [
        { id: 'media-library' as CmsSectionId, label: 'Media Library', icon: FolderOpen, badge: null },
        { id: 'seo' as CmsSectionId, label: 'SEO & Metadata', icon: Search, badge: null }
      ]
    },
    {
      group: 'System & Admin',
      items: [
        { id: 'website-settings' as CmsSectionId, label: 'Website Settings', icon: Settings, badge: null },
        { id: 'users' as CmsSectionId, label: 'User Roles', icon: ShieldCheck, badge: null },
        { id: 'security' as CmsSectionId, label: 'Security', icon: Lock, badge: null },
        { id: 'backup' as CmsSectionId, label: 'Backup & Restore', icon: DatabaseBackup, badge: null },
        { id: 'activity-logs' as CmsSectionId, label: 'Activity Logs', icon: History, badge: null }
      ]
    }
  ];

  return (
    <>
      {/* Mobile Backdrop */}
      {mobileOpen && (
        <div
          onClick={closeMobile}
          className="fixed inset-0 bg-black/60 backdrop-blur-xs z-40 lg:hidden"
        />
      )}

      {/* Main Sidebar Rail */}
      <aside
        className={`fixed top-0 bottom-0 left-0 z-50 w-72 bg-chocolate-950 text-warm-bg border-r border-chocolate-800/80 flex flex-col justify-between transition-transform duration-300 ease-in-out ${
          isCollapsed ? 'lg:-translate-x-full' : 'lg:translate-x-0'
        } ${
          mobileOpen ? 'translate-x-0 shadow-2xl' : '-translate-x-full'
        }`}
      >
        {/* Header Branding */}
        <div className="p-5 border-b border-chocolate-800/80 space-y-3 shrink-0">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 rounded-2xl bg-gradient-to-tr from-caramel-500 to-gold-400 text-chocolate-950 flex items-center justify-center font-heading font-black text-lg shadow-md border border-gold-300/40">
                EIA
              </div>
              <div>
                <h1 className="font-heading font-bold text-sm text-gold-300 leading-tight">
                  Elite CMS Portal
                </h1>
                <p className="text-[11px] text-warm-bg/60 font-mono">
                  Material 3 Admin v2.6
                </p>
              </div>
            </div>

            <div className="flex items-center space-x-1.5">
              <button
                type="button"
                onClick={handleToggleCollapse}
                title="Hide / Pull Out Sidebar"
                className="p-2 text-warm-bg/70 hover:text-gold-300 bg-chocolate-900 hover:bg-chocolate-800 rounded-xl border border-gold-500/20 transition-colors cursor-pointer"
              >
                <LogOut className="w-4 h-4 rotate-180 text-caramel-400" />
              </button>
              <button
                type="button"
                onClick={onReturnToWebsite}
                title="Return to Public Website"
                className="p-2 text-gold-400 hover:text-warm-bg bg-chocolate-900 hover:bg-chocolate-800 rounded-xl border border-gold-500/20 transition-colors cursor-pointer"
              >
                <Eye className="w-4 h-4" />
              </button>
            </div>
          </div>

          <div className="p-2.5 bg-chocolate-900/90 rounded-2xl border border-gold-500/20 flex items-center space-x-2 text-[11px]">
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></span>
            <span className="text-warm-bg/85 font-medium">Live Website Sync Active</span>
          </div>
        </div>

        {/* Navigation Items (Scrollable) */}
        <div className="flex-1 overflow-y-auto p-3 space-y-6 custom-scrollbar">
          {menuGroups.map((group, gIdx) => (
            <div key={gIdx} className="space-y-1">
              <div className="px-3 text-[10px] font-bold text-caramel-400/90 uppercase tracking-widest font-mono">
                {group.group}
              </div>

              <div className="space-y-0.5">
                {group.items.map((item) => {
                  const Icon = item.icon;
                  const isActive = activeSection === item.id;

                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => {
                        setActiveSection(item.id);
                        closeMobile();
                      }}
                      className={`w-full flex items-center justify-between px-3.5 py-2.5 rounded-2xl text-xs font-semibold transition-all duration-200 ease-out cursor-pointer group relative ${
                        isActive
                          ? 'bg-gradient-to-r from-caramel-500 via-caramel-600 to-caramel-500 text-white shadow-md border border-gold-400/40 scale-[1.01]'
                          : 'text-warm-bg/80 hover:text-gold-200 hover:bg-chocolate-900/90 hover:border-gold-500/20 hover:shadow-xs border border-transparent'
                      }`}
                    >
                      <div className="flex items-center space-x-3 transition-transform duration-200 group-hover:translate-x-1">
                        <Icon
                          className={`w-4 h-4 shrink-0 transition-all duration-200 group-hover:scale-115 group-hover:rotate-3 ${
                            isActive ? 'text-gold-200 drop-shadow-xs' : 'text-caramel-400 group-hover:text-gold-300'
                          }`}
                        />
                        <span className="truncate">{item.label}</span>
                      </div>

                      <div className="flex items-center space-x-1.5 shrink-0">
                        {item.badge && (
                          <span
                            className={`px-2 py-0.5 text-[10px] font-mono font-bold rounded-full transition-transform duration-200 group-hover:scale-105 ${
                              item.badgeColor || 'bg-gold-500/20 text-gold-300'
                            }`}
                          >
                            {item.badge}
                          </span>
                        )}
                        <ChevronRight
                          className={`w-3.5 h-3.5 transition-all duration-200 ${
                            isActive
                              ? 'text-gold-300 opacity-100 translate-x-0'
                              : 'text-warm-bg/40 opacity-0 group-hover:opacity-100 group-hover:translate-x-0.5'
                          }`}
                        />
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>
          ))}
        </div>

        {/* Footer Admin Profile */}
        <div className="p-4 border-t border-chocolate-800/80 bg-chocolate-900/60 shrink-0 space-y-3">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <img
                src={currentAdmin.avatar}
                alt={currentAdmin.name}
                className="w-9 h-9 rounded-xl object-cover border border-gold-400/40 shadow-xs"
              />
              <div className="overflow-hidden">
                <div className="font-bold text-xs text-warm-bg truncate">
                  {currentAdmin.name}
                </div>
                <div className="text-[10px] text-caramel-400 font-mono truncate">
                  {currentAdmin.role}
                </div>
              </div>
            </div>

            <button
              type="button"
              onClick={logout}
              className="p-2 text-rose-400/80 hover:text-rose-300 hover:bg-rose-950/40 rounded-xl transition-colors cursor-pointer"
              title="Lock CMS (Sign Out)"
            >
              <LogOut className="w-4 h-4" />
            </button>
          </div>

          <button
            type="button"
            onClick={onReturnToWebsite}
            className="w-full py-2 bg-gradient-to-r from-chocolate-800 to-chocolate-900 hover:from-chocolate-700 hover:to-chocolate-800 text-gold-300 font-bold text-xs rounded-xl border border-gold-500/30 flex items-center justify-center space-x-2 transition-all cursor-pointer"
          >
            <Eye className="w-3.5 h-3.5 text-caramel-400" />
            <span>View Live School Website</span>
          </button>
        </div>
      </aside>
    </>
  );
};

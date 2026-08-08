import React, { useState } from 'react';
import { CmsSectionId } from '../../types';
import {
  Menu,
  Search,
  Bell,
  Sun,
  Moon,
  ExternalLink,
  CheckCircle2,
  Sparkles,
  ShieldCheck,
  Settings,
  LogOut,
  X
} from 'lucide-react';
import { useCms } from '../../context/CmsContext';
import { useAuth } from '../../context/AuthContext';

interface CmsTopBarProps {
  activeSection: CmsSectionId;
  setActiveSection?: (section: CmsSectionId) => void;
  onOpenMobileMenu: () => void;
  onToggleSidebar?: () => void;
  isSidebarCollapsed?: boolean;
  onReturnToWebsite: () => void;
  onOpenPreviewModal: () => void;
  isDarkMode?: boolean;
  toggleDarkMode?: () => void;
  globalSearchQuery?: string;
  setGlobalSearchQuery?: (query: string) => void;
}

export const CmsTopBar: React.FC<CmsTopBarProps> = ({
  activeSection,
  setActiveSection,
  onOpenMobileMenu,
  onToggleSidebar,
  isSidebarCollapsed = false,
  onReturnToWebsite,
  onOpenPreviewModal,
  isDarkMode = false,
  toggleDarkMode,
  globalSearchQuery = '',
  setGlobalSearchQuery
}) => {
  const { currentAdmin, activityLogs, applications } = useCms();
  const { logout } = useAuth();

  const [showNotifications, setShowNotifications] = useState(false);
  const [showProfileMenu, setShowProfileMenu] = useState(false);

  const pendingApps = applications.filter((a) => a.status === 'Pending');

  const formatSectionTitle = (sec: CmsSectionId) => {
    return sec
      .split('-')
      .map((w) => w.charAt(0).toUpperCase() + w.slice(1))
      .join(' ');
  };

  return (
    <header className="sticky top-0 z-30 bg-white/95 dark:bg-chocolate-900/95 border-b border-chocolate-800/10 dark:border-gold-500/20 backdrop-blur-md px-4 sm:px-6 py-3.5 flex items-center justify-between gap-4">
      
      {/* Left Title & Sidebar Toggle */}
      <div className="flex items-center space-x-3">
        <button
          type="button"
          onClick={onToggleSidebar || onOpenMobileMenu}
          className="p-2.5 text-chocolate-800 dark:text-warm-bg bg-soft-beige dark:bg-chocolate-950 hover:bg-caramel-100 dark:hover:bg-chocolate-800 rounded-xl border border-chocolate-900/10 dark:border-chocolate-800 transition-colors cursor-pointer flex items-center space-x-1.5"
          title={isSidebarCollapsed ? "Pull Out / Show Sidebar" : "Hide Sidebar"}
        >
          <Menu className="w-5 h-5 text-caramel-500" />
          <span className="hidden md:inline text-xs font-bold text-chocolate-900 dark:text-gold-300">
            {isSidebarCollapsed ? "Show Sidebar" : "Hide Sidebar"}
          </span>
        </button>

        <div>
          <div className="flex items-center space-x-2">
            <h2 className="font-heading font-extrabold text-lg sm:text-xl text-chocolate-900 dark:text-gold-300">
              {formatSectionTitle(activeSection)}
            </h2>
            <span className="hidden sm:inline-block px-2.5 py-0.5 bg-caramel-100 dark:bg-chocolate-950 text-caramel-700 dark:text-gold-400 font-mono text-[11px] font-bold rounded-full border border-gold-500/20">
              CMS Module
            </span>
          </div>
          <p className="hidden md:block text-[11px] text-chocolate-600/80 dark:text-warm-bg/70 mt-0.5">
            Manage and edit content across Elite Integrated Academy public portal.
          </p>
        </div>
      </div>

      {/* Center Search Input */}
      {setGlobalSearchQuery && (
        <div className="hidden sm:flex items-center flex-1 max-w-xs md:max-w-md mx-4">
          <div className="relative w-full">
            <Search className="w-4 h-4 text-chocolate-600 dark:text-warm-bg/60 absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={globalSearchQuery}
              onChange={(e) => setGlobalSearchQuery(e.target.value)}
              placeholder="Search news, leaders, applications, documents..."
              className="w-full pl-10 pr-8 py-2 bg-soft-beige dark:bg-chocolate-950 border border-chocolate-900/10 dark:border-chocolate-800 rounded-2xl text-xs font-semibold text-chocolate-900 dark:text-warm-bg focus:outline-none focus:ring-2 focus:ring-caramel-500"
            />
            {globalSearchQuery && (
              <button
                onClick={() => setGlobalSearchQuery('')}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-chocolate-500 hover:text-chocolate-800 dark:text-warm-bg/60"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            )}
          </div>
        </div>
      )}

      {/* Right Controls Bar */}
      <div className="flex items-center space-x-2 sm:space-x-3 shrink-0">
        
        {/* Saved Indicator Badge */}
        <div className="hidden lg:flex items-center space-x-1.5 px-3 py-1.5 bg-emerald-50 dark:bg-emerald-950/60 text-emerald-700 dark:text-emerald-400 border border-emerald-500/20 rounded-xl text-[11px] font-bold">
          <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500" />
          <span>Auto-Saved</span>
        </div>

        {/* Live Preview Trigger Button */}
        <button
          type="button"
          onClick={onOpenPreviewModal}
          className="px-3 py-2 bg-gradient-to-r from-caramel-500 to-caramel-600 hover:from-caramel-600 hover:to-caramel-700 text-white rounded-xl text-xs font-bold shadow-md border border-gold-400/30 flex items-center space-x-1.5 transition-all cursor-pointer"
        >
          <Sparkles className="w-3.5 h-3.5 text-gold-200" />
          <span className="hidden sm:inline">Live Preview</span>
        </button>

        {/* Dark Mode Toggle */}
        {toggleDarkMode && (
          <button
            type="button"
            onClick={toggleDarkMode}
            className="p-2.5 bg-soft-beige dark:bg-chocolate-950 text-chocolate-800 dark:text-warm-bg hover:bg-caramel-100 dark:hover:bg-chocolate-800 rounded-xl border border-chocolate-900/10 dark:border-chocolate-800 transition-colors cursor-pointer"
            title={isDarkMode ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
          >
            {isDarkMode ? <Sun className="w-4 h-4 text-gold-400" /> : <Moon className="w-4 h-4 text-chocolate-700" />}
          </button>
        )}

        {/* Notifications Popover Toggle */}
        <div className="relative">
          <button
            type="button"
            onClick={() => {
              setShowNotifications(!showNotifications);
              setShowProfileMenu(false);
            }}
            className="p-2.5 bg-soft-beige dark:bg-chocolate-950 text-chocolate-800 dark:text-warm-bg hover:bg-caramel-100 dark:hover:bg-chocolate-800 rounded-xl border border-chocolate-900/10 dark:border-chocolate-800 transition-colors cursor-pointer relative"
          >
            <Bell className="w-4 h-4" />
            {pendingApps.length > 0 && (
              <span className="absolute -top-1 -right-1 w-4 h-4 rounded-full bg-amber-500 text-white text-[9px] font-bold flex items-center justify-center animate-bounce">
                {pendingApps.length}
              </span>
            )}
          </button>

          {/* Notifications Dropdown */}
          {showNotifications && (
            <div className="absolute right-0 mt-2 w-80 bg-white dark:bg-chocolate-950 border border-chocolate-900/10 dark:border-gold-500/30 rounded-2xl shadow-2xl p-4 space-y-3 z-50">
              <div className="flex justify-between items-center border-b border-soft-beige dark:border-chocolate-800 pb-2">
                <span className="font-heading font-bold text-xs text-chocolate-900 dark:text-gold-300">
                  Notifications & Alerts
                </span>
                <span className="text-[10px] text-caramel-600 dark:text-gold-400 font-mono">
                  {activityLogs.length} Events
                </span>
              </div>

              <div className="space-y-2 max-h-64 overflow-y-auto custom-scrollbar">
                {pendingApps.length > 0 && (
                  <div
                    onClick={() => {
                      if (setActiveSection) setActiveSection('applications');
                      setShowNotifications(false);
                    }}
                    className="p-2.5 bg-amber-50 dark:bg-amber-950/60 rounded-xl border border-amber-500/20 cursor-pointer hover:bg-amber-100 transition-colors space-y-1"
                  >
                    <div className="text-xs font-bold text-amber-800 dark:text-amber-300 flex justify-between">
                      <span>New Online Applications!</span>
                      <span className="text-[10px] uppercase font-mono bg-amber-200 dark:bg-amber-900 px-1.5 py-0.5 rounded">
                        Action Required
                      </span>
                    </div>
                    <p className="text-[11px] text-amber-700/80 dark:text-amber-200/80">
                      {pendingApps.length} parent application(s) awaiting review in Admissions module.
                    </p>
                  </div>
                )}

                {activityLogs.slice(0, 4).map((log) => (
                  <div
                    key={log.id}
                    className="p-2 rounded-xl bg-soft-beige/70 dark:bg-chocolate-900/70 border border-chocolate-900/5 dark:border-chocolate-800 text-xs space-y-0.5"
                  >
                    <div className="flex justify-between text-[11px] font-bold text-chocolate-900 dark:text-warm-bg">
                      <span>{log.action}</span>
                      <span className="text-[10px] font-mono opacity-60">{log.timestamp}</span>
                    </div>
                    <p className="text-[10px] text-chocolate-600 dark:text-warm-bg/70 line-clamp-1">
                      {log.details}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Admin Profile Dropdown Toggle */}
        <div className="relative">
          <button
            type="button"
            onClick={() => {
              setShowProfileMenu(!showProfileMenu);
              setShowNotifications(false);
            }}
            className="flex items-center space-x-2 p-1.5 bg-soft-beige dark:bg-chocolate-950 border border-chocolate-900/10 dark:border-chocolate-800 rounded-2xl cursor-pointer hover:bg-caramel-100 dark:hover:bg-chocolate-800 transition-colors"
          >
            <img
              src={currentAdmin.avatar}
              alt={currentAdmin.name}
              className="w-8 h-8 rounded-xl object-cover border border-gold-400/30"
            />
            <span className="hidden xl:inline-block font-bold text-xs text-chocolate-900 dark:text-warm-bg max-w-[100px] truncate">
              {currentAdmin.name.split(' ')[0]}
            </span>
          </button>

          {/* Profile Menu Dropdown */}
          {showProfileMenu && (
            <div className="absolute right-0 mt-2 w-56 bg-white dark:bg-chocolate-950 border border-chocolate-900/10 dark:border-gold-500/30 rounded-2xl shadow-2xl p-3 space-y-2 z-50">
              <div className="p-2 border-b border-soft-beige dark:border-chocolate-800">
                <div className="font-bold text-xs text-chocolate-900 dark:text-gold-300">
                  {currentAdmin.name}
                </div>
                <div className="text-[10px] text-caramel-600 dark:text-gold-400 font-mono">
                  {currentAdmin.role}
                </div>
              </div>

              <div className="space-y-0.5 text-xs">
                {setActiveSection && (
                  <>
                    <button
                      type="button"
                      onClick={() => {
                        setActiveSection('users');
                        setShowProfileMenu(false);
                      }}
                      className="w-full text-left px-3 py-2 rounded-xl hover:bg-soft-beige dark:hover:bg-chocolate-800 text-chocolate-900 dark:text-warm-bg flex items-center space-x-2 cursor-pointer"
                    >
                      <ShieldCheck className="w-3.5 h-3.5 text-caramel-500" />
                      <span>Account & Roles</span>
                    </button>

                    <button
                      type="button"
                      onClick={() => {
                        setActiveSection('website-settings');
                        setShowProfileMenu(false);
                      }}
                      className="w-full text-left px-3 py-2 rounded-xl hover:bg-soft-beige dark:hover:bg-chocolate-800 text-chocolate-900 dark:text-warm-bg flex items-center space-x-2 cursor-pointer"
                    >
                      <Settings className="w-3.5 h-3.5 text-caramel-500" />
                      <span>Website Settings</span>
                    </button>
                  </>
                )}

                <button
                  type="button"
                  onClick={() => {
                    onReturnToWebsite();
                    setShowProfileMenu(false);
                  }}
                  className="w-full text-left px-3 py-2 rounded-xl hover:bg-soft-beige dark:hover:bg-chocolate-800 text-chocolate-900 dark:text-warm-bg flex items-center space-x-2 cursor-pointer text-caramel-600 dark:text-gold-400 font-semibold"
                >
                  <ExternalLink className="w-3.5 h-3.5" />
                  <span>Public School Website</span>
                </button>

                <button
                  type="button"
                  onClick={() => {
                    logout();
                    setShowProfileMenu(false);
                  }}
                  className="w-full text-left px-3 py-2 rounded-xl hover:bg-rose-50 dark:hover:bg-rose-950/40 text-rose-600 dark:text-rose-400 flex items-center space-x-2 cursor-pointer font-semibold border-t border-soft-beige dark:border-chocolate-800 mt-1 pt-2"
                >
                  <LogOut className="w-3.5 h-3.5" />
                  <span>Lock CMS (Sign Out)</span>
                </button>
              </div>
            </div>
          )}
        </div>

      </div>

    </header>
  );
};

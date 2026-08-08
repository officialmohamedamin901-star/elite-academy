import React, { useState } from 'react';
import { CmsSectionId } from '../../types';
import { CmsSidebar } from '../../components/cms/CmsSidebar';
import { CmsTopBar } from '../../components/cms/CmsTopBar';
import { LivePreviewModal } from '../../components/cms/LivePreviewModal';

// CMS Views
import { CmsDashboard } from './CmsDashboard';
import { CmsHomepage } from './CmsHomepage';
import { CmsLeadership } from './CmsLeadership';
import { CmsTeachers } from './CmsTeachers';
import { CmsPrograms } from './CmsPrograms';
import { CmsAdmissionsApplications } from './CmsAdmissionsApplications';
import { CmsGalleryMedia } from './CmsGalleryMedia';
import { CmsNewsEvents } from './CmsNewsEvents';
import { CmsDownloads } from './CmsDownloads';
import { CmsTestimonialsStats } from './CmsTestimonialsStats';
import { CmsContactSeoSettings } from './CmsContactSeoSettings';
import { CmsSeoSettings } from './CmsSeoSettings';

interface CmsLayoutProps {
  onReturnToWebsite: () => void;
}

export const CmsLayout: React.FC<CmsLayoutProps> = ({ onReturnToWebsite }) => {
  const [activeSection, setActiveSection] = useState<CmsSectionId>('dashboard');
  const [isSidebarCollapsed, setIsSidebarCollapsed] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isPreviewOpen, setIsPreviewOpen] = useState(false);

  // Render current view according to activeSection state
  const renderActiveView = () => {
    switch (activeSection) {
      case 'dashboard':
        return (
          <CmsDashboard
            setActiveSection={setActiveSection}
            onOpenPreviewModal={() => setIsPreviewOpen(true)}
          />
        );
      case 'homepage':
        return <CmsHomepage />;
      case 'leadership':
        return <CmsLeadership />;
      case 'teachers':
        return <CmsTeachers />;
      case 'programs':
        return <CmsPrograms />;
      case 'admissions':
        return <CmsAdmissionsApplications initialTab="admissions" />;
      case 'applications':
        return <CmsAdmissionsApplications initialTab="applications" />;
      case 'gallery':
      case 'media-library':
        return <CmsGalleryMedia />;
      case 'news':
      case 'events':
        return <CmsNewsEvents />;
      case 'downloads':
        return <CmsDownloads />;
      case 'testimonials':
      case 'achievements':
        return <CmsTestimonialsStats />;
      case 'seo':
      case 'seo-settings':
        return <CmsSeoSettings />;
      case 'contact':
      case 'contact-info':
      case 'website-settings':
      case 'users':
      case 'security':
      case 'backups':
      case 'activity-logs':
        return <CmsContactSeoSettings />;
      default:
        return (
          <CmsDashboard
            setActiveSection={setActiveSection}
            onOpenPreviewModal={() => setIsPreviewOpen(true)}
          />
        );
    }
  };

  return (
    <div className="min-h-screen bg-soft-beige dark:bg-chocolate-950 text-chocolate-900 dark:text-warm-bg flex overflow-hidden font-sans relative">
      
      {/* Material 3 Sidebar Navigation Rail */}
      <CmsSidebar
        activeSection={activeSection}
        setActiveSection={setActiveSection}
        isCollapsed={isSidebarCollapsed}
        setIsCollapsed={setIsSidebarCollapsed}
        isMobileOpen={isMobileMenuOpen}
        setIsMobileOpen={setIsMobileMenuOpen}
        onReturnToWebsite={onReturnToWebsite}
      />

      {/* Main Admin Working Canvas */}
      <div
        className={`flex-1 flex flex-col min-w-0 overflow-hidden transition-all duration-300 ease-in-out ${
          isSidebarCollapsed ? 'lg:pl-0' : 'lg:pl-72'
        }`}
      >
        
        {/* Top Bar Navigation */}
        <CmsTopBar
          activeSection={activeSection}
          isSidebarCollapsed={isSidebarCollapsed}
          onToggleSidebar={() => {
            if (window.innerWidth < 1024) {
              setIsMobileMenuOpen(!isMobileMenuOpen);
            } else {
              setIsSidebarCollapsed(!isSidebarCollapsed);
            }
          }}
          onOpenMobileMenu={() => setIsMobileMenuOpen(true)}
          onOpenPreviewModal={() => setIsPreviewOpen(true)}
          onReturnToWebsite={onReturnToWebsite}
        />

        {/* Dynamic Content View Container */}
        <main className="flex-1 overflow-y-auto p-4 sm:p-6 lg:p-8 custom-scrollbar">
          <div className="max-w-7xl mx-auto">
            {renderActiveView()}
          </div>
        </main>

      </div>

      {/* Live Website Preview Modal */}
      <LivePreviewModal
        isOpen={isPreviewOpen}
        onClose={() => setIsPreviewOpen(false)}
        onReturnToWebsite={onReturnToWebsite}
      />

    </div>
  );
};

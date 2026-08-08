import React, { useState, useEffect } from 'react';
import { PageId, LeaderProfile, GalleryItem } from './types';
import { LEADERSHIP_PROFILES } from './data/schoolData';

// Context Providers
import { CmsProvider } from './context/CmsContext';
import { ToastProvider } from './context/ToastContext';
import { AuthProvider } from './context/AuthContext';

// Components
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { SearchModal } from './components/SearchModal';
import { EnrollmentModal } from './components/EnrollmentModal';
import { LeadershipModal } from './components/LeadershipModal';
import { Lightbox } from './components/Lightbox';
import { WhatsAppButton } from './components/WhatsAppButton';

import { PageSkeleton } from './components/PageSkeleton';

// Page Views
import { HomeView } from './views/HomeView';
import { AboutView } from './views/AboutView';
import { AcademicsView } from './views/AcademicsView';
import { AdmissionsView } from './views/AdmissionsView';
import { LeadershipView } from './views/LeadershipView';
import { GalleryView } from './views/GalleryView';
import { StudentLifeView } from './views/StudentLifeView';
import { NewsEventsView } from './views/NewsEventsView';
import { DownloadsView } from './views/DownloadsView';
import { ContactView } from './views/ContactView';
import { NotFoundView } from './views/NotFoundView';

// CMS Protected Route
import { ProtectedRoute } from './components/cms/ProtectedRoute';

function MainAppContent() {
  const [activePage, setActivePage] = useState<PageId>('home');
  const [isPageLoading, setIsPageLoading] = useState<boolean>(false);
  const [isDarkMode, setIsDarkMode] = useState<boolean>(() => {
    return localStorage.getItem('eia_theme') === 'dark';
  });

  // Page change transition with scroll-to-top & skeleton loading
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' });
    if (activePage !== 'cms') {
      setIsPageLoading(true);
      const timer = setTimeout(() => {
        setIsPageLoading(false);
      }, 200);
      return () => clearTimeout(timer);
    } else {
      setIsPageLoading(false);
    }
  }, [activePage]);

  // Modal States
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [isEnrollmentOpen, setIsEnrollmentOpen] = useState(false);
  const [selectedLeaderId, setSelectedLeaderId] = useState<string | null>(null);
  const [lightboxItem, setLightboxItem] = useState<GalleryItem | null>(null);

  // Sync Dark Mode class on html/body element
  useEffect(() => {
    const root = document.documentElement;
    if (isDarkMode) {
      root.classList.add('dark');
      localStorage.setItem('eia_theme', 'dark');
    } else {
      root.classList.remove('dark');
      localStorage.setItem('eia_theme', 'light');
    }
  }, [isDarkMode]);

  // Keyboard Shortcuts: Cmd+D for Dark Mode
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key === 'd') {
        e.preventDefault();
        setIsDarkMode((prev) => !prev);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  const activeLeader = selectedLeaderId
    ? LEADERSHIP_PROFILES.find((l) => l.id === selectedLeaderId) || null
    : null;

  // Render CMS full-screen when activePage === 'cms'
  if (activePage === 'cms') {
    return <ProtectedRoute onReturnToWebsite={() => setActivePage('home')} />;
  }

  return (
    <div className="min-h-screen bg-warm-bg dark:bg-chocolate-950 text-dark-brown dark:text-warm-bg transition-colors duration-300 flex flex-col font-body selection:bg-caramel-500 selection:text-white">
      
      {/* Navigation */}
      <Navbar
        activePage={activePage}
        setActivePage={setActivePage}
        isDarkMode={isDarkMode}
        setIsDarkMode={setIsDarkMode}
        onOpenEnrollment={() => setIsEnrollmentOpen(true)}
        onOpenSearch={() => setIsSearchOpen(true)}
      />

      {/* Main Content Area */}
      <main className="flex-1">
        {isPageLoading ? (
          <PageSkeleton />
        ) : (
          <>
            {activePage === 'home' && (
              <HomeView
                setActivePage={setActivePage}
                onOpenEnrollment={() => setIsEnrollmentOpen(true)}
                onSelectLeader={(id) => setSelectedLeaderId(id)}
                onOpenLightbox={(item) => setLightboxItem(item)}
              />
            )}

            {activePage === 'about' && (
              <AboutView
                setActivePage={setActivePage}
                onOpenEnrollment={() => setIsEnrollmentOpen(true)}
              />
            )}

            {activePage === 'academics' && (
              <AcademicsView
                setActivePage={setActivePage}
                onOpenEnrollment={() => setIsEnrollmentOpen(true)}
              />
            )}

            {activePage === 'admissions' && (
              <AdmissionsView
                setActivePage={setActivePage}
                onOpenEnrollment={() => setIsEnrollmentOpen(true)}
              />
            )}

            {activePage === 'leadership' && (
              <LeadershipView
                setActivePage={setActivePage}
                onSelectLeader={(id) => setSelectedLeaderId(id)}
              />
            )}

            {activePage === 'gallery' && (
              <GalleryView
                setActivePage={setActivePage}
                onOpenLightbox={(item) => setLightboxItem(item)}
              />
            )}

            {activePage === 'student-life' && (
              <StudentLifeView
                setActivePage={setActivePage}
                onOpenEnrollment={() => setIsEnrollmentOpen(true)}
              />
            )}

            {activePage === 'news' && (
              <NewsEventsView setActivePage={setActivePage} />
            )}

            {activePage === 'downloads' && (
              <DownloadsView setActivePage={setActivePage} />
            )}

            {activePage === 'contact' && (
              <ContactView setActivePage={setActivePage} />
            )}

            {activePage === 'not-found' && (
              <NotFoundView setActivePage={setActivePage} />
            )}
          </>
        )}
      </main>

      {/* Footer */}
      <Footer
        setActivePage={setActivePage}
        onOpenEnrollment={() => setIsEnrollmentOpen(true)}
      />

      {/* Floating Action WhatsApp Contact */}
      <WhatsAppButton />

      {/* Modals & Overlays */}
      <SearchModal
        isOpen={isSearchOpen}
        onClose={() => setIsSearchOpen(false)}
        setActivePage={setActivePage}
        onSelectLeader={(id) => setSelectedLeaderId(id)}
      />

      <EnrollmentModal
        isOpen={isEnrollmentOpen}
        onClose={() => setIsEnrollmentOpen(false)}
      />

      <LeadershipModal
        leader={activeLeader}
        onClose={() => setSelectedLeaderId(null)}
      />

      <Lightbox
        item={lightboxItem}
        onClose={() => setLightboxItem(null)}
      />

    </div>
  );
}

export default function App() {
  return (
    <ToastProvider>
      <AuthProvider>
        <CmsProvider>
          <MainAppContent />
        </CmsProvider>
      </AuthProvider>
    </ToastProvider>
  );
}

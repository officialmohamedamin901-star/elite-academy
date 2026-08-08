import React, { useState, useEffect } from 'react';
import { PageId } from '../types';
import { SCHOOL_INFO } from '../data/schoolData';
import {
  GraduationCap,
  Menu,
  X,
  Search,
  Sun,
  Moon,
  Phone,
  UserPlus,
  BookOpen,
  ChevronDown,
  ShieldCheck
} from 'lucide-react';

interface NavbarProps {
  activePage: PageId;
  setActivePage: (page: PageId) => void;
  isDarkMode: boolean;
  setIsDarkMode: React.Dispatch<React.SetStateAction<boolean>>;
  onOpenEnrollment: () => void;
  onOpenSearch: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  activePage,
  setActivePage,
  isDarkMode,
  setIsDarkMode,
  onOpenEnrollment,
  onOpenSearch
}) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [academicsDropdown, setAcademicsDropdown] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navItems: { id: PageId; label: string }[] = [
    { id: 'home', label: 'Home' },
    { id: 'about', label: 'About Us' },
    { id: 'academics', label: 'Academics' },
    { id: 'admissions', label: 'Admissions' },
    { id: 'leadership', label: 'Leadership' },
    { id: 'gallery', label: 'Gallery' },
    { id: 'student-life', label: 'Student Life' },
    { id: 'news', label: 'News & Events' },
    { id: 'downloads', label: 'Downloads' },
    { id: 'contact', label: 'Contact' }
  ];

  const handleNavClick = (pageId: PageId) => {
    setActivePage(pageId);
    setMobileMenuOpen(false);
    setAcademicsDropdown(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <>
      {/* Top Announcement Bar */}
      <div className="bg-chocolate-900 text-gold-300 text-xs py-2 px-4 border-b border-chocolate-800 hidden sm:block">
        <div className="max-w-7xl mx-auto flex justify-between items-center">
          <div className="flex items-center space-x-6">
            <span className="flex items-center space-x-1.5 font-medium">
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></span>
              <span>Term III 2026 Admissions Open for PP1 - Grade 8</span>
            </span>
            <span className="text-chocolate-600">|</span>
            <span className="text-warm-bg/80">Wajir Town, Kenya</span>
          </div>
          <div className="flex items-center space-x-5">
            <button
              onClick={() => handleNavClick('cms')}
              className="flex items-center space-x-1.5 font-bold text-gold-400 hover:text-white transition-colors cursor-pointer bg-chocolate-800/80 px-2.5 py-1 rounded-lg border border-gold-500/20"
            >
              <ShieldCheck className="w-3.5 h-3.5 text-caramel-400" />
              <span>Admin CMS Portal</span>
            </button>
            <span className="text-chocolate-600">|</span>
            <a href={`tel:${SCHOOL_INFO.phonePrimary}`} className="flex items-center space-x-1 hover:text-white transition-colors">
              <Phone className="w-3.5 h-3.5" />
              <span>{SCHOOL_INFO.phonePrimary}</span>
            </a>
            <span className="text-chocolate-600">|</span>
            <button
              onClick={onOpenSearch}
              className="flex items-center space-x-1 hover:text-white transition-colors cursor-pointer"
            >
              <Search className="w-3.5 h-3.5" />
              <span>Search (⌘K)</span>
            </button>
          </div>
        </div>
      </div>

      {/* Main Sticky Navigation */}
      <header
        className={`sticky top-0 z-40 transition-all duration-300 ${
          isScrolled
            ? 'glass-nav shadow-lg border-b border-chocolate-900/10 dark:border-white/10 py-3'
            : 'bg-warm-bg/95 dark:bg-chocolate-950/95 py-4 border-b border-soft-beige dark:border-chocolate-900'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between">
            {/* School Crest / Brand Logo */}
            <button
              onClick={() => handleNavClick('home')}
              className="flex items-center space-x-3 group text-left cursor-pointer"
            >
              <div className="w-11 h-11 rounded-xl bg-chocolate-800 text-gold-400 flex items-center justify-center shadow-md group-hover:scale-105 transition-transform duration-200 border border-gold-500/30">
                <GraduationCap className="w-6 h-6 text-gold-400" />
              </div>
              <div>
                <div className="font-heading font-bold text-lg sm:text-xl text-chocolate-900 dark:text-gold-300 leading-none tracking-tight">
                  Elite Integrated
                </div>
                <div className="text-xs font-semibold text-caramel-600 dark:text-caramel-400 tracking-wider uppercase mt-0.5">
                  Academy • Wajir
                </div>
              </div>
            </button>

            {/* Desktop Navigation Links */}
            <nav className="hidden xl:flex items-center space-x-1">
              {navItems.map((item) => {
                const isActive = activePage === item.id;
                return (
                  <button
                    key={item.id}
                    onClick={() => handleNavClick(item.id)}
                    className={`px-3 py-2 rounded-lg text-sm font-medium transition-all duration-150 cursor-pointer ${
                      isActive
                        ? 'bg-chocolate-800 text-gold-400 font-semibold shadow-sm'
                        : 'text-dark-brown/80 dark:text-warm-bg/80 hover:bg-soft-beige dark:hover:bg-chocolate-800/50 hover:text-chocolate-900 dark:hover:text-gold-300'
                    }`}
                  >
                    {item.label}
                  </button>
                );
              })}
            </nav>

            {/* Action Buttons & Controls */}
            <div className="hidden lg:flex items-center space-x-3">
              {/* Quick Search */}
              <button
                onClick={onOpenSearch}
                className="p-2.5 rounded-xl text-dark-brown/70 dark:text-warm-bg/70 hover:bg-soft-beige dark:hover:bg-chocolate-800/60 transition-colors cursor-pointer"
                title="Search Website"
              >
                <Search className="w-5 h-5" />
              </button>

              {/* Theme Toggle */}
              <button
                onClick={() => setIsDarkMode(!isDarkMode)}
                className="p-2.5 rounded-xl text-dark-brown/70 dark:text-warm-bg/70 hover:bg-soft-beige dark:hover:bg-chocolate-800/60 transition-colors cursor-pointer"
                title={isDarkMode ? 'Switch to Light Theme' : 'Switch to Dark Theme'}
              >
                {isDarkMode ? <Sun className="w-5 h-5 text-gold-400" /> : <Moon className="w-5 h-5 text-chocolate-800" />}
              </button>

              {/* Enrollment CTA */}
              <button
                onClick={onOpenEnrollment}
                className="inline-flex items-center space-x-2 bg-gradient-to-r from-caramel-500 to-caramel-600 hover:from-caramel-600 hover:to-caramel-700 text-white font-heading font-bold text-xs uppercase tracking-wider px-5 py-2.5 rounded-xl shadow-md border border-gold-400/30 transition-all duration-200 cursor-pointer group"
              >
                <UserPlus className="w-4 h-4 text-gold-200" />
                <span>Enroll Now</span>
              </button>
            </div>

            {/* Mobile Controls */}
            <div className="flex xl:hidden items-center space-x-2">
              <button
                onClick={() => handleNavClick('cms')}
                className="p-2 text-gold-400 bg-chocolate-800 hover:bg-chocolate-700 rounded-lg border border-gold-500/30 flex items-center space-x-1 cursor-pointer text-xs font-bold"
                title="Admin CMS Portal"
              >
                <ShieldCheck className="w-4 h-4 text-caramel-400" />
                <span className="hidden sm:inline">CMS</span>
              </button>
              <button
                onClick={() => setIsDarkMode(!isDarkMode)}
                className="p-2 text-dark-brown dark:text-warm-bg rounded-lg hover:bg-soft-beige dark:hover:bg-chocolate-800"
              >
                {isDarkMode ? <Sun className="w-5 h-5 text-gold-400" /> : <Moon className="w-5 h-5 text-chocolate-800" />}
              </button>
              <button
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                className="p-2.5 rounded-xl bg-soft-beige dark:bg-chocolate-800 text-chocolate-900 dark:text-gold-300 focus:outline-none cursor-pointer"
                aria-label="Toggle navigation menu"
              >
                {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Navigation Drawer */}
        {mobileMenuOpen && (
          <div className="xl:hidden bg-warm-bg dark:bg-chocolate-950 border-b border-chocolate-800/20 px-4 pt-3 pb-6 shadow-xl animate-in slide-in-from-top-2 duration-200">
            <div className="space-y-1">
              {navItems.map((item) => {
                const isActive = activePage === item.id;
                return (
                  <button
                    key={item.id}
                    onClick={() => handleNavClick(item.id)}
                    className={`w-full text-left px-4 py-3 rounded-xl text-base font-medium flex items-center justify-between cursor-pointer ${
                      isActive
                        ? 'bg-chocolate-800 text-gold-300 font-semibold'
                        : 'text-dark-brown dark:text-warm-bg/90 hover:bg-soft-beige dark:hover:bg-chocolate-900'
                    }`}
                  >
                    <span>{item.label}</span>
                    {isActive && <div className="w-2 h-2 rounded-full bg-gold-400"></div>}
                  </button>
                );
              })}
            </div>

            <div className="mt-5 pt-4 border-t border-soft-beige dark:border-chocolate-900 flex flex-col space-y-3">
              <button
                onClick={() => handleNavClick('cms')}
                className="w-full py-3 px-4 rounded-xl bg-gradient-to-r from-chocolate-900 to-chocolate-950 text-gold-300 font-bold flex items-center justify-center space-x-2 shadow-lg border border-gold-500/40 cursor-pointer"
              >
                <ShieldCheck className="w-5 h-5 text-caramel-400" />
                <span>Admin CMS Dashboard</span>
              </button>

              <button
                onClick={() => {
                  setMobileMenuOpen(false);
                  onOpenSearch();
                }}
                className="w-full py-2.5 px-4 rounded-xl bg-soft-beige dark:bg-chocolate-900 text-dark-brown dark:text-warm-bg font-medium flex items-center justify-center space-x-2"
              >
                <Search className="w-4 h-4 text-caramel-500" />
                <span>Search Website</span>
              </button>

              <button
                onClick={() => {
                  setMobileMenuOpen(false);
                  onOpenEnrollment();
                }}
                className="w-full py-3 px-4 rounded-xl bg-chocolate-800 text-gold-300 font-semibold flex items-center justify-center space-x-2 shadow-md border border-gold-500/30"
              >
                <UserPlus className="w-5 h-5 text-gold-400" />
                <span>Online Student Admission</span>
              </button>
            </div>
          </div>
        )}
      </header>
    </>
  );
};

import React, { useState, useEffect } from 'react';
import { PageId } from '../types';
import { SCHOOL_INFO, LEADERSHIP_PROFILES, ACADEMIC_GRADES, NEWS_ITEMS, DOWNLOAD_DOCUMENTS } from '../data/schoolData';
import { Search, X, ArrowRight, BookOpen, GraduationCap, FileText, User, Calendar } from 'lucide-react';

interface SearchModalProps {
  isOpen: boolean;
  onClose: () => void;
  setActivePage: (page: PageId) => void;
  onSelectLeader?: (leaderId: string) => void;
}

export const SearchModal: React.FC<SearchModalProps> = ({
  isOpen,
  onClose,
  setActivePage,
  onSelectLeader
}) => {
  const [query, setQuery] = useState('');

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key === 'k') {
        e.preventDefault();
        if (isOpen) onClose();
      }
      if (e.key === 'Escape' && isOpen) {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const filteredLeaders = LEADERSHIP_PROFILES.filter(l =>
    l.name.toLowerCase().includes(query.toLowerCase()) ||
    l.role.toLowerCase().includes(query.toLowerCase())
  );

  const filteredGrades = ACADEMIC_GRADES.filter(g =>
    g.grade.toLowerCase().includes(query.toLowerCase()) ||
    g.level.toLowerCase().includes(query.toLowerCase()) ||
    g.description.toLowerCase().includes(query.toLowerCase())
  );

  const filteredNews = NEWS_ITEMS.filter(n =>
    n.title.toLowerCase().includes(query.toLowerCase()) ||
    n.summary.toLowerCase().includes(query.toLowerCase())
  );

  const filteredDocs = DOWNLOAD_DOCUMENTS.filter(d =>
    d.title.toLowerCase().includes(query.toLowerCase()) ||
    d.category.toLowerCase().includes(query.toLowerCase())
  );

  const handleNavigate = (page: PageId) => {
    setActivePage(page);
    onClose();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="fixed inset-0 z-50 flex items-start justify-center pt-16 sm:pt-24 px-4 bg-chocolate-950/80 backdrop-blur-md animate-in fade-in duration-200">
      <div className="bg-warm-bg dark:bg-chocolate-900 border border-chocolate-800/30 rounded-2xl shadow-2xl w-full max-w-2xl overflow-hidden flex flex-col max-h-[80vh]">
        
        {/* Search Header */}
        <div className="p-4 border-b border-soft-beige dark:border-chocolate-800 flex items-center space-x-3 bg-white dark:bg-chocolate-950">
          <Search className="w-5 h-5 text-caramel-500 shrink-0" />
          <input
            type="text"
            autoFocus
            placeholder="Search classes, staff, news, fee structure, prospectus..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            className="w-full bg-transparent text-chocolate-900 dark:text-warm-bg placeholder-chocolate-800/50 dark:placeholder-warm-bg/40 focus:outline-none text-base font-medium"
          />
          {query && (
            <button onClick={() => setQuery('')} className="text-chocolate-600 hover:text-chocolate-900">
              <X className="w-4 h-4" />
            </button>
          )}
          <button
            onClick={onClose}
            className="px-2.5 py-1 text-xs bg-soft-beige dark:bg-chocolate-800 text-chocolate-800 dark:text-gold-300 rounded-lg font-mono"
          >
            ESC
          </button>
        </div>

        {/* Results Body */}
        <div className="p-4 overflow-y-auto space-y-6 flex-1 text-sm">
          {!query && (
            <div className="space-y-4">
              <div className="text-xs font-semibold text-caramel-600 dark:text-caramel-400 uppercase tracking-wider">
                Quick Navigation
              </div>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                {[
                  { page: 'home', label: 'Home Page' },
                  { page: 'academics', label: 'CBC Classes (PP1 - Grade 9)' },
                  { page: 'admissions', label: 'Admissions & Fee Calculator' },
                  { page: 'leadership', label: 'School Staff & Headteacher' },
                  { page: 'downloads', label: 'Download Prospectus' },
                  { page: 'contact', label: 'Contact & Location Map' }
                ].map((item) => (
                  <button
                    key={item.page}
                    onClick={() => handleNavigate(item.page as PageId)}
                    className="p-3 bg-white dark:bg-chocolate-800/80 hover:bg-soft-beige dark:hover:bg-chocolate-800 rounded-xl text-left border border-chocolate-900/5 dark:border-gold-500/10 transition-all font-medium text-chocolate-900 dark:text-warm-bg flex items-center justify-between group cursor-pointer"
                  >
                    <span>{item.label}</span>
                    <ArrowRight className="w-3.5 h-3.5 text-caramel-500 group-hover:translate-x-1 transition-transform" />
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Leaders Results */}
          {filteredLeaders.length > 0 && (
            <div>
              <div className="text-xs font-semibold text-caramel-600 dark:text-caramel-400 uppercase tracking-wider mb-2 flex items-center space-x-1.5">
                <User className="w-3.5 h-3.5" />
                <span>Leadership & Staff</span>
              </div>
              <div className="space-y-2">
                {filteredLeaders.slice(0, 3).map((leader) => (
                  <button
                    key={leader.id}
                    onClick={() => {
                      if (onSelectLeader) onSelectLeader(leader.id);
                      handleNavigate('leadership');
                    }}
                    className="w-full p-2.5 bg-white dark:bg-chocolate-800/60 hover:bg-soft-beige dark:hover:bg-chocolate-800 rounded-xl flex items-center space-x-3 border border-chocolate-900/5 text-left cursor-pointer"
                  >
                    <img src={leader.image} alt={leader.name} className="w-9 h-9 rounded-full object-cover shrink-0" />
                    <div>
                      <div className="font-semibold text-chocolate-900 dark:text-gold-300">{leader.name}</div>
                      <div className="text-xs text-chocolate-700/80 dark:text-warm-bg/70">{leader.role}</div>
                    </div>
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Academic Classes Results */}
          {filteredGrades.length > 0 && (
            <div>
              <div className="text-xs font-semibold text-caramel-600 dark:text-caramel-400 uppercase tracking-wider mb-2 flex items-center space-x-1.5">
                <GraduationCap className="w-3.5 h-3.5" />
                <span>Academic Grades</span>
              </div>
              <div className="space-y-2">
                {filteredGrades.slice(0, 3).map((g) => (
                  <button
                    key={g.grade}
                    onClick={() => handleNavigate('academics')}
                    className="w-full p-2.5 bg-white dark:bg-chocolate-800/60 hover:bg-soft-beige dark:hover:bg-chocolate-800 rounded-xl flex items-center justify-between border border-chocolate-900/5 text-left cursor-pointer"
                  >
                    <div>
                      <div className="font-semibold text-chocolate-900 dark:text-gold-300">{g.grade} ({g.level})</div>
                      <div className="text-xs text-chocolate-700/80 dark:text-warm-bg/70 truncate max-w-md">{g.description}</div>
                    </div>
                    <span className="text-xs text-caramel-600 font-medium">{g.ageRange}</span>
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Downloads Results */}
          {filteredDocs.length > 0 && (
            <div>
              <div className="text-xs font-semibold text-caramel-600 dark:text-caramel-400 uppercase tracking-wider mb-2 flex items-center space-x-1.5">
                <FileText className="w-3.5 h-3.5" />
                <span>Downloads & Policies</span>
              </div>
              <div className="space-y-2">
                {filteredDocs.slice(0, 3).map((doc) => (
                  <button
                    key={doc.id}
                    onClick={() => handleNavigate('downloads')}
                    className="w-full p-2.5 bg-white dark:bg-chocolate-800/60 hover:bg-soft-beige dark:hover:bg-chocolate-800 rounded-xl flex items-center justify-between border border-chocolate-900/5 text-left cursor-pointer"
                  >
                    <div>
                      <div className="font-semibold text-chocolate-900 dark:text-gold-300">{doc.title}</div>
                      <div className="text-xs text-chocolate-700/80 dark:text-warm-bg/70">{doc.category} • {doc.fileSize}</div>
                    </div>
                    <span className="text-xs px-2 py-0.5 bg-caramel-100 dark:bg-chocolate-900 text-caramel-700 dark:text-gold-400 rounded-md font-mono">
                      {doc.fileType}
                    </span>
                  </button>
                ))}
              </div>
            </div>
          )}

        </div>

        {/* Footer info */}
        <div className="p-3 bg-soft-beige/60 dark:bg-chocolate-950 text-xs text-center text-chocolate-800/70 dark:text-warm-bg/50 border-t border-chocolate-800/20">
          Elite Integrated Academy Search • Press ESC to exit
        </div>
      </div>
    </div>
  );
};

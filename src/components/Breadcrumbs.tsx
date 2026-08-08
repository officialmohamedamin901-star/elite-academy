import React from 'react';
import { PageId } from '../types';
import { ChevronRight, Home } from 'lucide-react';

interface BreadcrumbsProps {
  currentPage: PageId;
  pageTitle: string;
  setActivePage: (page: PageId) => void;
}

export const Breadcrumbs: React.FC<BreadcrumbsProps> = ({
  currentPage,
  pageTitle,
  setActivePage
}) => {
  if (currentPage === 'home') return null;

  return (
    <div className="bg-soft-beige/70 dark:bg-chocolate-950/80 border-b border-chocolate-900/10 dark:border-chocolate-800 py-3 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto flex items-center space-x-2 text-xs font-medium text-chocolate-800/80 dark:text-warm-bg/70">
        <button
          onClick={() => {
            setActivePage('home');
            window.scrollTo({ top: 0, behavior: 'smooth' });
          }}
          className="flex items-center space-x-1 hover:text-caramel-600 dark:hover:text-gold-300 transition-colors cursor-pointer"
        >
          <Home className="w-3.5 h-3.5 text-caramel-500" />
          <span>Home</span>
        </button>

        <ChevronRight className="w-3.5 h-3.5 text-chocolate-600/40" />

        <span className="text-chocolate-900 dark:text-gold-300 font-semibold">
          {pageTitle}
        </span>
      </div>
    </div>
  );
};

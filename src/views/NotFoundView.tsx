import React from 'react';
import { PageId } from '../types';
import { Home, ArrowLeft, GraduationCap } from 'lucide-react';

interface NotFoundViewProps {
  setActivePage: (page: PageId) => void;
}

export const NotFoundView: React.FC<NotFoundViewProps> = ({ setActivePage }) => {
  return (
    <div className="min-h-[70vh] flex items-center justify-center px-4 py-16">
      <div className="bg-white dark:bg-chocolate-900 border border-chocolate-800/20 rounded-3xl p-8 sm:p-12 shadow-2xl max-w-md w-full text-center space-y-6">
        <div className="w-20 h-20 bg-chocolate-800 text-gold-400 rounded-3xl flex items-center justify-center mx-auto border border-gold-500/30">
          <GraduationCap className="w-10 h-10" />
        </div>

        <div className="space-y-2">
          <span className="text-4xl font-heading font-extrabold text-caramel-600 dark:text-gold-400">
            404
          </span>
          <h1 className="font-heading font-bold text-2xl text-chocolate-900 dark:text-gold-300">
            Page Not Found
          </h1>
          <p className="text-xs sm:text-sm text-chocolate-800/80 dark:text-warm-bg/80 leading-relaxed">
            The page or resource you requested at Elite Integrated Academy could not be located.
          </p>
        </div>

        <div className="pt-2 flex flex-col space-y-2">
          <button
            onClick={() => {
              setActivePage('home');
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            className="w-full py-3 bg-chocolate-800 hover:bg-chocolate-900 text-gold-300 font-semibold text-xs rounded-xl shadow-md flex items-center justify-center space-x-2 cursor-pointer"
          >
            <Home className="w-4 h-4" />
            <span>Return to Home Page</span>
          </button>
        </div>
      </div>
    </div>
  );
};

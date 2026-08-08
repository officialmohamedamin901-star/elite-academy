import React from 'react';

export const PageSkeleton: React.FC = () => {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12 space-y-10 animate-pulse">
      
      {/* Breadcrumbs & Header Banner Skeleton */}
      <div className="space-y-4">
        {/* Breadcrumb line */}
        <div className="flex items-center space-x-2">
          <div className="h-4 w-16 bg-chocolate-900/10 dark:bg-chocolate-800/60 rounded-md"></div>
          <div className="h-3 w-3 bg-chocolate-900/10 dark:bg-chocolate-800/60 rounded-full"></div>
          <div className="h-4 w-24 bg-chocolate-900/10 dark:bg-chocolate-800/60 rounded-md"></div>
        </div>

        {/* Hero Banner Header Skeleton */}
        <div className="bg-gradient-to-r from-soft-beige via-chocolate-900/5 to-soft-beige dark:from-chocolate-900 dark:via-chocolate-950 dark:to-chocolate-900 border border-chocolate-800/10 dark:border-gold-500/20 rounded-3xl p-6 sm:p-10 space-y-6">
          <div className="h-6 w-36 bg-caramel-500/20 dark:bg-gold-500/20 rounded-full"></div>
          <div className="h-10 sm:h-12 w-3/4 max-w-2xl bg-chocolate-900/15 dark:bg-chocolate-800/80 rounded-2xl"></div>
          <div className="space-y-2 max-w-xl">
            <div className="h-4 w-full bg-chocolate-900/10 dark:bg-chocolate-800/60 rounded-md"></div>
            <div className="h-4 w-5/6 bg-chocolate-900/10 dark:bg-chocolate-800/60 rounded-md"></div>
          </div>
          <div className="pt-2 flex space-x-3">
            <div className="h-12 w-36 bg-caramel-500/30 dark:bg-caramel-600/40 rounded-xl"></div>
            <div className="h-12 w-32 bg-chocolate-900/10 dark:bg-chocolate-800/60 rounded-xl"></div>
          </div>
        </div>
      </div>

      {/* Grid Content Skeleton */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8">
        {[1, 2, 3].map((item) => (
          <div
            key={item}
            className="bg-white dark:bg-chocolate-900 border border-chocolate-800/10 dark:border-gold-500/20 rounded-3xl p-6 space-y-4 shadow-sm"
          >
            {/* Image placeholder */}
            <div className="w-full h-48 bg-chocolate-900/10 dark:bg-chocolate-950/80 rounded-2xl"></div>
            
            {/* Title & subtitle */}
            <div className="h-6 w-2/3 bg-chocolate-900/15 dark:bg-chocolate-800/80 rounded-lg"></div>
            
            {/* Text lines */}
            <div className="space-y-2">
              <div className="h-3.5 w-full bg-chocolate-900/10 dark:bg-chocolate-800/50 rounded"></div>
              <div className="h-3.5 w-4/5 bg-chocolate-900/10 dark:bg-chocolate-800/50 rounded"></div>
              <div className="h-3.5 w-2/3 bg-chocolate-900/10 dark:bg-chocolate-800/50 rounded"></div>
            </div>

            {/* Footer button placeholder */}
            <div className="pt-2 flex justify-between items-center">
              <div className="h-4 w-20 bg-caramel-500/20 rounded-md"></div>
              <div className="h-8 w-8 bg-chocolate-900/10 dark:bg-chocolate-800/60 rounded-xl"></div>
            </div>
          </div>
        ))}
      </div>

      {/* Lower Section Skeleton */}
      <div className="bg-white dark:bg-chocolate-900 border border-chocolate-800/10 dark:border-gold-500/20 rounded-3xl p-6 sm:p-8 flex flex-col md:flex-row justify-between items-center gap-6">
        <div className="space-y-3 w-full md:w-2/3">
          <div className="h-6 w-1/2 bg-chocolate-900/15 dark:bg-chocolate-800/80 rounded-lg"></div>
          <div className="h-4 w-3/4 bg-chocolate-900/10 dark:bg-chocolate-800/50 rounded"></div>
        </div>
        <div className="h-12 w-44 bg-caramel-500/30 dark:bg-caramel-600/40 rounded-xl shrink-0 w-full sm:w-auto"></div>
      </div>

    </div>
  );
};

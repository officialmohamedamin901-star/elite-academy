import React, { useState } from 'react';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { LEADERSHIP_PROFILES } from '../data/schoolData';
import { PageId, LeaderProfile } from '../types';
import { Users, Award, BookOpen, Mail, Phone, ChevronRight } from 'lucide-react';

interface LeadershipViewProps {
  setActivePage: (page: PageId) => void;
  onSelectLeader: (leaderId: string) => void;
}

export const LeadershipView: React.FC<LeadershipViewProps> = ({ setActivePage, onSelectLeader }) => {
  const [filterCategory, setFilterCategory] = useState<'all' | 'executive' | 'academic' | 'admin'>('all');

  const filteredLeaders = filterCategory === 'all'
    ? LEADERSHIP_PROFILES
    : LEADERSHIP_PROFILES.filter(l => l.category === filterCategory);

  return (
    <div className="space-y-16 pb-16">
      <Breadcrumbs currentPage="leadership" pageTitle="Leadership & Teaching Staff" setActivePage={setActivePage} />

      {/* Header Banner */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-4">
        <div className="bg-gradient-to-r from-chocolate-950 via-chocolate-900 to-chocolate-950 rounded-3xl p-8 sm:p-14 text-warm-bg shadow-xl border border-gold-500/30 text-center space-y-4">
          <span className="px-4 py-1.5 bg-chocolate-800 text-gold-300 text-xs font-extrabold uppercase rounded-full border border-gold-500/30 inline-block">
            Dedicated Educators & Administrators
          </span>
          <h1 className="font-heading font-extrabold text-3xl sm:text-5xl text-warm-bg tracking-tight">
            Meet Our Leadership & Faculty
          </h1>
          <p className="text-sm sm:text-base text-warm-bg/85 max-w-2xl mx-auto leading-relaxed">
            Our team brings together decades of educational governance, CBC pedagogy expertise, guidance counseling, and school operations in Wajir County.
          </p>
        </div>
      </section>

      {/* Filter Tabs */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-center">
          <div className="bg-soft-beige dark:bg-chocolate-900 p-1.5 rounded-2xl border border-chocolate-800/20 inline-flex space-x-2 text-xs sm:text-sm font-semibold">
            {[
              { id: 'all', label: 'All Members' },
              { id: 'executive', label: 'Executive Board & Principal' },
              { id: 'academic', label: 'Academic & CBC Leads' },
              { id: 'admin', label: 'Operations & Finance' }
            ].map((tab) => (
              <button
                key={tab.id}
                onClick={() => setFilterCategory(tab.id as any)}
                className={`px-4 py-2.5 rounded-xl transition-all cursor-pointer ${
                  filterCategory === tab.id
                    ? 'bg-chocolate-800 text-gold-300 shadow-md border border-gold-500/30 font-bold'
                    : 'text-chocolate-900 dark:text-warm-bg/70 hover:bg-white/50'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Leaders Grid */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredLeaders.map((leader) => (
            <div
              key={leader.id}
              onClick={() => onSelectLeader(leader.id)}
              className="bg-white dark:bg-chocolate-900 border border-chocolate-800/10 dark:border-gold-500/20 rounded-3xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 hover:-translate-y-1.5 cursor-pointer group flex flex-col justify-between"
            >
              <div className="relative h-72 overflow-hidden">
                <img
                  src={leader.image}
                  alt={leader.name}
                  className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-chocolate-950/90 via-transparent to-transparent"></div>
                
                <div className="absolute bottom-4 left-4 right-4 text-white space-y-1">
                  <span className="text-[10px] font-bold uppercase tracking-wider text-gold-300 bg-chocolate-900/90 px-2.5 py-1 rounded-md border border-gold-500/30">
                    {leader.category}
                  </span>
                  <h3 className="font-heading font-bold text-xl text-warm-bg pt-1">
                    {leader.name}
                  </h3>
                  <p className="text-xs text-caramel-300 font-medium">
                    {leader.role}
                  </p>
                </div>
              </div>

              <div className="p-6 space-y-4 flex-1 flex flex-col justify-between">
                <div className="space-y-2 text-xs text-chocolate-800/80 dark:text-warm-bg/80">
                  <div className="font-semibold text-chocolate-900 dark:text-gold-300">
                    {leader.qualification}
                  </div>
                  <p className="line-clamp-3">
                    {leader.bio}
                  </p>
                </div>

                <div className="pt-3 border-t border-soft-beige dark:border-chocolate-800 flex items-center justify-between text-xs text-caramel-600 dark:text-gold-400 font-bold">
                  <span>Read Full Profile</span>
                  <ChevronRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

    </div>
  );
};

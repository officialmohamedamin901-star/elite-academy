import React from 'react';
import { LeaderProfile } from '../types';
import { X, Award, Mail, Phone, BookOpen, Quote, ShieldCheck } from 'lucide-react';

interface LeadershipModalProps {
  leader: LeaderProfile | null;
  onClose: () => void;
}

export const LeadershipModal: React.FC<LeadershipModalProps> = ({ leader, onClose }) => {
  if (!leader) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-chocolate-950/80 backdrop-blur-md animate-in fade-in duration-200">
      <div className="bg-warm-bg dark:bg-chocolate-900 border border-chocolate-800/30 rounded-3xl shadow-2xl w-full max-w-2xl overflow-hidden flex flex-col max-h-[90vh]">
        
        {/* Modal Top Banner */}
        <div className="bg-chocolate-900 text-gold-300 p-6 flex justify-between items-start border-b border-gold-500/20 relative">
          <div className="flex items-center space-x-4">
            <img
              src={leader.image}
              alt={leader.name}
              className="w-20 h-20 rounded-2xl object-cover border-2 border-gold-400 shadow-md"
            />
            <div>
              <span className="text-xs font-semibold uppercase tracking-wider text-gold-400 block">
                {leader.category === 'executive' ? 'Executive Board & Principal' : 'Academic Leadership'}
              </span>
              <h2 className="font-heading font-bold text-2xl text-warm-bg">
                {leader.name}
              </h2>
              <p className="text-sm text-caramel-300 font-medium mt-0.5">
                {leader.role}
              </p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-2 text-warm-bg/70 hover:text-white rounded-lg transition-colors cursor-pointer"
          >
            <X className="w-6 h-6" />
          </button>
        </div>

        {/* Modal Content */}
        <div className="p-6 overflow-y-auto flex-1 space-y-6 text-sm text-chocolate-900 dark:text-warm-bg">
          
          {/* Quote if available */}
          {leader.quote && (
            <div className="p-4 bg-soft-beige dark:bg-chocolate-950 border-l-4 border-caramel-500 rounded-r-2xl italic relative">
              <Quote className="w-8 h-8 text-caramel-400/20 absolute right-3 top-3" />
              <p className="text-chocolate-900 dark:text-gold-200 relative z-10">
                "{leader.quote}"
              </p>
            </div>
          )}

          {/* Quick Info Badges */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
            <div className="p-3 bg-white dark:bg-chocolate-950 rounded-xl border border-chocolate-900/10 dark:border-chocolate-800 space-y-1">
              <div className="text-caramel-600 dark:text-gold-400 font-semibold uppercase flex items-center space-x-1">
                <BookOpen className="w-3.5 h-3.5" />
                <span>Academic Qualifications</span>
              </div>
              <div className="text-chocolate-800/90 dark:text-warm-bg/90 font-medium">
                {leader.qualification}
              </div>
            </div>

            <div className="p-3 bg-white dark:bg-chocolate-950 rounded-xl border border-chocolate-900/10 dark:border-chocolate-800 space-y-1">
              <div className="text-caramel-600 dark:text-gold-400 font-semibold uppercase flex items-center space-x-1">
                <ShieldCheck className="w-3.5 h-3.5" />
                <span>Experience & Background</span>
              </div>
              <div className="text-chocolate-800/90 dark:text-warm-bg/90 font-medium">
                {leader.experience}
              </div>
            </div>
          </div>

          {/* Full Bio */}
          <div className="space-y-2">
            <h3 className="font-heading font-semibold text-chocolate-900 dark:text-gold-300 text-base">
              Biography & Leadership Overview
            </h3>
            <p className="text-chocolate-800/80 dark:text-warm-bg/80 leading-relaxed">
              {leader.bio}
            </p>
          </div>

          {/* Achievements */}
          {leader.achievements && leader.achievements.length > 0 && (
            <div className="space-y-2">
              <h3 className="font-heading font-semibold text-chocolate-900 dark:text-gold-300 text-base flex items-center space-x-1.5">
                <Award className="w-4 h-4 text-caramel-500" />
                <span>Key Milestones & Achievements</span>
              </h3>
              <ul className="space-y-1.5 pl-2">
                {leader.achievements.map((ach, idx) => (
                  <li key={idx} className="flex items-start space-x-2 text-xs text-chocolate-800/90 dark:text-warm-bg/90">
                    <span className="w-1.5 h-1.5 rounded-full bg-caramel-500 mt-1.5 shrink-0"></span>
                    <span>{ach}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}

          {/* Contact Details */}
          {(leader.email || leader.phone) && (
            <div className="pt-3 border-t border-soft-beige dark:border-chocolate-800 flex flex-wrap gap-4 text-xs font-medium">
              {leader.email && (
                <a
                  href={`mailto:${leader.email}`}
                  className="inline-flex items-center space-x-1.5 px-3 py-2 bg-chocolate-800 text-gold-300 rounded-xl hover:bg-chocolate-900 transition-colors"
                >
                  <Mail className="w-3.5 h-3.5" />
                  <span>{leader.email}</span>
                </a>
              )}
              {leader.phone && (
                <a
                  href={`tel:${leader.phone}`}
                  className="inline-flex items-center space-x-1.5 px-3 py-2 bg-soft-beige dark:bg-chocolate-950 text-chocolate-900 dark:text-warm-bg rounded-xl hover:bg-caramel-100 transition-colors"
                >
                  <Phone className="w-3.5 h-3.5 text-caramel-500" />
                  <span>{leader.phone}</span>
                </a>
              )}
            </div>
          )}

        </div>

        {/* Modal Footer */}
        <div className="p-4 bg-soft-beige/60 dark:bg-chocolate-950 border-t border-chocolate-800/20 flex justify-end">
          <button
            onClick={onClose}
            className="px-5 py-2 bg-chocolate-800 hover:bg-chocolate-900 text-gold-300 text-xs font-semibold rounded-xl cursor-pointer"
          >
            Close Profile
          </button>
        </div>

      </div>
    </div>
  );
};

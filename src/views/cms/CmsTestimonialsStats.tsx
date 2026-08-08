import React, { useState } from 'react';
import { useCms } from '../../context/CmsContext';
import { Testimonial, Achievement } from '../../types';
import {
  Quote,
  Award,
  BarChart3,
  Plus,
  Trash2,
  Edit2,
  Check,
  X,
  Star,
  Save
} from 'lucide-react';

export const CmsTestimonialsStats: React.FC = () => {
  const {
    testimonials,
    addTestimonial,
    updateTestimonial,
    deleteTestimonial,
    achievements,
    addAchievement,
    deleteAchievement,
    stats,
    updateStats
  } = useCms();

  const [activeTab, setActiveTab] = useState<'testimonials' | 'stats' | 'achievements'>('testimonials');

  // Stats editable state
  const [statsData, setStatsData] = useState(stats);
  const [isStatsSaved, setIsStatsSaved] = useState(false);

  // Testimonial modal state
  const [isEditingTest, setIsEditingTest] = useState(false);
  const [editingTest, setEditingTest] = useState<Testimonial | null>(null);

  const handleSaveStats = (e: React.FormEvent) => {
    e.preventDefault();
    updateStats(statsData);
    setIsStatsSaved(true);
    setTimeout(() => setIsStatsSaved(false), 2500);
  };

  const handleOpenAddTest = () => {
    const newT: Testimonial = {
      id: `test-${Date.now()}`,
      parentName: '',
      role: 'Parent',
      quote: '',
      rating: 5,
      studentGrade: 'Grade 4',
      avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=800&q=80',
      approved: true
    };
    setEditingTest(newT);
    setIsEditingTest(true);
  };

  const handleSaveTest = (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingTest || !editingTest.parentName.trim()) return;

    const exists = testimonials.some((t) => t.id === editingTest.id);
    if (exists) {
      updateTestimonial(editingTest.id, editingTest);
    } else {
      addTestimonial(editingTest);
    }

    setIsEditingTest(false);
    setEditingTest(null);
  };

  return (
    <div className="space-y-8 animate-fadeIn pb-12">
      
      {/* Header */}
      <div className="flex flex-col sm:flex-row justify-between sm:items-center gap-4 bg-white dark:bg-chocolate-900 border border-chocolate-800/10 dark:border-gold-500/20 rounded-3xl p-6 shadow-sm">
        <div>
          <h2 className="font-heading font-extrabold text-xl text-chocolate-900 dark:text-gold-300">
            Parent Testimonials, Key Stats & School Awards
          </h2>
          <p className="text-xs text-chocolate-600/80 dark:text-warm-bg/70 mt-1">
            Manage parent quotes, update total enrolled student counters, and feature academic trophies.
          </p>
        </div>

        <div className="flex items-center space-x-2 bg-soft-beige dark:bg-chocolate-950 p-1 rounded-2xl border border-chocolate-800/10 text-xs font-bold">
          <button
            type="button"
            onClick={() => setActiveTab('testimonials')}
            className={`px-4 py-2 rounded-xl transition-all cursor-pointer ${
              activeTab === 'testimonials' ? 'bg-caramel-500 text-white' : 'text-chocolate-800 dark:text-warm-bg/70'
            }`}
          >
            Testimonials ({testimonials.length})
          </button>

          <button
            type="button"
            onClick={() => setActiveTab('stats')}
            className={`px-4 py-2 rounded-xl transition-all cursor-pointer ${
              activeTab === 'stats' ? 'bg-caramel-500 text-white' : 'text-chocolate-800 dark:text-warm-bg/70'
            }`}
          >
            School Stats
          </button>

          <button
            type="button"
            onClick={() => setActiveTab('achievements')}
            className={`px-4 py-2 rounded-xl transition-all cursor-pointer ${
              activeTab === 'achievements' ? 'bg-caramel-500 text-white' : 'text-chocolate-800 dark:text-warm-bg/70'
            }`}
          >
            Awards ({achievements.length})
          </button>
        </div>
      </div>

      {activeTab === 'testimonials' && (
        <div className="space-y-6">
          <div className="flex justify-end">
            <button
              type="button"
              onClick={handleOpenAddTest}
              className="px-5 py-2.5 bg-gradient-to-r from-caramel-500 to-caramel-600 hover:from-caramel-600 text-white font-bold text-xs rounded-xl shadow-md flex items-center space-x-2 cursor-pointer"
            >
              <Plus className="w-4 h-4" />
              <span>Add Parent Review</span>
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {testimonials.map((t) => (
              <div
                key={t.id}
                className="bg-white dark:bg-chocolate-900 border border-chocolate-800/10 dark:border-gold-500/20 rounded-3xl p-6 space-y-4 shadow-sm hover:border-caramel-500/40 transition-all"
              >
                <div className="flex items-center justify-between">
                  <div className="flex text-amber-400">
                    {Array.from({ length: t.rating }).map((_, i) => (
                      <Star key={i} className="w-4 h-4 fill-amber-400" />
                    ))}
                  </div>

                  <button
                    type="button"
                    onClick={() => updateTestimonial(t.id, { approved: !t.approved })}
                    className={`px-2 py-0.5 rounded-full text-[10px] font-mono font-bold ${
                      t.approved ? 'bg-emerald-100 text-emerald-800' : 'bg-rose-100 text-rose-800'
                    }`}
                  >
                    {t.approved ? 'Approved' : 'Pending Approval'}
                  </button>
                </div>

                <p className="text-xs text-chocolate-800 dark:text-warm-bg italic leading-relaxed">
                  "{t.quote}"
                </p>

                <div className="flex items-center justify-between pt-3 border-t border-soft-beige dark:border-chocolate-800">
                  <div className="flex items-center space-x-3">
                    <img src={t.avatar} alt={t.parentName} className="w-10 h-10 rounded-full object-cover border" />
                    <div>
                      <h4 className="font-heading font-bold text-xs text-chocolate-900 dark:text-gold-300">
                        {t.parentName}
                      </h4>
                      <p className="text-[10px] text-chocolate-500 dark:text-warm-bg/60">{t.role}</p>
                    </div>
                  </div>

                  <div className="flex items-center space-x-1">
                    <button
                      type="button"
                      onClick={() => {
                        setEditingTest(t);
                        setIsEditingTest(true);
                      }}
                      className="p-1.5 text-caramel-600 hover:bg-caramel-50 rounded-lg cursor-pointer"
                    >
                      <Edit2 className="w-3.5 h-3.5" />
                    </button>
                    <button
                      type="button"
                      onClick={() => deleteTestimonial(t.id)}
                      className="p-1.5 text-rose-600 hover:bg-rose-50 rounded-lg cursor-pointer"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {activeTab === 'stats' && (
        <form onSubmit={handleSaveStats} className="bg-white dark:bg-chocolate-900 border border-chocolate-800/10 dark:border-gold-500/20 rounded-3xl p-6 space-y-6 shadow-sm">
          <div className="flex justify-between items-center border-b pb-4">
            <h3 className="font-heading font-bold text-base text-chocolate-900 dark:text-gold-300">
              Homepage Statistics Counter Matrix
            </h3>
            <button
              type="submit"
              className="px-6 py-2 bg-caramel-500 hover:bg-caramel-600 text-white font-bold text-xs rounded-xl shadow-md flex items-center space-x-2"
            >
              {isStatsSaved ? <Check className="w-4 h-4" /> : <Save className="w-4 h-4" />}
              <span>{isStatsSaved ? 'Stats Saved!' : 'Save Counters'}</span>
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 text-xs font-mono">
            <div className="space-y-1.5">
              <label className="font-bold text-chocolate-800 dark:text-gold-300">Years of Excellence</label>
              <input
                type="text"
                value={statsData.yearsOfExcellence}
                onChange={(e) => setStatsData({ ...statsData, yearsOfExcellence: e.target.value })}
                className="w-full px-4 py-2.5 bg-soft-beige dark:bg-chocolate-950 border rounded-xl text-lg font-bold text-caramel-600"
              />
            </div>

            <div className="space-y-1.5">
              <label className="font-bold text-chocolate-800 dark:text-gold-300">Enrolled Learners</label>
              <input
                type="text"
                value={statsData.studentsEnrolled}
                onChange={(e) => setStatsData({ ...statsData, studentsEnrolled: e.target.value })}
                className="w-full px-4 py-2.5 bg-soft-beige dark:bg-chocolate-950 border rounded-xl text-lg font-bold text-caramel-600"
              />
            </div>

            <div className="space-y-1.5">
              <label className="font-bold text-chocolate-800 dark:text-gold-300">Certified Teachers</label>
              <input
                type="text"
                value={statsData.qualifiedTeachers}
                onChange={(e) => setStatsData({ ...statsData, qualifiedTeachers: e.target.value })}
                className="w-full px-4 py-2.5 bg-soft-beige dark:bg-chocolate-950 border rounded-xl text-lg font-bold text-caramel-600"
              />
            </div>

            <div className="space-y-1.5">
              <label className="font-bold text-chocolate-800 dark:text-gold-300">KCPE / KPSEA Pass Rate</label>
              <input
                type="text"
                value={statsData.passRatePercentage}
                onChange={(e) => setStatsData({ ...statsData, passRatePercentage: e.target.value })}
                className="w-full px-4 py-2.5 bg-soft-beige dark:bg-chocolate-950 border rounded-xl text-lg font-bold text-caramel-600"
              />
            </div>
          </div>
        </form>
      )}

      {/* Testimonial Dialog */}
      {isEditingTest && editingTest && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 backdrop-blur-xs p-4">
          <div className="bg-white dark:bg-chocolate-950 border border-chocolate-800/20 rounded-3xl max-w-md w-full p-6 space-y-4 shadow-2xl">
            <h3 className="font-heading font-bold text-base text-chocolate-900 dark:text-gold-300">
              Edit Parent Testimonial
            </h3>
            <form onSubmit={handleSaveTest} className="space-y-3 text-xs">
              <input
                type="text"
                required
                placeholder="Parent Name *"
                value={editingTest.parentName}
                onChange={(e) => setEditingTest({ ...editingTest, parentName: e.target.value })}
                className="w-full px-3.5 py-2 bg-soft-beige dark:bg-chocolate-900 border rounded-xl"
              />
              <input
                type="text"
                placeholder="Parent Role / Learner's Grade"
                value={editingTest.role}
                onChange={(e) => setEditingTest({ ...editingTest, role: e.target.value })}
                className="w-full px-3.5 py-2 bg-soft-beige dark:bg-chocolate-900 border rounded-xl"
              />
              <textarea
                rows={3}
                placeholder="Parent Review Quote..."
                value={editingTest.quote}
                onChange={(e) => setEditingTest({ ...editingTest, quote: e.target.value })}
                className="w-full px-3.5 py-2 bg-soft-beige dark:bg-chocolate-900 border rounded-xl"
              />
              <div className="flex justify-end space-x-2 pt-2">
                <button
                  type="button"
                  onClick={() => setIsEditingTest(false)}
                  className="px-4 py-2 bg-soft-beige dark:bg-chocolate-900 rounded-xl"
                >
                  Cancel
                </button>
                <button type="submit" className="px-5 py-2 bg-caramel-500 text-white font-bold rounded-xl">
                  Save Quote
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

    </div>
  );
};

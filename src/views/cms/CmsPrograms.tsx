import React, { useState } from 'react';
import { useCms } from '../../context/CmsContext';
import { AcademicGrade } from '../../types';
import {
  BookOpen,
  Edit2,
  Check,
  X,
  Layers,
  Sparkles,
  Plus,
  Trash2,
  Crop,
  Eye,
  EyeOff
} from 'lucide-react';
import { PhotoCropModal } from '../../components/cms/PhotoCropModal';

export const CmsPrograms: React.FC = () => {
  const { programs, updateProgram } = useCms();

  const [selectedLevel, setSelectedLevel] = useState<string>('all');
  const [editingProgram, setEditingProgram] = useState<AcademicGrade | null>(null);
  const [cropModalOpen, setCropModalOpen] = useState(false);
  const [cropTargetProgramId, setCropTargetProgramId] = useState<string | null>(null);

  const filteredPrograms = programs.filter((p) => {
    if (selectedLevel === 'all') return true;
    return p.level.toLowerCase().includes(selectedLevel.toLowerCase());
  });

  const handleSaveProgram = (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingProgram) return;

    updateProgram(editingProgram.id || editingProgram.grade, editingProgram);
    setEditingProgram(null);
  };

  return (
    <div className="space-y-8 animate-fadeIn pb-12">
      
      {/* Top Header */}
      <div className="flex flex-col sm:flex-row justify-between sm:items-center gap-4 bg-white dark:bg-chocolate-900 border border-chocolate-800/10 dark:border-gold-500/20 rounded-3xl p-6 shadow-sm">
        <div>
          <h2 className="font-heading font-extrabold text-xl text-chocolate-900 dark:text-gold-300">
            CBC Academic Programs Manager (PP1 to Grade 9)
          </h2>
          <p className="text-xs text-chocolate-600/80 dark:text-warm-bg/70 mt-1">
            Customize curriculum descriptions, learning areas, activities, objectives, and photos for all 11 CBC grades.
          </p>
        </div>

        {/* Level Filter Tabs */}
        <div className="flex items-center space-x-1.5 bg-soft-beige dark:bg-chocolate-950 p-1 rounded-2xl border border-chocolate-800/10 text-xs font-bold">
          {['all', 'Early Years', 'Primary School', 'Junior School'].map((lvl) => (
            <button
              key={lvl}
              type="button"
              onClick={() => setSelectedLevel(lvl)}
              className={`px-3 py-1.5 rounded-xl transition-all cursor-pointer ${
                selectedLevel === lvl
                  ? 'bg-caramel-500 text-white shadow-xs'
                  : 'text-chocolate-800 dark:text-warm-bg/70 hover:text-chocolate-900'
              }`}
            >
              {lvl}
            </button>
          ))}
        </div>
      </div>

      {/* Programs Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredPrograms.map((prog) => (
          <div
            key={prog.id || prog.grade}
            className={`bg-white dark:bg-chocolate-900 border rounded-3xl p-6 space-y-4 shadow-sm relative transition-all duration-300 ${
              prog.hidden
                ? 'opacity-60 border-chocolate-800/20'
                : 'border-chocolate-800/10 dark:border-gold-500/20 hover:border-caramel-500/50 hover:shadow-md'
            }`}
          >
            <div className="flex items-center justify-between">
              <span className="px-2.5 py-0.5 bg-caramel-100 dark:bg-chocolate-950 text-caramel-700 dark:text-gold-400 font-mono text-[10px] font-bold rounded-full border border-gold-500/20">
                {prog.level}
              </span>

              <div className="flex items-center space-x-1">
                <span className="text-[11px] font-bold font-mono text-chocolate-600 dark:text-warm-bg/60">
                  {prog.ageRange}
                </span>
                <button
                  type="button"
                  onClick={() =>
                    updateProgram(prog.id || prog.grade, { hidden: !prog.hidden })
                  }
                  className="p-1 text-chocolate-500 hover:text-chocolate-900 dark:text-warm-bg/60 rounded cursor-pointer"
                  title={prog.hidden ? 'Show Program' : 'Hide Program'}
                >
                  {prog.hidden ? <EyeOff className="w-4 h-4 text-rose-500" /> : <Eye className="w-4 h-4 text-emerald-500" />}
                </button>
              </div>
            </div>

            {/* Banner Image */}
            <div className="relative group rounded-2xl overflow-hidden h-36 bg-slate-900 border border-chocolate-800/10">
              <img
                src={
                  prog.imageUrl ||
                  'https://images.unsplash.com/photo-1509062522246-3755977927d7?auto=format&fit=crop&w=800&q=80'
                }
                alt={prog.grade}
                className="w-full h-full object-cover"
              />
              <button
                type="button"
                onClick={() => {
                  setCropTargetProgramId(prog.id || prog.grade);
                  setCropModalOpen(true);
                }}
                className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center text-white cursor-pointer font-bold text-xs"
              >
                <Crop className="w-4 h-4 mr-1.5" />
                <span>Replace Photo</span>
              </button>
            </div>

            <div className="space-y-1">
              <h3 className="font-heading font-extrabold text-base text-chocolate-900 dark:text-gold-300">
                {prog.grade}
              </h3>
              <p className="text-xs text-chocolate-600/90 dark:text-warm-bg/70 line-clamp-2">
                {prog.description}
              </p>
            </div>

            {/* CBC Focus & Learning Areas */}
            <div className="space-y-2 p-3 bg-soft-beige/70 dark:bg-chocolate-950/70 rounded-2xl text-[11px]">
              <div className="font-bold text-caramel-600 dark:text-gold-400">
                CBC Focus: <span className="font-normal text-chocolate-900 dark:text-warm-bg">{prog.cbcfocus}</span>
              </div>
              <div className="flex flex-wrap gap-1">
                {prog.keyLearningAreas.slice(0, 3).map((area, idx) => (
                  <span
                    key={idx}
                    className="px-2 py-0.5 bg-white dark:bg-chocolate-900 text-chocolate-800 dark:text-warm-bg text-[10px] font-medium rounded-md border border-chocolate-800/10"
                  >
                    {area}
                  </span>
                ))}
              </div>
            </div>

            <div className="pt-3 border-t border-soft-beige dark:border-chocolate-800 flex justify-end">
              <button
                type="button"
                onClick={() => setEditingProgram(prog)}
                className="px-4 py-2 bg-gradient-to-r from-caramel-500 to-caramel-600 text-white font-bold text-xs rounded-xl shadow-xs hover:from-caramel-600 flex items-center space-x-1.5 cursor-pointer"
              >
                <Edit2 className="w-3.5 h-3.5" />
                <span>Edit Program Details</span>
              </button>
            </div>

          </div>
        ))}
      </div>

      {/* Edit Program Dialog Modal */}
      {editingProgram && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 backdrop-blur-xs p-4">
          <div className="bg-white dark:bg-chocolate-950 border border-chocolate-800/20 dark:border-gold-500/30 rounded-3xl max-w-2xl w-full p-6 space-y-6 shadow-2xl relative max-h-[90vh] overflow-y-auto custom-scrollbar animate-scaleUp">
            
            <div className="flex justify-between items-center border-b border-soft-beige dark:border-chocolate-800 pb-4">
              <div className="flex items-center space-x-2">
                <BookOpen className="w-5 h-5 text-caramel-500" />
                <h3 className="font-heading font-bold text-lg text-chocolate-900 dark:text-gold-300">
                  Edit Curriculum: {editingProgram.grade}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setEditingProgram(null)}
                className="p-2 text-chocolate-500 hover:text-chocolate-900 dark:text-warm-bg/60 rounded-xl cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleSaveProgram} className="space-y-4 text-xs">
              
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <label className="font-bold text-chocolate-800 dark:text-gold-300">Grade Title</label>
                  <input
                    type="text"
                    required
                    value={editingProgram.grade}
                    onChange={(e) => setEditingProgram({ ...editingProgram, grade: e.target.value })}
                    className="w-full px-3.5 py-2.5 bg-soft-beige dark:bg-chocolate-900 border border-chocolate-800/10 rounded-xl font-bold text-chocolate-900 dark:text-warm-bg"
                  />
                </div>

                <div className="space-y-1.5">
                  <label className="font-bold text-chocolate-800 dark:text-gold-300">Age Range</label>
                  <input
                    type="text"
                    value={editingProgram.ageRange}
                    onChange={(e) => setEditingProgram({ ...editingProgram, ageRange: e.target.value })}
                    className="w-full px-3.5 py-2.5 bg-soft-beige dark:bg-chocolate-900 border border-chocolate-800/10 rounded-xl font-bold text-chocolate-900 dark:text-warm-bg"
                  />
                </div>
              </div>

              <div className="space-y-1.5">
                <label className="font-bold text-chocolate-800 dark:text-gold-300">Program Overview Description</label>
                <textarea
                  rows={3}
                  value={editingProgram.description}
                  onChange={(e) => setEditingProgram({ ...editingProgram, description: e.target.value })}
                  className="w-full px-3.5 py-2.5 bg-soft-beige dark:bg-chocolate-900 border border-chocolate-800/10 rounded-xl text-chocolate-900 dark:text-warm-bg"
                />
              </div>

              <div className="space-y-1.5">
                <label className="font-bold text-chocolate-800 dark:text-gold-300">CBC Competency Focus</label>
                <input
                  type="text"
                  value={editingProgram.cbcfocus}
                  onChange={(e) => setEditingProgram({ ...editingProgram, cbcfocus: e.target.value })}
                  className="w-full px-3.5 py-2.5 bg-soft-beige dark:bg-chocolate-900 border border-chocolate-800/10 rounded-xl font-semibold text-chocolate-900 dark:text-warm-bg"
                />
              </div>

              <div className="space-y-1.5">
                <label className="font-bold text-chocolate-800 dark:text-gold-300">Key Learning Areas (comma separated)</label>
                <input
                  type="text"
                  value={editingProgram.keyLearningAreas.join(', ')}
                  onChange={(e) =>
                    setEditingProgram({
                      ...editingProgram,
                      keyLearningAreas: e.target.value.split(',').map((s) => s.trim())
                    })
                  }
                  className="w-full px-3.5 py-2.5 bg-soft-beige dark:bg-chocolate-900 border border-chocolate-800/10 rounded-xl text-chocolate-900 dark:text-warm-bg"
                />
              </div>

              <div className="space-y-1.5">
                <label className="font-bold text-chocolate-800 dark:text-gold-300">Banner Image URL</label>
                <input
                  type="text"
                  value={editingProgram.imageUrl || ''}
                  onChange={(e) => setEditingProgram({ ...editingProgram, imageUrl: e.target.value })}
                  className="w-full px-3.5 py-2.5 bg-soft-beige dark:bg-chocolate-900 border border-chocolate-800/10 rounded-xl text-chocolate-900 dark:text-warm-bg"
                />
              </div>

              <div className="flex justify-end space-x-3 pt-4 border-t border-soft-beige dark:border-chocolate-800">
                <button
                  type="button"
                  onClick={() => setEditingProgram(null)}
                  className="px-5 py-2.5 bg-soft-beige dark:bg-chocolate-900 text-chocolate-900 dark:text-warm-bg font-bold rounded-xl cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-6 py-2.5 bg-caramel-500 hover:bg-caramel-600 text-white font-bold rounded-xl shadow-md cursor-pointer flex items-center space-x-1.5"
                >
                  <Check className="w-4 h-4" />
                  <span>Save Program Changes</span>
                </button>
              </div>

            </form>
          </div>
        </div>
      )}

      {/* Program Photo Crop Modal */}
      {cropModalOpen && cropTargetProgramId && (
        <PhotoCropModal
          isOpen={cropModalOpen}
          onClose={() => {
            setCropModalOpen(false);
            setCropTargetProgramId(null);
          }}
          initialImageUrl={
            programs.find((p) => (p.id || p.grade) === cropTargetProgramId)?.imageUrl || ''
          }
          onSaveImage={(newUrl) => {
            updateProgram(cropTargetProgramId, { imageUrl: newUrl });
          }}
          title="Crop Program Banner Photo"
        />
      )}

    </div>
  );
};

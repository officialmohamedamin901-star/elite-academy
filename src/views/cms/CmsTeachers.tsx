import React, { useState } from 'react';
import { useCms } from '../../context/CmsContext';
import { TeacherProfile } from '../../types';
import { useFormAutosave } from '../../hooks/useFormAutosave';
import { FormAutosaveBanner } from '../../components/cms/FormAutosaveBanner';
import {
  Plus,
  Search,
  Edit2,
  Trash2,
  GraduationCap,
  Crop,
  Check,
  X,
  UserCheck,
  UserX,
  BookOpen
} from 'lucide-react';
import { PhotoCropModal } from '../../components/cms/PhotoCropModal';

export const CmsTeachers: React.FC = () => {
  const { teachers, addTeacher, updateTeacher, deleteTeacher } = useCms();

  const [searchQuery, setSearchQuery] = useState('');
  const [isEditing, setIsEditing] = useState(false);
  const [editingTeacher, setEditingTeacher] = useState<TeacherProfile | null>(null);

  const [cropModalOpen, setCropModalOpen] = useState(false);
  const [cropTargetTeacherId, setCropTargetTeacherId] = useState<string | null>(null);

  const {
    hasDraft,
    draftTimestamp,
    lastSavedTime,
    restoreDraft,
    discardDraft,
    clearDraft
  } = useFormAutosave<TeacherProfile>({
    formId: 'teacher_editor',
    formData: editingTeacher,
    isOpen: isEditing && !!editingTeacher,
    onRestore: (restoredData) => setEditingTeacher(restoredData)
  });

  const filteredTeachers = teachers.filter(
    (t) =>
      t.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      t.subject.toLowerCase().includes(searchQuery.toLowerCase()) ||
      t.grade.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const handleOpenAdd = () => {
    const newTeacher: TeacherProfile = {
      id: `tech-${Date.now()}`,
      name: '',
      photo: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=800&q=80',
      grade: 'Grade 1 - 3',
      subject: 'Mathematics & Science',
      bio: '',
      qualification: 'B.Ed Primary Options',
      experience: '5 Years',
      displayOrder: teachers.length + 1,
      activeStatus: true
    };
    setEditingTeacher(newTeacher);
    setIsEditing(true);
  };

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingTeacher || !editingTeacher.name.trim()) return;

    const exists = teachers.some((t) => t.id === editingTeacher.id);
    if (exists) {
      updateTeacher(editingTeacher.id, editingTeacher);
    } else {
      addTeacher(editingTeacher);
    }

    clearDraft();
    setIsEditing(false);
    setEditingTeacher(null);
  };

  return (
    <div className="space-y-8 animate-fadeIn pb-12">
      
      {/* Top Header */}
      <div className="flex flex-col sm:flex-row justify-between sm:items-center gap-4 bg-white dark:bg-chocolate-900 border border-chocolate-800/10 dark:border-gold-500/20 rounded-3xl p-6 shadow-sm">
        <div>
          <h2 className="font-heading font-extrabold text-xl text-chocolate-900 dark:text-gold-300">
            CBC Teacher Roster & Subject Assignments
          </h2>
          <p className="text-xs text-chocolate-600/80 dark:text-warm-bg/70 mt-1">
            Manage class teachers, subject heads, qualifications, and grade assignments across PP1 through Grade 9.
          </p>
        </div>

        <button
          type="button"
          onClick={handleOpenAdd}
          className="px-5 py-2.5 bg-gradient-to-r from-caramel-500 to-caramel-600 hover:from-caramel-600 hover:to-caramel-700 text-white font-bold text-xs rounded-xl shadow-md flex items-center space-x-2 transition-all cursor-pointer border border-gold-400/30 shrink-0"
        >
          <Plus className="w-4 h-4" />
          <span>Add New Teacher</span>
        </button>
      </div>

      {/* Toolbar */}
      <div className="relative max-w-md">
        <Search className="w-4 h-4 text-chocolate-500 absolute left-3.5 top-1/2 -translate-y-1/2" />
        <input
          type="text"
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          placeholder="Search teacher name, subject, or assigned grade..."
          className="w-full pl-10 pr-4 py-2.5 bg-white dark:bg-chocolate-900 border border-chocolate-800/10 dark:border-chocolate-800 rounded-2xl text-xs text-chocolate-900 dark:text-warm-bg focus:ring-2 focus:ring-caramel-500 shadow-xs"
        />
      </div>

      {/* Teachers Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredTeachers.map((teacher) => (
          <div
            key={teacher.id}
            className={`bg-white dark:bg-chocolate-900 border rounded-3xl p-6 space-y-4 shadow-sm relative transition-all duration-300 ${
              !teacher.activeStatus
                ? 'opacity-60 border-chocolate-800/20'
                : 'border-chocolate-800/10 dark:border-gold-500/20 hover:border-caramel-500/50 hover:shadow-md'
            }`}
          >
            <div className="flex items-center justify-between">
              <span className="px-2.5 py-0.5 bg-caramel-100 dark:bg-chocolate-950 text-caramel-700 dark:text-gold-400 font-mono text-[10px] font-bold rounded-full border border-gold-500/20">
                {teacher.grade}
              </span>

              <button
                type="button"
                onClick={() => updateTeacher(teacher.id, { activeStatus: !teacher.activeStatus })}
                className={`p-1.5 rounded-lg text-xs font-bold font-mono flex items-center space-x-1 cursor-pointer ${
                  teacher.activeStatus
                    ? 'bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300'
                    : 'bg-rose-100 text-rose-800 dark:bg-rose-950 dark:text-rose-300'
                }`}
              >
                {teacher.activeStatus ? <UserCheck className="w-3.5 h-3.5" /> : <UserX className="w-3.5 h-3.5" />}
                <span>{teacher.activeStatus ? 'Active' : 'Inactive'}</span>
              </button>
            </div>

            <div className="flex items-start space-x-4">
              <div className="relative group shrink-0">
                <img
                  src={teacher.photo}
                  alt={teacher.name}
                  className="w-16 h-16 rounded-2xl object-cover border-2 border-caramel-500/40 shadow-xs"
                />
                <button
                  type="button"
                  onClick={() => {
                    setCropTargetTeacherId(teacher.id);
                    setCropModalOpen(true);
                  }}
                  className="absolute inset-0 bg-black/60 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center text-white cursor-pointer"
                >
                  <Crop className="w-4 h-4" />
                </button>
              </div>

              <div className="space-y-1 overflow-hidden">
                <h4 className="font-heading font-bold text-sm text-chocolate-900 dark:text-gold-300 truncate">
                  {teacher.name}
                </h4>
                <div className="text-xs font-bold text-caramel-600 dark:text-gold-400 flex items-center space-x-1">
                  <BookOpen className="w-3.5 h-3.5" />
                  <span>{teacher.subject}</span>
                </div>
                <p className="text-[11px] text-chocolate-600/80 dark:text-warm-bg/60 truncate">
                  {teacher.qualification} • {teacher.experience}
                </p>
              </div>
            </div>

            <p className="text-xs text-chocolate-700/80 dark:text-warm-bg/70 line-clamp-2 leading-relaxed">
              {teacher.bio}
            </p>

            <div className="pt-3 border-t border-soft-beige dark:border-chocolate-800 flex justify-end space-x-2 text-xs">
              <button
                type="button"
                onClick={() => {
                  setEditingTeacher(teacher);
                  setIsEditing(true);
                }}
                className="px-3 py-1.5 bg-caramel-500/10 text-caramel-700 dark:text-gold-400 font-bold rounded-xl hover:bg-caramel-500/20 transition-colors flex items-center space-x-1 cursor-pointer"
              >
                <Edit2 className="w-3.5 h-3.5" />
                <span>Edit</span>
              </button>

              <button
                type="button"
                onClick={() => deleteTeacher(teacher.id)}
                className="p-1.5 text-rose-600 hover:bg-rose-50 dark:hover:bg-rose-950/60 rounded-xl transition-colors cursor-pointer"
              >
                <Trash2 className="w-4 h-4" />
              </button>
            </div>

          </div>
        ))}
      </div>

      {/* Edit Teacher Modal */}
      {isEditing && editingTeacher && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 backdrop-blur-xs p-4">
          <div className="bg-white dark:bg-chocolate-950 border border-chocolate-800/20 dark:border-gold-500/30 rounded-3xl max-w-xl w-full p-6 space-y-6 shadow-2xl relative max-h-[90vh] overflow-y-auto custom-scrollbar animate-scaleUp">
            
            <div className="flex justify-between items-center border-b border-soft-beige dark:border-chocolate-800 pb-4">
              <div className="flex items-center space-x-2">
                <GraduationCap className="w-5 h-5 text-caramel-500" />
                <h3 className="font-heading font-bold text-lg text-chocolate-900 dark:text-gold-300">
                  {teachers.some((t) => t.id === editingTeacher.id) ? 'Edit Teacher Profile' : 'Add New Teacher'}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setIsEditing(false)}
                className="p-2 text-chocolate-500 hover:text-chocolate-900 dark:text-warm-bg/60 rounded-xl cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <FormAutosaveBanner
              hasDraft={hasDraft}
              draftTimestamp={draftTimestamp}
              lastSavedTime={lastSavedTime}
              onRestore={restoreDraft}
              onDiscard={discardDraft}
            />

            <form onSubmit={handleSave} className="space-y-4 text-xs">
              <div className="space-y-1.5">
                <label className="font-bold text-chocolate-800 dark:text-gold-300">Teacher Full Name *</label>
                <input
                  type="text"
                  required
                  value={editingTeacher.name}
                  onChange={(e) => setEditingTeacher({ ...editingTeacher, name: e.target.value })}
                  placeholder="e.g. Mr. Mohamed Barre Gedi"
                  className="w-full px-3.5 py-2.5 bg-soft-beige dark:bg-chocolate-900 border border-chocolate-800/10 rounded-xl font-semibold text-chocolate-900 dark:text-warm-bg"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <label className="font-bold text-chocolate-800 dark:text-gold-300">Assigned Grade Range *</label>
                  <input
                    type="text"
                    required
                    value={editingTeacher.grade}
                    onChange={(e) => setEditingTeacher({ ...editingTeacher, grade: e.target.value })}
                    placeholder="e.g. Grade 1 - 3, Grade 7 - 9, PP1 - PP2"
                    className="w-full px-3.5 py-2.5 bg-soft-beige dark:bg-chocolate-900 border border-chocolate-800/10 rounded-xl font-semibold text-chocolate-900 dark:text-warm-bg"
                  />
                </div>

                <div className="space-y-1.5">
                  <label className="font-bold text-chocolate-800 dark:text-gold-300">Subject Specialty *</label>
                  <input
                    type="text"
                    required
                    value={editingTeacher.subject}
                    onChange={(e) => setEditingTeacher({ ...editingTeacher, subject: e.target.value })}
                    placeholder="Computer Science, Mathematics, English, Early Years"
                    className="w-full px-3.5 py-2.5 bg-soft-beige dark:bg-chocolate-900 border border-chocolate-800/10 rounded-xl font-semibold text-chocolate-900 dark:text-warm-bg"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <label className="font-bold text-chocolate-800 dark:text-gold-300">Qualification</label>
                  <input
                    type="text"
                    value={editingTeacher.qualification}
                    onChange={(e) => setEditingTeacher({ ...editingTeacher, qualification: e.target.value })}
                    placeholder="BSc Computer Science"
                    className="w-full px-3.5 py-2.5 bg-soft-beige dark:bg-chocolate-900 border border-chocolate-800/10 rounded-xl text-chocolate-900 dark:text-warm-bg"
                  />
                </div>

                <div className="space-y-1.5">
                  <label className="font-bold text-chocolate-800 dark:text-gold-300">Years of Experience</label>
                  <input
                    type="text"
                    value={editingTeacher.experience}
                    onChange={(e) => setEditingTeacher({ ...editingTeacher, experience: e.target.value })}
                    placeholder="8 Years"
                    className="w-full px-3.5 py-2.5 bg-soft-beige dark:bg-chocolate-900 border border-chocolate-800/10 rounded-xl text-chocolate-900 dark:text-warm-bg"
                  />
                </div>
              </div>

              <div className="space-y-1.5">
                <label className="font-bold text-chocolate-800 dark:text-gold-300">Photo URL</label>
                <input
                  type="text"
                  value={editingTeacher.photo}
                  onChange={(e) => setEditingTeacher({ ...editingTeacher, photo: e.target.value })}
                  className="w-full px-3.5 py-2.5 bg-soft-beige dark:bg-chocolate-900 border border-chocolate-800/10 rounded-xl text-chocolate-900 dark:text-warm-bg"
                />
              </div>

              <div className="space-y-1.5">
                <label className="font-bold text-chocolate-800 dark:text-gold-300">Biography / Specialty Description</label>
                <textarea
                  rows={3}
                  value={editingTeacher.bio}
                  onChange={(e) => setEditingTeacher({ ...editingTeacher, bio: e.target.value })}
                  className="w-full px-3.5 py-2.5 bg-soft-beige dark:bg-chocolate-900 border border-chocolate-800/10 rounded-xl text-chocolate-900 dark:text-warm-bg"
                />
              </div>

              <div className="flex justify-end space-x-3 pt-4 border-t border-soft-beige dark:border-chocolate-800">
                <button
                  type="button"
                  onClick={() => setIsEditing(false)}
                  className="px-5 py-2.5 bg-soft-beige dark:bg-chocolate-900 text-chocolate-900 dark:text-warm-bg font-bold rounded-xl cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-6 py-2.5 bg-caramel-500 hover:bg-caramel-600 text-white font-bold rounded-xl shadow-md cursor-pointer flex items-center space-x-1.5"
                >
                  <Check className="w-4 h-4" />
                  <span>Save Teacher Profile</span>
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Photo Crop Modal for Teachers */}
      {cropModalOpen && cropTargetTeacherId && (
        <PhotoCropModal
          isOpen={cropModalOpen}
          onClose={() => {
            setCropModalOpen(false);
            setCropTargetTeacherId(null);
          }}
          initialImageUrl={
            teachers.find((t) => t.id === cropTargetTeacherId)?.photo || ''
          }
          onSaveImage={(newUrl) => {
            updateTeacher(cropTargetTeacherId, { photo: newUrl });
          }}
          title="Crop Teacher Photo"
        />
      )}

    </div>
  );
};

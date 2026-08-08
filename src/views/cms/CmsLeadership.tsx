import React, { useState } from 'react';
import { useCms } from '../../context/CmsContext';
import { LeaderProfile } from '../../types';
import {
  Plus,
  Search,
  Edit2,
  Trash2,
  Eye,
  EyeOff,
  Star,
  StarOff,
  Crop,
  ArrowUp,
  ArrowDown,
  Check,
  X,
  Users,
  ShieldCheck,
  Briefcase
} from 'lucide-react';
import { PhotoCropModal } from '../../components/cms/PhotoCropModal';

export const CmsLeadership: React.FC = () => {
  const { leadership, addLeader, updateLeader, deleteLeader, reorderLeaders } = useCms();

  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [isEditing, setIsEditing] = useState(false);
  const [editingItem, setEditingItem] = useState<LeaderProfile | null>(null);

  // Photo Crop Modal State
  const [cropModalOpen, setCropModalOpen] = useState(false);
  const [cropTargetLeaderId, setCropTargetLeaderId] = useState<string | null>(null);

  const filteredLeaders = leadership.filter((l) => {
    const matchesSearch =
      l.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      l.role.toLowerCase().includes(searchQuery.toLowerCase()) ||
      l.bio.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCat = selectedCategory === 'all' || l.category === selectedCategory;
    return matchesSearch && matchesCat;
  });

  const handleOpenAdd = () => {
    const newLeader: LeaderProfile = {
      id: `lead-${Date.now()}`,
      name: '',
      role: 'Headteacher', // Default example, admin can type ANY custom role!
      category: 'executive',
      image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=800&q=80',
      qualification: '',
      experience: '5+ Years',
      bio: '',
      quote: '',
      email: '',
      phone: '',
      featured: true,
      displayOrder: leadership.length + 1,
      status: 'published'
    };
    setEditingItem(newLeader);
    setIsEditing(true);
  };

  const handleSaveItem = (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingItem || !editingItem.name.trim()) return;

    const exists = leadership.some((l) => l.id === editingItem.id);
    if (exists) {
      updateLeader(editingItem.id, editingItem);
    } else {
      addLeader(editingItem);
    }

    setIsEditing(false);
    setEditingItem(null);
  };

  const handleMoveOrder = (index: number, direction: 'up' | 'down') => {
    const newItems = [...leadership];
    const targetIndex = direction === 'up' ? index - 1 : index + 1;
    if (targetIndex < 0 || targetIndex >= newItems.length) return;

    const temp = newItems[index];
    newItems[index] = newItems[targetIndex];
    newItems[targetIndex] = temp;

    // re-assign display orders
    newItems.forEach((item, idx) => {
      item.displayOrder = idx + 1;
    });

    reorderLeaders(newItems);
  };

  return (
    <div className="space-y-8 animate-fadeIn pb-12">
      
      {/* Header Bar */}
      <div className="flex flex-col sm:flex-row justify-between sm:items-center gap-4 bg-white dark:bg-chocolate-900 border border-chocolate-800/10 dark:border-gold-500/20 rounded-3xl p-6 shadow-sm">
        <div>
          <h2 className="font-heading font-extrabold text-xl text-chocolate-900 dark:text-gold-300">
            Leadership & Directorship Management
          </h2>
          <p className="text-xs text-chocolate-600/80 dark:text-warm-bg/70 mt-1">
            Manage executive board, headteachers, bursars, coordinators & support leadership. Position titles are 100% custom.
          </p>
        </div>

        <button
          type="button"
          onClick={handleOpenAdd}
          className="px-5 py-2.5 bg-gradient-to-r from-caramel-500 to-caramel-600 hover:from-caramel-600 hover:to-caramel-700 text-white font-bold text-xs rounded-xl shadow-md flex items-center space-x-2 transition-all cursor-pointer border border-gold-400/30 shrink-0"
        >
          <Plus className="w-4 h-4" />
          <span>Add New Leader</span>
        </button>
      </div>

      {/* Filter & Search Toolbar */}
      <div className="flex flex-col sm:flex-row justify-between gap-4 bg-soft-beige/60 dark:bg-chocolate-950/60 p-4 rounded-2xl border border-chocolate-800/10">
        <div className="relative flex-1 max-w-md">
          <Search className="w-4 h-4 text-chocolate-500 absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search by leader name, role, or qualification..."
            className="w-full pl-10 pr-4 py-2 bg-white dark:bg-chocolate-900 border border-chocolate-800/10 dark:border-chocolate-800 rounded-xl text-xs text-chocolate-900 dark:text-warm-bg focus:ring-2 focus:ring-caramel-500"
          />
        </div>

        <div className="flex items-center space-x-2 overflow-x-auto text-xs">
          {['all', 'executive', 'academic', 'admin', 'support'].map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setSelectedCategory(cat)}
              className={`px-3 py-1.5 rounded-xl font-bold capitalize transition-colors cursor-pointer ${
                selectedCategory === cat
                  ? 'bg-caramel-500 text-white shadow-xs'
                  : 'bg-white dark:bg-chocolate-900 text-chocolate-800 dark:text-warm-bg/80 border border-chocolate-800/10'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* Leadership Grid List */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredLeaders.map((leader, idx) => (
          <div
            key={leader.id}
            className={`bg-white dark:bg-chocolate-900 border rounded-3xl p-6 space-y-4 shadow-sm relative transition-all duration-300 ${
              leader.status === 'hidden'
                ? 'opacity-60 border-chocolate-800/20'
                : 'border-chocolate-800/10 dark:border-gold-500/20 hover:border-caramel-500/50 hover:shadow-md'
            }`}
          >
            {/* Top Badges */}
            <div className="flex items-center justify-between">
              <span className="px-2.5 py-0.5 bg-caramel-100 dark:bg-chocolate-950 text-caramel-700 dark:text-gold-400 font-mono text-[10px] font-bold rounded-full uppercase border border-gold-500/20">
                {leader.category}
              </span>

              <div className="flex items-center space-x-1">
                {/* Featured Star Toggle */}
                <button
                  type="button"
                  onClick={() => updateLeader(leader.id, { featured: !leader.featured })}
                  title={leader.featured ? 'Featured on Homepage' : 'Not Featured'}
                  className="p-1.5 text-amber-500 hover:bg-amber-50 dark:hover:bg-chocolate-800 rounded-lg cursor-pointer"
                >
                  {leader.featured ? <Star className="w-4 h-4 fill-amber-500" /> : <StarOff className="w-4 h-4 text-slate-400" />}
                </button>

                {/* Hide / Show Toggle */}
                <button
                  type="button"
                  onClick={() =>
                    updateLeader(leader.id, {
                      status: leader.status === 'hidden' ? 'published' : 'hidden'
                    })
                  }
                  title={leader.status === 'hidden' ? 'Show Leader' : 'Hide Leader'}
                  className="p-1.5 text-chocolate-600 dark:text-warm-bg/70 hover:bg-soft-beige dark:hover:bg-chocolate-800 rounded-lg cursor-pointer"
                >
                  {leader.status === 'hidden' ? <EyeOff className="w-4 h-4 text-rose-500" /> : <Eye className="w-4 h-4 text-emerald-500" />}
                </button>
              </div>
            </div>

            {/* Profile Photo & Info */}
            <div className="flex items-start space-x-4">
              <div className="relative group shrink-0">
                <img
                  src={leader.image}
                  alt={leader.name}
                  className="w-16 h-16 rounded-2xl object-cover border-2 border-caramel-500/40 shadow-xs"
                />
                <button
                  type="button"
                  onClick={() => {
                    setCropTargetLeaderId(leader.id);
                    setCropModalOpen(true);
                  }}
                  className="absolute inset-0 bg-black/60 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center text-white cursor-pointer"
                  title="Crop Leader Photo"
                >
                  <Crop className="w-4 h-4" />
                </button>
              </div>

              <div className="space-y-1 overflow-hidden">
                <h4 className="font-heading font-bold text-sm text-chocolate-900 dark:text-gold-300 truncate">
                  {leader.name}
                </h4>
                
                {/* Custom Role Badge */}
                <div className="inline-block px-2 py-0.5 bg-chocolate-900/10 dark:bg-chocolate-950 text-chocolate-800 dark:text-warm-bg text-[11px] font-semibold rounded-md font-sans">
                  {leader.role}
                </div>

                <p className="text-[11px] text-chocolate-600/80 dark:text-warm-bg/60 line-clamp-1">
                  {leader.qualification}
                </p>
              </div>
            </div>

            <p className="text-xs text-chocolate-700/80 dark:text-warm-bg/70 line-clamp-2 leading-relaxed">
              {leader.bio}
            </p>

            {/* Card Action Controls */}
            <div className="pt-3 border-t border-soft-beige dark:border-chocolate-800 flex items-center justify-between text-xs">
              
              {/* Order buttons */}
              <div className="flex items-center space-x-1">
                <button
                  type="button"
                  onClick={() => handleMoveOrder(idx, 'up')}
                  disabled={idx === 0}
                  className="p-1.5 bg-soft-beige dark:bg-chocolate-950 text-chocolate-800 dark:text-warm-bg hover:bg-caramel-100 disabled:opacity-30 rounded-lg cursor-pointer"
                  title="Move Up"
                >
                  <ArrowUp className="w-3.5 h-3.5" />
                </button>

                <button
                  type="button"
                  onClick={() => handleMoveOrder(idx, 'down')}
                  disabled={idx === filteredLeaders.length - 1}
                  className="p-1.5 bg-soft-beige dark:bg-chocolate-950 text-chocolate-800 dark:text-warm-bg hover:bg-caramel-100 disabled:opacity-30 rounded-lg cursor-pointer"
                  title="Move Down"
                >
                  <ArrowDown className="w-3.5 h-3.5" />
                </button>
              </div>

              {/* Edit & Delete */}
              <div className="flex items-center space-x-2">
                <button
                  type="button"
                  onClick={() => {
                    setEditingItem(leader);
                    setIsEditing(true);
                  }}
                  className="px-3 py-1.5 bg-caramel-500/10 text-caramel-700 dark:text-gold-400 font-bold rounded-xl hover:bg-caramel-500/20 transition-colors flex items-center space-x-1 cursor-pointer"
                >
                  <Edit2 className="w-3.5 h-3.5" />
                  <span>Edit</span>
                </button>

                <button
                  type="button"
                  onClick={() => deleteLeader(leader.id)}
                  className="p-1.5 text-rose-600 hover:bg-rose-50 dark:hover:bg-rose-950/60 rounded-xl transition-colors cursor-pointer"
                  title="Delete Leader"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>

            </div>

          </div>
        ))}
      </div>

      {/* Add / Edit Leader Modal Dialog */}
      {isEditing && editingItem && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 backdrop-blur-xs p-4">
          <div className="bg-white dark:bg-chocolate-950 border border-chocolate-800/20 dark:border-gold-500/30 rounded-3xl max-w-2xl w-full p-6 space-y-6 shadow-2xl relative max-h-[90vh] overflow-y-auto custom-scrollbar animate-scaleUp">
            
            <div className="flex justify-between items-center border-b border-soft-beige dark:border-chocolate-800 pb-4">
              <div className="flex items-center space-x-2">
                <Briefcase className="w-5 h-5 text-caramel-500" />
                <h3 className="font-heading font-bold text-lg text-chocolate-900 dark:text-gold-300">
                  {leadership.some((l) => l.id === editingItem.id) ? 'Edit Leader Profile' : 'Add New Leader'}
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

            <form onSubmit={handleSaveItem} className="space-y-4 text-xs">
              
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <label className="font-bold text-chocolate-800 dark:text-gold-300">
                    Full Name *
                  </label>
                  <input
                    type="text"
                    required
                    value={editingItem.name}
                    onChange={(e) => setEditingItem({ ...editingItem, name: e.target.value })}
                    placeholder="e.g. Dr. Abdiwahab Mohamed, PhD"
                    className="w-full px-3.5 py-2.5 bg-soft-beige dark:bg-chocolate-900 border border-chocolate-800/10 rounded-xl font-semibold text-chocolate-900 dark:text-warm-bg"
                  />
                </div>

                <div className="space-y-1.5">
                  <label className="font-bold text-chocolate-800 dark:text-gold-300 flex justify-between">
                    <span>Position / Role Title *</span>
                    <span className="text-[10px] text-caramel-600 dark:text-gold-400 font-normal">Custom text field</span>
                  </label>
                  <input
                    type="text"
                    required
                    value={editingItem.role}
                    onChange={(e) => setEditingItem({ ...editingItem, role: e.target.value })}
                    placeholder="Founder, Headteacher, Deputy Head, Bursar, ICT Coordinator, Nurse..."
                    className="w-full px-3.5 py-2.5 bg-soft-beige dark:bg-chocolate-900 border border-chocolate-800/10 rounded-xl font-semibold text-chocolate-900 dark:text-warm-bg"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <label className="font-bold text-chocolate-800 dark:text-gold-300">
                    Leadership Category
                  </label>
                  <select
                    value={editingItem.category}
                    onChange={(e) =>
                      setEditingItem({
                        ...editingItem,
                        category: e.target.value as LeaderProfile['category']
                      })
                    }
                    className="w-full px-3.5 py-2.5 bg-soft-beige dark:bg-chocolate-900 border border-chocolate-800/10 rounded-xl font-semibold text-chocolate-900 dark:text-warm-bg"
                  >
                    <option value="executive">Executive Board</option>
                    <option value="academic">Academic Leadership</option>
                    <option value="admin">Administration & Finance</option>
                    <option value="support">Support Services</option>
                  </select>
                </div>

                <div className="space-y-1.5">
                  <label className="font-bold text-chocolate-800 dark:text-gold-300">
                    Years of Experience
                  </label>
                  <input
                    type="text"
                    value={editingItem.experience}
                    onChange={(e) => setEditingItem({ ...editingItem, experience: e.target.value })}
                    placeholder="e.g. 18 Years in Education Admin"
                    className="w-full px-3.5 py-2.5 bg-soft-beige dark:bg-chocolate-900 border border-chocolate-800/10 rounded-xl font-semibold text-chocolate-900 dark:text-warm-bg"
                  />
                </div>
              </div>

              <div className="space-y-1.5">
                <label className="font-bold text-chocolate-800 dark:text-gold-300">
                  Qualifications & Degrees
                </label>
                <input
                  type="text"
                  value={editingItem.qualification}
                  onChange={(e) => setEditingItem({ ...editingItem, qualification: e.target.value })}
                  placeholder="e.g. B.Ed (Arts) - University of Nairobi, Higher Diploma in Educational Leadership"
                  className="w-full px-3.5 py-2.5 bg-soft-beige dark:bg-chocolate-900 border border-chocolate-800/10 rounded-xl text-chocolate-900 dark:text-warm-bg"
                />
              </div>

              <div className="space-y-1.5">
                <label className="font-bold text-chocolate-800 dark:text-gold-300">
                  Profile Photo URL
                </label>
                <input
                  type="text"
                  value={editingItem.image}
                  onChange={(e) => setEditingItem({ ...editingItem, image: e.target.value })}
                  className="w-full px-3.5 py-2.5 bg-soft-beige dark:bg-chocolate-900 border border-chocolate-800/10 rounded-xl text-chocolate-900 dark:text-warm-bg"
                />
              </div>

              <div className="space-y-1.5">
                <label className="font-bold text-chocolate-800 dark:text-gold-300">
                  Biography / Overview
                </label>
                <textarea
                  rows={3}
                  value={editingItem.bio}
                  onChange={(e) => setEditingItem({ ...editingItem, bio: e.target.value })}
                  placeholder="Write a brief background about their role, achievements and vision..."
                  className="w-full px-3.5 py-2.5 bg-soft-beige dark:bg-chocolate-900 border border-chocolate-800/10 rounded-xl text-chocolate-900 dark:text-warm-bg"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <label className="font-bold text-chocolate-800 dark:text-gold-300">
                    Email Address (optional)
                  </label>
                  <input
                    type="email"
                    value={editingItem.email || ''}
                    onChange={(e) => setEditingItem({ ...editingItem, email: e.target.value })}
                    placeholder="headteacher@eliteacademy.ac.ke"
                    className="w-full px-3.5 py-2.5 bg-soft-beige dark:bg-chocolate-900 border border-chocolate-800/10 rounded-xl text-chocolate-900 dark:text-warm-bg"
                  />
                </div>

                <div className="space-y-1.5">
                  <label className="font-bold text-chocolate-800 dark:text-gold-300">
                    Phone Number (optional)
                  </label>
                  <input
                    type="text"
                    value={editingItem.phone || ''}
                    onChange={(e) => setEditingItem({ ...editingItem, phone: e.target.value })}
                    placeholder="+254 722 000 112"
                    className="w-full px-3.5 py-2.5 bg-soft-beige dark:bg-chocolate-900 border border-chocolate-800/10 rounded-xl text-chocolate-900 dark:text-warm-bg"
                  />
                </div>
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
                  <span>Save Leader Profile</span>
                </button>
              </div>

            </form>
          </div>
        </div>
      )}

      {/* Photo Cropper Modal Trigger */}
      {cropModalOpen && cropTargetLeaderId && (
        <PhotoCropModal
          isOpen={cropModalOpen}
          onClose={() => {
            setCropModalOpen(false);
            setCropTargetLeaderId(null);
          }}
          initialImageUrl={
            leadership.find((l) => l.id === cropTargetLeaderId)?.image || ''
          }
          onSaveImage={(newUrl) => {
            updateLeader(cropTargetLeaderId, { image: newUrl });
          }}
          title="Crop Leader Profile Photo"
        />
      )}

    </div>
  );
};

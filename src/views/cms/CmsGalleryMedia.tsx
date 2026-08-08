import React, { useState } from 'react';
import { useCms } from '../../context/CmsContext';
import { GalleryItem, MediaItem } from '../../types';
import {
  Image as ImageIcon,
  Plus,
  Search,
  Crop,
  Trash2,
  Edit2,
  Copy,
  Check,
  Star,
  StarOff,
  Eye,
  EyeOff,
  Upload,
  FolderOpen,
  X,
  FileText
} from 'lucide-react';
import { PhotoCropModal } from '../../components/cms/PhotoCropModal';
import { BulkImageUploadModal } from '../../components/cms/BulkImageUploadModal';
import { useToast } from '../../context/ToastContext';

export const CmsGalleryMedia: React.FC = () => {
  const {
    gallery,
    addGalleryItem,
    updateGalleryItem,
    deleteGalleryItem,
    mediaLibrary,
    addMediaItem,
    deleteMediaItem
  } = useCms();
  const toast = useToast();

  const [activeTab, setActiveTab] = useState<'gallery' | 'media'>('gallery');
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [copiedUrl, setCopiedUrl] = useState<string | null>(null);

  const [isEditing, setIsEditing] = useState(false);
  const [editingItem, setEditingItem] = useState<GalleryItem | null>(null);

  const [cropModalOpen, setCropModalOpen] = useState(false);
  const [cropTargetId, setCropTargetId] = useState<string | null>(null);

  const [bulkUploadOpen, setBulkUploadOpen] = useState(false);

  const categories = [
    'all',
    'Building',
    'Classrooms',
    'Library',
    'ICT Lab',
    'Sports',
    'Events',
    'Graduation',
    'Faculty',
    'Transport'
  ];

  const filteredGallery = gallery.filter((item) => {
    const matchesCat = selectedCategory === 'all' || item.category === selectedCategory;
    const matchesSearch =
      item.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      (item.caption && item.caption.toLowerCase().includes(searchQuery.toLowerCase()));
    return matchesCat && matchesSearch;
  });

  const filteredMedia = mediaLibrary.filter((item) => {
    const matchesCat = selectedCategory === 'all' || item.category === selectedCategory;
    const matchesSearch =
      item.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.altText.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCat && matchesSearch;
  });

  const handleCopyUrl = (url: string) => {
    navigator.clipboard.writeText(url);
    setCopiedUrl(url);
    toast.success('URL Copied', 'Image link copied to clipboard.');
    setTimeout(() => setCopiedUrl(null), 2000);
  };

  const handleOpenAdd = () => {
    const newItem: GalleryItem = {
      id: `gal-${Date.now()}`,
      title: '',
      imageUrl: 'https://images.unsplash.com/photo-1577896851231-70ef18881754?auto=format&fit=crop&w=800&q=80',
      url: 'https://images.unsplash.com/photo-1577896851231-70ef18881754?auto=format&fit=crop&w=800&q=80',
      description: '',
      caption: '',
      category: 'Events',
      date: new Date().toISOString().split('T')[0],
      featured: false,
      hidden: false
    };
    setEditingItem(newItem);
    setIsEditing(true);
  };

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingItem || !editingItem.title.trim()) return;

    const exists = gallery.some((g) => g.id === editingItem.id);
    if (exists) {
      updateGalleryItem(editingItem.id, editingItem);
      toast.success('Photo Updated', `Saved changes for "${editingItem.title}".`);
    } else {
      addGalleryItem(editingItem);
      toast.success('Photo Added', `Added "${editingItem.title}" to gallery.`);
    }

    setIsEditing(false);
    setEditingItem(null);
  };

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const fakeUrl = URL.createObjectURL(file);
      const newMedia: MediaItem = {
        id: `med-${Date.now()}`,
        name: file.name,
        url: fakeUrl,
        category: selectedCategory === 'all' ? 'Building' : selectedCategory,
        fileSize: `${(file.size / (1024 * 1024)).toFixed(1)} MB`,
        uploadedAt: new Date().toISOString().split('T')[0],
        altText: file.name
      };

      addMediaItem(newMedia);
      toast.success('Media Uploaded', `${file.name} uploaded successfully to media library.`);
    }
  };

  const handleDeleteGallery = (id: string, title: string) => {
    deleteGalleryItem(id);
    toast.warning('Photo Deleted', `Removed "${title}" from gallery.`);
  };

  const handleDeleteMedia = (id: string, name: string) => {
    deleteMediaItem(id);
    toast.warning('Media Asset Deleted', `Removed asset "${name}".`);
  };

  const handleSaveBatch = (
    items: Array<{
      title: string;
      category: string;
      caption: string;
      url: string;
      destination: 'gallery' | 'media';
      featured: boolean;
      fileSize: string;
      name: string;
    }>
  ) => {
    let galCount = 0;
    let medCount = 0;

    items.forEach((item, index) => {
      if (item.destination === 'gallery') {
        galCount++;
        const newItem: GalleryItem = {
          id: `gal-bulk-${Date.now()}-${index}`,
          title: item.title,
          imageUrl: item.url,
          url: item.url,
          description: item.caption,
          caption: item.caption,
          category: item.category,
          date: new Date().toISOString().split('T')[0],
          featured: item.featured,
          hidden: false
        };
        addGalleryItem(newItem);
      } else {
        medCount++;
        const newMedia: MediaItem = {
          id: `med-bulk-${Date.now()}-${index}`,
          name: item.name || item.title,
          url: item.url,
          category: item.category,
          fileSize: item.fileSize || '1.2 MB',
          uploadedAt: new Date().toISOString().split('T')[0],
          altText: item.caption || item.title
        };
        addMediaItem(newMedia);
      }
    });

    toast.success(
      'Bulk Upload Successful',
      `Processed ${items.length} photo(s) (${galCount} added to gallery, ${medCount} added to media assets).`
    );
  };

  return (
    <div className="space-y-8 animate-fadeIn pb-12">
      
      {/* Header */}
      <div className="flex flex-col sm:flex-row justify-between sm:items-center gap-4 bg-white dark:bg-chocolate-900 border border-chocolate-800/10 dark:border-gold-500/20 rounded-3xl p-6 shadow-sm">
        <div>
          <h2 className="font-heading font-extrabold text-xl text-chocolate-900 dark:text-gold-300">
            School Photo Gallery & Media Asset Manager
          </h2>
          <p className="text-xs text-chocolate-600/80 dark:text-warm-bg/70 mt-1">
            Organize campus photography into categories, highlight homepage featured images, and manage uploaded media.
          </p>
        </div>

        {/* Tab Switcher & Upload */}
        <div className="flex items-center space-x-3">
          <div className="bg-soft-beige dark:bg-chocolate-950 p-1 rounded-2xl flex items-center border border-chocolate-800/10">
            <button
              onClick={() => setActiveTab('gallery')}
              className={`px-4 py-2 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                activeTab === 'gallery'
                  ? 'bg-chocolate-800 text-gold-300 shadow-sm'
                  : 'text-chocolate-800 dark:text-warm-bg/70 hover:text-chocolate-900'
              }`}
            >
              Gallery ({gallery.length})
            </button>
            <button
              onClick={() => setActiveTab('media')}
              className={`px-4 py-2 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                activeTab === 'media'
                  ? 'bg-chocolate-800 text-gold-300 shadow-sm'
                  : 'text-chocolate-800 dark:text-warm-bg/70 hover:text-chocolate-900'
              }`}
            >
              Media Assets ({mediaLibrary.length})
            </button>
          </div>

          <button
            type="button"
            onClick={() => setBulkUploadOpen(true)}
            className="px-4 py-2.5 bg-chocolate-900 hover:bg-chocolate-800 text-gold-300 font-bold text-xs rounded-xl shadow-xs flex items-center space-x-2 cursor-pointer border border-gold-500/30 transition-colors"
            title="Upload multiple photos at once with auto thumbnail generation"
          >
            <Upload className="w-4 h-4 text-caramel-400" />
            <span>Bulk Upload</span>
          </button>

          {activeTab === 'gallery' ? (
            <button
              type="button"
              onClick={handleOpenAdd}
              className="px-5 py-2.5 bg-gradient-to-r from-caramel-500 to-caramel-600 hover:from-caramel-600 hover:to-caramel-700 text-white font-bold text-xs rounded-xl shadow-md flex items-center space-x-2 cursor-pointer border border-gold-400/30"
            >
              <Plus className="w-4 h-4" />
              <span>Add Photo</span>
            </button>
          ) : (
            <label className="px-5 py-2.5 bg-gradient-to-r from-caramel-500 to-caramel-600 hover:from-caramel-600 hover:to-caramel-700 text-white font-bold text-xs rounded-xl shadow-md flex items-center space-x-2 cursor-pointer border border-gold-400/30">
              <Upload className="w-4 h-4" />
              <span>Upload Media</span>
              <input type="file" accept="image/*" onChange={handleFileUpload} className="hidden" />
            </label>
          )}
        </div>
      </div>

      {/* Category Filter Pills & Search */}
      <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-4">
        <div className="flex items-center space-x-2 overflow-x-auto pb-2 text-xs custom-scrollbar">
          {categories.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setSelectedCategory(cat)}
              className={`px-3.5 py-2 rounded-xl font-bold capitalize transition-colors cursor-pointer shrink-0 ${
                selectedCategory === cat
                  ? 'bg-caramel-500 text-white shadow-xs'
                  : 'bg-white dark:bg-chocolate-900 text-chocolate-800 dark:text-warm-bg/80 border border-chocolate-800/10'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        <div className="relative min-w-[240px]">
          <Search className="w-4 h-4 text-chocolate-400 absolute left-3.5 top-3" />
          <input
            type="text"
            placeholder={activeTab === 'gallery' ? 'Search gallery photos...' : 'Search media assets...'}
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full bg-white dark:bg-chocolate-900 border border-chocolate-800/20 dark:border-chocolate-800 rounded-2xl pl-10 pr-4 py-2 text-xs text-chocolate-900 dark:text-warm-bg focus:outline-none focus:border-caramel-500"
          />
        </div>
      </div>

      {/* TAB 1: Gallery Grid */}
      {activeTab === 'gallery' && (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {filteredGallery.map((item) => (
            <div
              key={item.id}
              className={`bg-white dark:bg-chocolate-900 border rounded-3xl overflow-hidden shadow-sm space-y-3 relative transition-all duration-300 ${
                item.hidden
                  ? 'opacity-60 border-chocolate-800/20'
                  : 'border-chocolate-800/10 dark:border-gold-500/20 hover:border-caramel-500/50 hover:shadow-md'
              }`}
            >
              <div className="relative group h-44 bg-slate-900">
                <img src={item.url} alt={item.title} className="w-full h-full object-cover" />

                {/* Badges Overlay */}
                <div className="absolute top-2.5 left-2.5 flex space-x-1">
                  <span className="px-2 py-0.5 bg-black/70 text-white font-mono text-[10px] font-bold rounded-md">
                    {item.category}
                  </span>
                </div>

                {/* Hover Crop / Copy Action Controls */}
                <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center space-x-2">
                  <button
                    type="button"
                    onClick={() => {
                      setCropTargetId(item.id);
                      setCropModalOpen(true);
                    }}
                    className="p-2 bg-white/20 text-white hover:bg-white/40 rounded-xl transition-colors cursor-pointer"
                    title="Crop Photo"
                  >
                    <Crop className="w-4 h-4" />
                  </button>

                  <button
                    type="button"
                    onClick={() => handleCopyUrl(item.url)}
                    className="p-2 bg-white/20 text-white hover:bg-white/40 rounded-xl transition-colors cursor-pointer"
                    title="Copy Image URL"
                  >
                    {copiedUrl === item.url ? <Check className="w-4 h-4 text-emerald-400" /> : <Copy className="w-4 h-4" />}
                  </button>

                  <button
                    type="button"
                    onClick={() => {
                      setEditingItem(item);
                      setIsEditing(true);
                    }}
                    className="p-2 bg-caramel-500 text-white hover:bg-caramel-600 rounded-xl transition-colors cursor-pointer"
                    title="Edit Info"
                  >
                    <Edit2 className="w-4 h-4" />
                  </button>
                </div>
              </div>

              <div className="p-4 pt-1 space-y-2">
                <div className="flex justify-between items-start gap-2">
                  <h4 className="font-heading font-bold text-xs text-chocolate-900 dark:text-gold-300 line-clamp-1">
                    {item.title}
                  </h4>

                  <div className="flex items-center space-x-1 shrink-0">
                    <button
                      type="button"
                      onClick={() => {
                        updateGalleryItem(item.id, { featured: !item.featured });
                        toast.info(
                          item.featured ? 'Removed from Featured' : 'Featured on Homepage',
                          `Updated status for ${item.title}`
                        );
                      }}
                      title={item.featured ? 'Featured on Homepage' : 'Not Featured'}
                      className="p-1 text-amber-500 hover:bg-amber-50 rounded-lg cursor-pointer"
                    >
                      {item.featured ? <Star className="w-3.5 h-3.5 fill-amber-500" /> : <StarOff className="w-3.5 h-3.5 text-slate-400" />}
                    </button>

                    <button
                      type="button"
                      onClick={() => {
                        updateGalleryItem(item.id, { hidden: !item.hidden });
                        toast.info(
                          item.hidden ? 'Image Visible' : 'Image Hidden',
                          `Toggled visibility for ${item.title}`
                        );
                      }}
                      className="p-1 text-chocolate-500 hover:text-chocolate-900 rounded-lg cursor-pointer"
                    >
                      {item.hidden ? <EyeOff className="w-3.5 h-3.5 text-rose-500" /> : <Eye className="w-3.5 h-3.5 text-emerald-500" />}
                    </button>

                    <button
                      type="button"
                      onClick={() => handleDeleteGallery(item.id, item.title)}
                      className="p-1 text-rose-600 hover:bg-rose-50 rounded-lg cursor-pointer"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>

                {item.caption && (
                  <p className="text-[11px] text-chocolate-600/80 dark:text-warm-bg/70 line-clamp-2">
                    {item.caption}
                  </p>
                )}
              </div>

            </div>
          ))}
        </div>
      )}

      {/* TAB 2: Media Asset Library */}
      {activeTab === 'media' && (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {filteredMedia.map((media) => (
            <div
              key={media.id}
              className="bg-white dark:bg-chocolate-900 border border-chocolate-800/10 dark:border-gold-500/20 rounded-3xl overflow-hidden shadow-sm hover:shadow-md transition-all space-y-3"
            >
              <div className="relative group h-44 bg-chocolate-950">
                <img src={media.url} alt={media.altText} className="w-full h-full object-cover" />
                <div className="absolute top-2.5 left-2.5">
                  <span className="px-2 py-0.5 bg-black/70 text-white font-mono text-[10px] font-bold rounded-md">
                    {media.category}
                  </span>
                </div>

                <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center space-x-2">
                  <button
                    type="button"
                    onClick={() => handleCopyUrl(media.url)}
                    className="p-2.5 bg-caramel-500 hover:bg-caramel-600 text-white rounded-xl transition-colors cursor-pointer flex items-center space-x-1 text-xs font-bold"
                  >
                    <Copy className="w-4 h-4" />
                    <span>Copy URL</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => handleDeleteMedia(media.id, media.name)}
                    className="p-2.5 bg-rose-600 hover:bg-rose-700 text-white rounded-xl transition-colors cursor-pointer"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>

              <div className="p-4 pt-1 space-y-1">
                <div className="font-heading font-bold text-xs text-chocolate-900 dark:text-gold-300 truncate">
                  {media.name}
                </div>
                <div className="text-[11px] text-chocolate-600/70 dark:text-warm-bg/60 flex justify-between">
                  <span>Size: {media.fileSize}</span>
                  <span>{media.uploadedAt}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Edit Gallery Item Dialog */}
      {isEditing && editingItem && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 backdrop-blur-xs p-4">
          <div className="bg-white dark:bg-chocolate-950 border border-chocolate-800/20 rounded-3xl max-w-lg w-full p-6 space-y-4 shadow-2xl">
            <div className="flex justify-between items-center border-b border-soft-beige dark:border-chocolate-800 pb-3">
              <h3 className="font-heading font-bold text-base text-chocolate-900 dark:text-gold-300">
                {gallery.some((g) => g.id === editingItem.id) ? 'Edit Photo Details' : 'Add Gallery Photo'}
              </h3>
              <button onClick={() => setIsEditing(false)} className="p-1.5 text-chocolate-500">
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleSave} className="space-y-3 text-xs">
              <div className="space-y-1">
                <label className="font-bold text-chocolate-800 dark:text-gold-300">Photo Title *</label>
                <input
                  type="text"
                  required
                  value={editingItem.title}
                  onChange={(e) => setEditingItem({ ...editingItem, title: e.target.value })}
                  placeholder="e.g. Science Laboratory Experiment"
                  className="w-full px-3.5 py-2 bg-soft-beige dark:bg-chocolate-900 border rounded-xl"
                />
              </div>

              <div className="space-y-1">
                <label className="font-bold text-chocolate-800 dark:text-gold-300">Category</label>
                <select
                  value={editingItem.category}
                  onChange={(e) => setEditingItem({ ...editingItem, category: e.target.value })}
                  className="w-full px-3.5 py-2 bg-soft-beige dark:bg-chocolate-900 border rounded-xl font-bold"
                >
                  {categories.filter((c) => c !== 'all').map((cat) => (
                    <option key={cat} value={cat}>
                      {cat}
                    </option>
                  ))}
                </select>
              </div>

              <div className="space-y-1">
                <label className="font-bold text-chocolate-800 dark:text-gold-300">Image URL</label>
                <input
                  type="text"
                  required
                  value={editingItem.url}
                  onChange={(e) => setEditingItem({ ...editingItem, url: e.target.value })}
                  className="w-full px-3.5 py-2 bg-soft-beige dark:bg-chocolate-900 border rounded-xl font-mono text-[11px]"
                />
              </div>

              <div className="space-y-1">
                <label className="font-bold text-chocolate-800 dark:text-gold-300">Caption / Description</label>
                <textarea
                  rows={2}
                  value={editingItem.caption || ''}
                  onChange={(e) => setEditingItem({ ...editingItem, caption: e.target.value })}
                  className="w-full px-3.5 py-2 bg-soft-beige dark:bg-chocolate-900 border rounded-xl"
                />
              </div>

              <div className="flex justify-end space-x-2 pt-3">
                <button
                  type="button"
                  onClick={() => setIsEditing(false)}
                  className="px-4 py-2 bg-soft-beige dark:bg-chocolate-900 rounded-xl"
                >
                  Cancel
                </button>
                <button type="submit" className="px-5 py-2 bg-caramel-500 text-white font-bold rounded-xl">
                  Save Photo
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Photo Crop Modal */}
      {cropModalOpen && cropTargetId && (
        <PhotoCropModal
          isOpen={cropModalOpen}
          onClose={() => {
            setCropModalOpen(false);
            setCropTargetId(null);
          }}
          initialImageUrl={gallery.find((g) => g.id === cropTargetId)?.url || ''}
          onSaveImage={(newUrl) => {
            updateGalleryItem(cropTargetId, { url: newUrl });
            toast.success('Photo Cropped', 'Updated image dimensions.');
          }}
          title="Crop Gallery Image"
        />
      )}

      {/* Bulk Image Upload Modal */}
      {bulkUploadOpen && (
        <BulkImageUploadModal
          isOpen={bulkUploadOpen}
          onClose={() => setBulkUploadOpen(false)}
          categories={categories}
          onSaveBatch={handleSaveBatch}
        />
      )}

    </div>
  );
};

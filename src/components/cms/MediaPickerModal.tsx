import React, { useState } from 'react';
import { useCms } from '../../context/CmsContext';
import { MediaItem } from '../../types';
import { X, Search, Upload, Check, Image as ImageIcon, Plus } from 'lucide-react';
import { useToast } from '../../context/ToastContext';

interface MediaPickerModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSelectImage: (imageUrl: string) => void;
}

export const MediaPickerModal: React.FC<MediaPickerModalProps> = ({
  isOpen,
  onClose,
  onSelectImage
}) => {
  const { mediaLibrary, addMediaItem } = useCms();
  const toast = useToast();

  const [activeCategory, setActiveCategory] = useState<string>('All');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [newImageUrl, setNewImageUrl] = useState<string>('');
  const [newImageName, setNewImageName] = useState<string>('');
  const [showUploadForm, setShowUploadForm] = useState<boolean>(false);

  if (!isOpen) return null;

  const categories = ['All', 'Building', 'Classrooms', 'ICT Lab', 'Transport', 'Faculty', 'Events'];

  const filteredMedia = mediaLibrary.filter((item) => {
    const matchesCat = activeCategory === 'All' || item.category === activeCategory;
    const matchesQuery =
      item.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.altText.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCat && matchesQuery;
  });

  const handleQuickUpload = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newImageUrl) return;

    const newItem: MediaItem = {
      id: `med-${Date.now()}`,
      name: newImageName || 'uploaded_asset.jpg',
      url: newImageUrl,
      category: activeCategory === 'All' ? 'Building' : activeCategory,
      fileSize: '1.1 MB',
      uploadedAt: new Date().toISOString().split('T')[0],
      altText: newImageName || 'Elite Academy Asset'
    };

    addMediaItem(newItem);
    onSelectImage(newImageUrl);
    toast.success('Image Uploaded & Selected', 'Media asset added to library.');
    setShowUploadForm(false);
    setNewImageUrl('');
    setNewImageName('');
    onClose();
  };

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const fakeUrl = URL.createObjectURL(file);
      const newItem: MediaItem = {
        id: `med-${Date.now()}`,
        name: file.name,
        url: fakeUrl,
        category: 'Classrooms',
        fileSize: `${(file.size / (1024 * 1024)).toFixed(1)} MB`,
        uploadedAt: new Date().toISOString().split('T')[0],
        altText: file.name
      };
      addMediaItem(newItem);
      onSelectImage(fakeUrl);
      toast.success('File Uploaded', `${file.name} added to media library and selected.`);
      onClose();
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-md animate-in fade-in duration-200">
      <div className="bg-warm-bg dark:bg-chocolate-950 border border-chocolate-800/30 dark:border-white/10 rounded-3xl max-w-4xl w-full max-h-[85vh] flex flex-col shadow-2xl overflow-hidden">
        
        {/* Header */}
        <div className="px-6 py-4 bg-chocolate-900 text-warm-bg flex items-center justify-between border-b border-chocolate-800">
          <div className="flex items-center space-x-2">
            <ImageIcon className="w-5 h-5 text-gold-400" />
            <h3 className="font-heading font-bold text-lg text-warm-bg">
              Select Image from Media Library
            </h3>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 rounded-xl text-warm-bg/70 hover:text-white hover:bg-white/10 transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Controls */}
        <div className="p-6 border-b border-soft-beige dark:border-chocolate-900 space-y-4">
          <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3">
            {/* Search */}
            <div className="relative flex-1">
              <Search className="w-4 h-4 text-chocolate-400 absolute left-3.5 top-3" />
              <input
                type="text"
                placeholder="Search media files by name..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full bg-soft-beige dark:bg-chocolate-900 border border-chocolate-800/20 dark:border-chocolate-800 rounded-xl pl-10 pr-4 py-2.5 text-xs text-chocolate-900 dark:text-warm-bg focus:outline-none focus:border-caramel-500"
              />
            </div>

            {/* Upload Action */}
            <div className="flex items-center space-x-2">
              <label className="py-2.5 px-4 rounded-xl bg-caramel-500 hover:bg-caramel-600 text-white font-semibold text-xs transition-all shadow-md flex items-center space-x-1.5 cursor-pointer">
                <Upload className="w-4 h-4" />
                <span>Upload New File</span>
                <input
                  type="file"
                  accept="image/*"
                  onChange={handleFileUpload}
                  className="hidden"
                />
              </label>

              <button
                type="button"
                onClick={() => setShowUploadForm(!showUploadForm)}
                className="py-2.5 px-3 rounded-xl bg-chocolate-800 hover:bg-chocolate-700 text-gold-300 text-xs font-semibold transition-colors cursor-pointer"
              >
                <Plus className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Quick URL form */}
          {showUploadForm && (
            <form onSubmit={handleQuickUpload} className="p-4 rounded-2xl bg-chocolate-900/50 border border-gold-500/20 space-y-3">
              <div className="text-xs font-bold text-gold-300">Add External Image URL</div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <input
                  type="url"
                  required
                  placeholder="Image URL (https://images.unsplash.com/...)"
                  value={newImageUrl}
                  onChange={(e) => setNewImageUrl(e.target.value)}
                  className="bg-chocolate-950 border border-chocolate-700 rounded-xl px-3 py-2 text-xs text-white focus:outline-none"
                />
                <input
                  type="text"
                  placeholder="Asset label / name"
                  value={newImageName}
                  onChange={(e) => setNewImageName(e.target.value)}
                  className="bg-chocolate-950 border border-chocolate-700 rounded-xl px-3 py-2 text-xs text-white focus:outline-none"
                />
              </div>
              <button
                type="submit"
                className="py-2 px-4 rounded-xl bg-gold-500 hover:bg-gold-600 text-chocolate-950 font-bold text-xs"
              >
                Add & Select Image
              </button>
            </form>
          )}

          {/* Categories */}
          <div className="flex items-center space-x-2 overflow-x-auto pb-1 custom-scrollbar text-xs">
            {categories.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setActiveCategory(cat)}
                className={`px-3 py-1.5 rounded-lg font-medium whitespace-nowrap cursor-pointer transition-colors ${
                  activeCategory === cat
                    ? 'bg-chocolate-800 text-gold-300 font-semibold'
                    : 'bg-soft-beige dark:bg-chocolate-900 text-dark-brown/70 dark:text-warm-bg/70 hover:bg-chocolate-800/20'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* Media Grid */}
        <div className="flex-1 overflow-y-auto p-6 custom-scrollbar">
          {filteredMedia.length === 0 ? (
            <div className="text-center py-12 text-chocolate-900/60 dark:text-warm-bg/60 text-xs">
              No media files found matching your criteria.
            </div>
          ) : (
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
              {filteredMedia.map((item) => (
                <div
                  key={item.id}
                  onClick={() => {
                    onSelectImage(item.url);
                    toast.success('Image Selected', `Applied ${item.name} to form.`);
                    onClose();
                  }}
                  className="group relative rounded-2xl overflow-hidden bg-chocolate-900/10 border border-chocolate-800/20 dark:border-white/10 aspect-square cursor-pointer hover:border-caramel-500 transition-all shadow-sm hover:shadow-lg"
                >
                  <img
                    src={item.url}
                    alt={item.altText}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity p-3 flex flex-col justify-end text-white text-xs">
                    <div className="font-bold truncate">{item.name}</div>
                    <div className="text-[10px] text-warm-bg/80">{item.category} • {item.fileSize}</div>
                    <div className="mt-2 py-1 px-2 rounded-lg bg-caramel-500 text-white font-bold text-[10px] text-center">
                      Click to Select
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="px-6 py-3 bg-soft-beige dark:bg-chocolate-900 border-t border-chocolate-800/20 dark:border-chocolate-800 flex items-center justify-between text-xs">
          <span className="text-chocolate-900/70 dark:text-warm-bg/70">
            {filteredMedia.length} assets available
          </span>
          <button
            type="button"
            onClick={onClose}
            className="py-2 px-4 rounded-xl bg-chocolate-800 text-gold-300 font-semibold"
          >
            Cancel
          </button>
        </div>

      </div>
    </div>
  );
};

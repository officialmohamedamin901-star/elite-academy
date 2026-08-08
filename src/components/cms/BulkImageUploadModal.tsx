import React, { useState, useRef } from 'react';
import {
  Upload,
  X,
  Image as ImageIcon,
  Check,
  Sparkles,
  Trash2,
  FolderOpen,
  Layers,
  Star,
  StarOff,
  Eye,
  FileImage,
  ArrowRight
} from 'lucide-react';

export interface BulkUploadQueueItem {
  id: string;
  file: File;
  name: string;
  size: string;
  title: string;
  category: string;
  caption: string;
  url: string;
  destination: 'gallery' | 'media';
  featured: boolean;
}

interface BulkImageUploadModalProps {
  isOpen: boolean;
  onClose: () => void;
  categories: string[];
  onSaveBatch: (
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
  ) => void;
}

export const BulkImageUploadModal: React.FC<BulkImageUploadModalProps> = ({
  isOpen,
  onClose,
  categories,
  onSaveBatch
}) => {
  const [dragActive, setDragActive] = useState(false);
  const [bulkQueue, setBulkQueue] = useState<BulkUploadQueueItem[]>([]);
  const [isProcessing, setIsProcessing] = useState(false);

  // Global Bulk Controls
  const [globalCategory, setGlobalCategory] = useState<string>('Events');
  const [globalDestination, setGlobalDestination] = useState<'gallery' | 'media'>('gallery');

  const fileInputRef = useRef<HTMLInputElement>(null);

  if (!isOpen) return null;

  // Helper: Format filename to Title Case
  const formatFilenameToTitle = (filename: string): string => {
    const nameWithoutExt = filename.substring(0, filename.lastIndexOf('.')) || filename;
    return nameWithoutExt
      .replace(/[-_]/g, ' ')
      .replace(/\b\w/g, (char) => char.toUpperCase());
  };

  // Helper: Generate thumbnail via HTML Canvas
  const generateCanvasThumbnail = (file: File): Promise<string> => {
    return new Promise((resolve) => {
      const reader = new FileReader();
      reader.onload = (e) => {
        const img = new Image();
        img.onload = () => {
          const canvas = document.createElement('canvas');
          const maxDim = 800;
          let width = img.width;
          let height = img.height;

          if (width > height) {
            if (width > maxDim) {
              height = Math.round((height * maxDim) / width);
              width = maxDim;
            }
          } else {
            if (height > maxDim) {
              width = Math.round((width * maxDim) / height);
              height = maxDim;
            }
          }

          canvas.width = width;
          canvas.height = height;
          const ctx = canvas.getContext('2d');
          if (ctx) {
            ctx.drawImage(img, 0, 0, width, height);
            resolve(canvas.toDataURL('image/jpeg', 0.85));
          } else {
            resolve(e.target?.result as string);
          }
        };
        img.onerror = () => resolve(URL.createObjectURL(file));
        img.src = e.target?.result as string;
      };
      reader.onerror = () => resolve(URL.createObjectURL(file));
      reader.readAsDataURL(file);
    });
  };

  // Process selected file list
  const handleFiles = async (files: FileList | File[]) => {
    const fileArray = Array.from(files).filter((f) => f.type.startsWith('image/'));
    if (fileArray.length === 0) return;

    setIsProcessing(true);

    const newItems: BulkUploadQueueItem[] = [];

    for (let i = 0; i < fileArray.length; i++) {
      const file = fileArray[i];
      const thumbnailUrl = await generateCanvasThumbnail(file);
      const formattedTitle = formatFilenameToTitle(file.name);
      const sizeMB = (file.size / (1024 * 1024)).toFixed(1);

      newItems.push({
        id: `bulk-${Date.now()}-${i}-${Math.random().toString(36).substr(2, 4)}`,
        file,
        name: file.name,
        size: `${sizeMB} MB`,
        title: formattedTitle,
        category: globalCategory,
        caption: `Captured photo from ${formattedTitle}`,
        url: thumbnailUrl,
        destination: globalDestination,
        featured: false
      });
    }

    setBulkQueue((prev) => [...prev, ...newItems]);
    setIsProcessing(false);
  };

  const handleDrag = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === 'dragenter' || e.type === 'dragover') {
      setDragActive(true);
    } else if (e.type === 'dragleave') {
      setDragActive(false);
    }
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);
    if (e.dataTransfer.files && e.dataTransfer.files.length > 0) {
      handleFiles(e.dataTransfer.files);
    }
  };

  const handleFileInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files.length > 0) {
      handleFiles(e.target.files);
    }
  };

  const handleUpdateQueueItem = (id: string, updates: Partial<BulkUploadQueueItem>) => {
    setBulkQueue((prev) => prev.map((item) => (item.id === id ? { ...item, ...updates } : item)));
  };

  const handleRemoveQueueItem = (id: string) => {
    setBulkQueue((prev) => prev.filter((item) => item.id !== id));
  };

  const handleApplyGlobalCategory = () => {
    setBulkQueue((prev) => prev.map((item) => ({ ...item, category: globalCategory })));
  };

  const handleApplyGlobalDestination = (dest: 'gallery' | 'media') => {
    setGlobalDestination(dest);
    setBulkQueue((prev) => prev.map((item) => ({ ...item, destination: dest })));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (bulkQueue.length === 0) return;

    const formattedPayload = bulkQueue.map((item) => ({
      title: item.title,
      category: item.category,
      caption: item.caption,
      url: item.url,
      destination: item.destination,
      featured: item.featured,
      fileSize: item.size,
      name: item.name
    }));

    onSaveBatch(formattedPayload);
    setBulkQueue([]);
    onClose();
  };

  const availableCategories = categories.filter((c) => c !== 'all');

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm p-4 sm:p-6 animate-fadeIn">
      <div className="bg-white dark:bg-chocolate-950 border border-chocolate-800/20 dark:border-gold-500/20 rounded-3xl max-w-4xl w-full max-h-[90vh] flex flex-col shadow-2xl overflow-hidden">
        
        {/* Header */}
        <div className="p-5 sm:p-6 bg-chocolate-950 text-warm-bg border-b border-gold-500/20 flex justify-between items-center shrink-0">
          <div className="flex items-center space-x-3">
            <div className="p-2.5 bg-caramel-500/20 text-caramel-400 rounded-2xl border border-gold-500/30">
              <Upload className="w-6 h-6 text-gold-300" />
            </div>
            <div>
              <h3 className="font-heading font-extrabold text-lg text-gold-300">
                Bulk Image Upload & Automated Metadata Studio
              </h3>
              <p className="text-xs text-warm-bg/70 mt-0.5">
                Drag and drop multiple images at once to generate automatic thumbnails and customize captions.
              </p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-2 text-warm-bg/60 hover:text-warm-bg hover:bg-chocolate-800 rounded-xl transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content Body */}
        <div className="p-5 sm:p-6 overflow-y-auto space-y-6 flex-1 custom-scrollbar">
          
          {/* Drag and Drop Zone */}
          <div
            onDragEnter={handleDrag}
            onDragLeave={handleDrag}
            onDragOver={handleDrag}
            onDrop={handleDrop}
            onClick={() => fileInputRef.current?.click()}
            className={`border-2 border-dashed rounded-3xl p-8 text-center transition-all cursor-pointer flex flex-col items-center justify-center space-y-3 ${
              dragActive
                ? 'border-caramel-500 bg-caramel-500/10 scale-[0.99]'
                : 'border-chocolate-800/20 dark:border-gold-500/20 bg-soft-beige/50 dark:bg-chocolate-900/40 hover:border-caramel-500/50 hover:bg-soft-beige'
            }`}
          >
            <input
              ref={fileInputRef}
              type="file"
              multiple
              accept="image/*"
              onChange={handleFileInputChange}
              className="hidden"
            />

            <div className="w-14 h-14 rounded-2xl bg-caramel-500/10 text-caramel-500 flex items-center justify-center border border-caramel-500/20 shadow-inner">
              <FileImage className="w-7 h-7 text-caramel-500" />
            </div>

            <div className="space-y-1">
              <p className="font-heading font-bold text-sm text-chocolate-900 dark:text-gold-300">
                Drag & Drop Multiple Image Files Here
              </p>
              <p className="text-xs text-chocolate-600/80 dark:text-warm-bg/70">
                or <span className="text-caramel-600 dark:text-gold-400 font-bold underline">click to select photos</span> from your computer (PNG, JPG, WEBP)
              </p>
            </div>

            <span className="px-3 py-1 bg-chocolate-900/5 dark:bg-chocolate-800/60 rounded-full text-[11px] font-mono text-chocolate-700 dark:text-warm-bg/70">
              Supports simultaneous batch processing
            </span>
          </div>

          {/* Processing Indicator */}
          {isProcessing && (
            <div className="p-4 bg-caramel-500/10 rounded-2xl border border-caramel-500/20 flex items-center justify-center space-x-3 text-xs font-bold text-caramel-600 dark:text-gold-400">
              <Sparkles className="w-4 h-4 animate-spin text-caramel-500" />
              <span>Generating crisp canvas thumbnails for uploaded photos...</span>
            </div>
          )}

          {/* Queue Items Section */}
          {bulkQueue.length > 0 && (
            <div className="space-y-4">
              
              {/* Batch Quick Controls Bar */}
              <div className="p-4 bg-chocolate-900 text-warm-bg rounded-2xl border border-gold-500/20 flex flex-col md:flex-row items-start md:items-center justify-between gap-4 text-xs">
                <div className="flex items-center space-x-2 font-bold text-gold-300">
                  <Sparkles className="w-4 h-4 text-caramel-400" />
                  <span>Batch Quick Controls ({bulkQueue.length} Images Queued)</span>
                </div>

                <div className="flex flex-wrap items-center gap-3 w-full md:w-auto">
                  {/* Category Bulk Apply */}
                  <div className="flex items-center space-x-1.5">
                    <span className="text-[11px] text-warm-bg/70">Set Category:</span>
                    <select
                      value={globalCategory}
                      onChange={(e) => setGlobalCategory(e.target.value)}
                      className="px-2.5 py-1.5 bg-chocolate-950 text-gold-300 rounded-xl border border-gold-500/30 text-xs font-bold focus:outline-none"
                    >
                      {availableCategories.map((c) => (
                        <option key={c} value={c}>
                          {c}
                        </option>
                      ))}
                    </select>
                    <button
                      type="button"
                      onClick={handleApplyGlobalCategory}
                      className="px-2.5 py-1.5 bg-caramel-500 hover:bg-caramel-600 text-white rounded-xl font-bold cursor-pointer transition-colors"
                    >
                      Apply to All
                    </button>
                  </div>

                  {/* Destination Bulk Apply */}
                  <div className="flex items-center space-x-1 bg-chocolate-950 p-1 rounded-xl border border-gold-500/20">
                    <button
                      type="button"
                      onClick={() => handleApplyGlobalDestination('gallery')}
                      className={`px-3 py-1 rounded-lg text-[11px] font-bold transition-all cursor-pointer ${
                        globalDestination === 'gallery'
                          ? 'bg-caramel-500 text-white'
                          : 'text-warm-bg/70 hover:text-warm-bg'
                      }`}
                    >
                      All to Gallery
                    </button>
                    <button
                      type="button"
                      onClick={() => handleApplyGlobalDestination('media')}
                      className={`px-3 py-1 rounded-lg text-[11px] font-bold transition-all cursor-pointer ${
                        globalDestination === 'media'
                          ? 'bg-caramel-500 text-white'
                          : 'text-warm-bg/70 hover:text-warm-bg'
                      }`}
                    >
                      All to Media Assets
                    </button>
                  </div>
                </div>
              </div>

              {/* Items List */}
              <div className="space-y-3 max-h-[360px] overflow-y-auto pr-1 custom-scrollbar">
                {bulkQueue.map((item, idx) => (
                  <div
                    key={item.id}
                    className="p-4 bg-white dark:bg-chocolate-900 rounded-2xl border border-chocolate-800/10 dark:border-gold-500/20 flex flex-col md:flex-row items-start md:items-center justify-between gap-4 shadow-xs hover:border-caramel-500/40 transition-all"
                  >
                    {/* Thumbnail & File Meta */}
                    <div className="flex items-center space-x-3 min-w-0 w-full md:w-auto">
                      <div className="w-16 h-16 rounded-xl overflow-hidden bg-slate-900 border border-chocolate-800/20 shrink-0 relative">
                        <img src={item.url} alt={item.title} className="w-full h-full object-cover" />
                        <span className="absolute bottom-1 right-1 px-1.5 py-0.5 bg-black/80 text-[9px] font-mono font-bold text-white rounded">
                          #{idx + 1}
                        </span>
                      </div>

                      <div className="space-y-1 min-w-0 flex-1">
                        <div className="flex items-center space-x-2">
                          <input
                            type="text"
                            value={item.title}
                            onChange={(e) => handleUpdateQueueItem(item.id, { title: e.target.value })}
                            placeholder="Photo Title..."
                            className="font-heading font-bold text-xs text-chocolate-900 dark:text-gold-300 bg-soft-beige dark:bg-chocolate-950 border border-chocolate-800/10 rounded-lg px-2.5 py-1 w-full focus:outline-none focus:border-caramel-500"
                          />
                        </div>

                        <div className="flex items-center space-x-2 text-[10px] text-chocolate-500 dark:text-warm-bg/60">
                          <span className="font-mono truncate max-w-[150px]">{item.name}</span>
                          <span>•</span>
                          <span className="font-mono">{item.size}</span>
                        </div>
                      </div>
                    </div>

                    {/* Metadata Controls */}
                    <div className="flex flex-wrap items-center gap-2.5 w-full md:w-auto justify-between md:justify-end border-t md:border-t-0 pt-3 md:pt-0 border-chocolate-800/10">
                      
                      {/* Category Selector */}
                      <select
                        value={item.category}
                        onChange={(e) => handleUpdateQueueItem(item.id, { category: e.target.value })}
                        className="px-2.5 py-1.5 bg-soft-beige dark:bg-chocolate-950 text-chocolate-900 dark:text-warm-bg border border-chocolate-800/10 rounded-xl text-xs font-bold focus:outline-none"
                      >
                        {availableCategories.map((c) => (
                          <option key={c} value={c}>
                            {c}
                          </option>
                        ))}
                      </select>

                      {/* Destination Pill */}
                      <div className="flex items-center bg-soft-beige dark:bg-chocolate-950 p-0.5 rounded-xl border border-chocolate-800/10">
                        <button
                          type="button"
                          onClick={() => handleUpdateQueueItem(item.id, { destination: 'gallery' })}
                          className={`px-2.5 py-1 rounded-lg text-[10px] font-bold cursor-pointer transition-colors ${
                            item.destination === 'gallery'
                              ? 'bg-chocolate-900 text-gold-300'
                              : 'text-chocolate-600 dark:text-warm-bg/60'
                          }`}
                        >
                          Gallery
                        </button>
                        <button
                          type="button"
                          onClick={() => handleUpdateQueueItem(item.id, { destination: 'media' })}
                          className={`px-2.5 py-1 rounded-lg text-[10px] font-bold cursor-pointer transition-colors ${
                            item.destination === 'media'
                              ? 'bg-chocolate-900 text-gold-300'
                              : 'text-chocolate-600 dark:text-warm-bg/60'
                          }`}
                        >
                          Media
                        </button>
                      </div>

                      {/* Featured Toggle */}
                      {item.destination === 'gallery' && (
                        <button
                          type="button"
                          onClick={() => handleUpdateQueueItem(item.id, { featured: !item.featured })}
                          className={`p-2 rounded-xl transition-colors cursor-pointer ${
                            item.featured
                              ? 'bg-amber-500/10 text-amber-500 border border-amber-500/30'
                              : 'bg-soft-beige dark:bg-chocolate-950 text-slate-400 border border-chocolate-800/10'
                          }`}
                          title={item.featured ? 'Featured on Homepage' : 'Mark as Featured'}
                        >
                          {item.featured ? (
                            <Star className="w-4 h-4 fill-amber-500" />
                          ) : (
                            <StarOff className="w-4 h-4" />
                          )}
                        </button>
                      )}

                      {/* Remove item */}
                      <button
                        type="button"
                        onClick={() => handleRemoveQueueItem(item.id)}
                        className="p-2 text-rose-500 hover:bg-rose-50 dark:hover:bg-rose-950/40 rounded-xl transition-colors cursor-pointer"
                        title="Remove from batch"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Footer Actions */}
        <div className="p-5 bg-chocolate-950 border-t border-gold-500/20 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs">
          <div className="text-warm-bg/70 text-center sm:text-left">
            <strong>{bulkQueue.length}</strong> photo(s) ready in queue
          </div>

          <div className="flex items-center space-x-3 w-full sm:w-auto justify-end">
            {bulkQueue.length > 0 && (
              <button
                type="button"
                onClick={() => setBulkQueue([])}
                className="px-4 py-2.5 bg-chocolate-900 hover:bg-chocolate-800 text-warm-bg/80 hover:text-warm-bg rounded-xl font-bold cursor-pointer transition-colors"
              >
                Clear Queue
              </button>
            )}

            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2.5 bg-chocolate-900 text-warm-bg/80 rounded-xl font-bold cursor-pointer"
            >
              Cancel
            </button>

            <button
              type="button"
              disabled={bulkQueue.length === 0}
              onClick={handleSubmit}
              className="px-6 py-2.5 bg-gradient-to-r from-caramel-500 to-caramel-600 hover:from-caramel-600 text-white font-bold rounded-xl shadow-md disabled:opacity-40 disabled:cursor-not-allowed flex items-center space-x-2 cursor-pointer transition-all border border-gold-400/30"
            >
              <Check className="w-4 h-4" />
              <span>Commit & Upload All {bulkQueue.length > 0 ? `(${bulkQueue.length})` : ''}</span>
            </button>
          </div>
        </div>

      </div>
    </div>
  );
};

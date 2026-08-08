import React, { useState } from 'react';
import {
  X,
  RotateCw,
  Crop,
  Upload,
  Check,
  Image as ImageIcon,
  Sparkles
} from 'lucide-react';

interface PhotoCropModalProps {
  isOpen: boolean;
  onClose: () => void;
  initialImageUrl: string;
  onSaveImage: (croppedUrl: string) => void;
  title?: string;
}

export const PhotoCropModal: React.FC<PhotoCropModalProps> = ({
  isOpen,
  onClose,
  initialImageUrl,
  onSaveImage,
  title = 'Edit & Crop Photo'
}) => {
  const [imageUrl, setImageUrl] = useState(initialImageUrl);
  const [rotation, setRotation] = useState(0);
  const [zoom, setZoom] = useState(1);
  const [aspectRatio, setAspectRatio] = useState<'1:1' | '4:3' | '16:9'>('1:1');
  const [customUrlInput, setCustomUrlInput] = useState('');

  if (!isOpen) return null;

  const handleRotate = () => {
    setRotation((prev) => (prev + 90) % 360);
  };

  const handleApplyPresetPhoto = (presetUrl: string) => {
    setImageUrl(presetUrl);
  };

  const handleSave = () => {
    onSaveImage(imageUrl);
    onClose();
  };

  const PRESET_SCHOOL_PHOTOS = [
    'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=800&q=80',
    'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=800&q=80',
    'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=800&q=80',
    'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=800&q=80',
    'https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&w=800&q=80',
    'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&w=800&q=80'
  ];

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 backdrop-blur-xs p-4">
      <div className="bg-white dark:bg-chocolate-950 border border-chocolate-800/20 dark:border-gold-500/30 rounded-3xl max-w-2xl w-full p-6 space-y-6 shadow-2xl relative overflow-hidden animate-scaleUp">
        
        {/* Modal Header */}
        <div className="flex justify-between items-center border-b border-soft-beige dark:border-chocolate-800 pb-4">
          <div className="flex items-center space-x-2">
            <Crop className="w-5 h-5 text-caramel-500" />
            <h3 className="font-heading font-bold text-lg text-chocolate-900 dark:text-gold-300">
              {title}
            </h3>
          </div>

          <button
            onClick={onClose}
            className="p-2 text-chocolate-500 hover:text-chocolate-900 dark:text-warm-bg/60 dark:hover:text-warm-bg rounded-xl hover:bg-soft-beige dark:hover:bg-chocolate-900 transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Main Crop & Edit Viewport */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          
          {/* Image Preview Canvas */}
          <div className="bg-slate-900 rounded-2xl p-4 flex flex-col items-center justify-center min-h-[220px] relative overflow-hidden border border-slate-800">
            <div
              className="transition-transform duration-300 max-h-[200px] flex items-center justify-center"
              style={{
                transform: `rotate(${rotation}deg) scale(${zoom})`
              }}
            >
              <img
                src={imageUrl || 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=800&q=80'}
                alt="Preview"
                className={`max-h-[180px] object-cover rounded-xl shadow-lg ${
                  aspectRatio === '1:1'
                    ? 'aspect-square w-40'
                    : aspectRatio === '4:3'
                    ? 'aspect-4/3 w-48'
                    : 'aspect-16/9 w-56'
                }`}
              />
            </div>

            <div className="absolute bottom-2 left-2 right-2 bg-black/60 backdrop-blur-md rounded-xl p-2 flex justify-between items-center text-[11px] text-white">
              <span>Zoom: {Math.round(zoom * 100)}%</span>
              <span>Rotation: {rotation}°</span>
              <span>Ratio: {aspectRatio}</span>
            </div>
          </div>

          {/* Controls & Preset Select */}
          <div className="space-y-4">
            
            {/* Custom Image URL input */}
            <div className="space-y-1.5">
              <label className="text-xs font-bold text-chocolate-800 dark:text-gold-300">
                Image URL / Asset Link
              </label>
              <div className="flex space-x-2">
                <input
                  type="text"
                  value={customUrlInput}
                  onChange={(e) => setCustomUrlInput(e.target.value)}
                  placeholder="https://images.unsplash.com/..."
                  className="flex-1 px-3 py-2 bg-soft-beige dark:bg-chocolate-900 border border-chocolate-800/20 dark:border-chocolate-800 rounded-xl text-xs text-chocolate-900 dark:text-warm-bg focus:outline-none focus:ring-2 focus:ring-caramel-500"
                />
                <button
                  type="button"
                  onClick={() => {
                    if (customUrlInput.trim()) setImageUrl(customUrlInput.trim());
                  }}
                  className="px-3 py-2 bg-caramel-500 text-white font-bold text-xs rounded-xl hover:bg-caramel-600 transition-colors"
                >
                  Apply
                </button>
              </div>
            </div>

            {/* Transform Controls */}
            <div className="space-y-2">
              <label className="text-xs font-bold text-chocolate-800 dark:text-gold-300">
                Adjustments
              </label>
              <div className="flex flex-wrap gap-2">
                <button
                  type="button"
                  onClick={handleRotate}
                  className="px-3 py-1.5 bg-soft-beige dark:bg-chocolate-900 text-chocolate-800 dark:text-warm-bg rounded-xl text-xs font-semibold hover:bg-caramel-100 dark:hover:bg-chocolate-800 flex items-center space-x-1.5 cursor-pointer border border-chocolate-800/10"
                >
                  <RotateCw className="w-3.5 h-3.5 text-caramel-500" />
                  <span>Rotate 90°</span>
                </button>

                <button
                  type="button"
                  onClick={() => setZoom((z) => (z >= 1.5 ? 1 : z + 0.2))}
                  className="px-3 py-1.5 bg-soft-beige dark:bg-chocolate-900 text-chocolate-800 dark:text-warm-bg rounded-xl text-xs font-semibold hover:bg-caramel-100 dark:hover:bg-chocolate-800 flex items-center space-x-1.5 cursor-pointer border border-chocolate-800/10"
                >
                  <Crop className="w-3.5 h-3.5 text-caramel-500" />
                  <span>Zoom +</span>
                </button>

                <div className="flex bg-soft-beige dark:bg-chocolate-900 p-1 rounded-xl border border-chocolate-800/10 text-[11px] font-mono">
                  {(['1:1', '4:3', '16:9'] as const).map((r) => (
                    <button
                      key={r}
                      type="button"
                      onClick={() => setAspectRatio(r)}
                      className={`px-2 py-0.5 rounded-lg font-bold transition-colors ${
                        aspectRatio === r
                          ? 'bg-caramel-500 text-white'
                          : 'text-chocolate-800 dark:text-warm-bg/70'
                      }`}
                    >
                      {r}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* Preset Stock Portraits */}
            <div className="space-y-2">
              <label className="text-xs font-bold text-chocolate-800 dark:text-gold-300 flex justify-between">
                <span>Select Stock Portrait</span>
                <span className="text-[10px] text-caramel-600 dark:text-gold-400">Sample Photos</span>
              </label>
              <div className="grid grid-cols-6 gap-2">
                {PRESET_SCHOOL_PHOTOS.map((url, idx) => (
                  <button
                    key={idx}
                    type="button"
                    onClick={() => handleApplyPresetPhoto(url)}
                    className={`rounded-xl overflow-hidden border-2 transition-all cursor-pointer ${
                      imageUrl === url
                        ? 'border-caramel-500 scale-105 shadow-md'
                        : 'border-transparent opacity-70 hover:opacity-100'
                    }`}
                  >
                    <img src={url} alt={`Preset ${idx}`} className="w-full h-10 object-cover" />
                  </button>
                ))}
              </div>
            </div>

          </div>

        </div>

        {/* Modal Footer */}
        <div className="flex justify-end space-x-3 border-t border-soft-beige dark:border-chocolate-800 pt-4">
          <button
            type="button"
            onClick={onClose}
            className="px-5 py-2.5 bg-soft-beige dark:bg-chocolate-900 hover:bg-caramel-100 dark:hover:bg-chocolate-800 text-chocolate-900 dark:text-warm-bg font-bold text-xs rounded-xl transition-colors cursor-pointer"
          >
            Cancel
          </button>
          <button
            type="button"
            onClick={handleSave}
            className="px-6 py-2.5 bg-gradient-to-r from-caramel-500 to-caramel-600 hover:from-caramel-600 hover:to-caramel-700 text-white font-bold text-xs rounded-xl shadow-md flex items-center space-x-2 transition-all cursor-pointer"
          >
            <Check className="w-4 h-4" />
            <span>Apply Photo Changes</span>
          </button>
        </div>

      </div>
    </div>
  );
};

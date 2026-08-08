import React from 'react';
import { GalleryItem } from '../types';
import { X, Calendar, Tag } from 'lucide-react';

interface LightboxProps {
  item: GalleryItem | null;
  onClose: () => void;
}

export const Lightbox: React.FC<LightboxProps> = ({ item, onClose }) => {
  if (!item) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-chocolate-950/90 backdrop-blur-md animate-in fade-in duration-200">
      <div className="relative max-w-4xl w-full bg-chocolate-900 border border-gold-500/30 rounded-3xl overflow-hidden shadow-2xl flex flex-col max-h-[90vh]">
        
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 z-10 p-2.5 bg-chocolate-950/80 hover:bg-chocolate-950 text-gold-300 rounded-full border border-gold-500/30 transition-transform hover:scale-110 cursor-pointer"
          title="Close Lightbox"
        >
          <X className="w-6 h-6" />
        </button>

        {/* Image Display */}
        <div className="relative bg-black flex justify-center items-center overflow-hidden min-h-[300px] max-h-[60vh]">
          <img
            src={item.imageUrl}
            alt={item.title}
            className="w-full h-full object-contain max-h-[60vh]"
          />
        </div>

        {/* Image Caption & Info */}
        <div className="p-6 bg-chocolate-950 text-warm-bg space-y-3">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h3 className="font-heading font-bold text-xl text-gold-300">
              {item.title}
            </h3>
            <div className="flex items-center space-x-3 text-xs text-gold-400/80">
              <span className="flex items-center space-x-1 px-2.5 py-1 bg-chocolate-900 rounded-lg border border-gold-500/20">
                <Tag className="w-3 h-3 text-caramel-400" />
                <span>{item.category}</span>
              </span>
              <span className="flex items-center space-x-1">
                <Calendar className="w-3.5 h-3.5" />
                <span>{item.date}</span>
              </span>
            </div>
          </div>

          <p className="text-sm text-warm-bg/80 leading-relaxed">
            {item.description}
          </p>
        </div>

      </div>
    </div>
  );
};

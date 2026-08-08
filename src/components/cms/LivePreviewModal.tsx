import React, { useState } from 'react';
import {
  X,
  Monitor,
  Tablet,
  Smartphone,
  RotateCcw,
  ExternalLink,
  Sparkles,
  Eye
} from 'lucide-react';

interface LivePreviewModalProps {
  isOpen: boolean;
  onClose: () => void;
  onReturnToWebsite: () => void;
}

export const LivePreviewModal: React.FC<LivePreviewModalProps> = ({
  isOpen,
  onClose,
  onReturnToWebsite
}) => {
  const [deviceFrame, setDeviceFrame] = useState<'desktop' | 'tablet' | 'mobile'>('desktop');
  const [key, setKey] = useState(0);

  if (!isOpen) return null;

  const currentOrigin = typeof window !== 'undefined' ? window.location.origin : '';

  return (
    <div className="fixed inset-0 z-50 flex flex-col bg-black/85 backdrop-blur-md">
      
      {/* Top Preview Control Header */}
      <div className="bg-chocolate-950 border-b border-chocolate-800 px-6 py-3 flex items-center justify-between text-warm-bg">
        <div className="flex items-center space-x-3">
          <div className="w-8 h-8 rounded-xl bg-gradient-to-tr from-caramel-500 to-gold-400 text-chocolate-950 font-heading font-black flex items-center justify-center text-xs shadow-md">
            EIA
          </div>
          <div>
            <h3 className="font-heading font-bold text-sm text-gold-300">
              Live School Website Preview
            </h3>
            <p className="text-[11px] text-warm-bg/60 font-mono">
              Real-time rendering with active CMS data
            </p>
          </div>
        </div>

        {/* Device Frame Viewport Selectors */}
        <div className="flex items-center space-x-1.5 bg-chocolate-900 p-1 rounded-2xl border border-chocolate-800">
          <button
            type="button"
            onClick={() => setDeviceFrame('desktop')}
            className={`px-3 py-1.5 rounded-xl font-bold text-xs flex items-center space-x-1.5 transition-all cursor-pointer ${
              deviceFrame === 'desktop'
                ? 'bg-caramel-500 text-white shadow-md'
                : 'text-warm-bg/70 hover:text-warm-bg'
            }`}
          >
            <Monitor className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">Desktop</span>
          </button>

          <button
            type="button"
            onClick={() => setDeviceFrame('tablet')}
            className={`px-3 py-1.5 rounded-xl font-bold text-xs flex items-center space-x-1.5 transition-all cursor-pointer ${
              deviceFrame === 'tablet'
                ? 'bg-caramel-500 text-white shadow-md'
                : 'text-warm-bg/70 hover:text-warm-bg'
            }`}
          >
            <Tablet className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">Tablet</span>
          </button>

          <button
            type="button"
            onClick={() => setDeviceFrame('mobile')}
            className={`px-3 py-1.5 rounded-xl font-bold text-xs flex items-center space-x-1.5 transition-all cursor-pointer ${
              deviceFrame === 'mobile'
                ? 'bg-caramel-500 text-white shadow-md'
                : 'text-warm-bg/70 hover:text-warm-bg'
            }`}
          >
            <Smartphone className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">Mobile</span>
          </button>
        </div>

        {/* Right Actions */}
        <div className="flex items-center space-x-2">
          <button
            type="button"
            onClick={() => setKey((k) => k + 1)}
            title="Reload Preview Frame"
            className="p-2 bg-chocolate-900 hover:bg-chocolate-800 text-gold-300 rounded-xl transition-colors cursor-pointer border border-chocolate-800"
          >
            <RotateCcw className="w-4 h-4" />
          </button>

          <button
            type="button"
            onClick={onReturnToWebsite}
            className="px-4 py-2 bg-gradient-to-r from-caramel-500 to-caramel-600 hover:from-caramel-600 text-white rounded-xl font-bold text-xs flex items-center space-x-1.5 cursor-pointer shadow-md"
          >
            <Eye className="w-3.5 h-3.5" />
            <span>Open Full App</span>
          </button>

          <button
            type="button"
            onClick={onClose}
            className="p-2 text-warm-bg/60 hover:text-warm-bg hover:bg-chocolate-900 rounded-xl transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>
      </div>

      {/* Main Responsive Canvas Viewport */}
      <div className="flex-1 bg-slate-950 p-4 sm:p-8 flex items-center justify-center overflow-auto custom-scrollbar">
        <div
          className={`bg-white rounded-2xl shadow-2xl overflow-hidden transition-all duration-300 border-4 border-slate-800 flex flex-col ${
            deviceFrame === 'desktop'
              ? 'w-full h-full max-w-6xl'
              : deviceFrame === 'tablet'
              ? 'w-[768px] h-[920px] rounded-3xl'
              : 'w-[390px] h-[780px] rounded-[40px]'
          }`}
        >
          <iframe
            key={key}
            src={currentOrigin}
            title="Public Website Live Preview"
            className="w-full h-full border-none flex-1"
          />
        </div>
      </div>

    </div>
  );
};

import React, { useState, useMemo } from 'react';
import { useCms } from '../../context/CmsContext';
import {
  Save,
  Image as ImageIcon,
  Check,
  RotateCcw,
  Eye,
  EyeOff,
  Plus,
  Trash2,
  Video,
  Sparkles,
  Layers,
  Search,
  Crop,
  GripVertical,
  ArrowUp,
  ArrowDown,
  Award,
  ShieldCheck,
  Users,
  GraduationCap,
  BookOpen,
  Heart,
  Quote,
  Calendar,
  UserPlus,
  Info
} from 'lucide-react';
import { PhotoCropModal } from '../../components/cms/PhotoCropModal';

const DEFAULT_SECTION_KEYS = [
  'hero',
  'stats',
  'advantages',
  'principal',
  'leadership',
  'programs',
  'life',
  'gallery',
  'testimonials',
  'news',
  'cta'
];

const SECTION_METADATA: Record<string, { label: string; desc: string; icon: React.FC<{ className?: string }> }> = {
  hero: {
    label: 'Hero Banner & Media Slideshow',
    desc: 'Top headline, enrolling call-to-action buttons, background photo & video switcher',
    icon: Sparkles
  },
  stats: {
    label: 'Key School Impact Statistics',
    desc: 'Years of excellence, enrolled learners, pass rate, and certified CBC educators',
    icon: Award
  },
  advantages: {
    label: 'The Elite Advantage (Why Choose Us)',
    desc: 'Core pillars: TSC certified teachers, solar ICT lab, Islamic values, safe campus',
    icon: ShieldCheck
  },
  principal: {
    label: "Principal's Welcome Address",
    desc: "Headteacher portrait, official welcome message, and academic direction",
    icon: Users
  },
  leadership: {
    label: 'School Leadership & Management Board',
    desc: 'Profiles and credentials of school directors, principal, and department heads',
    icon: GraduationCap
  },
  programs: {
    label: 'Academic Programs & CBC Grade Levels',
    desc: 'Pre-Primary, Primary, and Junior Secondary School (JSS) curriculum highlights',
    icon: BookOpen
  },
  life: {
    label: 'Campus & Student Life Highlights',
    desc: 'Clubs, sports, science fairs, Islamic study circles, and ICT activities',
    icon: Heart
  },
  gallery: {
    label: 'Campus Life Photo Gallery',
    desc: 'Curated photos of school activities, science lab practicals, and events',
    icon: ImageIcon
  },
  testimonials: {
    label: 'Parent & Alumni Testimonials',
    desc: 'Quotes, star ratings, and feedback from school parents and alumni',
    icon: Quote
  },
  news: {
    label: 'Latest News & Calendar Highlights',
    desc: 'Recent announcements, exam schedules, and upcoming school calendar events',
    icon: Calendar
  },
  cta: {
    label: 'Admissions Call to Action Banner',
    desc: 'Bottom enrollment invitation banner with online application and phone buttons',
    icon: UserPlus
  }
};

export const CmsHomepage: React.FC = () => {
  const { homepageSettings, updateHomepageSettings, schoolInfo, updateSchoolInfo } = useCms();

  const [formData, setFormData] = useState(homepageSettings);
  const [infoData, setInfoData] = useState(schoolInfo);
  const [isSaved, setIsSaved] = useState(false);
  const [cropModalOpen, setCropModalOpen] = useState(false);
  const [cropTarget, setCropTarget] = useState<'principal' | 'logo' | 'hero'>('principal');
  const [heroImageInput, setHeroImageInput] = useState('');

  // Drag and drop states for homepage sections
  const [draggedIndex, setDraggedIndex] = useState<number | null>(null);
  const [dragOverIndex, setDragOverIndex] = useState<number | null>(null);
  const [sectionSearch, setSectionSearch] = useState('');

  const activeOrder = useMemo(() => {
    const visKeys = Object.keys(formData.sectionVisibility);
    const existingOrder = formData.sectionOrder || [];

    const ordered = existingOrder.filter((k) => visKeys.includes(k));
    visKeys.forEach((k) => {
      if (!ordered.includes(k)) {
        ordered.push(k);
      }
    });

    return ordered;
  }, [formData.sectionOrder, formData.sectionVisibility]);

  const filteredOrder = useMemo(() => {
    if (!sectionSearch.trim()) return activeOrder;
    const query = sectionSearch.toLowerCase();
    return activeOrder.filter((secKey) => {
      const meta = SECTION_METADATA[secKey] || { label: secKey, desc: '' };
      return (
        meta.label.toLowerCase().includes(query) ||
        meta.desc.toLowerCase().includes(query) ||
        secKey.toLowerCase().includes(query)
      );
    });
  }, [activeOrder, sectionSearch]);

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    updateHomepageSettings({
      ...formData,
      sectionOrder: activeOrder
    });
    updateSchoolInfo(infoData);
    setIsSaved(true);
    setTimeout(() => setIsSaved(false), 2500);
  };

  const handleToggleSection = (sectionKey: string) => {
    setFormData((prev) => ({
      ...prev,
      sectionVisibility: {
        ...prev.sectionVisibility,
        [sectionKey]: !prev.sectionVisibility[sectionKey]
      }
    }));
  };

  const handleReorder = (newOrder: string[]) => {
    setFormData((prev) => ({
      ...prev,
      sectionOrder: newOrder
    }));
  };

  const moveSectionUp = (index: number) => {
    if (index <= 0) return;
    const updated = [...activeOrder];
    const temp = updated[index];
    updated[index] = updated[index - 1];
    updated[index - 1] = temp;
    handleReorder(updated);
  };

  const moveSectionDown = (index: number) => {
    if (index >= activeOrder.length - 1) return;
    const updated = [...activeOrder];
    const temp = updated[index];
    updated[index] = updated[index + 1];
    updated[index + 1] = temp;
    handleReorder(updated);
  };

  const resetToDefaultOrder = () => {
    const visKeys = Object.keys(formData.sectionVisibility);
    const defaultOrdered = DEFAULT_SECTION_KEYS.filter((k) => visKeys.includes(k));
    handleReorder(defaultOrdered);
  };

  // Drag-and-drop Handlers
  const handleDragStart = (e: React.DragEvent, index: number) => {
    setDraggedIndex(index);
    e.dataTransfer.effectAllowed = 'move';
    e.dataTransfer.setData('text/plain', index.toString());
  };

  const handleDragOver = (e: React.DragEvent, index: number) => {
    e.preventDefault();
    e.dataTransfer.dropEffect = 'move';
    if (dragOverIndex !== index) {
      setDragOverIndex(index);
    }
  };

  const handleDragLeave = (e: React.DragEvent, index: number) => {
    if (dragOverIndex === index) {
      setDragOverIndex(null);
    }
  };

  const handleDrop = (e: React.DragEvent, targetIndex: number) => {
    e.preventDefault();
    if (draggedIndex === null || draggedIndex === targetIndex) {
      setDraggedIndex(null);
      setDragOverIndex(null);
      return;
    }

    const updated = [...activeOrder];
    const [draggedItem] = updated.splice(draggedIndex, 1);
    updated.splice(targetIndex, 0, draggedItem);

    handleReorder(updated);
    setDraggedIndex(null);
    setDragOverIndex(null);
  };

  const handleDragEnd = () => {
    setDraggedIndex(null);
    setDragOverIndex(null);
  };

  const handleAddHeroImage = () => {
    if (heroImageInput.trim()) {
      setFormData((prev) => ({
        ...prev,
        heroImages: [...prev.heroImages, heroImageInput.trim()]
      }));
      setHeroImageInput('');
    }
  };

  const handleRemoveHeroImage = (index: number) => {
    setFormData((prev) => ({
      ...prev,
      heroImages: prev.heroImages.filter((_, i) => i !== index)
    }));
  };

  const handleImageCropped = (newUrl: string) => {
    if (cropTarget === 'principal') {
      setFormData((prev) => ({ ...prev, principalPhotoUrl: newUrl }));
    } else if (cropTarget === 'logo') {
      setFormData((prev) => ({ ...prev, schoolLogoUrl: newUrl }));
    } else if (cropTarget === 'hero') {
      setFormData((prev) => ({ ...prev, heroImages: [newUrl, ...prev.heroImages] }));
    }
  };

  return (
    <form onSubmit={handleSave} className="space-y-8 animate-fadeIn pb-12">
      
      {/* Top Header & Save Bar */}
      <div className="flex flex-col sm:flex-row justify-between sm:items-center gap-4 bg-white dark:bg-chocolate-900 border border-chocolate-800/10 dark:border-gold-500/20 rounded-3xl p-6 shadow-sm">
        <div>
          <h2 className="font-heading font-extrabold text-xl text-chocolate-900 dark:text-gold-300">
            Homepage Content Editor
          </h2>
          <p className="text-xs text-chocolate-600/80 dark:text-warm-bg/70 mt-1">
            Customize the school branding, hero title, images, principal message, and section visibility.
          </p>
        </div>

        <div className="flex items-center space-x-3">
          <button
            type="button"
            onClick={() => {
              setFormData(homepageSettings);
              setInfoData(schoolInfo);
            }}
            className="px-4 py-2.5 bg-soft-beige dark:bg-chocolate-950 text-chocolate-800 dark:text-warm-bg font-bold text-xs rounded-xl hover:bg-caramel-100 dark:hover:bg-chocolate-800 transition-colors cursor-pointer border border-chocolate-800/10"
          >
            Reset
          </button>

          <button
            type="submit"
            className="px-6 py-2.5 bg-gradient-to-r from-caramel-500 to-caramel-600 hover:from-caramel-600 hover:to-caramel-700 text-white font-bold text-xs rounded-xl shadow-md flex items-center space-x-2 transition-all cursor-pointer border border-gold-400/30"
          >
            {isSaved ? <Check className="w-4 h-4 text-emerald-300" /> : <Save className="w-4 h-4" />}
            <span>{isSaved ? 'Changes Saved!' : 'Save Homepage'}</span>
          </button>
        </div>
      </div>

      {/* 1. School Branding & Logo */}
      <div className="bg-white dark:bg-chocolate-900 border border-chocolate-800/10 dark:border-gold-500/20 rounded-3xl p-6 space-y-6 shadow-sm">
        <h3 className="font-heading font-bold text-base text-chocolate-900 dark:text-gold-300 border-b border-soft-beige dark:border-chocolate-800 pb-3">
          1. School Identity & Branding
        </h3>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="space-y-1.5">
            <label className="text-xs font-bold text-chocolate-800 dark:text-gold-300">
              School Name
            </label>
            <input
              type="text"
              value={formData.schoolName}
              onChange={(e) => setFormData({ ...formData, schoolName: e.target.value })}
              className="w-full px-4 py-2.5 bg-soft-beige dark:bg-chocolate-950 border border-chocolate-800/10 dark:border-chocolate-800 rounded-xl text-xs font-semibold text-chocolate-900 dark:text-warm-bg focus:ring-2 focus:ring-caramel-500"
            />
          </div>

          <div className="space-y-1.5">
            <label className="text-xs font-bold text-chocolate-800 dark:text-gold-300">
              School Motto
            </label>
            <input
              type="text"
              value={infoData.motto}
              onChange={(e) => setInfoData({ ...infoData, motto: e.target.value })}
              className="w-full px-4 py-2.5 bg-soft-beige dark:bg-chocolate-950 border border-chocolate-800/10 dark:border-chocolate-800 rounded-xl text-xs font-semibold text-chocolate-900 dark:text-warm-bg focus:ring-2 focus:ring-caramel-500"
            />
          </div>

          <div className="space-y-1.5">
            <label className="text-xs font-bold text-chocolate-800 dark:text-gold-300 flex justify-between">
              <span>Logo Image URL</span>
              <button
                type="button"
                onClick={() => {
                  setCropTarget('logo');
                  setCropModalOpen(true);
                }}
                className="text-[10px] text-caramel-600 dark:text-gold-400 hover:underline flex items-center space-x-1"
              >
                <Crop className="w-3 h-3" />
                <span>Crop / Replace Logo</span>
              </button>
            </label>
            <input
              type="text"
              value={formData.schoolLogoUrl}
              onChange={(e) => setFormData({ ...formData, schoolLogoUrl: e.target.value })}
              className="w-full px-4 py-2.5 bg-soft-beige dark:bg-chocolate-950 border border-chocolate-800/10 dark:border-chocolate-800 rounded-xl text-xs font-semibold text-chocolate-900 dark:text-warm-bg focus:ring-2 focus:ring-caramel-500"
            />
          </div>

          <div className="space-y-1.5">
            <label className="text-xs font-bold text-chocolate-800 dark:text-gold-300">
              Favicon Icon URL
            </label>
            <input
              type="text"
              value={formData.faviconUrl}
              onChange={(e) => setFormData({ ...formData, faviconUrl: e.target.value })}
              className="w-full px-4 py-2.5 bg-soft-beige dark:bg-chocolate-950 border border-chocolate-800/10 dark:border-chocolate-800 rounded-xl text-xs font-semibold text-chocolate-900 dark:text-warm-bg focus:ring-2 focus:ring-caramel-500"
            />
          </div>
        </div>
      </div>

      {/* 2. Hero Section Settings */}
      <div className="bg-white dark:bg-chocolate-900 border border-chocolate-800/10 dark:border-gold-500/20 rounded-3xl p-6 space-y-6 shadow-sm">
        <h3 className="font-heading font-bold text-base text-chocolate-900 dark:text-gold-300 border-b border-soft-beige dark:border-chocolate-800 pb-3">
          2. Hero Banner & Video
        </h3>

        <div className="space-y-4">
          <div className="space-y-1.5">
            <label className="text-xs font-bold text-chocolate-800 dark:text-gold-300">
              Hero Headline Title
            </label>
            <input
              type="text"
              value={formData.heroTitle}
              onChange={(e) => setFormData({ ...formData, heroTitle: e.target.value })}
              className="w-full px-4 py-2.5 bg-soft-beige dark:bg-chocolate-950 border border-chocolate-800/10 dark:border-chocolate-800 rounded-xl text-xs font-bold text-chocolate-900 dark:text-warm-bg focus:ring-2 focus:ring-caramel-500"
            />
          </div>

          <div className="space-y-1.5">
            <label className="text-xs font-bold text-chocolate-800 dark:text-gold-300">
              Hero Subtitle Paragraph
            </label>
            <textarea
              rows={3}
              value={formData.heroSubtitle}
              onChange={(e) => setFormData({ ...formData, heroSubtitle: e.target.value })}
              className="w-full px-4 py-2.5 bg-soft-beige dark:bg-chocolate-950 border border-chocolate-800/10 dark:border-chocolate-800 rounded-xl text-xs text-chocolate-900 dark:text-warm-bg focus:ring-2 focus:ring-caramel-500"
            />
          </div>

          {/* Action Buttons */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-1.5">
              <label className="text-xs font-bold text-chocolate-800 dark:text-gold-300">
                Primary Button Text & Link
              </label>
              <div className="flex space-x-2">
                <input
                  type="text"
                  value={formData.primaryButtonText}
                  onChange={(e) => setFormData({ ...formData, primaryButtonText: e.target.value })}
                  placeholder="Text"
                  className="w-1/2 px-3 py-2 bg-soft-beige dark:bg-chocolate-950 border border-chocolate-800/10 dark:border-chocolate-800 rounded-xl text-xs text-chocolate-900 dark:text-warm-bg"
                />
                <input
                  type="text"
                  value={formData.primaryButtonLink}
                  onChange={(e) => setFormData({ ...formData, primaryButtonLink: e.target.value })}
                  placeholder="Page (e.g. admissions)"
                  className="w-1/2 px-3 py-2 bg-soft-beige dark:bg-chocolate-950 border border-chocolate-800/10 dark:border-chocolate-800 rounded-xl text-xs text-chocolate-900 dark:text-warm-bg"
                />
              </div>
            </div>

            <div className="space-y-1.5">
              <label className="text-xs font-bold text-chocolate-800 dark:text-gold-300">
                Secondary Button Text & Link
              </label>
              <div className="flex space-x-2">
                <input
                  type="text"
                  value={formData.secondaryButtonText}
                  onChange={(e) => setFormData({ ...formData, secondaryButtonText: e.target.value })}
                  placeholder="Text"
                  className="w-1/2 px-3 py-2 bg-soft-beige dark:bg-chocolate-950 border border-chocolate-800/10 dark:border-chocolate-800 rounded-xl text-xs text-chocolate-900 dark:text-warm-bg"
                />
                <input
                  type="text"
                  value={formData.secondaryButtonLink}
                  onChange={(e) => setFormData({ ...formData, secondaryButtonLink: e.target.value })}
                  placeholder="Page (e.g. student-life)"
                  className="w-1/2 px-3 py-2 bg-soft-beige dark:bg-chocolate-950 border border-chocolate-800/10 dark:border-chocolate-800 rounded-xl text-xs text-chocolate-900 dark:text-warm-bg"
                />
              </div>
            </div>
          </div>

          {/* Hero Images List */}
          <div className="space-y-3 pt-2">
            <div className="flex justify-between items-center">
              <label className="text-xs font-bold text-chocolate-800 dark:text-gold-300">
                Hero Slideshow Banner Images ({formData.heroImages.length})
              </label>
              <button
                type="button"
                onClick={() => {
                  setCropTarget('hero');
                  setCropModalOpen(true);
                }}
                className="text-[11px] text-caramel-600 dark:text-gold-400 font-bold hover:underline cursor-pointer flex items-center space-x-1"
              >
                <Plus className="w-3.5 h-3.5" />
                <span>Upload New Banner</span>
              </button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              {formData.heroImages.map((imgUrl, idx) => (
                <div
                  key={idx}
                  className="relative group rounded-2xl overflow-hidden border border-chocolate-800/20 dark:border-gold-500/20 bg-slate-900 h-28"
                >
                  <img src={imgUrl} alt={`Slide ${idx + 1}`} className="w-full h-full object-cover" />
                  <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center space-x-2">
                    <button
                      type="button"
                      onClick={() => handleRemoveHeroImage(idx)}
                      className="p-2 bg-rose-600 text-white rounded-xl hover:bg-rose-700 transition-colors cursor-pointer"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                  <span className="absolute bottom-2 left-2 px-2 py-0.5 bg-black/60 text-white font-mono text-[10px] rounded">
                    Slide #{idx + 1}
                  </span>
                </div>
              ))}
            </div>

            <div className="flex space-x-2">
              <input
                type="text"
                value={heroImageInput}
                onChange={(e) => setHeroImageInput(e.target.value)}
                placeholder="Or paste image URL (https://...)"
                className="flex-1 px-3 py-2 bg-soft-beige dark:bg-chocolate-950 border border-chocolate-800/10 dark:border-chocolate-800 rounded-xl text-xs text-chocolate-900 dark:text-warm-bg"
              />
              <button
                type="button"
                onClick={handleAddHeroImage}
                className="px-4 py-2 bg-chocolate-900 dark:bg-chocolate-800 text-gold-300 font-bold text-xs rounded-xl hover:bg-chocolate-800 cursor-pointer"
              >
                Add Image
              </button>
            </div>
          </div>

          {/* Video URL */}
          <div className="space-y-1.5 pt-2">
            <label className="text-xs font-bold text-chocolate-800 dark:text-gold-300 flex items-center space-x-1.5">
              <Video className="w-4 h-4 text-caramel-500" />
              <span>Hero Video Link (YouTube / Vimeo / MP4)</span>
            </label>
            <input
              type="text"
              value={formData.heroVideoUrl}
              onChange={(e) => setFormData({ ...formData, heroVideoUrl: e.target.value })}
              placeholder="https://www.youtube.com/watch?v=..."
              className="w-full px-4 py-2.5 bg-soft-beige dark:bg-chocolate-950 border border-chocolate-800/10 dark:border-chocolate-800 rounded-xl text-xs text-chocolate-900 dark:text-warm-bg focus:ring-2 focus:ring-caramel-500"
            />
          </div>
        </div>
      </div>

      {/* 3. Principal Welcome Message */}
      <div className="bg-white dark:bg-chocolate-900 border border-chocolate-800/10 dark:border-gold-500/20 rounded-3xl p-6 space-y-6 shadow-sm">
        <h3 className="font-heading font-bold text-base text-chocolate-900 dark:text-gold-300 border-b border-soft-beige dark:border-chocolate-800 pb-3">
          3. Principal Welcome Address
        </h3>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="md:col-span-2 space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-1.5">
                <label className="text-xs font-bold text-chocolate-800 dark:text-gold-300">
                  Principal Full Name
                </label>
                <input
                  type="text"
                  value={formData.principalName}
                  onChange={(e) => setFormData({ ...formData, principalName: e.target.value })}
                  className="w-full px-4 py-2.5 bg-soft-beige dark:bg-chocolate-950 border border-chocolate-800/10 dark:border-chocolate-800 rounded-xl text-xs font-semibold text-chocolate-900 dark:text-warm-bg"
                />
              </div>

              <div className="space-y-1.5">
                <label className="text-xs font-bold text-chocolate-800 dark:text-gold-300">
                  Title / Designation
                </label>
                <input
                  type="text"
                  value={formData.principalTitle}
                  onChange={(e) => setFormData({ ...formData, principalTitle: e.target.value })}
                  className="w-full px-4 py-2.5 bg-soft-beige dark:bg-chocolate-950 border border-chocolate-800/10 dark:border-chocolate-800 rounded-xl text-xs font-semibold text-chocolate-900 dark:text-warm-bg"
                />
              </div>
            </div>

            <div className="space-y-1.5">
              <label className="text-xs font-bold text-chocolate-800 dark:text-gold-300">
                Welcome Message Text
              </label>
              <textarea
                rows={4}
                value={formData.principalWelcomeText}
                onChange={(e) => setFormData({ ...formData, principalWelcomeText: e.target.value })}
                className="w-full px-4 py-2.5 bg-soft-beige dark:bg-chocolate-950 border border-chocolate-800/10 dark:border-chocolate-800 rounded-xl text-xs text-chocolate-900 dark:text-warm-bg focus:ring-2 focus:ring-caramel-500"
              />
            </div>
          </div>

          <div className="space-y-3 flex flex-col items-center justify-center p-4 bg-soft-beige/60 dark:bg-chocolate-950/60 rounded-2xl border border-chocolate-800/10">
            <img
              src={formData.principalPhotoUrl}
              alt={formData.principalName}
              className="w-28 h-28 rounded-2xl object-cover border-2 border-caramel-500 shadow-md"
            />
            <button
              type="button"
              onClick={() => {
                setCropTarget('principal');
                setCropModalOpen(true);
              }}
              className="px-4 py-2 bg-caramel-500/10 text-caramel-700 dark:text-gold-400 font-bold text-xs rounded-xl hover:bg-caramel-500/20 transition-colors cursor-pointer flex items-center space-x-1.5"
            >
              <Crop className="w-3.5 h-3.5" />
              <span>Crop Photo</span>
            </button>
          </div>
        </div>
      </div>

      {/* 4. Homepage Section Visibility & Order Drag-and-Drop Interface */}
      <div className="bg-white dark:bg-chocolate-900 border border-chocolate-800/10 dark:border-gold-500/20 rounded-3xl p-6 space-y-6 shadow-sm">
        <div className="flex flex-col sm:flex-row justify-between sm:items-center gap-3 border-b border-soft-beige dark:border-chocolate-800 pb-4">
          <div>
            <div className="flex items-center space-x-2">
              <Layers className="w-5 h-5 text-caramel-500" />
              <h3 className="font-heading font-bold text-base text-chocolate-900 dark:text-gold-300">
                4. Homepage Section Visibility & Layout Order
              </h3>
            </div>
            <p className="text-xs text-chocolate-600/80 dark:text-warm-bg/70 mt-1">
              Drag and drop sections to reorder their appearance on the public homepage, or toggle visibility on/off.
            </p>
          </div>

          <div className="flex items-center space-x-3 shrink-0">
            <span className="text-[11px] font-mono px-3 py-1 bg-caramel-500/10 text-caramel-700 dark:text-gold-300 rounded-full font-bold">
              {activeOrder.filter((k) => formData.sectionVisibility[k]).length} of {activeOrder.length} Active
            </span>
            <button
              type="button"
              onClick={resetToDefaultOrder}
              className="px-3 py-1.5 bg-soft-beige dark:bg-chocolate-950 text-chocolate-800 dark:text-warm-bg/80 hover:text-chocolate-900 font-semibold text-xs rounded-xl border border-chocolate-800/10 flex items-center space-x-1.5 cursor-pointer transition-colors"
              title="Reset homepage sections to default order"
            >
              <RotateCcw className="w-3.5 h-3.5 text-caramel-500" />
              <span>Reset Order</span>
            </button>
          </div>
        </div>

        {/* Drag and Drop Instruction Banner & Search Filter */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
          <div className="md:col-span-2 p-3.5 bg-caramel-500/10 dark:bg-caramel-500/5 rounded-2xl border border-caramel-500/20 flex items-center justify-between text-xs text-chocolate-800 dark:text-warm-bg/90">
            <div className="flex items-center space-x-2">
              <GripVertical className="w-4 h-4 text-caramel-600 dark:text-gold-400 shrink-0" />
              <span>
                <strong>Tip:</strong> Click & hold any handle (<GripVertical className="w-3.5 h-3.5 inline text-caramel-600" />) to drag items up or down, or use the quick arrow buttons (<ArrowUp className="w-3 h-3 inline" /> <ArrowDown className="w-3 h-3 inline" />) on mobile.
              </span>
            </div>
          </div>

          <div className="relative">
            <Search className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-chocolate-400 dark:text-warm-bg/40" />
            <input
              type="text"
              value={sectionSearch}
              onChange={(e) => setSectionSearch(e.target.value)}
              placeholder="Filter sections by keyword..."
              className="w-full pl-10 pr-8 py-3 bg-soft-beige dark:bg-chocolate-950 border border-chocolate-800/10 dark:border-chocolate-800 rounded-2xl text-xs text-chocolate-900 dark:text-warm-bg placeholder-chocolate-400/60 dark:placeholder-warm-bg/40 focus:ring-2 focus:ring-caramel-500 focus:outline-none"
            />
            {sectionSearch && (
              <button
                type="button"
                onClick={() => setSectionSearch('')}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-xs font-bold text-caramel-600 dark:text-gold-400 hover:underline cursor-pointer"
              >
                Clear
              </button>
            )}
          </div>
        </div>

        {/* Section Cards List or Empty State */}
        {filteredOrder.length === 0 ? (
          <div className="p-10 text-center bg-soft-beige/40 dark:bg-chocolate-950/40 rounded-3xl border border-dashed border-chocolate-800/20 dark:border-gold-500/20 flex flex-col items-center justify-center space-y-3 my-4">
            <div className="w-14 h-14 rounded-2xl bg-caramel-500/10 text-caramel-500 flex items-center justify-center border border-caramel-500/20 shadow-inner">
              <Search className="w-7 h-7 text-caramel-500" />
            </div>
            <div className="space-y-1 max-w-sm">
              <h4 className="font-heading font-bold text-base text-chocolate-900 dark:text-gold-300">
                No Matching Sections Found
              </h4>
              <p className="text-xs text-chocolate-600/80 dark:text-warm-bg/70 leading-relaxed">
                We couldn't find any homepage sections matching <span className="font-semibold text-caramel-600 dark:text-gold-400">"{sectionSearch}"</span>. Try searching for "Hero", "Leadership", or "Programs".
              </p>
            </div>
            <button
              type="button"
              onClick={() => setSectionSearch('')}
              className="px-5 py-2.5 bg-chocolate-900 dark:bg-chocolate-800 text-gold-300 font-bold text-xs rounded-xl hover:bg-chocolate-800 transition-colors shadow-sm flex items-center space-x-2 cursor-pointer border border-gold-500/30"
            >
              <RotateCcw className="w-3.5 h-3.5 text-caramel-400" />
              <span>Clear Search Filter</span>
            </button>
          </div>
        ) : (
          <div className="space-y-3">
            {filteredOrder.map((secKey, idx) => {
              const meta = SECTION_METADATA[secKey] || {
                label: `${secKey} Section`,
                desc: 'Custom section component',
                icon: Layers
              };
              const IconComp = meta.icon;
              const isVisible = !!formData.sectionVisibility[secKey];
              const isDragging = draggedIndex === idx;
              const isDragOver = dragOverIndex === idx;

              return (
                <div
                  key={secKey}
                  draggable={true}
                  onDragStart={(e) => handleDragStart(e, idx)}
                  onDragOver={(e) => handleDragOver(e, idx)}
                  onDragLeave={(e) => handleDragLeave(e, idx)}
                  onDrop={(e) => handleDrop(e, idx)}
                  onDragEnd={handleDragEnd}
                  className={`group relative rounded-2xl border p-4 transition-all duration-200 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 ${
                    isDragging
                      ? 'opacity-30 scale-[0.98] border-dashed border-caramel-500 bg-caramel-500/10'
                      : isDragOver
                      ? 'ring-2 ring-caramel-500 border-caramel-500 bg-caramel-50/80 dark:bg-chocolate-800/80 scale-[1.01] shadow-lg'
                      : isVisible
                      ? 'bg-white dark:bg-chocolate-900 border-chocolate-800/10 dark:border-gold-500/20 shadow-xs hover:border-caramel-500/40 hover:shadow-md'
                      : 'bg-soft-beige/60 dark:bg-chocolate-950/60 border-chocolate-800/10 opacity-70'
                  }`}
                >
                  {/* Left Side: Drag Handle, Number Badge, Icon, Meta Info */}
                  <div className="flex items-center space-x-3 sm:space-x-4 flex-1 min-w-0">
                    {/* Grip Handle */}
                    <div
                      className="p-2 rounded-xl text-chocolate-400 dark:text-warm-bg/40 group-hover:text-caramel-600 dark:group-hover:text-gold-400 hover:bg-caramel-500/10 cursor-grab active:cursor-grabbing transition-colors shrink-0"
                      title="Drag to reorder section"
                    >
                      <GripVertical className="w-5 h-5" />
                    </div>

                    {/* Position Index Badge */}
                    <span className="w-7 h-7 rounded-xl bg-chocolate-900/5 dark:bg-chocolate-800 font-mono font-bold text-xs text-chocolate-800 dark:text-gold-300 flex items-center justify-center shrink-0 border border-chocolate-800/10">
                      #{idx + 1}
                    </span>

                    {/* Section Icon Box */}
                    <div
                      className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 border transition-colors ${
                        isVisible
                          ? 'bg-caramel-500/10 text-caramel-600 dark:text-gold-300 border-caramel-500/20'
                          : 'bg-slate-200 dark:bg-slate-800 text-slate-500 border-slate-300 dark:border-slate-700'
                      }`}
                    >
                      <IconComp className="w-5 h-5" />
                    </div>

                    {/* Title & Description */}
                    <div className="min-w-0 flex-1 space-y-0.5">
                      <div className="flex items-center space-x-2">
                        <h4 className="font-heading font-bold text-sm text-chocolate-900 dark:text-gold-300 truncate">
                          {meta.label}
                        </h4>
                        {!isVisible && (
                          <span className="px-2 py-0.5 rounded-full text-[10px] font-mono font-bold bg-slate-200 dark:bg-slate-800 text-slate-600 dark:text-slate-400 shrink-0">
                            Hidden
                          </span>
                        )}
                      </div>
                      <p className="text-xs text-chocolate-600/80 dark:text-warm-bg/60 line-clamp-1">
                        {meta.desc}
                      </p>
                    </div>
                  </div>

                  {/* Right Side: Reorder Arrows & Toggle Switch */}
                  <div className="flex items-center space-x-2 shrink-0 self-end sm:self-center">
                    {/* Up/Down Arrow Buttons */}
                    <div className="flex items-center space-x-1 bg-soft-beige dark:bg-chocolate-950 p-1 rounded-xl border border-chocolate-800/10">
                      <button
                        type="button"
                        onClick={() => moveSectionUp(idx)}
                        disabled={idx === 0}
                        className="p-1.5 rounded-lg text-chocolate-700 dark:text-warm-bg/80 hover:bg-caramel-500/20 hover:text-caramel-600 disabled:opacity-30 disabled:hover:bg-transparent cursor-pointer disabled:cursor-not-allowed transition-colors"
                        title="Move Up"
                      >
                        <ArrowUp className="w-3.5 h-3.5" />
                      </button>
                      <button
                        type="button"
                        onClick={() => moveSectionDown(idx)}
                        disabled={idx === activeOrder.length - 1}
                        className="p-1.5 rounded-lg text-chocolate-700 dark:text-warm-bg/80 hover:bg-caramel-500/20 hover:text-caramel-600 disabled:opacity-30 disabled:hover:bg-transparent cursor-pointer disabled:cursor-not-allowed transition-colors"
                        title="Move Down"
                      >
                        <ArrowDown className="w-3.5 h-3.5" />
                      </button>
                    </div>

                    {/* Visibility Toggle Switch */}
                    <button
                      type="button"
                      onClick={() => handleToggleSection(secKey)}
                      className={`px-3.5 py-2 rounded-xl text-xs font-bold flex items-center space-x-2 transition-all cursor-pointer border ${
                        isVisible
                          ? 'bg-emerald-500 text-white border-emerald-400 shadow-xs hover:bg-emerald-600'
                          : 'bg-slate-200 dark:bg-slate-800 text-slate-600 dark:text-slate-400 border-slate-300 dark:border-slate-700 hover:bg-slate-300 dark:hover:bg-slate-700'
                      }`}
                    >
                      {isVisible ? (
                        <>
                          <Eye className="w-3.5 h-3.5 text-emerald-100" />
                          <span>Visible</span>
                        </>
                      ) : (
                        <>
                          <EyeOff className="w-3.5 h-3.5 text-slate-400" />
                          <span>Hidden</span>
                        </>
                      )}
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>

      <PhotoCropModal
        isOpen={cropModalOpen}
        onClose={() => setCropModalOpen(false)}
        initialImageUrl={
          cropTarget === 'principal'
            ? formData.principalPhotoUrl
            : cropTarget === 'logo'
            ? formData.schoolLogoUrl
            : formData.heroImages[0] || ''
        }
        onSaveImage={handleImageCropped}
        title={
          cropTarget === 'principal'
            ? 'Crop Principal Portrait'
            : cropTarget === 'logo'
            ? 'Crop School Logo'
            : 'Crop Banner Photo'
        }
      />

    </form>
  );
};

import React, { useState } from 'react';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { GALLERY_ITEMS } from '../data/schoolData';
import { PageId, GalleryItem } from '../types';
import { Image as ImageIcon, Eye, Tag, Calendar } from 'lucide-react';

interface GalleryViewProps {
  setActivePage: (page: PageId) => void;
  onOpenLightbox: (item: GalleryItem) => void;
}

export const GalleryView: React.FC<GalleryViewProps> = ({ setActivePage, onOpenLightbox }) => {
  const [selectedCategory, setSelectedCategory] = useState<string>('All');

  const categories = ['All', 'Building', 'Classrooms', 'ICT Lab', 'Library', 'Sports', 'Playground', 'Graduation', 'CBC Projects'];

  const filteredItems = selectedCategory === 'All'
    ? GALLERY_ITEMS
    : GALLERY_ITEMS.filter(item => item.category === selectedCategory);

  return (
    <div className="space-y-16 pb-16">
      <Breadcrumbs currentPage="gallery" pageTitle="Campus Photo Gallery" setActivePage={setActivePage} />

      {/* Header Banner */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-4">
        <div className="bg-gradient-to-r from-chocolate-950 via-chocolate-900 to-chocolate-950 rounded-3xl p-8 sm:p-14 text-warm-bg shadow-xl border border-gold-500/30 text-center space-y-4">
          <span className="px-4 py-1.5 bg-chocolate-800 text-gold-300 text-xs font-extrabold uppercase rounded-full border border-gold-500/30 inline-block">
            Virtual Campus Tour
          </span>
          <h1 className="font-heading font-extrabold text-3xl sm:text-5xl text-warm-bg tracking-tight">
            Campus Gallery & Student Life Photography
          </h1>
          <p className="text-sm sm:text-base text-warm-bg/85 max-w-2xl mx-auto leading-relaxed">
            Explore our state-of-the-art facilities, modern classrooms, computer lab, sports pitches, and vibrant academic events in Wajir.
          </p>
        </div>
      </section>

      {/* Category Filter Pills */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-wrap justify-center gap-2 text-xs font-semibold">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`px-4 py-2.5 rounded-xl transition-all cursor-pointer ${
                selectedCategory === cat
                  ? 'bg-chocolate-800 text-gold-300 font-bold shadow-md border border-gold-500/30'
                  : 'bg-white dark:bg-chocolate-900 text-chocolate-900 dark:text-warm-bg hover:bg-soft-beige border border-chocolate-900/10'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </section>

      {/* Gallery Grid */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredItems.map((item) => (
            <div
              key={item.id}
              onClick={() => onOpenLightbox(item)}
              className="group relative bg-chocolate-900 rounded-3xl overflow-hidden shadow-md cursor-pointer border border-gold-500/20 aspect-[4/3]"
            >
              <img
                src={item.imageUrl}
                alt={item.title}
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-chocolate-950 via-chocolate-950/40 to-transparent opacity-80 group-hover:opacity-95 transition-opacity"></div>

              <div className="absolute bottom-0 left-0 right-0 p-6 space-y-1 text-white">
                <span className="text-[10px] font-bold uppercase tracking-wider text-gold-400 bg-chocolate-900/90 px-2.5 py-1 rounded-md border border-gold-500/30">
                  {item.category}
                </span>
                <h3 className="font-heading font-bold text-lg text-warm-bg pt-1">
                  {item.title}
                </h3>
                <p className="text-xs text-warm-bg/80 line-clamp-2">
                  {item.description}
                </p>
              </div>

              <div className="absolute top-4 right-4 p-2 bg-chocolate-950/80 text-gold-300 rounded-full opacity-0 group-hover:opacity-100 transition-opacity border border-gold-500/30">
                <Eye className="w-5 h-5" />
              </div>
            </div>
          ))}
        </div>
      </section>

    </div>
  );
};

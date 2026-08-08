import React, { useState } from 'react';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { NEWS_ITEMS, UPCOMING_EVENTS } from '../data/schoolData';
import { PageId } from '../types';
import { Newspaper, Calendar, Clock, MapPin, Tag, ArrowRight, Search } from 'lucide-react';

interface NewsEventsViewProps {
  setActivePage: (page: PageId) => void;
}

export const NewsEventsView: React.FC<NewsEventsViewProps> = ({ setActivePage }) => {
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [searchTerm, setSearchTerm] = useState<string>('');

  const categories = ['All', 'Announcement', 'School News', 'CBC Update'];

  const filteredNews = NEWS_ITEMS.filter(news => {
    const matchesCat = selectedCategory === 'All' || news.category === selectedCategory;
    const matchesSearch = news.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                          news.summary.toLowerCase().includes(searchTerm.toLowerCase());
    return matchesCat && matchesSearch;
  });

  return (
    <div className="space-y-16 pb-16">
      <Breadcrumbs currentPage="news" pageTitle="News & Upcoming Events" setActivePage={setActivePage} />

      {/* Header Banner */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-4">
        <div className="bg-gradient-to-r from-chocolate-950 via-chocolate-900 to-chocolate-950 rounded-3xl p-8 sm:p-14 text-warm-bg shadow-xl border border-gold-500/30 text-center space-y-4">
          <span className="px-4 py-1.5 bg-chocolate-800 text-gold-300 text-xs font-extrabold uppercase rounded-full border border-gold-500/30 inline-block">
            School Bulletin
          </span>
          <h1 className="font-heading font-extrabold text-3xl sm:text-5xl text-warm-bg tracking-tight">
            News, Announcements & Events
          </h1>
          <p className="text-sm sm:text-base text-warm-bg/85 max-w-2xl mx-auto leading-relaxed">
            Stay updated with academic achievements, CBC project exhibitions, termly consultative meetings, and holiday schedules.
          </p>
        </div>
      </section>

      {/* Search & Filter Bar */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row justify-between items-center gap-4">
        <div className="flex flex-wrap gap-2 text-xs font-semibold">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`px-4 py-2 rounded-xl transition-all cursor-pointer ${
                selectedCategory === cat
                  ? 'bg-chocolate-800 text-gold-300 font-bold shadow-sm'
                  : 'bg-white dark:bg-chocolate-900 text-chocolate-900 dark:text-warm-bg hover:bg-soft-beige'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        <div className="w-full md:w-72 relative">
          <Search className="w-4 h-4 text-caramel-500 absolute left-3 top-3" />
          <input
            type="text"
            placeholder="Search news & events..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-9 pr-4 py-2.5 rounded-xl bg-white dark:bg-chocolate-900 border border-chocolate-800/10 text-xs text-chocolate-900 dark:text-warm-bg focus:outline-none"
          />
        </div>
      </section>

      {/* News Grid */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {filteredNews.map((news) => (
            <div
              key={news.id}
              className="bg-white dark:bg-chocolate-900 border border-chocolate-800/10 dark:border-gold-500/20 rounded-3xl overflow-hidden shadow-md space-y-4 flex flex-col justify-between"
            >
              <div className="h-60 overflow-hidden relative">
                <img
                  src={news.imageUrl}
                  alt={news.title}
                  className="w-full h-full object-cover"
                />
                <span className="absolute top-4 left-4 bg-chocolate-950/90 text-gold-300 text-[10px] font-bold px-3 py-1 rounded-full uppercase border border-gold-500/30">
                  {news.category}
                </span>
              </div>

              <div className="p-6 space-y-3 flex-1 flex flex-col justify-between">
                <div>
                  <div className="flex items-center space-x-3 text-xs text-caramel-600 dark:text-gold-400 font-medium pb-1">
                    <span>{news.date}</span>
                    <span>•</span>
                    <span>{news.readTime}</span>
                  </div>
                  <h3 className="font-heading font-bold text-xl text-chocolate-900 dark:text-gold-300 leading-snug">
                    {news.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-chocolate-800/80 dark:text-warm-bg/80 leading-relaxed pt-2">
                    {news.content}
                  </p>
                </div>

                <div className="pt-4 border-t border-soft-beige dark:border-chocolate-800 flex justify-between items-center text-xs text-chocolate-700/70 dark:text-warm-bg/60">
                  <span>Author: {news.author}</span>
                  <span className="text-caramel-600 font-semibold">Elite Academy News</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Upcoming Events List */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
        <div className="text-center max-w-xl mx-auto space-y-2">
          <span className="text-xs font-bold text-caramel-600 dark:text-gold-400 uppercase tracking-widest">
            School Calendar
          </span>
          <h2 className="font-heading font-bold text-3xl text-chocolate-900 dark:text-gold-300">
            Upcoming Campus Events
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {UPCOMING_EVENTS.map((ev) => (
            <div
              key={ev.id}
              className="bg-white dark:bg-chocolate-900 border border-chocolate-800/10 dark:border-gold-500/20 rounded-3xl p-6 shadow-sm flex items-start space-x-5"
            >
              <div className="p-4 bg-chocolate-800 text-gold-300 rounded-2xl text-center shrink-0 border border-gold-500/20">
                <Calendar className="w-6 h-6 mx-auto mb-1 text-gold-400" />
                <span className="text-xs uppercase font-bold block">{ev.date.split(',')[0]}</span>
              </div>

              <div className="space-y-1 text-xs">
                <span className="font-bold text-caramel-600 dark:text-gold-400 uppercase tracking-wider">
                  {ev.category}
                </span>
                <h3 className="font-heading font-bold text-base text-chocolate-900 dark:text-gold-300">
                  {ev.title}
                </h3>
                <div className="flex items-center space-x-3 text-chocolate-700/80 dark:text-warm-bg/70 py-1">
                  <span className="flex items-center space-x-1">
                    <Clock className="w-3.5 h-3.5" />
                    <span>{ev.time}</span>
                  </span>
                  <span className="flex items-center space-x-1">
                    <MapPin className="w-3.5 h-3.5" />
                    <span>{ev.location}</span>
                  </span>
                </div>
                <p className="text-chocolate-800/80 dark:text-warm-bg/80 leading-relaxed pt-1">
                  {ev.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>

    </div>
  );
};

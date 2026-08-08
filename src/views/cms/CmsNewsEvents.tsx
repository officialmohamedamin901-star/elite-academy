import React, { useState } from 'react';
import { useCms } from '../../context/CmsContext';
import { NewsItem, SchoolEvent } from '../../types';
import { useFormAutosave } from '../../hooks/useFormAutosave';
import { FormAutosaveBanner } from '../../components/cms/FormAutosaveBanner';
import {
  Newspaper,
  Calendar,
  Plus,
  Search,
  Edit2,
  Trash2,
  Star,
  StarOff,
  Clock,
  MapPin,
  Tag,
  Check,
  X,
  User,
  Crop,
  Eye,
  EyeOff
} from 'lucide-react';
import { PhotoCropModal } from '../../components/cms/PhotoCropModal';

export const CmsNewsEvents: React.FC = () => {
  const { news, addNews, updateNews, deleteNews, events, addEvent, updateEvent, deleteEvent } = useCms();

  const [activeTab, setActiveTab] = useState<'news' | 'events'>('news');
  const [searchQuery, setSearchQuery] = useState('');

  // News Modal State
  const [isEditingNews, setIsEditingNews] = useState(false);
  const [editingNews, setEditingNews] = useState<NewsItem | null>(null);

  // Events Modal State
  const [isEditingEvent, setIsEditingEvent] = useState(false);
  const [editingEvent, setEditingEvent] = useState<SchoolEvent | null>(null);

  const [cropModalOpen, setCropModalOpen] = useState(false);
  const [cropTargetNewsId, setCropTargetNewsId] = useState<string | null>(null);

  // Autosave for News Form
  const newsAutosave = useFormAutosave<NewsItem>({
    formId: 'news_editor',
    formData: editingNews,
    isOpen: isEditingNews && !!editingNews,
    onRestore: (restored) => setEditingNews(restored)
  });

  // Autosave for Event Form
  const eventAutosave = useFormAutosave<SchoolEvent>({
    formId: 'event_editor',
    formData: editingEvent,
    isOpen: isEditingEvent && !!editingEvent,
    onRestore: (restored) => setEditingEvent(restored)
  });

  const filteredNews = news.filter((n) =>
    n.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
    (n.summary || '').toLowerCase().includes(searchQuery.toLowerCase())
  );

  const filteredEvents = events.filter((e) =>
    e.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
    e.location.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const handleOpenAddNews = () => {
    const newArt: NewsItem = {
      id: `news-${Date.now()}`,
      title: '',
      summary: '',
      content: '',
      category: 'School News',
      date: new Date().toISOString().split('T')[0],
      featured: false,
      imageUrl: 'https://images.unsplash.com/photo-1523240795612-9a054b0db644?auto=format&fit=crop&w=800&q=80',
      author: 'EIA Communications',
      readTime: '3 min read'
    };
    setEditingNews(newArt);
    setIsEditingNews(true);
  };

  const handleSaveNews = (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingNews || !editingNews.title.trim()) return;

    const slug = editingNews.title.toLowerCase().replace(/[^a-z0-9]+/g, '-');
    const artToSave = { ...editingNews, slug };

    const exists = news.some((n) => n.id === editingNews.id);
    if (exists) {
      updateNews(editingNews.id, artToSave);
    } else {
      addNews(artToSave);
    }

    newsAutosave.clearDraft();
    setIsEditingNews(false);
    setEditingNews(null);
  };

  const handleOpenAddEvent = () => {
    const newEv: SchoolEvent = {
      id: `evt-${Date.now()}`,
      title: '',
      date: '2026-09-20',
      time: '09:00 AM - 01:00 PM',
      location: 'Main School Auditorium, Wajir',
      description: '',
      category: 'Parents',
      status: 'Upcoming'
    };
    setEditingEvent(newEv);
    setIsEditingEvent(true);
  };

  const handleSaveEvent = (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingEvent || !editingEvent.title.trim()) return;

    const exists = events.some((ev) => ev.id === editingEvent.id);
    if (exists) {
      updateEvent(editingEvent.id, editingEvent);
    } else {
      addEvent(editingEvent);
    }

    eventAutosave.clearDraft();
    setIsEditingEvent(false);
    setEditingEvent(null);
  };

  return (
    <div className="space-y-8 animate-fadeIn pb-12">
      
      {/* Header & Sub-Tab Switcher */}
      <div className="flex flex-col sm:flex-row justify-between sm:items-center gap-4 bg-white dark:bg-chocolate-900 border border-chocolate-800/10 dark:border-gold-500/20 rounded-3xl p-6 shadow-sm">
        <div>
          <h2 className="font-heading font-extrabold text-xl text-chocolate-900 dark:text-gold-300">
            News Articles & School Events Manager
          </h2>
          <p className="text-xs text-chocolate-600/80 dark:text-warm-bg/70 mt-1">
            Publish academic announcements, newsletter articles, press releases, and calendar events.
          </p>
        </div>

        <div className="flex items-center space-x-2 bg-soft-beige dark:bg-chocolate-950 p-1 rounded-2xl border border-chocolate-800/10 text-xs font-bold">
          <button
            type="button"
            onClick={() => setActiveTab('news')}
            className={`px-4 py-2 rounded-xl transition-all cursor-pointer flex items-center space-x-1.5 ${
              activeTab === 'news' ? 'bg-caramel-500 text-white shadow-xs' : 'text-chocolate-800 dark:text-warm-bg/70'
            }`}
          >
            <Newspaper className="w-3.5 h-3.5" />
            <span>News Articles ({news.length})</span>
          </button>

          <button
            type="button"
            onClick={() => setActiveTab('events')}
            className={`px-4 py-2 rounded-xl transition-all cursor-pointer flex items-center space-x-1.5 ${
              activeTab === 'events' ? 'bg-caramel-500 text-white shadow-xs' : 'text-chocolate-800 dark:text-warm-bg/70'
            }`}
          >
            <Calendar className="w-3.5 h-3.5" />
            <span>School Events ({events.length})</span>
          </button>
        </div>
      </div>

      {/* Toolbar */}
      <div className="flex justify-between items-center gap-4">
        <div className="relative flex-1 max-w-md">
          <Search className="w-4 h-4 text-chocolate-500 absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder={activeTab === 'news' ? 'Search news titles or content...' : 'Search events or locations...'}
            className="w-full pl-10 pr-4 py-2.5 bg-white dark:bg-chocolate-900 border border-chocolate-800/10 dark:border-chocolate-800 rounded-2xl text-xs text-chocolate-900 dark:text-warm-bg focus:ring-2 focus:ring-caramel-500 shadow-xs"
          />
        </div>

        <button
          type="button"
          onClick={activeTab === 'news' ? handleOpenAddNews : handleOpenAddEvent}
          className="px-5 py-2.5 bg-gradient-to-r from-caramel-500 to-caramel-600 hover:from-caramel-600 hover:to-caramel-700 text-white font-bold text-xs rounded-xl shadow-md flex items-center space-x-2 transition-all cursor-pointer border border-gold-400/30 shrink-0"
        >
          <Plus className="w-4 h-4" />
          <span>{activeTab === 'news' ? 'Publish News' : 'Schedule Event'}</span>
        </button>
      </div>

      {activeTab === 'news' ? (
        /* News Articles Grid */
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredNews.map((article) => (
            <div
              key={article.id}
              className="bg-white dark:bg-chocolate-900 border border-chocolate-800/10 dark:border-gold-500/20 rounded-3xl overflow-hidden shadow-sm space-y-3 hover:border-caramel-500/40 hover:shadow-md transition-all duration-300"
            >
              <div className="relative h-44 bg-slate-900 group">
                <img src={article.image} alt={article.title} className="w-full h-full object-cover" />
                <div className="absolute top-3 left-3 flex space-x-1">
                  <span className="px-2.5 py-0.5 bg-black/70 text-white font-mono text-[10px] font-bold rounded-full">
                    {article.category}
                  </span>
                </div>
                <button
                  type="button"
                  onClick={() => {
                    setCropTargetNewsId(article.id);
                    setCropModalOpen(true);
                  }}
                  className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center text-white cursor-pointer font-bold text-xs"
                >
                  <Crop className="w-4 h-4 mr-1.5" />
                  <span>Crop Image</span>
                </button>
              </div>

              <div className="p-5 pt-2 space-y-3">
                <div className="flex items-center justify-between text-[11px] text-chocolate-500 dark:text-warm-bg/60 font-mono">
                  <span>{article.publishedDate}</span>
                  <span>{article.readTime}</span>
                </div>

                <h3 className="font-heading font-extrabold text-sm text-chocolate-900 dark:text-gold-300 line-clamp-2">
                  {article.title}
                </h3>

                <p className="text-xs text-chocolate-600/80 dark:text-warm-bg/70 line-clamp-2 leading-relaxed">
                  {article.excerpt}
                </p>

                <div className="pt-3 border-t border-soft-beige dark:border-chocolate-800 flex items-center justify-between text-xs">
                  <span className="text-[10px] text-caramel-600 dark:text-gold-400 font-bold">
                    By {article.author}
                  </span>

                  <div className="flex items-center space-x-2">
                    <button
                      type="button"
                      onClick={() => updateNews(article.id, { featured: !article.featured })}
                      className="p-1.5 text-amber-500 hover:bg-amber-50 rounded-lg cursor-pointer"
                      title={article.featured ? 'Featured Article' : 'Mark Featured'}
                    >
                      {article.featured ? <Star className="w-4 h-4 fill-amber-500" /> : <StarOff className="w-4 h-4 text-slate-400" />}
                    </button>

                    <button
                      type="button"
                      onClick={() => {
                        setEditingNews(article);
                        setIsEditingNews(true);
                      }}
                      className="p-1.5 text-caramel-600 hover:bg-caramel-50 rounded-lg cursor-pointer"
                    >
                      <Edit2 className="w-4 h-4" />
                    </button>

                    <button
                      type="button"
                      onClick={() => deleteNews(article.id)}
                      className="p-1.5 text-rose-600 hover:bg-rose-50 rounded-lg cursor-pointer"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      ) : (
        /* Events Grid */
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredEvents.map((evt) => (
            <div
              key={evt.id}
              className="bg-white dark:bg-chocolate-900 border border-chocolate-800/10 dark:border-gold-500/20 rounded-3xl p-6 space-y-4 shadow-sm hover:border-caramel-500/40 transition-all duration-300"
            >
              <div className="flex justify-between items-start">
                <span className="px-2.5 py-0.5 bg-caramel-100 dark:bg-chocolate-950 text-caramel-700 dark:text-gold-400 font-mono text-[10px] font-bold rounded-full uppercase border border-gold-500/20">
                  {evt.category}
                </span>

                <span
                  className={`px-2.5 py-0.5 rounded-full text-[10px] font-mono font-bold ${
                    evt.status === 'Completed'
                      ? 'bg-slate-200 text-slate-700'
                      : evt.status === 'Cancelled'
                      ? 'bg-rose-100 text-rose-800'
                      : 'bg-emerald-100 text-emerald-800'
                  }`}
                >
                  {evt.status}
                </span>
              </div>

              <div className="space-y-1">
                <h3 className="font-heading font-extrabold text-base text-chocolate-900 dark:text-gold-300">
                  {evt.title}
                </h3>
                <p className="text-xs text-chocolate-600/80 dark:text-warm-bg/70 line-clamp-2">
                  {evt.description}
                </p>
              </div>

              <div className="space-y-2 text-xs font-mono text-chocolate-700 dark:text-warm-bg/80 p-3 bg-soft-beige/70 dark:bg-chocolate-950/70 rounded-2xl">
                <div className="flex items-center space-x-2">
                  <Calendar className="w-3.5 h-3.5 text-caramel-500" />
                  <span>{evt.date} • {evt.time}</span>
                </div>
                <div className="flex items-center space-x-2">
                  <MapPin className="w-3.5 h-3.5 text-caramel-500" />
                  <span>{evt.location}</span>
                </div>
              </div>

              <div className="pt-3 border-t border-soft-beige dark:border-chocolate-800 flex justify-end space-x-2 text-xs">
                <button
                  type="button"
                  onClick={() => {
                    setEditingEvent(evt);
                    setIsEditingEvent(true);
                  }}
                  className="px-3 py-1.5 bg-caramel-500/10 text-caramel-700 dark:text-gold-400 font-bold rounded-xl hover:bg-caramel-500/20 transition-colors cursor-pointer"
                >
                  Edit Event
                </button>

                <button
                  type="button"
                  onClick={() => deleteEvent(evt.id)}
                  className="p-1.5 text-rose-600 hover:bg-rose-50 rounded-xl transition-colors cursor-pointer"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Edit News Dialog */}
      {isEditingNews && editingNews && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 backdrop-blur-xs p-4">
          <div className="bg-white dark:bg-chocolate-950 border border-chocolate-800/20 rounded-3xl max-w-2xl w-full p-6 space-y-4 shadow-2xl max-h-[90vh] overflow-y-auto">
            <div className="flex justify-between items-center border-b pb-3">
              <h3 className="font-heading font-bold text-base text-chocolate-900 dark:text-gold-300">
                {news.some((n) => n.id === editingNews.id) ? 'Edit Article' : 'Publish Article'}
              </h3>
              <button onClick={() => setIsEditingNews(false)} className="p-1 text-chocolate-500 cursor-pointer">
                <X className="w-5 h-5" />
              </button>
            </div>

            <FormAutosaveBanner
              hasDraft={newsAutosave.hasDraft}
              draftTimestamp={newsAutosave.draftTimestamp}
              lastSavedTime={newsAutosave.lastSavedTime}
              onRestore={newsAutosave.restoreDraft}
              onDiscard={newsAutosave.discardDraft}
            />

            <form onSubmit={handleSaveNews} className="space-y-3 text-xs">
              <input
                type="text"
                required
                placeholder="Article Title *"
                value={editingNews.title}
                onChange={(e) => setEditingNews({ ...editingNews, title: e.target.value })}
                className="w-full px-3.5 py-2.5 bg-soft-beige dark:bg-chocolate-900 border rounded-xl font-bold"
              />

              <div className="grid grid-cols-2 gap-3">
                <input
                  type="text"
                  placeholder="Category"
                  value={editingNews.category}
                  onChange={(e) => setEditingNews({ ...editingNews, category: e.target.value })}
                  className="w-full px-3.5 py-2 bg-soft-beige dark:bg-chocolate-900 border rounded-xl"
                />
                <input
                  type="text"
                  placeholder="Author"
                  value={editingNews.author}
                  onChange={(e) => setEditingNews({ ...editingNews, author: e.target.value })}
                  className="w-full px-3.5 py-2 bg-soft-beige dark:bg-chocolate-900 border rounded-xl"
                />
              </div>

              <input
                type="text"
                placeholder="Featured Image URL"
                value={editingNews.image}
                onChange={(e) => setEditingNews({ ...editingNews, image: e.target.value })}
                className="w-full px-3.5 py-2 bg-soft-beige dark:bg-chocolate-900 border rounded-xl"
              />

              <textarea
                rows={2}
                placeholder="Article Excerpt (Brief Summary)"
                value={editingNews.excerpt}
                onChange={(e) => setEditingNews({ ...editingNews, excerpt: e.target.value })}
                className="w-full px-3.5 py-2 bg-soft-beige dark:bg-chocolate-900 border rounded-xl"
              />

              <textarea
                rows={6}
                placeholder="Full Body Content..."
                value={editingNews.content}
                onChange={(e) => setEditingNews({ ...editingNews, content: e.target.value })}
                className="w-full px-3.5 py-2 bg-soft-beige dark:bg-chocolate-900 border rounded-xl font-mono text-xs"
              />

              <div className="flex justify-end space-x-2 pt-3">
                <button
                  type="button"
                  onClick={() => setIsEditingNews(false)}
                  className="px-4 py-2 bg-soft-beige dark:bg-chocolate-900 rounded-xl"
                >
                  Cancel
                </button>
                <button type="submit" className="px-5 py-2 bg-caramel-500 text-white font-bold rounded-xl">
                  Publish Article
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Edit Event Dialog */}
      {isEditingEvent && editingEvent && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 backdrop-blur-xs p-4">
          <div className="bg-white dark:bg-chocolate-950 border border-chocolate-800/20 rounded-3xl max-w-lg w-full p-6 space-y-4 shadow-2xl">
            <div className="flex justify-between items-center border-b pb-3">
              <h3 className="font-heading font-bold text-base text-chocolate-900 dark:text-gold-300">
                {events.some((ev) => ev.id === editingEvent.id) ? 'Edit Event Details' : 'Schedule New Event'}
              </h3>
              <button onClick={() => setIsEditingEvent(false)} className="p-1 text-chocolate-500 cursor-pointer">
                <X className="w-5 h-5" />
              </button>
            </div>

            <FormAutosaveBanner
              hasDraft={eventAutosave.hasDraft}
              draftTimestamp={eventAutosave.draftTimestamp}
              lastSavedTime={eventAutosave.lastSavedTime}
              onRestore={eventAutosave.restoreDraft}
              onDiscard={eventAutosave.discardDraft}
            />

            <form onSubmit={handleSaveEvent} className="space-y-3 text-xs">
              <input
                type="text"
                required
                placeholder="Event Title *"
                value={editingEvent.title}
                onChange={(e) => setEditingEvent({ ...editingEvent, title: e.target.value })}
                className="w-full px-3.5 py-2.5 bg-soft-beige dark:bg-chocolate-900 border rounded-xl font-bold"
              />

              <div className="grid grid-cols-2 gap-2">
                <input
                  type="text"
                  placeholder="Date (YYYY-MM-DD)"
                  value={editingEvent.date}
                  onChange={(e) => setEditingEvent({ ...editingEvent, date: e.target.value })}
                  className="w-full px-3.5 py-2 bg-soft-beige dark:bg-chocolate-900 border rounded-xl"
                />
                <input
                  type="text"
                  placeholder="Time Range"
                  value={editingEvent.time}
                  onChange={(e) => setEditingEvent({ ...editingEvent, time: e.target.value })}
                  className="w-full px-3.5 py-2 bg-soft-beige dark:bg-chocolate-900 border rounded-xl"
                />
              </div>

              <input
                type="text"
                placeholder="Event Location"
                value={editingEvent.location}
                onChange={(e) => setEditingEvent({ ...editingEvent, location: e.target.value })}
                className="w-full px-3.5 py-2 bg-soft-beige dark:bg-chocolate-900 border rounded-xl"
              />

              <textarea
                rows={3}
                placeholder="Event Description..."
                value={editingEvent.description}
                onChange={(e) => setEditingEvent({ ...editingEvent, description: e.target.value })}
                className="w-full px-3.5 py-2 bg-soft-beige dark:bg-chocolate-900 border rounded-xl"
              />

              <div className="flex justify-end space-x-2 pt-3">
                <button
                  type="button"
                  onClick={() => setIsEditingEvent(false)}
                  className="px-4 py-2 bg-soft-beige dark:bg-chocolate-900 rounded-xl"
                >
                  Cancel
                </button>
                <button type="submit" className="px-5 py-2 bg-caramel-500 text-white font-bold rounded-xl">
                  Save Event
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Photo Crop Modal for News */}
      {cropModalOpen && cropTargetNewsId && (
        <PhotoCropModal
          isOpen={cropModalOpen}
          onClose={() => {
            setCropModalOpen(false);
            setCropTargetNewsId(null);
          }}
          initialImageUrl={news.find((n) => n.id === cropTargetNewsId)?.image || ''}
          onSaveImage={(newUrl) => {
            updateNews(cropTargetNewsId, { image: newUrl });
          }}
          title="Crop Article Image"
        />
      )}

    </div>
  );
};

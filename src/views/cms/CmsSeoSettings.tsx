import React, { useState, useMemo } from 'react';
import { useCms } from '../../context/CmsContext';
import {
  Search,
  Globe,
  Share2,
  FileCode,
  Check,
  Save,
  Sparkles,
  ExternalLink,
  AlertCircle,
  Copy,
  Info,
  Sliders,
  CheckCircle2,
  RefreshCw,
  Eye,
  CheckCheck
} from 'lucide-react';

export const CmsSeoSettings: React.FC = () => {
  const { seoSettings, updateSeoSettings } = useCms();

  const [formData, setFormData] = useState(seoSettings);
  const [isSaved, setIsSaved] = useState(false);
  const [copiedCode, setCopiedCode] = useState(false);
  const [activeTab, setActiveTab] = useState<'general' | 'social' | 'technical' | 'preview'>('general');

  const handleSave = (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    updateSeoSettings(formData);
    setIsSaved(true);
    setTimeout(() => setIsSaved(false), 2500);
  };

  const keywordsList = useMemo(() => {
    if (!formData.metaKeywords) return [];
    return formData.metaKeywords.split(',').map((k) => k.trim()).filter(Boolean);
  }, [formData.metaKeywords]);

  // Calculate dynamic SEO Health Score (0 - 100)
  const seoScore = useMemo(() => {
    let score = 0;
    
    // Title length optimal between 30 and 65 chars (25 pts)
    const titleLen = formData.metaTitle?.length || 0;
    if (titleLen >= 30 && titleLen <= 65) score += 25;
    else if (titleLen > 0) score += 12;

    // Description length optimal between 80 and 160 chars (25 pts)
    const descLen = formData.metaDescription?.length || 0;
    if (descLen >= 80 && descLen <= 165) score += 25;
    else if (descLen > 0) score += 12;

    // Keywords count (15 pts)
    if (keywordsList.length >= 4) score += 15;
    else if (keywordsList.length > 0) score += 8;

    // Canonical URL (15 pts)
    if (formData.canonicalUrl && (formData.canonicalUrl.startsWith('http://') || formData.canonicalUrl.startsWith('https://'))) {
      score += 15;
    }

    // Social image (10 pts)
    if (formData.ogImageUrl && formData.ogImageUrl.startsWith('http')) {
      score += 10;
    }

    // Robots / JSON-LD (10 pts)
    if (formData.robotsTxt && formData.structuredDataJson) {
      score += 10;
    }

    return score;
  }, [formData, keywordsList]);

  // Quick keyword suggestions
  const suggestedKeywords = [
    'Wajir School',
    'CBC Primary Kenya',
    'Elite Integrated Academy',
    'Junior Secondary Wajir',
    'Top Schools Wajir',
    'Islamic Values Education',
    'Wajir ICT School',
    'KPSEA Exam Wajir'
  ];

  const handleAddSuggestedKeyword = (keyword: string) => {
    if (keywordsList.includes(keyword)) return;
    const updated = formData.metaKeywords ? `${formData.metaKeywords}, ${keyword}` : keyword;
    setFormData({ ...formData, metaKeywords: updated });
  };

  const handleRemoveKeyword = (keywordToRemove: string) => {
    const updated = keywordsList.filter((k) => k.toLowerCase() !== keywordToRemove.toLowerCase()).join(', ');
    setFormData({ ...formData, metaKeywords: updated });
  };

  const generatedMetaTagsHtml = `<!-- Primary Meta Tags -->
<title>${formData.metaTitle}</title>
<meta name="title" content="${formData.metaTitle}">
<meta name="description" content="${formData.metaDescription}">
<meta name="keywords" content="${formData.metaKeywords}">
<link rel="canonical" href="${formData.canonicalUrl}">

<!-- Open Graph / Facebook -->
<meta property="og:type" content="website">
<meta property="og:url" content="${formData.canonicalUrl}">
<meta property="og:title" content="${formData.metaTitle}">
<meta property="og:description" content="${formData.metaDescription}">
<meta property="og:image" content="${formData.ogImageUrl}">

<!-- Twitter -->
<meta property="twitter:card" content="summary_large_image">
<meta property="twitter:url" content="${formData.canonicalUrl}">
<meta property="twitter:title" content="${formData.metaTitle}">
<meta property="twitter:description" content="${formData.metaDescription}">
<meta property="twitter:image" content="${formData.ogImageUrl}">
<meta property="twitter:site" content="${formData.twitterHandle}">`;

  const copyHeadTags = () => {
    navigator.clipboard.writeText(generatedMetaTagsHtml);
    setCopiedCode(true);
    setTimeout(() => setCopiedCode(false), 2000);
  };

  return (
    <div className="space-y-8 animate-fade-in pb-12">
      
      {/* Top Header & Overview Bar */}
      <div className="flex flex-col lg:flex-row justify-between items-start lg:items-center gap-6 bg-white dark:bg-chocolate-900 border border-chocolate-800/10 dark:border-gold-500/20 rounded-3xl p-6 shadow-sm relative overflow-hidden transition-all duration-300 hover:shadow-md">
        <div className="space-y-2 max-w-2xl">
          <div className="flex items-center space-x-2.5">
            <div className="p-2.5 bg-caramel-500/10 text-caramel-600 dark:text-gold-400 rounded-2xl">
              <Search className="w-5 h-5" />
            </div>
            <div>
              <span className="font-mono text-[10px] font-bold text-caramel-600 dark:text-gold-400 uppercase tracking-widest block">
                Search & Indexing Engine
              </span>
              <h2 className="font-heading font-extrabold text-xl text-chocolate-900 dark:text-gold-300">
                Global SEO & Metadata Settings
              </h2>
            </div>
          </div>
          <p className="text-xs text-chocolate-600/80 dark:text-warm-bg/70 leading-relaxed">
            Manage global search engine metadata, Open Graph preview tags, canonical domain URLs, search crawler instructions, and Google JSON-LD schema for Elite Integrated Academy.
          </p>
        </div>

        {/* SEO Health Score Indicator Card */}
        <div className="flex items-center gap-4 bg-soft-beige dark:bg-chocolate-950/80 p-4 rounded-2xl border border-chocolate-800/10 dark:border-gold-500/20 w-full lg:w-auto shrink-0 justify-between">
          <div className="space-y-1">
            <span className="text-[10px] font-bold font-mono text-chocolate-600 dark:text-warm-bg/60 uppercase block">
              SEO Health Index
            </span>
            <div className="flex items-baseline space-x-1.5">
              <span className="font-heading font-black text-2xl text-chocolate-900 dark:text-gold-300">
                {seoScore}
              </span>
              <span className="text-xs text-chocolate-500 font-bold">/ 100</span>
            </div>
          </div>

          <div className="w-20 bg-chocolate-900/10 dark:bg-chocolate-800 rounded-full h-3 overflow-hidden p-0.5">
            <div
              className={`h-full rounded-full transition-all duration-500 ${
                seoScore >= 80 ? 'bg-emerald-500' : seoScore >= 50 ? 'bg-amber-500' : 'bg-rose-500'
              }`}
              style={{ width: `${seoScore}%` }}
            />
          </div>

          <button
            type="button"
            onClick={() => handleSave()}
            className="px-5 py-2.5 bg-gradient-to-r from-caramel-500 to-caramel-600 hover:from-caramel-600 hover:to-caramel-700 text-white font-bold text-xs rounded-xl shadow-md flex items-center space-x-2 transition-all duration-200 hover:scale-[1.02] cursor-pointer"
          >
            {isSaved ? <Check className="w-4 h-4 text-gold-200" /> : <Save className="w-4 h-4" />}
            <span>{isSaved ? 'Saved SEO!' : 'Save All Settings'}</span>
          </button>
        </div>
      </div>

      {/* Navigation Sub-Tabs */}
      <div className="flex items-center space-x-2 bg-white dark:bg-chocolate-900 p-2 rounded-2xl border border-chocolate-800/10 dark:border-gold-500/20 overflow-x-auto text-xs font-bold">
        <button
          type="button"
          onClick={() => setActiveTab('general')}
          className={`px-4 py-2.5 rounded-xl transition-all duration-200 cursor-pointer flex items-center space-x-2 shrink-0 ${
            activeTab === 'general'
              ? 'bg-gradient-to-r from-caramel-500 to-caramel-600 text-white shadow-xs'
              : 'text-chocolate-700 dark:text-warm-bg/70 hover:bg-soft-beige dark:hover:bg-chocolate-800'
          }`}
        >
          <Globe className="w-4 h-4" />
          <span>General Metadata & Title</span>
        </button>

        <button
          type="button"
          onClick={() => setActiveTab('social')}
          className={`px-4 py-2.5 rounded-xl transition-all duration-200 cursor-pointer flex items-center space-x-2 shrink-0 ${
            activeTab === 'social'
              ? 'bg-gradient-to-r from-caramel-500 to-caramel-600 text-white shadow-xs'
              : 'text-chocolate-700 dark:text-warm-bg/70 hover:bg-soft-beige dark:hover:bg-chocolate-800'
          }`}
        >
          <Share2 className="w-4 h-4" />
          <span>Social Media (Open Graph)</span>
        </button>

        <button
          type="button"
          onClick={() => setActiveTab('technical')}
          className={`px-4 py-2.5 rounded-xl transition-all duration-200 cursor-pointer flex items-center space-x-2 shrink-0 ${
            activeTab === 'technical'
              ? 'bg-gradient-to-r from-caramel-500 to-caramel-600 text-white shadow-xs'
              : 'text-chocolate-700 dark:text-warm-bg/70 hover:bg-soft-beige dark:hover:bg-chocolate-800'
          }`}
        >
          <FileCode className="w-4 h-4" />
          <span>Robots & Schema (JSON-LD)</span>
        </button>

        <button
          type="button"
          onClick={() => setActiveTab('preview')}
          className={`px-4 py-2.5 rounded-xl transition-all duration-200 cursor-pointer flex items-center space-x-2 shrink-0 ${
            activeTab === 'preview'
              ? 'bg-gradient-to-r from-caramel-500 to-caramel-600 text-white shadow-xs'
              : 'text-chocolate-700 dark:text-warm-bg/70 hover:bg-soft-beige dark:hover:bg-chocolate-800'
          }`}
        >
          <Eye className="w-4 h-4" />
          <span>Live Search Preview Cards</span>
        </button>
      </div>

      {/* Tab 1: General Metadata & Canonical URL */}
      {activeTab === 'general' && (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <form
            onSubmit={handleSave}
            className="lg:col-span-2 bg-white dark:bg-chocolate-900 border border-chocolate-800/10 dark:border-gold-500/20 rounded-3xl p-6 space-y-6 shadow-sm transition-all duration-300 hover:shadow-md"
          >
            <div className="border-b border-soft-beige dark:border-chocolate-800 pb-4">
              <h3 className="font-heading font-bold text-base text-chocolate-900 dark:text-gold-300 flex items-center space-x-2">
                <Globe className="w-4 h-4 text-caramel-500" />
                <span>Primary Website Search Identity</span>
              </h3>
              <p className="text-xs text-chocolate-600/80 dark:text-warm-bg/70 mt-1">
                Configure default site title tag, meta description, search tags, and canonical site address.
              </p>
            </div>

            <div className="space-y-4 text-xs">
              {/* Site Title */}
              <div className="space-y-1.5">
                <div className="flex justify-between items-center">
                  <label className="font-bold text-chocolate-800 dark:text-gold-300 flex items-center space-x-1">
                    <span>Global Meta Title Tag</span>
                    <span className="text-rose-500">*</span>
                  </label>
                  <span
                    className={`font-mono text-[10px] font-bold px-2 py-0.5 rounded-md ${
                      formData.metaTitle.length >= 30 && formData.metaTitle.length <= 65
                        ? 'bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300'
                        : 'bg-amber-100 text-amber-800 dark:bg-amber-950 dark:text-amber-300'
                    }`}
                  >
                    {formData.metaTitle.length} / 65 Chars
                  </span>
                </div>
                <input
                  type="text"
                  required
                  value={formData.metaTitle}
                  onChange={(e) => setFormData({ ...formData, metaTitle: e.target.value })}
                  placeholder="e.g. Elite Integrated Academy | Top Primary & Junior Secondary School in Wajir"
                  className="w-full px-4 py-2.5 bg-soft-beige dark:bg-chocolate-950 border border-chocolate-800/10 dark:border-gold-500/20 rounded-xl font-bold text-chocolate-900 dark:text-warm-bg focus:ring-2 focus:ring-caramel-500/30 transition-all"
                />
                <p className="text-[11px] text-chocolate-500 dark:text-warm-bg/60">
                  Appears in browser tabs and as the main clickable header on Google search results pages.
                </p>
              </div>

              {/* Meta Description */}
              <div className="space-y-1.5">
                <div className="flex justify-between items-center">
                  <label className="font-bold text-chocolate-800 dark:text-gold-300 flex items-center space-x-1">
                    <span>Search Engine Meta Description</span>
                    <span className="text-rose-500">*</span>
                  </label>
                  <span
                    className={`font-mono text-[10px] font-bold px-2 py-0.5 rounded-md ${
                      formData.metaDescription.length >= 80 && formData.metaDescription.length <= 165
                        ? 'bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300'
                        : 'bg-amber-100 text-amber-800 dark:bg-amber-950 dark:text-amber-300'
                    }`}
                  >
                    {formData.metaDescription.length} / 165 Chars
                  </span>
                </div>
                <textarea
                  rows={4}
                  required
                  value={formData.metaDescription}
                  onChange={(e) => setFormData({ ...formData, metaDescription: e.target.value })}
                  placeholder="Summarize the school's offering, CBC curriculum, Junior Secondary program, and location in Wajir."
                  className="w-full px-4 py-2.5 bg-soft-beige dark:bg-chocolate-950 border border-chocolate-800/10 dark:border-gold-500/20 rounded-xl text-chocolate-900 dark:text-warm-bg leading-relaxed focus:ring-2 focus:ring-caramel-500/30 transition-all"
                />
                <p className="text-[11px] text-chocolate-500 dark:text-warm-bg/60">
                  A concise 2-3 sentence overview shown under the title on search engines.
                </p>
              </div>

              {/* Canonical URL */}
              <div className="space-y-1.5">
                <label className="font-bold text-chocolate-800 dark:text-gold-300 flex items-center space-x-1">
                  <ExternalLink className="w-3.5 h-3.5 text-caramel-500" />
                  <span>Canonical Website Base URL</span>
                </label>
                <input
                  type="url"
                  required
                  value={formData.canonicalUrl}
                  onChange={(e) => setFormData({ ...formData, canonicalUrl: e.target.value })}
                  placeholder="https://eliteacademy.ac.ke"
                  className="w-full px-4 py-2.5 bg-soft-beige dark:bg-chocolate-950 border border-chocolate-800/10 dark:border-gold-500/20 rounded-xl font-mono text-chocolate-900 dark:text-warm-bg focus:ring-2 focus:ring-caramel-500/30 transition-all"
                />
                <p className="text-[11px] text-chocolate-500 dark:text-warm-bg/60">
                  Prevents duplicate content penalties by explicitly marking the canonical web domain.
                </p>
              </div>

              {/* Meta Keywords */}
              <div className="space-y-2">
                <label className="font-bold text-chocolate-800 dark:text-gold-300 block">
                  Search Engine Target Keywords
                </label>
                <textarea
                  rows={2}
                  value={formData.metaKeywords}
                  onChange={(e) => setFormData({ ...formData, metaKeywords: e.target.value })}
                  placeholder="Comma separated keywords: Wajir School, CBC Primary Kenya, Elite Integrated Academy..."
                  className="w-full px-4 py-2.5 bg-soft-beige dark:bg-chocolate-950 border border-chocolate-800/10 dark:border-gold-500/20 rounded-xl font-mono text-[11px] focus:ring-2 focus:ring-caramel-500/30 transition-all"
                />

                {/* Active Keyword Chips */}
                {keywordsList.length > 0 && (
                  <div className="flex flex-wrap gap-1.5 pt-1">
                    {keywordsList.map((kw, i) => (
                      <span
                        key={i}
                        className="inline-flex items-center space-x-1 px-2.5 py-1 bg-caramel-500/10 dark:bg-gold-500/10 text-caramel-700 dark:text-gold-300 border border-caramel-500/20 rounded-lg text-[10px] font-bold"
                      >
                        <span>{kw}</span>
                        <button
                          type="button"
                          onClick={() => handleRemoveKeyword(kw)}
                          className="hover:text-rose-500 cursor-pointer ml-1"
                          title="Remove keyword"
                        >
                          &times;
                        </button>
                      </span>
                    ))}
                  </div>
                )}

                {/* Suggested Keywords Quick Add */}
                <div className="pt-2">
                  <span className="text-[10px] font-mono text-chocolate-500 dark:text-warm-bg/60 font-bold block mb-1.5">
                    Suggested Local Wajir & CBC Keywords:
                  </span>
                  <div className="flex flex-wrap gap-1.5">
                    {suggestedKeywords.map((sk, idx) => {
                      const exists = keywordsList.includes(sk);
                      return (
                        <button
                          key={idx}
                          type="button"
                          onClick={() => handleAddSuggestedKeyword(sk)}
                          disabled={exists}
                          className={`px-2.5 py-1 rounded-lg text-[10px] font-medium transition-all cursor-pointer ${
                            exists
                              ? 'bg-slate-200 text-slate-400 dark:bg-chocolate-800 dark:text-slate-500 cursor-not-allowed'
                              : 'bg-soft-beige dark:bg-chocolate-950 border border-chocolate-800/10 text-chocolate-800 dark:text-warm-bg hover:border-caramel-500/50 hover:bg-caramel-500/10'
                          }`}
                        >
                          + {sk}
                        </button>
                      );
                    })}
                  </div>
                </div>
              </div>

              <div className="pt-4 flex justify-end">
                <button
                  type="submit"
                  className="px-6 py-2.5 bg-gradient-to-r from-caramel-500 to-caramel-600 hover:from-caramel-600 hover:to-caramel-700 text-white font-bold text-xs rounded-xl shadow-md flex items-center space-x-2 cursor-pointer transition-transform active:scale-95"
                >
                  {isSaved ? <Check className="w-4 h-4 text-gold-200" /> : <Save className="w-4 h-4" />}
                  <span>{isSaved ? 'SEO Changes Saved!' : 'Save General SEO'}</span>
                </button>
              </div>
            </div>
          </form>

          {/* Right Column: Google Live Snippet Preview */}
          <div className="space-y-6">
            <div className="bg-white dark:bg-chocolate-900 border border-chocolate-800/10 dark:border-gold-500/20 rounded-3xl p-6 space-y-4 shadow-sm">
              <div className="flex items-center space-x-2 border-b border-soft-beige dark:border-chocolate-800 pb-3">
                <Search className="w-4 h-4 text-emerald-500" />
                <h3 className="font-heading font-bold text-xs uppercase tracking-wider text-chocolate-900 dark:text-gold-300">
                  Google Search Snippet Preview
                </h3>
              </div>

              {/* Google Search Card Box */}
              <div className="p-4 bg-slate-50 dark:bg-chocolate-950 rounded-2xl border border-slate-200 dark:border-chocolate-800 space-y-1.5 font-sans">
                <div className="flex items-center space-x-2">
                  <div className="w-4 h-4 rounded-full bg-caramel-500 text-white text-[9px] font-bold flex items-center justify-center font-mono">
                    E
                  </div>
                  <div className="truncate text-[11px] text-slate-700 dark:text-warm-bg/80 font-mono">
                    {formData.canonicalUrl || 'https://eliteacademy.ac.ke'}
                  </div>
                </div>

                <a
                  href="#"
                  onClick={(e) => e.preventDefault()}
                  className="font-heading font-medium text-sm text-blue-700 dark:text-blue-400 hover:underline line-clamp-2 block leading-snug"
                >
                  {formData.metaTitle || 'Elite Integrated Academy Wajir'}
                </a>

                <p className="text-xs text-slate-600 dark:text-warm-bg/70 line-clamp-3 leading-relaxed">
                  {formData.metaDescription || 'No description set yet. Provide a rich summary to attract parents and students.'}
                </p>
              </div>

              <div className="p-3 bg-soft-beige dark:bg-chocolate-950/80 rounded-xl text-[11px] text-chocolate-700 dark:text-warm-bg/70 space-y-1">
                <div className="font-bold flex items-center space-x-1 text-caramel-600 dark:text-gold-400">
                  <Info className="w-3.5 h-3.5" />
                  <span>Google Indexing Tip</span>
                </div>
                <p>
                  Search engines refresh indexed snippets every 24-72 hours. Ensure primary keywords appear naturally in the first sentence.
                </p>
              </div>
            </div>

            {/* Checklist Recommendations */}
            <div className="bg-white dark:bg-chocolate-900 border border-chocolate-800/10 dark:border-gold-500/20 rounded-3xl p-6 space-y-4 shadow-sm">
              <h4 className="font-heading font-bold text-xs text-chocolate-900 dark:text-gold-300 uppercase tracking-wider">
                SEO Checklist Highlights
              </h4>

              <div className="space-y-2.5 text-xs">
                <div className="flex items-center space-x-2">
                  <CheckCircle2
                    className={`w-4 h-4 shrink-0 ${
                      formData.metaTitle.length >= 30 ? 'text-emerald-500' : 'text-slate-300 dark:text-chocolate-700'
                    }`}
                  />
                  <span className="text-chocolate-800 dark:text-warm-bg/80">Title length optimal (30-65 chars)</span>
                </div>

                <div className="flex items-center space-x-2">
                  <CheckCircle2
                    className={`w-4 h-4 shrink-0 ${
                      formData.metaDescription.length >= 80 ? 'text-emerald-500' : 'text-slate-300 dark:text-chocolate-700'
                    }`}
                  />
                  <span className="text-chocolate-800 dark:text-warm-bg/80">Description detailed (80-165 chars)</span>
                </div>

                <div className="flex items-center space-x-2">
                  <CheckCircle2
                    className={`w-4 h-4 shrink-0 ${
                      keywordsList.length >= 3 ? 'text-emerald-500' : 'text-slate-300 dark:text-chocolate-700'
                    }`}
                  />
                  <span className="text-chocolate-800 dark:text-warm-bg/80">Target keywords configured ({keywordsList.length})</span>
                </div>

                <div className="flex items-center space-x-2">
                  <CheckCircle2
                    className={`w-4 h-4 shrink-0 ${
                      formData.canonicalUrl ? 'text-emerald-500' : 'text-slate-300 dark:text-chocolate-700'
                    }`}
                  />
                  <span className="text-chocolate-800 dark:text-warm-bg/80">Canonical domain URL set</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Tab 2: Social Media (Open Graph & Twitter) */}
      {activeTab === 'social' && (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <form
            onSubmit={handleSave}
            className="lg:col-span-2 bg-white dark:bg-chocolate-900 border border-chocolate-800/10 dark:border-gold-500/20 rounded-3xl p-6 space-y-6 shadow-sm"
          >
            <div className="border-b border-soft-beige dark:border-chocolate-800 pb-4">
              <h3 className="font-heading font-bold text-base text-chocolate-900 dark:text-gold-300 flex items-center space-x-2">
                <Share2 className="w-4 h-4 text-caramel-500" />
                <span>Open Graph & Social Sharing Cards</span>
              </h3>
              <p className="text-xs text-chocolate-600/80 dark:text-warm-bg/70 mt-1">
                Customize how links look when shared on WhatsApp, Facebook, X (Twitter), LinkedIn, and Telegram.
              </p>
            </div>

            <div className="space-y-4 text-xs">
              {/* OG Image URL */}
              <div className="space-y-1.5">
                <label className="font-bold text-chocolate-800 dark:text-gold-300 block">
                  Social Sharing Cover Image URL (OG:Image)
                </label>
                <input
                  type="url"
                  value={formData.ogImageUrl}
                  onChange={(e) => setFormData({ ...formData, ogImageUrl: e.target.value })}
                  placeholder="https://images.unsplash.com/photo-..."
                  className="w-full px-4 py-2.5 bg-soft-beige dark:bg-chocolate-950 border border-chocolate-800/10 dark:border-gold-500/20 rounded-xl font-mono text-[11px]"
                />
                <p className="text-[11px] text-chocolate-500 dark:text-warm-bg/60">
                  Recommended aspect ratio: 1200x630px JPG/PNG for optimal preview quality.
                </p>
              </div>

              {/* Twitter Handle */}
              <div className="space-y-1.5">
                <label className="font-bold text-chocolate-800 dark:text-gold-300 block">
                  Official Twitter / X Handle
                </label>
                <input
                  type="text"
                  value={formData.twitterHandle}
                  onChange={(e) => setFormData({ ...formData, twitterHandle: e.target.value })}
                  placeholder="@EliteAcademyWjr"
                  className="w-full px-4 py-2.5 bg-soft-beige dark:bg-chocolate-950 border border-chocolate-800/10 dark:border-gold-500/20 rounded-xl font-mono"
                />
              </div>

              <div className="pt-4 flex justify-end">
                <button
                  type="submit"
                  className="px-6 py-2.5 bg-gradient-to-r from-caramel-500 to-caramel-600 hover:from-caramel-600 hover:to-caramel-700 text-white font-bold text-xs rounded-xl shadow-md flex items-center space-x-2 cursor-pointer"
                >
                  {isSaved ? <Check className="w-4 h-4 text-gold-200" /> : <Save className="w-4 h-4" />}
                  <span>{isSaved ? 'Social Media Settings Saved!' : 'Save Social Settings'}</span>
                </button>
              </div>
            </div>
          </form>

          {/* Social Card Live Preview */}
          <div className="bg-white dark:bg-chocolate-900 border border-chocolate-800/10 dark:border-gold-500/20 rounded-3xl p-6 space-y-4 shadow-sm">
            <h4 className="font-heading font-bold text-xs text-chocolate-900 dark:text-gold-300 uppercase tracking-wider">
              Social Card Preview (WhatsApp / X / FB)
            </h4>

            <div className="rounded-2xl overflow-hidden border border-chocolate-800/20 shadow-sm bg-chocolate-950 text-warm-bg font-sans">
              <div className="relative h-44 bg-chocolate-900 overflow-hidden">
                <img
                  src={formData.ogImageUrl || 'https://images.unsplash.com/photo-1580582932707-520aed937b7b?auto=format&fit=crop&w=1200&q=80'}
                  alt="Social Card Preview"
                  className="w-full h-full object-cover"
                  onError={(e) => {
                    (e.target as HTMLImageElement).src = 'https://images.unsplash.com/photo-1580582932707-520aed937b7b?auto=format&fit=crop&w=1200&q=80';
                  }}
                />
                <span className="absolute bottom-2 left-2 px-2 py-0.5 bg-black/70 backdrop-blur-xs text-[9px] font-mono font-bold text-gold-300 rounded">
                  1200 x 630 OG:IMAGE
                </span>
              </div>

              <div className="p-4 space-y-1.5 bg-chocolate-900/90">
                <span className="text-[10px] font-mono text-caramel-400 uppercase tracking-wider block">
                  {formData.canonicalUrl ? formData.canonicalUrl.replace('https://', '').replace('http://', '') : 'eliteacademy.ac.ke'}
                </span>
                <h5 className="font-bold text-xs text-gold-300 line-clamp-1">
                  {formData.metaTitle}
                </h5>
                <p className="text-[11px] text-warm-bg/70 line-clamp-2">
                  {formData.metaDescription}
                </p>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Tab 3: Robots & Structured Schema (JSON-LD) */}
      {activeTab === 'technical' && (
        <div className="space-y-6">
          <form
            onSubmit={handleSave}
            className="bg-white dark:bg-chocolate-900 border border-chocolate-800/10 dark:border-gold-500/20 rounded-3xl p-6 space-y-6 shadow-sm"
          >
            <div className="border-b border-soft-beige dark:border-chocolate-800 pb-4 flex justify-between items-center">
              <div>
                <h3 className="font-heading font-bold text-base text-chocolate-900 dark:text-gold-300 flex items-center space-x-2">
                  <FileCode className="w-4 h-4 text-caramel-500" />
                  <span>Crawler Directives & Schema Markup</span>
                </h3>
                <p className="text-xs text-chocolate-600/80 dark:text-warm-bg/70 mt-1">
                  Manage robots.txt rules and EducationalOrganization JSON-LD structured data for Google Knowledge Panel enrichment.
                </p>
              </div>

              <button
                type="submit"
                className="px-6 py-2 bg-gradient-to-r from-caramel-500 to-caramel-600 text-white font-bold text-xs rounded-xl shadow-md flex items-center space-x-2 cursor-pointer"
              >
                {isSaved ? <Check className="w-4 h-4 text-gold-200" /> : <Save className="w-4 h-4" />}
                <span>{isSaved ? 'Technical SEO Saved!' : 'Save Robots & Schema'}</span>
              </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-xs">
              {/* Robots.txt */}
              <div className="space-y-2">
                <div className="flex justify-between items-center">
                  <label className="font-bold text-chocolate-800 dark:text-gold-300">
                    robots.txt File Content
                  </label>
                  <button
                    type="button"
                    onClick={() =>
                      setFormData({
                        ...formData,
                        robotsTxt: `User-agent: *\nAllow: /\nDisallow: /admin/\nSitemap: ${formData.canonicalUrl}/sitemap.xml`
                      })
                    }
                    className="text-[10px] font-mono text-caramel-600 dark:text-gold-400 hover:underline cursor-pointer"
                  >
                    Reset Default Rules
                  </button>
                </div>
                <textarea
                  rows={8}
                  value={formData.robotsTxt}
                  onChange={(e) => setFormData({ ...formData, robotsTxt: e.target.value })}
                  className="w-full px-4 py-3 bg-slate-900 text-emerald-400 border border-chocolate-800 rounded-xl font-mono text-xs leading-relaxed focus:outline-none focus:ring-1 focus:ring-gold-400"
                />
              </div>

              {/* JSON-LD Schema */}
              <div className="space-y-2">
                <div className="flex justify-between items-center">
                  <label className="font-bold text-chocolate-800 dark:text-gold-300">
                    Google Schema (JSON-LD)
                  </label>
                  <span className="text-[10px] font-mono text-emerald-500 font-bold">
                    EducationalOrganization
                  </span>
                </div>
                <textarea
                  rows={8}
                  value={formData.structuredDataJson}
                  onChange={(e) => setFormData({ ...formData, structuredDataJson: e.target.value })}
                  className="w-full px-4 py-3 bg-slate-900 text-amber-300 border border-chocolate-800 rounded-xl font-mono text-xs leading-relaxed focus:outline-none focus:ring-1 focus:ring-gold-400"
                />
              </div>
            </div>
          </form>
        </div>
      )}

      {/* Tab 4: Live Search Preview & HTML Head Tag Snippet Export */}
      {activeTab === 'preview' && (
        <div className="bg-white dark:bg-chocolate-900 border border-chocolate-800/10 dark:border-gold-500/20 rounded-3xl p-6 space-y-6 shadow-sm">
          <div className="flex justify-between items-center border-b border-soft-beige dark:border-chocolate-800 pb-4">
            <div>
              <h3 className="font-heading font-bold text-base text-chocolate-900 dark:text-gold-300 flex items-center space-x-2">
                <FileCode className="w-4 h-4 text-caramel-500" />
                <span>Generated HTML &lt;head&gt; Code Snippet</span>
              </h3>
              <p className="text-xs text-chocolate-600/80 dark:text-warm-bg/70 mt-1">
                Inspect the dynamically generated HTML metadata tags injected into index.html for search engines.
              </p>
            </div>

            <button
              type="button"
              onClick={copyHeadTags}
              className="px-4 py-2 bg-chocolate-800 hover:bg-chocolate-700 text-gold-300 font-bold text-xs rounded-xl border border-gold-500/30 flex items-center space-x-2 cursor-pointer transition-all active:scale-95"
            >
              {copiedCode ? <CheckCheck className="w-4 h-4 text-emerald-400" /> : <Copy className="w-4 h-4" />}
              <span>{copiedCode ? 'Copied HTML!' : 'Copy Head Tags'}</span>
            </button>
          </div>

          <pre className="p-4 bg-chocolate-950 text-gold-200 rounded-2xl border border-chocolate-800 font-mono text-xs overflow-x-auto leading-relaxed custom-scrollbar">
            {generatedMetaTagsHtml}
          </pre>
        </div>
      )}

    </div>
  );
};

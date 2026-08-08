import React, { useState } from 'react';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { DOWNLOAD_DOCUMENTS } from '../data/schoolData';
import { PageId, DownloadDoc } from '../types';
import { Download, FileText, CheckCircle2, ShieldCheck, Printer } from 'lucide-react';

interface DownloadsViewProps {
  setActivePage: (page: PageId) => void;
}

export const DownloadsView: React.FC<DownloadsViewProps> = ({ setActivePage }) => {
  const [downloadingId, setDownloadingId] = useState<string | null>(null);

  const handleDownload = (doc: DownloadDoc) => {
    setDownloadingId(doc.id);
    
    // Simulate real document generation/download
    setTimeout(() => {
      const element = document.createElement('a');
      const file = new Blob([
        `ELITE INTEGRATED ACADEMY WAJIR\nDOCUMENT: ${doc.title}\nCATEGORY: ${doc.category}\nDATE: ${doc.dateUpdated}\n\nThis is an official document copy generated from the Elite Integrated Academy portal.`
      ], { type: 'text/plain' });
      element.href = URL.createObjectURL(file);
      element.download = `${doc.title.replace(/\s+/g, '_')}.${doc.fileType.toLowerCase()}`;
      document.body.appendChild(element);
      element.click();
      document.body.removeChild(element);
      setDownloadingId(null);
    }, 800);
  };

  return (
    <div className="space-y-16 pb-16">
      <Breadcrumbs currentPage="downloads" pageTitle="Downloads & Official Documents" setActivePage={setActivePage} />

      {/* Header Banner */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-4">
        <div className="bg-gradient-to-r from-chocolate-950 via-chocolate-900 to-chocolate-950 rounded-3xl p-8 sm:p-14 text-warm-bg shadow-xl border border-gold-500/30 text-center space-y-4">
          <span className="px-4 py-1.5 bg-chocolate-800 text-gold-300 text-xs font-extrabold uppercase rounded-full border border-gold-500/30 inline-block">
            Resource Library
          </span>
          <h1 className="font-heading font-extrabold text-3xl sm:text-5xl text-warm-bg tracking-tight">
            Downloads & Official Publications
          </h1>
          <p className="text-sm sm:text-base text-warm-bg/85 max-w-2xl mx-auto leading-relaxed">
            Access printable PDF copies of our school prospectus, fee schedules, uniform guide, academic calendar, and child safeguarding policies.
          </p>
        </div>
      </section>

      {/* Documents Grid */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {DOWNLOAD_DOCUMENTS.map((doc) => (
            <div
              key={doc.id}
              className="bg-white dark:bg-chocolate-900 border border-chocolate-800/10 dark:border-gold-500/20 rounded-3xl p-6 shadow-sm hover:shadow-lg transition-all space-y-4 flex flex-col justify-between"
            >
              <div className="space-y-3">
                <div className="flex justify-between items-start">
                  <div className="w-10 h-10 rounded-xl bg-soft-beige dark:bg-chocolate-800 text-caramel-600 dark:text-gold-400 flex items-center justify-center font-bold">
                    <FileText className="w-5 h-5" />
                  </div>
                  <span className="px-2.5 py-1 bg-caramel-100 dark:bg-chocolate-950 text-caramel-700 dark:text-gold-400 text-xs font-mono font-bold rounded-lg">
                    {doc.fileType} • {doc.fileSize}
                  </span>
                </div>

                <div>
                  <span className="text-[10px] font-bold text-caramel-600 dark:text-gold-400 uppercase tracking-wider block">
                    {doc.category}
                  </span>
                  <h3 className="font-heading font-bold text-lg text-chocolate-900 dark:text-gold-300">
                    {doc.title}
                  </h3>
                </div>

                <p className="text-xs text-chocolate-800/80 dark:text-warm-bg/80 leading-relaxed">
                  {doc.description}
                </p>
              </div>

              <div className="pt-4 border-t border-soft-beige dark:border-chocolate-800 flex justify-between items-center text-xs">
                <span className="text-chocolate-700/60 dark:text-warm-bg/50">Updated: {doc.dateUpdated}</span>
                <button
                  onClick={() => handleDownload(doc)}
                  disabled={downloadingId === doc.id}
                  className="px-4 py-2 bg-chocolate-800 hover:bg-chocolate-900 text-gold-300 font-semibold rounded-xl flex items-center space-x-1.5 shadow-sm cursor-pointer disabled:opacity-50"
                >
                  <Download className="w-3.5 h-3.5" />
                  <span>{downloadingId === doc.id ? 'Downloading...' : 'Download File'}</span>
                </button>
              </div>
            </div>
          ))}
        </div>
      </section>

    </div>
  );
};

import React, { useState } from 'react';
import { useCms } from '../../context/CmsContext';
import { DownloadDoc } from '../../types';
import {
  Download,
  Plus,
  Trash2,
  Edit2,
  FileText,
  FileCheck2,
  ExternalLink,
  Check,
  X,
  Copy,
  Layers
} from 'lucide-react';

export const CmsDownloads: React.FC = () => {
  const { downloads, addDownload, updateDownload, deleteDownload } = useCms();

  const [isEditing, setIsEditing] = useState(false);
  const [editingDoc, setEditingDoc] = useState<DownloadDoc | null>(null);
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const handleCopyLink = (url: string, id: string) => {
    navigator.clipboard.writeText(url);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 2000);
  };

  const handleOpenAdd = () => {
    const newDoc: DownloadDoc = {
      id: `doc-${Date.now()}`,
      title: '',
      category: 'Admissions',
      fileUrl: 'https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf',
      fileSize: '1.2 MB',
      fileType: 'PDF',
      updatedDate: new Date().toISOString().split('T')[0],
      downloadsCount: 0,
      description: ''
    };
    setEditingDoc(newDoc);
    setIsEditing(true);
  };

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingDoc || !editingDoc.title.trim()) return;

    const exists = downloads.some((d) => d.id === editingDoc.id);
    if (exists) {
      updateDownload(editingDoc.id, editingDoc);
    } else {
      addDownload(editingDoc);
    }

    setIsEditing(false);
    setEditingDoc(null);
  };

  return (
    <div className="space-y-8 animate-fadeIn pb-12">
      
      {/* Header */}
      <div className="flex flex-col sm:flex-row justify-between sm:items-center gap-4 bg-white dark:bg-chocolate-900 border border-chocolate-800/10 dark:border-gold-500/20 rounded-3xl p-6 shadow-sm">
        <div>
          <h2 className="font-heading font-extrabold text-xl text-chocolate-900 dark:text-gold-300">
            Downloadable School Documents & Prospectus Manager
          </h2>
          <p className="text-xs text-chocolate-600/80 dark:text-warm-bg/70 mt-1">
            Replace official PDFs (Fee structures, Admission forms, Calendars) seamlessly without changing public links.
          </p>
        </div>

        <button
          type="button"
          onClick={handleOpenAdd}
          className="px-5 py-2.5 bg-gradient-to-r from-caramel-500 to-caramel-600 hover:from-caramel-600 hover:to-caramel-700 text-white font-bold text-xs rounded-xl shadow-md flex items-center space-x-2 cursor-pointer border border-gold-400/30 shrink-0"
        >
          <Plus className="w-4 h-4" />
          <span>Upload Document</span>
        </button>
      </div>

      {/* Documents Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {downloads.map((doc) => (
          <div
            key={doc.id}
            className="bg-white dark:bg-chocolate-900 border border-chocolate-800/10 dark:border-gold-500/20 rounded-3xl p-6 space-y-4 shadow-sm hover:border-caramel-500/40 transition-all duration-300"
          >
            <div className="flex items-start justify-between">
              <div className="flex items-center space-x-3">
                <div className="w-12 h-12 rounded-2xl bg-rose-100 dark:bg-rose-950/80 text-rose-700 dark:text-rose-400 flex items-center justify-center font-mono font-bold text-xs shadow-xs">
                  {doc.fileType || 'PDF'}
                </div>

                <div>
                  <span className="px-2.5 py-0.5 bg-caramel-100 dark:bg-chocolate-950 text-caramel-700 dark:text-gold-400 font-mono text-[10px] font-bold rounded-full border border-gold-500/20">
                    {doc.category}
                  </span>
                  <h3 className="font-heading font-bold text-sm text-chocolate-900 dark:text-gold-300 mt-1">
                    {doc.title}
                  </h3>
                </div>
              </div>

              <div className="flex items-center space-x-1">
                <button
                  type="button"
                  onClick={() => handleCopyLink(doc.fileUrl, doc.id)}
                  title="Copy Document Link"
                  className="p-1.5 text-chocolate-600 hover:text-chocolate-900 dark:text-warm-bg/70 rounded-lg hover:bg-soft-beige dark:hover:bg-chocolate-800"
                >
                  {copiedId === doc.id ? <Check className="w-4 h-4 text-emerald-500" /> : <Copy className="w-4 h-4" />}
                </button>

                <button
                  type="button"
                  onClick={() => {
                    setEditingDoc(doc);
                    setIsEditing(true);
                  }}
                  className="p-1.5 text-caramel-600 hover:bg-caramel-50 rounded-lg cursor-pointer"
                >
                  <Edit2 className="w-4 h-4" />
                </button>

                <button
                  type="button"
                  onClick={() => deleteDownload(doc.id)}
                  className="p-1.5 text-rose-600 hover:bg-rose-50 rounded-lg cursor-pointer"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            </div>

            <p className="text-xs text-chocolate-600/80 dark:text-warm-bg/70 line-clamp-2">
              {doc.description || 'No detailed description provided.'}
            </p>

            <div className="pt-3 border-t border-soft-beige dark:border-chocolate-800 flex justify-between items-center text-[11px] font-mono text-chocolate-500 dark:text-warm-bg/60">
              <span>Size: {doc.fileSize} • Updated: {doc.updatedDate}</span>
              <span className="font-bold text-caramel-600 dark:text-gold-400">
                {doc.downloadsCount} downloads
              </span>
            </div>
          </div>
        ))}
      </div>

      {/* Add / Edit Doc Modal */}
      {isEditing && editingDoc && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 backdrop-blur-xs p-4">
          <div className="bg-white dark:bg-chocolate-950 border border-chocolate-800/20 rounded-3xl max-w-lg w-full p-6 space-y-4 shadow-2xl">
            <div className="flex justify-between items-center border-b pb-3">
              <h3 className="font-heading font-bold text-base text-chocolate-900 dark:text-gold-300">
                {downloads.some((d) => d.id === editingDoc.id) ? 'Edit Document Link' : 'Upload Document Record'}
              </h3>
              <button onClick={() => setIsEditing(false)} className="p-1 text-chocolate-500">
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleSave} className="space-y-3 text-xs">
              <input
                type="text"
                required
                placeholder="Document Title *"
                value={editingDoc.title}
                onChange={(e) => setEditingDoc({ ...editingDoc, title: e.target.value })}
                className="w-full px-3.5 py-2.5 bg-soft-beige dark:bg-chocolate-900 border rounded-xl font-bold"
              />

              <div className="grid grid-cols-2 gap-2">
                <input
                  type="text"
                  placeholder="Category (e.g. Prospectus)"
                  value={editingDoc.category}
                  onChange={(e) => setEditingDoc({ ...editingDoc, category: e.target.value })}
                  className="w-full px-3.5 py-2 bg-soft-beige dark:bg-chocolate-900 border rounded-xl"
                />
                <input
                  type="text"
                  placeholder="File Size (e.g. 2.4 MB)"
                  value={editingDoc.fileSize}
                  onChange={(e) => setEditingDoc({ ...editingDoc, fileSize: e.target.value })}
                  className="w-full px-3.5 py-2 bg-soft-beige dark:bg-chocolate-900 border rounded-xl"
                />
              </div>

              <input
                type="text"
                required
                placeholder="PDF File URL *"
                value={editingDoc.fileUrl}
                onChange={(e) => setEditingDoc({ ...editingDoc, fileUrl: e.target.value })}
                className="w-full px-3.5 py-2 bg-soft-beige dark:bg-chocolate-900 border rounded-xl font-mono text-[11px]"
              />

              <textarea
                rows={3}
                placeholder="Brief document summary for parents..."
                value={editingDoc.description}
                onChange={(e) => setEditingDoc({ ...editingDoc, description: e.target.value })}
                className="w-full px-3.5 py-2 bg-soft-beige dark:bg-chocolate-900 border rounded-xl"
              />

              <div className="flex justify-end space-x-2 pt-3">
                <button
                  type="button"
                  onClick={() => setIsEditing(false)}
                  className="px-4 py-2 bg-soft-beige dark:bg-chocolate-900 rounded-xl"
                >
                  Cancel
                </button>
                <button type="submit" className="px-5 py-2 bg-caramel-500 text-white font-bold rounded-xl">
                  Save Document
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

    </div>
  );
};

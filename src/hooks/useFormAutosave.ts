import { useState, useEffect } from 'react';

export interface AutosaveOptions<T> {
  formId: string;
  formData: T | null;
  isOpen: boolean;
  onRestore: (restoredData: T) => void;
  debounceMs?: number;
}

export function useFormAutosave<T extends object>({
  formId,
  formData,
  isOpen,
  onRestore,
  debounceMs = 1200,
}: AutosaveOptions<T>) {
  const [hasDraft, setHasDraft] = useState(false);
  const [draftTimestamp, setDraftTimestamp] = useState<string | null>(null);
  const [lastSavedTime, setLastSavedTime] = useState<string | null>(null);
  const [draftData, setDraftData] = useState<T | null>(null);

  const storageKey = `cms_autosave_draft_${formId}`;

  // Check for existing draft when form opens
  useEffect(() => {
    if (!isOpen) {
      setHasDraft(false);
      setDraftData(null);
      return;
    }

    try {
      const saved = localStorage.getItem(storageKey);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (parsed && parsed.data) {
          // Verify it's not empty/default empty state if possible
          setHasDraft(true);
          setDraftData(parsed.data);
          if (parsed.timestamp) {
            setDraftTimestamp(
              new Date(parsed.timestamp).toLocaleTimeString([], {
                hour: '2-digit',
                minute: '2-digit',
              })
            );
          }
        }
      }
    } catch (err) {
      console.warn('Failed to read draft from localStorage', err);
    }
  }, [isOpen, storageKey]);

  // Periodically / debounced autosave when formData changes and form is open
  useEffect(() => {
    if (!isOpen || !formData) return;

    const timer = setTimeout(() => {
      try {
        const now = new Date();
        const payload = {
          data: formData,
          timestamp: now.toISOString(),
        };
        localStorage.setItem(storageKey, JSON.stringify(payload));
        setLastSavedTime(
          now.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' })
        );
      } catch (err) {
        console.warn('Failed to save draft to localStorage', err);
      }
    }, debounceMs);

    return () => clearTimeout(timer);
  }, [formData, isOpen, storageKey, debounceMs]);

  const restoreDraft = () => {
    if (draftData) {
      onRestore(draftData);
      setHasDraft(false);
    }
  };

  const discardDraft = () => {
    try {
      localStorage.removeItem(storageKey);
    } catch (err) {
      console.warn('Failed to remove draft', err);
    }
    setHasDraft(false);
    setDraftData(null);
  };

  const clearDraft = () => {
    try {
      localStorage.removeItem(storageKey);
    } catch (err) {
      console.warn('Failed to clear draft', err);
    }
    setHasDraft(false);
    setDraftData(null);
    setLastSavedTime(null);
  };

  return {
    hasDraft,
    draftTimestamp,
    lastSavedTime,
    restoreDraft,
    discardDraft,
    clearDraft,
  };
}

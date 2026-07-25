import React, { useState, useMemo } from 'react';
import { motion } from 'framer-motion';
import { Bookmark, Search, Trash2, ArrowRight, Download, Copy } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { LOCAL_STORAGE_KEYS, AI_MODES } from '../constants';
import { formatRelativeTime, copyToClipboard, downloadAsFile } from '../utils';
import type { AIResponse, AIMode } from '../types';
import { EmptyState, Badge } from '../components/ui/index';
import { Button } from '../components/ui/Button';
import { ResponseRenderer } from '../components/workspace/ResponseRenderer';
import { useToast } from '../context/ToastContext';

interface SavedItem {
  id: string;
  prompt: string;
  mode: AIMode;
  response: AIResponse;
  createdAt: string;
  saved: boolean;
}

export default function SavedPage() {
  const [search, setSearch] = useState('');
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const { success } = useToast();
  const navigate = useNavigate();

  const savedItems: SavedItem[] = useMemo(() => {
    const stored = localStorage.getItem(LOCAL_STORAGE_KEYS.SAVED);
    return stored ? JSON.parse(stored) : [];
  }, []);

  const [items, setItems] = useState<SavedItem[]>(savedItems);

  const filtered = useMemo(() => {
    return items.filter((item) => {
      return search === '' || item.prompt.toLowerCase().includes(search.toLowerCase());
    });
  }, [items, search]);

  const deleteItem = (id: string) => {
    const updated = items.filter((i) => i.id !== id);
    setItems(updated);
    localStorage.setItem(LOCAL_STORAGE_KEYS.SAVED, JSON.stringify(updated));
    if (selectedId === id) setSelectedId(null);
  };

  const activeItem = items.find((i) => i.id === selectedId) || (filtered.length > 0 ? filtered[0] : null);

  const handleCopy = async (item: SavedItem) => {
    const text = JSON.stringify(item.response.data, null, 2);
    await copyToClipboard(text);
    success('Copied!', 'Response copied to clipboard');
  };

  const handleDownload = (item: SavedItem) => {
    downloadAsFile(JSON.stringify(item.response.data, null, 2), `novamind-${item.mode}-${Date.now()}.json`);
    success('Downloaded!', 'Saved to downloads folder');
  };

  return (
    <div className="max-w-6xl mx-auto p-4 md:p-6 lg:p-8 space-y-6">
      {/* Header */}
      <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl md:text-3xl font-black text-white flex items-center gap-3">
            <Bookmark size={28} className="text-violet-400" />
            Saved Library
          </h1>
          <p className="text-slate-500 text-sm mt-1">{items.length} saved AI outputs</p>
        </div>
      </motion.div>

      {items.length === 0 ? (
        <EmptyState
          icon={<Bookmark size={24} />}
          title="No saved outputs yet"
          description="Save outputs from the AI Workspace to access them anytime."
          action={
            <Button size="sm" rightIcon={<ArrowRight size={14} />} onClick={() => navigate('/workspace')}>
              Go to Workspace
            </Button>
          }
        />
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* List panel */}
          <div className="space-y-3 lg:col-span-1">
            <div className="relative">
              <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-500" />
              <input
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search saved..."
                className="input-field pl-9 py-2 text-sm"
              />
            </div>

            <div className="space-y-2 max-h-[600px] overflow-y-auto pr-1">
              {filtered.map((item) => {
                const isSelected = activeItem?.id === item.id;
                return (
                  <motion.div
                    key={item.id}
                    onClick={() => setSelectedId(item.id)}
                    whileHover={{ scale: 1.01 }}
                    className={`card p-4 cursor-pointer transition-all border ${
                      isSelected
                        ? 'border-violet-500/60 bg-violet-500/10 shadow-lg'
                        : 'border-white/8 hover:border-white/20'
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2 mb-2">
                      <Badge size="sm" variant="primary">{AI_MODES[item.mode]?.label}</Badge>
                      <span className="text-xs text-slate-500">{formatRelativeTime(item.createdAt)}</span>
                    </div>
                    <p className="text-sm font-medium text-slate-200 line-clamp-2">{item.prompt}</p>
                  </motion.div>
                );
              })}
            </div>
          </div>

          {/* Details / Preview panel */}
          <div className="lg:col-span-2">
            {activeItem ? (
              <div className="card p-6 space-y-4 sticky top-6">
                <div className="flex items-start justify-between gap-4 pb-4 border-b border-white/8">
                  <div>
                    <div className="flex items-center gap-2 mb-2">
                      <Badge variant="accent">{AI_MODES[activeItem.mode]?.label}</Badge>
                      <span className="text-xs text-slate-500">{formatRelativeTime(activeItem.createdAt)}</span>
                    </div>
                    <h3 className="text-base font-bold text-white leading-relaxed">{activeItem.prompt}</h3>
                  </div>

                  <div className="flex items-center gap-1">
                    <button
                      onClick={() => handleCopy(activeItem)}
                      className="p-2 rounded-lg text-slate-400 hover:text-white hover:bg-white/8"
                      title="Copy JSON"
                    >
                      <Copy size={16} />
                    </button>
                    <button
                      onClick={() => handleDownload(activeItem)}
                      className="p-2 rounded-lg text-slate-400 hover:text-white hover:bg-white/8"
                      title="Download JSON"
                    >
                      <Download size={16} />
                    </button>
                    <button
                      onClick={() => deleteItem(activeItem.id)}
                      className="p-2 rounded-lg text-slate-400 hover:text-red-400 hover:bg-red-500/10"
                      title="Delete"
                    >
                      <Trash2 size={16} />
                    </button>
                  </div>
                </div>

                <div className="py-2">
                  <ResponseRenderer response={activeItem.response} />
                </div>
              </div>
            ) : (
              <div className="card p-12 text-center text-slate-500">Select an item to view</div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}

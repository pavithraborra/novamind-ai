import React, { useState, useMemo } from 'react';
import { motion } from 'framer-motion';
import { Clock, Search, Trash2, ArrowRight, Filter } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { LOCAL_STORAGE_KEYS, AI_MODES } from '../constants';
import { formatRelativeTime, cn } from '../utils';
import type { PromptHistory, AIMode } from '../types';
import { EmptyState, Badge } from '../components/ui/index';
import { Button } from '../components/ui/Button';

export default function HistoryPage() {
  const [search, setSearch] = useState('');
  const [filterMode, setFilterMode] = useState<AIMode | 'all'>('all');
  const navigate = useNavigate();

  const history: PromptHistory[] = useMemo(() => {
    const stored = localStorage.getItem(LOCAL_STORAGE_KEYS.HISTORY);
    return stored ? JSON.parse(stored) : [];
  }, []);

  const [items, setItems] = useState<PromptHistory[]>(history);

  const filtered = useMemo(() => {
    return items.filter((item) => {
      const matchSearch = search === '' || item.prompt.toLowerCase().includes(search.toLowerCase());
      const matchMode = filterMode === 'all' || item.mode === filterMode;
      return matchSearch && matchMode;
    });
  }, [items, search, filterMode]);

  const deleteItem = (id: string) => {
    const updated = items.filter((i) => i.id !== id);
    setItems(updated);
    localStorage.setItem(LOCAL_STORAGE_KEYS.HISTORY, JSON.stringify(updated));
  };

  const clearAll = () => {
    setItems([]);
    localStorage.setItem(LOCAL_STORAGE_KEYS.HISTORY, JSON.stringify([]));
  };

  const modeColors: Record<string, string> = {
    summarize: '#8b5cf6', quiz: '#06b6d4', timeline: '#10b981',
    'action-plan': '#f59e0b', flashcards: '#ec4899', analysis: '#ef4444',
    checklist: '#3b82f6', table: '#6366f1',
  };

  return (
    <div className="max-w-4xl mx-auto p-4 md:p-6 lg:p-8 space-y-6">
      {/* Header */}
      <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl md:text-3xl font-black text-white flex items-center gap-3">
            <Clock size={28} className="text-violet-400" />
            History
          </h1>
          <p className="text-slate-500 text-sm mt-1">{items.length} prompts in your history</p>
        </div>
        {items.length > 0 && (
          <Button variant="ghost" size="sm" leftIcon={<Trash2 size={14} />} onClick={clearAll} className="text-red-400/70 hover:text-red-400">
            Clear All
          </Button>
        )}
      </motion.div>

      {/* Filters */}
      {items.length > 0 && (
        <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }} className="space-y-3">
          <div className="relative">
            <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-500" />
            <input
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search your history..."
              className="input-field pl-9 py-2.5 text-sm"
            />
          </div>
          <div className="flex gap-2 flex-wrap">
            <button
              onClick={() => setFilterMode('all')}
              className={cn('px-3 py-1.5 rounded-lg text-xs font-medium border transition-all', filterMode === 'all' ? 'bg-violet-500/15 border-violet-500/40 text-violet-400' : 'border-white/10 text-slate-500 hover:text-slate-300')}
            >
              All
            </button>
            {(Object.keys(AI_MODES) as AIMode[]).map((mode) => (
              <button
                key={mode}
                onClick={() => setFilterMode(mode)}
                className={cn('px-3 py-1.5 rounded-lg text-xs font-medium border transition-all', filterMode === mode ? 'text-white' : 'border-white/10 text-slate-500 hover:text-slate-300')}
                style={filterMode === mode ? { background: `${modeColors[mode]}20`, borderColor: `${modeColors[mode]}40`, color: modeColors[mode] } : {}}
              >
                {AI_MODES[mode].label}
              </button>
            ))}
          </div>
        </motion.div>
      )}

      {/* History list */}
      {filtered.length === 0 ? (
        <EmptyState
          icon={<Clock size={24} />}
          title="No history yet"
          description={items.length === 0 ? "Start generating prompts in the Workspace and they'll appear here." : "No results match your search."}
          action={
            items.length === 0 ? (
              <Button size="sm" rightIcon={<ArrowRight size={14} />} onClick={() => navigate('/workspace')}>
                Open Workspace
              </Button>
            ) : undefined
          }
        />
      ) : (
        <div className="space-y-3">
          {filtered.map((item, i) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.04 }}
              className="card p-4 group"
            >
              <div className="flex items-start justify-between gap-4">
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 mb-2 flex-wrap">
                    <Badge size="sm" variant="primary" style={{ background: `${modeColors[item.mode]}20`, color: modeColors[item.mode], borderColor: `${modeColors[item.mode]}40` }}>
                      {AI_MODES[item.mode]?.label}
                    </Badge>
                    <span className="text-xs text-slate-500">{formatRelativeTime(item.createdAt)}</span>
                  </div>
                  <p className="text-sm text-slate-300 line-clamp-2 leading-relaxed">{item.prompt}</p>
                </div>
                <div className="flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                  <button
                    onClick={() => navigate('/workspace')}
                    className="p-1.5 rounded-lg text-slate-500 hover:text-violet-400 hover:bg-violet-500/10 transition-all"
                    title="Reuse in workspace"
                  >
                    <ArrowRight size={14} />
                  </button>
                  <button
                    onClick={() => deleteItem(item.id)}
                    className="p-1.5 rounded-lg text-slate-500 hover:text-red-400 hover:bg-red-500/10 transition-all"
                    title="Delete"
                  >
                    <Trash2 size={14} />
                  </button>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      )}
    </div>
  );
}

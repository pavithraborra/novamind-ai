import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { CheckSquare, Square, ChevronLeft, ChevronRight, RotateCcw, BarChart2, TrendingUp, TrendingDown } from 'lucide-react';
import type { AIResponse, QuizQuestion, TimelineEvent, ActionPlanStep, Flashcard, ChecklistItem, TableData, SummaryCard, AnalysisData } from '../../types';
import { Badge, ProgressBar } from '../ui/index';
import { cn, getPaletteColor } from '../../utils';

// Summary Card Renderer
function SummaryRenderer({ data }: { data: SummaryCard }) {
  return (
    <div className="space-y-5">
      <div>
        <h3 className="text-lg font-bold text-white mb-3">{data.title}</h3>
        <p className="text-sm text-slate-300 leading-relaxed">{data.content}</p>
      </div>
      {data.readingTime && (
        <div className="flex items-center gap-2 text-xs text-slate-500">
          <span>⏱</span> {data.readingTime}
        </div>
      )}
      <div className="space-y-2.5">
        <p className="text-xs font-semibold text-slate-400 uppercase tracking-wider">Key Points</p>
        {data.keyPoints.map((point, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, x: -10 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: i * 0.06 }}
            className="flex items-start gap-3 p-3 rounded-xl bg-white/4 border border-white/8"
          >
            <div className="w-5 h-5 rounded-full flex items-center justify-center shrink-0 mt-0.5 text-xs font-bold"
              style={{ background: `${getPaletteColor(i)}20`, color: getPaletteColor(i), border: `1px solid ${getPaletteColor(i)}30` }}>
              {i + 1}
            </div>
            <p className="text-sm text-slate-300 leading-relaxed">{point}</p>
          </motion.div>
        ))}
      </div>
      {data.tags?.length > 0 && (
        <div className="flex flex-wrap gap-2">
          {data.tags.map((tag) => (
            <Badge key={tag} variant="primary" size="sm">{tag}</Badge>
          ))}
        </div>
      )}
    </div>
  );
}

// Quiz Renderer
function QuizRenderer({ data }: { data: QuizQuestion[] }) {
  const [currentQ, setCurrentQ] = useState(0);
  const [selected, setSelected] = useState<number | null>(null);
  const [showAnswer, setShowAnswer] = useState(false);
  const [score, setScore] = useState(0);
  const [answered, setAnswered] = useState<Set<number>>(new Set());

  const q = data[currentQ];
  const isAnswered = answered.has(currentQ);

  const handleSelect = (idx: number) => {
    if (isAnswered) return;
    setSelected(idx);
    setShowAnswer(true);
    if (idx === q.correctIndex) setScore((s) => s + 1);
    setAnswered((prev) => new Set(prev).add(currentQ));
  };

  const goNext = () => {
    setSelected(null);
    setShowAnswer(false);
    setCurrentQ((c) => Math.min(c + 1, data.length - 1));
  };

  const goPrev = () => {
    setSelected(null);
    setShowAnswer(false);
    setCurrentQ((c) => Math.max(c - 1, 0));
  };

  const reset = () => {
    setCurrentQ(0);
    setSelected(null);
    setShowAnswer(false);
    setScore(0);
    setAnswered(new Set());
  };

  return (
    <div className="space-y-5">
      {/* Progress */}
      <div className="flex items-center justify-between text-xs text-slate-500 mb-1">
        <span>Question {currentQ + 1} of {data.length}</span>
        <span className="text-emerald-400 font-medium">Score: {score}/{answered.size}</span>
      </div>
      <ProgressBar value={currentQ + 1} max={data.length} />

      {/* Question */}
      <AnimatePresence mode="wait">
        <motion.div
          key={currentQ}
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: -20 }}
          className="space-y-4"
        >
          <div className="p-4 rounded-xl bg-white/4 border border-white/10">
            <p className="text-sm font-semibold text-slate-200 leading-relaxed">{q.question}</p>
          </div>

          <div className="space-y-2">
            {q.options.map((option, idx) => {
              let style = 'border-white/10 bg-white/4 hover:bg-white/8 hover:border-violet-500/30';
              if (showAnswer) {
                if (idx === q.correctIndex) style = 'border-emerald-500/60 bg-emerald-500/10 text-emerald-300';
                else if (idx === selected) style = 'border-red-500/60 bg-red-500/10 text-red-300';
                else style = 'border-white/6 bg-white/2 opacity-50';
              }

              return (
                <motion.button
                  key={idx}
                  onClick={() => handleSelect(idx)}
                  disabled={isAnswered}
                  whileHover={!isAnswered ? { x: 3 } : {}}
                  className={cn('w-full text-left p-3 rounded-xl border text-sm transition-all', style)}
                >
                  <span className="font-bold mr-2 text-slate-500">{String.fromCharCode(65 + idx)}.</span>
                  {option}
                </motion.button>
              );
            })}
          </div>

          {showAnswer && q.explanation && (
            <motion.div
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              className="p-3 rounded-xl bg-blue-500/10 border border-blue-500/20 text-xs text-blue-300 leading-relaxed"
            >
              <span className="font-semibold">💡 Explanation: </span>{q.explanation}
            </motion.div>
          )}
        </motion.div>
      </AnimatePresence>

      <div className="flex items-center justify-between">
        <button onClick={goPrev} disabled={currentQ === 0} className="p-2 rounded-lg text-slate-400 hover:text-white hover:bg-white/8 disabled:opacity-30 transition-all">
          <ChevronLeft size={18} />
        </button>
        <button onClick={reset} className="flex items-center gap-1.5 text-xs text-slate-500 hover:text-slate-300 transition-colors">
          <RotateCcw size={12} /> Reset
        </button>
        <button onClick={goNext} disabled={currentQ === data.length - 1} className="p-2 rounded-lg text-slate-400 hover:text-white hover:bg-white/8 disabled:opacity-30 transition-all">
          <ChevronRight size={18} />
        </button>
      </div>
    </div>
  );
}

// Timeline Renderer
function TimelineRenderer({ data }: { data: TimelineEvent[] }) {
  return (
    <div className="space-y-1">
      {data.map((event, i) => (
        <motion.div
          key={event.id}
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: i * 0.07 }}
          className="flex gap-4"
        >
          <div className="flex flex-col items-center">
            <div
              className="w-3 h-3 rounded-full border-2 mt-1 shrink-0"
              style={{ borderColor: getPaletteColor(i), background: `${getPaletteColor(i)}30` }}
            />
            {i < data.length - 1 && (
              <div className="w-px flex-1 mt-1" style={{ background: `linear-gradient(${getPaletteColor(i)}, ${getPaletteColor(i + 1)})`, opacity: 0.3 }} />
            )}
          </div>
          <div className="pb-6 flex-1">
            <div className="flex items-center gap-2 mb-1.5">
              <Badge size="sm" variant="neutral">{event.date}</Badge>
              {event.category && <Badge size="sm" variant="primary">{event.category}</Badge>}
            </div>
            <h4 className="text-sm font-bold text-white mb-1">{event.title}</h4>
            <p className="text-xs text-slate-400 leading-relaxed">{event.description}</p>
          </div>
        </motion.div>
      ))}
    </div>
  );
}

// Action Plan Renderer
function ActionPlanRenderer({ data }: { data: ActionPlanStep[] }) {
  const [steps, setSteps] = useState(data);

  const toggle = (id: string) => setSteps((prev) => prev.map((s) => s.id === id ? { ...s, completed: !s.completed } : s));

  const priorityColors = { high: '#ef4444', medium: '#f59e0b', low: '#10b981' };

  return (
    <div className="space-y-3">
      <div className="flex items-center justify-between text-xs text-slate-500 mb-2">
        <span>{steps.filter((s) => s.completed).length}/{steps.length} completed</span>
        <ProgressBar
          value={steps.filter((s) => s.completed).length}
          max={steps.length}
          className="w-24"
        />
      </div>
      {steps.map((step, i) => (
        <motion.div
          key={step.id}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: i * 0.06 }}
          onClick={() => toggle(step.id)}
          className={cn(
            'p-4 rounded-xl border cursor-pointer transition-all',
            step.completed
              ? 'border-emerald-500/20 bg-emerald-500/5 opacity-70'
              : 'border-white/10 bg-white/4 hover:border-violet-500/30 hover:bg-white/6',
          )}
        >
          <div className="flex items-start gap-3">
            <div className={cn('mt-0.5 shrink-0', step.completed ? 'text-emerald-400' : 'text-slate-600')}>
              {step.completed ? <CheckSquare size={16} /> : <Square size={16} />}
            </div>
            <div className="flex-1 min-w-0">
              <div className="flex items-center gap-2 mb-1 flex-wrap">
                <span className="text-xs font-bold text-slate-500">Step {step.step}</span>
                <div className="w-1.5 h-1.5 rounded-full" style={{ background: priorityColors[step.priority] }} />
                <span className="text-xs capitalize" style={{ color: priorityColors[step.priority] }}>{step.priority}</span>
                {step.timeEstimate && <Badge size="sm" variant="neutral">{step.timeEstimate}</Badge>}
              </div>
              <h4 className={cn('text-sm font-semibold mb-1', step.completed ? 'line-through text-slate-500' : 'text-white')}>{step.title}</h4>
              <p className="text-xs text-slate-400 leading-relaxed">{step.description}</p>
            </div>
          </div>
        </motion.div>
      ))}
    </div>
  );
}

// Flashcards Renderer
function FlashcardsRenderer({ data }: { data: Flashcard[] }) {
  const [current, setCurrent] = useState(0);
  const [flipped, setFlipped] = useState(false);
  const [known, setKnown] = useState<Set<string>>(new Set());

  const card = data[current];

  const goNext = () => { setFlipped(false); setCurrent((c) => (c + 1) % data.length); };
  const goPrev = () => { setFlipped(false); setCurrent((c) => (c - 1 + data.length) % data.length); };
  const markKnown = () => {
    setKnown((prev) => { const next = new Set(prev); next.has(card.id) ? next.delete(card.id) : next.add(card.id); return next; });
  };

  return (
    <div className="space-y-5">
      <div className="flex items-center justify-between text-xs text-slate-500">
        <span>Card {current + 1} of {data.length}</span>
        <span className="text-emerald-400">{known.size} known</span>
      </div>

      {/* Flashcard */}
      <div className="relative h-48 cursor-pointer" onClick={() => setFlipped(!flipped)} style={{ perspective: '1000px' }}>
        <motion.div
          animate={{ rotateY: flipped ? 180 : 0 }}
          transition={{ duration: 0.5 }}
          style={{ transformStyle: 'preserve-3d' }}
          className="relative w-full h-full"
        >
          {/* Front */}
          <div className="absolute inset-0 rounded-2xl p-6 flex flex-col items-center justify-center text-center border border-violet-500/20 bg-gradient-to-br from-violet-900/30 to-indigo-900/30" style={{ backfaceVisibility: 'hidden' }}>
            {card.category && <Badge size="sm" variant="primary" className="mb-3">{card.category}</Badge>}
            <p className="text-sm font-semibold text-white leading-relaxed">{card.front}</p>
            <p className="text-xs text-slate-500 mt-3">Click to reveal answer</p>
          </div>

          {/* Back */}
          <div className="absolute inset-0 rounded-2xl p-6 flex flex-col items-center justify-center text-center border border-cyan-500/20 bg-gradient-to-br from-cyan-900/30 to-teal-900/30" style={{ backfaceVisibility: 'hidden', transform: 'rotateY(180deg)' }}>
            <p className="text-sm text-slate-200 leading-relaxed whitespace-pre-line">{card.back}</p>
          </div>
        </motion.div>
      </div>

      <div className="flex items-center justify-between gap-3">
        <button onClick={goPrev} className="p-2 rounded-xl bg-white/6 hover:bg-white/12 text-slate-400 hover:text-white transition-all">
          <ChevronLeft size={18} />
        </button>
        <button
          onClick={markKnown}
          className={cn('flex-1 py-2 rounded-xl text-sm font-medium transition-all border',
            known.has(card.id)
              ? 'bg-emerald-500/15 border-emerald-500/30 text-emerald-400'
              : 'bg-white/6 border-white/10 text-slate-400 hover:bg-white/10'
          )}
        >
          {known.has(card.id) ? '✓ Known' : 'Mark as Known'}
        </button>
        <button onClick={goNext} className="p-2 rounded-xl bg-white/6 hover:bg-white/12 text-slate-400 hover:text-white transition-all">
          <ChevronRight size={18} />
        </button>
      </div>
    </div>
  );
}

// Checklist Renderer
function ChecklistRenderer({ data }: { data: ChecklistItem[] }) {
  const [items, setItems] = useState(data);
  const toggle = (id: string) => setItems((prev) => prev.map((item) => item.id === id ? { ...item, checked: !item.checked } : item));
  const completed = items.filter((i) => i.checked).length;

  const categories = [...new Set(items.map((i) => i.category).filter(Boolean))];

  return (
    <div className="space-y-4">
      <ProgressBar value={completed} max={items.length} label={`${completed}/${items.length} completed`} />
      {categories.length > 0 ? (
        categories.map((cat) => (
          <div key={cat}>
            <p className="text-xs font-semibold text-slate-500 uppercase tracking-wider mb-2">{cat}</p>
            <div className="space-y-2">
              {items.filter((i) => i.category === cat).map((item) => (
                <ChecklistItemRow key={item.id} item={item} onToggle={toggle} />
              ))}
            </div>
          </div>
        ))
      ) : (
        <div className="space-y-2">
          {items.map((item) => <ChecklistItemRow key={item.id} item={item} onToggle={toggle} />)}
        </div>
      )}
    </div>
  );
}

function ChecklistItemRow({ item, onToggle }: { item: ChecklistItem; onToggle: (id: string) => void }) {
  return (
    <motion.div
      whileHover={{ x: 2 }}
      onClick={() => onToggle(item.id)}
      className="flex items-center gap-3 p-3 rounded-xl border border-white/8 hover:border-violet-500/20 bg-white/3 hover:bg-white/6 cursor-pointer transition-all"
    >
      <div className={cn('w-4 h-4 rounded border flex items-center justify-center shrink-0 transition-all',
        item.checked ? 'bg-emerald-500 border-emerald-500' : 'border-white/20'
      )}>
        {item.checked && <svg viewBox="0 0 12 9" fill="none" className="w-3 h-3"><path d="M1 4.5L4.5 8L11 1" stroke="white" strokeWidth="1.5" strokeLinecap="round" /></svg>}
      </div>
      <span className={cn('text-sm flex-1', item.checked ? 'line-through text-slate-500' : 'text-slate-300')}>
        {item.text}
      </span>
    </motion.div>
  );
}

// Table Renderer
function TableRenderer({ data }: { data: TableData }) {
  return (
    <div className="space-y-3">
      {data.caption && <p className="text-xs text-slate-500 text-center italic">{data.caption}</p>}
      <div className="overflow-x-auto rounded-xl border border-white/10">
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b border-white/10 bg-white/6">
              {data.headers.map((h, i) => (
                <th key={i} className="px-4 py-3 text-left text-xs font-bold text-slate-400 uppercase tracking-wider">
                  {h}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {data.rows.map((row, ri) => (
              <motion.tr
                key={ri}
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: ri * 0.04 }}
                className="border-b border-white/6 hover:bg-white/4 transition-colors"
              >
                {row.map((cell, ci) => (
                  <td key={ci} className={cn('px-4 py-3 text-slate-300', ci === 0 && 'font-medium text-white')}>
                    {cell}
                  </td>
                ))}
              </motion.tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

// Analysis / SWOT Renderer
function AnalysisRenderer({ data }: { data: AnalysisData }) {
  const quadrants = [
    { label: 'Strengths', items: data.strengths, color: '#10b981', icon: <TrendingUp size={14} /> },
    { label: 'Weaknesses', items: data.weaknesses, color: '#ef4444', icon: <TrendingDown size={14} /> },
    { label: 'Opportunities', items: data.opportunities, color: '#06b6d4', icon: <BarChart2 size={14} /> },
    { label: 'Threats', items: data.threats, color: '#f59e0b', icon: <BarChart2 size={14} /> },
  ];

  return (
    <div className="space-y-5">
      <div className="p-4 rounded-xl bg-white/4 border border-white/10">
        <p className="text-sm text-slate-300 leading-relaxed">{data.overview}</p>
      </div>

      {data.score !== undefined && (
        <div>
          <div className="flex items-center justify-between text-sm mb-2">
            <span className="text-slate-400 font-medium">Overall Score</span>
            <span className="text-2xl font-black" style={{ color: data.score >= 70 ? '#10b981' : data.score >= 50 ? '#f59e0b' : '#ef4444' }}>
              {data.score}/100
            </span>
          </div>
          <ProgressBar value={data.score} max={100} color={data.score >= 70 ? '#10b981' : data.score >= 50 ? '#f59e0b' : '#ef4444'} />
        </div>
      )}

      <div className="grid grid-cols-2 gap-3">
        {quadrants.map((q) => (
          <motion.div
            key={q.label}
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="p-3 rounded-xl border"
            style={{ borderColor: `${q.color}25`, background: `${q.color}08` }}
          >
            <div className="flex items-center gap-2 mb-2.5">
              <span style={{ color: q.color }}>{q.icon}</span>
              <span className="text-xs font-bold uppercase tracking-wider" style={{ color: q.color }}>{q.label}</span>
            </div>
            <ul className="space-y-1.5">
              {q.items.map((item, i) => (
                <li key={i} className="text-xs text-slate-400 flex items-start gap-1.5">
                  <span style={{ color: q.color }} className="mt-1 shrink-0">•</span>
                  {item}
                </li>
              ))}
            </ul>
          </motion.div>
        ))}
      </div>

      {data.recommendation && (
        <div className="p-4 rounded-xl bg-violet-500/10 border border-violet-500/20">
          <p className="text-xs font-bold text-violet-400 mb-2 uppercase tracking-wider">💡 Recommendation</p>
          <p className="text-sm text-slate-300 leading-relaxed">{data.recommendation}</p>
        </div>
      )}
    </div>
  );
}

// Main Response Renderer (dispatcher)
export function ResponseRenderer({ response }: { response: AIResponse }) {
  const { mode, type, data } = response;
  const activeMode = String(mode || type);

  return (
    <div>
      {(activeMode === 'summarize' || activeMode === 'summary') && <SummaryRenderer data={data as SummaryCard} />}
      {activeMode === 'quiz' && <QuizRenderer data={data as QuizQuestion[]} />}
      {activeMode === 'timeline' && <TimelineRenderer data={data as TimelineEvent[]} />}
      {(activeMode === 'action-plan' || activeMode === 'action_plan') && <ActionPlanRenderer data={data as ActionPlanStep[]} />}
      {activeMode === 'flashcards' && <FlashcardsRenderer data={data as Flashcard[]} />}
      {activeMode === 'checklist' && <ChecklistRenderer data={data as ChecklistItem[]} />}
      {activeMode === 'table' && <TableRenderer data={data as TableData} />}
      {activeMode === 'analysis' && <AnalysisRenderer data={data as AnalysisData} />}
    </div>
  );
}

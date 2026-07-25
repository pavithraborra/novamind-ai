import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Play, Pause, X, Sparkles } from 'lucide-react';
import { Button } from './Button';
import { Badge } from './index';

interface DemoModalProps {
  isOpen: boolean;
  onClose: () => void;
  onStartWorkspace: () => void;
}

export function DemoModal({ isOpen, onClose, onStartWorkspace }: DemoModalProps) {
  const [isPlaying, setIsPlaying] = useState(true);
  const [activeStep, setActiveStep] = useState(0);

  const demoSteps = [
    {
      time: '0:05',
      title: 'Prompt to Structured UI',
      desc: 'Watch prompts convert instantly into styled summary cards, flashcards, and timelines.',
      icon: '✨',
    },
    {
      time: '0:15',
      title: 'Drag & Drop File Intelligence',
      desc: 'Upload PDFs or DOCX files and let NovaMind synthesize key actionable data.',
      icon: '📂',
    },
    {
      time: '0:25',
      title: 'Interactive Quizzes & Action Plans',
      desc: 'Test knowledge with self-grading quizzes and check off action items live.',
      icon: '🎯',
    },
  ];

  if (!isOpen) return null;

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
        {/* Overlay */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="absolute inset-0 bg-black/80 backdrop-blur-md"
          onClick={onClose}
        />

        {/* Modal Container */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 20 }}
          className="relative w-full max-w-4xl glass-strong rounded-3xl border border-white/15 overflow-hidden shadow-2xl z-10"
        >
          {/* Header */}
          <div className="flex items-center justify-between p-6 border-b border-white/10">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-xl bg-violet-500/20 border border-violet-500/30 flex items-center justify-center text-violet-400">
                <Sparkles size={18} />
              </div>
              <div>
                <h3 className="text-lg font-bold text-white">NovaMind AI Interactive Product Demo</h3>
                <p className="text-xs text-slate-400">Experience how structured AI transforms your workflow</p>
              </div>
            </div>
            <button
              onClick={onClose}
              className="p-2 rounded-xl text-slate-400 hover:text-white hover:bg-white/10 transition-colors"
            >
              <X size={20} />
            </button>
          </div>

          {/* Video Player Canvas */}
          <div className="relative bg-slate-950 aspect-video flex flex-col justify-between p-6 overflow-hidden group">
            {/* Background mesh animation */}
            <div className="absolute inset-0 opacity-40">
              <div className="absolute inset-0 bg-gradient-to-tr from-violet-900/40 via-indigo-950/60 to-cyan-950/40" />
            </div>

            {/* Top Video Status Overlay */}
            <div className="relative z-10 flex items-center justify-between">
              <Badge variant="primary" dot>
                {isPlaying ? 'LIVE DEMO PLAYING' : 'DEMO PAUSED'}
              </Badge>
              <span className="text-xs font-mono text-slate-400 bg-black/40 px-3 py-1 rounded-full border border-white/10">
                HD 1080p • 60 FPS
              </span>
            </div>

            {/* Video Content Canvas */}
            <div className="relative z-10 flex flex-col items-center justify-center my-auto text-center px-4">
              <motion.div
                key={activeStep}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4 }}
                className="max-w-xl space-y-4"
              >
                <div className="text-5xl mb-2">{demoSteps[activeStep].icon}</div>
                <h4 className="text-2xl font-black text-white gradient-text">
                  {demoSteps[activeStep].title}
                </h4>
                <p className="text-slate-300 text-sm leading-relaxed">
                  {demoSteps[activeStep].desc}
                </p>

                {/* Simulated UI Card Preview */}
                <div className="mt-4 p-4 rounded-2xl glass border border-violet-500/30 text-left space-y-2">
                  <div className="flex items-center justify-between text-xs text-violet-400 font-semibold">
                    <span>✨ AI Structured Output</span>
                    <span>Verified 100%</span>
                  </div>
                  <div className="h-2 bg-white/10 rounded-full overflow-hidden">
                    <motion.div
                      className="h-full bg-gradient-to-r from-violet-500 to-cyan-400"
                      animate={{ width: isPlaying ? ['10%', '100%'] : '50%' }}
                      transition={{ duration: 4, repeat: Infinity }}
                    />
                  </div>
                </div>
              </motion.div>
            </div>

            {/* Video Controls Bar */}
            <div className="relative z-10 flex items-center justify-between bg-black/60 backdrop-blur-md px-4 py-3 rounded-2xl border border-white/10">
              <div className="flex items-center gap-3">
                <button
                  onClick={() => setIsPlaying(!isPlaying)}
                  className="p-2 rounded-xl bg-violet-600 text-white hover:bg-violet-500 transition-all cursor-pointer"
                >
                  {isPlaying ? <Pause size={16} /> : <Play size={16} />}
                </button>
                <span className="text-xs text-slate-400 font-mono">
                  0:12 / 0:45
                </span>
              </div>

              {/* Steps timeline */}
              <div className="hidden sm:flex items-center gap-2">
                {demoSteps.map((step, idx) => (
                  <button
                    key={idx}
                    onClick={() => setActiveStep(idx)}
                    className={`px-3 py-1 rounded-lg text-xs font-medium transition-all cursor-pointer ${
                      activeStep === idx
                        ? 'bg-violet-500/20 text-violet-300 border border-violet-500/40'
                        : 'text-slate-500 hover:text-slate-300'
                    }`}
                  >
                    {step.time} {step.title.split(' ')[0]}
                  </button>
                ))}
              </div>

              <Button
                size="sm"
                onClick={() => { onClose(); onStartWorkspace(); }}
              >
                Try Workspace Live
              </Button>
            </div>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
}

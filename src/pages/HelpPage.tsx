import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { HelpCircle, Command, BookOpen, MessageSquare, ExternalLink } from 'lucide-react';
import { FAQ_ITEMS, KEYBOARD_SHORTCUTS } from '../constants';
import { AccordionItem, Badge } from '../components/ui/index';

export default function HelpPage() {
  const [openId, setOpenId] = useState<string | null>(null);

  return (
    <div className="max-w-4xl mx-auto p-4 md:p-6 lg:p-8 space-y-8">
      {/* Header */}
      <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }}>
        <h1 className="text-2xl md:text-3xl font-black text-white flex items-center gap-3">
          <HelpCircle size={28} className="text-violet-400" />
          Help & Documentation
        </h1>
        <p className="text-slate-500 text-sm mt-1">Learn how to make the most of NovaMind AI</p>
      </motion.div>

      {/* Keyboard Shortcuts */}
      <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }} className="card p-6 space-y-4">
        <h2 className="text-lg font-bold text-white flex items-center gap-2 border-b border-white/8 pb-4">
          <Command size={20} className="text-violet-400" />
          Keyboard Shortcuts
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          {KEYBOARD_SHORTCUTS.map((item) => (
            <div key={item.key} className="flex items-center justify-between p-3 rounded-xl bg-white/4 border border-white/8">
              <span className="text-sm text-slate-300">{item.action}</span>
              <kbd className="px-2.5 py-1 text-xs font-mono font-semibold bg-white/8 border border-white/12 rounded-lg text-violet-300">
                {item.key}
              </kbd>
            </div>
          ))}
        </div>
      </motion.div>

      {/* FAQs */}
      <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }} className="space-y-4">
        <h2 className="text-lg font-bold text-white flex items-center gap-2">
          <BookOpen size={20} className="text-violet-400" />
          Frequently Asked Questions
        </h2>
        <div className="space-y-3">
          {FAQ_ITEMS.map((item, i) => (
            <AccordionItem
              key={item.id}
              question={item.question}
              answer={item.answer}
              isOpen={openId === item.id}
              onToggle={() => setOpenId(openId === item.id ? null : item.id)}
              index={i}
            />
          ))}
        </div>
      </motion.div>
    </div>
  );
}

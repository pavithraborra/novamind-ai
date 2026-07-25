import React from 'react';
import { motion } from 'framer-motion';
import { cn } from '../../utils';

interface BadgeProps {
  children: React.ReactNode;
  variant?: 'primary' | 'accent' | 'success' | 'warning' | 'error' | 'neutral';
  size?: 'sm' | 'md';
  dot?: boolean;
  className?: string;
  style?: React.CSSProperties;
}

const variantStyles = {
  primary: 'badge-primary',
  accent: 'badge-accent',
  success: 'badge-success',
  warning: 'badge-warning',
  error: 'badge-error',
  neutral: 'bg-white/8 text-slate-400 border border-white/10',
};

const dotColors = {
  primary: 'bg-violet-400',
  accent: 'bg-cyan-400',
  success: 'bg-emerald-400',
  warning: 'bg-amber-400',
  error: 'bg-red-400',
  neutral: 'bg-slate-400',
};

export function Badge({ children, variant = 'primary', size = 'md', dot, className, style }: BadgeProps) {
  return (
    <span className={cn('badge', variantStyles[variant], size === 'sm' && 'text-xs px-2 py-0.5', className)} style={style}>
      {dot && <span className={cn('w-1.5 h-1.5 rounded-full', dotColors[variant])} />}
      {children}
    </span>
  );
}

interface CardProps {
  children: React.ReactNode;
  className?: string;
  hover?: boolean;
  onClick?: () => void;
  padding?: 'none' | 'sm' | 'md' | 'lg';
  glow?: 'primary' | 'accent' | 'none';
}

const paddingStyles = {
  none: '',
  sm: 'p-4',
  md: 'p-6',
  lg: 'p-8',
};

export function Card({ children, className, hover = false, onClick, padding = 'md', glow = 'none' }: CardProps) {
  const glowStyles = {
    primary: 'hover:shadow-violet-500/20 hover:border-violet-500/30',
    accent: 'hover:shadow-cyan-500/20 hover:border-cyan-500/30',
    none: '',
  };

  return (
    <motion.div
      className={cn(
        'card',
        paddingStyles[padding],
        hover && 'cursor-pointer',
        glow !== 'none' && glowStyles[glow],
        className,
      )}
      whileHover={hover ? { y: -2, scale: 1.005 } : undefined}
      onClick={onClick}
    >
      {children}
    </motion.div>
  );
}

interface TabsProps {
  tabs: { id: string; label: string; icon?: React.ReactNode; badge?: string }[];
  activeTab: string;
  onChange: (id: string) => void;
  className?: string;
}

export function Tabs({ tabs, activeTab, onChange, className }: TabsProps) {
  return (
    <div className={cn('flex gap-1 p-1 rounded-xl bg-white/4 border border-white/8', className)} role="tablist">
      {tabs.map((tab) => (
        <button
          key={tab.id}
          role="tab"
          aria-selected={activeTab === tab.id}
          onClick={() => onChange(tab.id)}
          className={cn(
            'relative flex items-center gap-1.5 px-4 py-2 rounded-lg text-sm font-medium transition-all duration-200',
            activeTab === tab.id
              ? 'text-white'
              : 'text-slate-400 hover:text-slate-200 hover:bg-white/4',
          )}
        >
          {activeTab === tab.id && (
            <motion.div
              layoutId="active-tab"
              className="absolute inset-0 bg-gradient-to-r from-violet-600/90 to-indigo-600/90 rounded-lg shadow-lg shadow-violet-500/20"
              transition={{ type: 'spring', stiffness: 400, damping: 30 }}
            />
          )}
          <span className="relative flex items-center gap-1.5">
            {tab.icon}
            {tab.label}
            {tab.badge && (
              <Badge variant="accent" size="sm">{tab.badge}</Badge>
            )}
          </span>
        </button>
      ))}
    </div>
  );
}

interface AccordionItemProps {
  question: string;
  answer: string;
  isOpen: boolean;
  onToggle: () => void;
  index: number;
}

export function AccordionItem({ question, answer, isOpen, onToggle, index }: AccordionItemProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.05 }}
      viewport={{ once: true }}
      className="border border-white/8 rounded-xl overflow-hidden"
    >
      <button
        onClick={onToggle}
        className="w-full flex items-center justify-between p-5 text-left hover:bg-white/4 transition-colors"
        aria-expanded={isOpen}
      >
        <span className="font-medium text-slate-200 pr-4">{question}</span>
        <motion.span
          animate={{ rotate: isOpen ? 45 : 0 }}
          transition={{ duration: 0.2 }}
          className="text-violet-400 shrink-0 text-xl font-light"
        >
          +
        </motion.span>
      </button>
      <AnimatedAccordionContent isOpen={isOpen} answer={answer} />
    </motion.div>
  );
}

function AnimatedAccordionContent({ isOpen, answer }: { isOpen: boolean; answer: string }) {
  return (
    <motion.div
      initial={false}
      animate={{ height: isOpen ? 'auto' : 0, opacity: isOpen ? 1 : 0 }}
      transition={{ duration: 0.25, ease: [0.04, 0.62, 0.23, 0.98] }}
      style={{ overflow: 'hidden' }}
    >
      <p className="px-5 pb-5 text-sm text-slate-400 leading-relaxed">{answer}</p>
    </motion.div>
  );
}

interface EmptyStateProps {
  icon: React.ReactNode;
  title: string;
  description: string;
  action?: React.ReactNode;
  className?: string;
}

export function EmptyState({ icon, title, description, action, className }: EmptyStateProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className={cn('flex flex-col items-center justify-center text-center py-16 px-6', className)}
    >
      <div className="w-16 h-16 rounded-2xl bg-white/4 border border-white/8 flex items-center justify-center text-slate-500 mb-4">
        {icon}
      </div>
      <h3 className="text-lg font-semibold text-slate-300 mb-2">{title}</h3>
      <p className="text-sm text-slate-500 max-w-xs leading-relaxed mb-6">{description}</p>
      {action}
    </motion.div>
  );
}

interface ErrorStateProps {
  title?: string;
  message: string;
  onRetry?: () => void;
}

export function ErrorState({ title = 'Something went wrong', message, onRetry }: ErrorStateProps) {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      className="flex flex-col items-center justify-center text-center py-12 px-6"
    >
      <div className="w-14 h-14 rounded-2xl bg-red-500/10 border border-red-500/20 flex items-center justify-center text-red-400 text-2xl mb-4">
        ✕
      </div>
      <h3 className="text-base font-semibold text-slate-300 mb-2">{title}</h3>
      <p className="text-sm text-slate-500 max-w-xs leading-relaxed mb-6">{message}</p>
      {onRetry && (
        <button
          onClick={onRetry}
          className="px-4 py-2 text-sm font-medium text-violet-400 border border-violet-500/30 rounded-xl hover:bg-violet-500/10 transition-all"
        >
          Try Again
        </button>
      )}
    </motion.div>
  );
}

interface ProgressBarProps {
  value: number;
  max?: number;
  label?: string;
  color?: string;
  className?: string;
}

export function ProgressBar({ value, max = 100, label, color, className }: ProgressBarProps) {
  const percent = Math.min((value / max) * 100, 100);
  return (
    <div className={cn('space-y-1.5', className)}>
      {label && (
        <div className="flex justify-between text-xs text-slate-400">
          <span>{label}</span>
          <span>{Math.round(percent)}%</span>
        </div>
      )}
      <div className="h-1.5 bg-white/8 rounded-full overflow-hidden">
        <motion.div
          className="h-full rounded-full"
          style={{ background: color || 'linear-gradient(90deg, #7c3aed, #06b6d4)' }}
          initial={{ width: 0 }}
          animate={{ width: `${percent}%` }}
          transition={{ duration: 0.8, ease: 'easeOut' }}
        />
      </div>
    </div>
  );
}

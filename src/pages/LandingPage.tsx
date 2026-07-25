import React, { useState, useRef, useEffect, useCallback } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { motion, useMotionValue, useTransform, useInView } from 'framer-motion';
import {
  ArrowRight, Zap, Layers, Shield, Upload, Palette, Globe,
  Star, ChevronDown, Play, Sparkles, MessageSquare
} from 'lucide-react';
import { Button } from '../components/ui/Button';
import { AccordionItem, Badge } from '../components/ui/index';
import { DemoModal } from '../components/ui/DemoModal';
import { STATS, TESTIMONIALS, FAQ_ITEMS, FEATURES } from '../constants';
import { useAuth } from '../context/AuthContext';
import { cn } from '../utils';

// Animated counter hook
function useCounter(end: number, duration = 2000, start = false) {
  const [count, setCount] = useState(0);
  useEffect(() => {
    if (!start) return;
    let startTime: number;
    const step = (timestamp: number) => {
      if (!startTime) startTime = timestamp;
      const progress = Math.min((timestamp - startTime) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setCount(Math.floor(eased * end));
      if (progress < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  }, [end, duration, start]);
  return count;
}

// Floating orb component
function FloatingOrb({ className, delay = 0 }: { className?: string; delay?: number }) {
  return (
    <motion.div
      className={cn('orb absolute pointer-events-none', className)}
      animate={{
        x: [0, 30, -20, 10, 0],
        y: [0, -40, 20, -10, 0],
        scale: [1, 1.1, 0.95, 1.05, 1],
      }}
      transition={{ duration: 15, repeat: Infinity, delay, ease: 'easeInOut' }}
    />
  );
}

// Stats counter item
function StatItem({ value, suffix, prefix, label }: { value: number; suffix: string; prefix?: string; label: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: '-50px' });
  const count = useCounter(value, 2000, inView);

  const displayValue = value === 4.9 ? (inView ? '4.9' : '0') : count.toLocaleString();

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      className="text-center"
    >
      <div className="text-4xl md:text-5xl font-black gradient-text mb-2">
        {prefix}{displayValue}{suffix}
      </div>
      <div className="text-sm text-slate-400 font-medium">{label}</div>
    </motion.div>
  );
}

// Hero section
function HeroSection({ onOpenDemo }: { onOpenDemo: () => void }) {
  const navigate = useNavigate();
  const { isAuthenticated } = useAuth();
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const rotateX = useTransform(mouseY, [-300, 300], [5, -5]);
  const rotateY = useTransform(mouseX, [-300, 300], [-5, 5]);

  const handleMouseMove = useCallback((e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    mouseX.set(e.clientX - rect.left - rect.width / 2);
    mouseY.set(e.clientY - rect.top - rect.height / 2);
  }, [mouseX, mouseY]);

  return (
    <section
      className="relative min-h-screen flex flex-col items-center justify-center px-4 overflow-hidden"
      onMouseMove={handleMouseMove}
    >
      {/* Background */}
      <div className="absolute inset-0 overflow-hidden">
        <FloatingOrb className="orb-purple w-96 h-96 top-0 left-0 opacity-60" delay={0} />
        <FloatingOrb className="orb-cyan w-80 h-80 bottom-20 right-0 opacity-40" delay={5} />
        <FloatingOrb className="orb-indigo w-64 h-64 top-1/2 left-1/2 opacity-30" delay={3} />

        {/* Grid */}
        <div
          className="absolute inset-0 opacity-[0.03]"
          style={{
            backgroundImage: `linear-gradient(rgba(124,58,237,0.5) 1px, transparent 1px),
                             linear-gradient(90deg, rgba(124,58,237,0.5) 1px, transparent 1px)`,
            backgroundSize: '60px 60px',
          }}
        />
      </div>

      {/* Content */}
      <div className="relative z-10 text-center max-w-5xl mx-auto">
        {/* Badge */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="flex justify-center mb-8"
        >
          <div className="flex items-center gap-2 px-4 py-2 rounded-full glass border border-violet-500/20 text-sm">
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ duration: 3, repeat: Infinity, ease: 'linear' }}
            >
              <Sparkles size={14} className="text-violet-400" />
            </motion.div>
            <span className="text-slate-300 font-medium">Introducing NovaMind AI 2.0</span>
            <ArrowRight size={14} className="text-violet-400" />
          </div>
        </motion.div>

        {/* Headline */}
        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.1 }}
          className="text-5xl md:text-7xl xl:text-8xl font-black tracking-tight leading-[1.05] mb-6"
        >
          <span className="text-white">AI that thinks</span>
          <br />
          <span className="gradient-text">in structures</span>
        </motion.h1>

        {/* Subtitle */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="text-lg md:text-xl text-slate-400 max-w-2xl mx-auto mb-10 leading-relaxed font-normal"
        >
          Transform any prompt into beautiful, interactive outputs — timelines, quizzes, action plans,
          flashcards, and more. Never settle for plain text again.
        </motion.p>

        {/* CTA Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-16"
        >
          <Button
            size="lg"
            onClick={() => navigate(isAuthenticated ? '/workspace' : '/signup')}
            rightIcon={<ArrowRight size={18} />}
            className="shadow-2xl shadow-violet-500/30 text-base px-8 py-4"
          >
            {isAuthenticated ? 'Open Workspace' : 'Start for Free'}
          </Button>
          <Button
            variant="ghost"
            size="lg"
            onClick={onOpenDemo}
            leftIcon={<Play size={16} className="text-violet-400" />}
            className="text-slate-300 border border-white/10 hover:border-white/20"
          >
            Watch Demo
          </Button>
        </motion.div>

        {/* Floating Cards Preview */}
        <motion.div
          style={{ rotateX, rotateY, transformPerspective: 1200 }}
          className="relative mx-auto max-w-4xl"
        >
          <div className="grid grid-cols-3 gap-4 px-4">
            {[
              { icon: '📊', label: 'Timeline', color: '#10b981', delay: 0.4 },
              { icon: '🧠', label: 'Flashcards', color: '#8b5cf6', delay: 0.5 },
              { icon: '✅', label: 'Action Plan', color: '#f59e0b', delay: 0.6 },
            ].map(({ icon, label, color, delay }) => (
              <motion.div
                key={label}
                initial={{ opacity: 0, y: 40 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay }}
                whileHover={{ y: -8, scale: 1.03 }}
                className="glass rounded-2xl p-4 md:p-6 border border-white/10 text-center cursor-default"
              >
                <div className="text-3xl md:text-4xl mb-3">{icon}</div>
                <div className="text-sm font-semibold text-slate-300">{label}</div>
                <div className="mt-2 h-1 rounded-full" style={{ background: color, opacity: 0.7 }} />
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        animate={{ y: [0, 8, 0] }}
        transition={{ duration: 2, repeat: Infinity }}
        className="absolute bottom-8 flex flex-col items-center gap-2 text-slate-500"
      >
        <span className="text-xs">Scroll to explore</span>
        <ChevronDown size={18} />
      </motion.div>
    </section>
  );
}

// Features section
function FeaturesSection() {
  const iconMap: Record<string, React.ReactNode> = {
    Layers: <Layers size={24} />,
    Zap: <Zap size={24} />,
    Shield: <Shield size={24} />,
    Upload: <Upload size={24} />,
    Palette: <Palette size={24} />,
    Globe: <Globe size={24} />,
  };

  return (
    <section className="py-24 px-4 max-w-7xl mx-auto">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="text-center mb-16"
      >
        <Badge variant="primary" className="mb-4">Features</Badge>
        <h2 className="text-4xl md:text-5xl font-black text-white mb-4">
          Everything you need to{' '}
          <span className="gradient-text">think better</span>
        </h2>
        <p className="text-slate-400 max-w-xl mx-auto text-lg">
          A complete AI workspace designed for professionals who demand more than a chatbot.
        </p>
      </motion.div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {FEATURES.map((feature, i) => (
          <motion.div
            key={feature.title}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.08 }}
            whileHover={{ y: -4 }}
            className="glass rounded-2xl p-6 border border-white/8 group cursor-default"
          >
            <div
              className="w-12 h-12 rounded-xl flex items-center justify-center mb-4 transition-transform group-hover:scale-110"
              style={{ background: `${feature.color}20`, border: `1px solid ${feature.color}30`, color: feature.color }}
            >
              {iconMap[feature.icon]}
            </div>
            <h3 className="text-lg font-bold text-white mb-2">{feature.title}</h3>
            <p className="text-slate-400 text-sm leading-relaxed">{feature.description}</p>
          </motion.div>
        ))}
      </div>
    </section>
  );
}

// How it works
function HowItWorksSection() {
  const steps = [
    { step: '01', title: 'Enter your prompt', desc: 'Type anything — a topic, a question, a document URL, or upload a file.', icon: <MessageSquare size={20} /> },
    { step: '02', title: 'Choose your output', desc: 'Select from 8 AI modes: summarize, quiz, timeline, action plan, and more.', icon: <Layers size={20} /> },
    { step: '03', title: 'Get structured results', desc: 'Watch your prompt transform into beautiful, interactive, actionable content.', icon: <Sparkles size={20} /> },
  ];

  return (
    <section className="py-24 px-4 bg-white/[0.02]">
      <div className="max-w-5xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <Badge variant="accent" className="mb-4">How It Works</Badge>
          <h2 className="text-4xl md:text-5xl font-black text-white mb-4">
            From prompt to insight in{' '}
            <span className="gradient-text">seconds</span>
          </h2>
        </motion.div>

        <div className="relative">
          <div className="absolute top-12 left-0 right-0 h-px bg-gradient-to-r from-transparent via-violet-500/30 to-transparent hidden md:block" />
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {steps.map((step, i) => (
              <motion.div
                key={step.step}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.15 }}
                className="text-center relative"
              >
                <div className="w-24 h-24 rounded-3xl glass border border-white/10 flex items-center justify-center mx-auto mb-6 relative">
                  <span className="text-3xl font-black gradient-text">{step.step}</span>
                  <div className="absolute -top-2 -right-2 w-8 h-8 rounded-xl bg-violet-600/90 flex items-center justify-center text-white">
                    {step.icon}
                  </div>
                </div>
                <h3 className="text-xl font-bold text-white mb-3">{step.title}</h3>
                <p className="text-slate-400 text-sm leading-relaxed">{step.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

// Stats section
function StatsSection() {
  return (
    <section className="py-24 px-4">
      <div className="max-w-5xl mx-auto">
        <div className="glass rounded-3xl border border-white/8 p-12">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {STATS.map((stat) => (
              <StatItem key={stat.label} {...stat} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

// Testimonials
function TestimonialsSection() {
  return (
    <section className="py-24 px-4 overflow-hidden">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <Badge variant="success" className="mb-4">Testimonials</Badge>
          <h2 className="text-4xl md:text-5xl font-black text-white mb-4">
            Loved by <span className="gradient-text">10,000+ teams</span>
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {TESTIMONIALS.map((t, i) => (
            <motion.div
              key={t.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.08 }}
              whileHover={{ y: -3 }}
              className="glass rounded-2xl p-6 border border-white/8"
            >
              <div className="flex gap-1 mb-4">
                {Array.from({ length: t.rating }).map((_, i) => (
                  <Star key={i} size={14} className="text-amber-400 fill-amber-400" />
                ))}
              </div>
              <p className="text-slate-300 text-sm leading-relaxed mb-6">"{t.content}"</p>
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-gradient-to-br from-violet-500 to-indigo-600 flex items-center justify-center text-sm font-bold text-white shrink-0">
                  {t.avatar}
                </div>
                <div>
                  <p className="font-semibold text-white text-sm">{t.name}</p>
                  <p className="text-xs text-slate-500">{t.role} at {t.company}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

// FAQ section
function FAQSection() {
  const [openId, setOpenId] = useState<string | null>(null);

  return (
    <section className="py-24 px-4 max-w-3xl mx-auto">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="text-center mb-16"
      >
        <Badge variant="warning" className="mb-4">FAQ</Badge>
        <h2 className="text-4xl md:text-5xl font-black text-white mb-4">
          Got <span className="gradient-text">questions?</span>
        </h2>
        <p className="text-slate-400">Everything you need to know about NovaMind AI.</p>
      </motion.div>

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
    </section>
  );
}

// CTA section
function CTASection() {
  const navigate = useNavigate();
  const { isAuthenticated } = useAuth();

  return (
    <section className="py-24 px-4">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="max-w-4xl mx-auto text-center"
      >
        <div className="relative overflow-hidden rounded-3xl p-12 md:p-20">
          <div className="absolute inset-0 gradient-bg-animated opacity-90" />
          <div className="absolute inset-0 bg-black/20" />
          <div className="relative z-10">
            <Sparkles size={32} className="text-white/80 mx-auto mb-6" />
            <h2 className="text-4xl md:text-6xl font-black text-white mb-6 leading-tight">
              Ready to think smarter?
            </h2>
            <p className="text-white/80 text-lg mb-10 max-w-xl mx-auto">
              Join 50,000+ professionals who use NovaMind to transform ideas into structured action.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button
                onClick={() => navigate(isAuthenticated ? '/workspace' : '/signup')}
                className="px-8 py-4 bg-white text-violet-700 font-bold text-base rounded-2xl hover:bg-white/90 transition-all shadow-2xl hover:scale-105 active:scale-95 cursor-pointer"
              >
                {isAuthenticated ? 'Open Workspace' : 'Start for Free — No card needed'}
              </button>
            </div>
          </div>
        </div>
      </motion.div>
    </section>
  );
}

// Clean Footer without non-functional dummy social symbols
function Footer() {
  return (
    <footer className="border-t border-white/8 py-10 px-4">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-xl overflow-hidden ring-2 ring-violet-500/30">
              <img src="/logo.jpg" alt="NovaMind AI" className="w-full h-full object-cover" />
            </div>
            <span className="font-bold gradient-text text-base">NovaMind AI</span>
          </div>

          <div className="flex items-center gap-6 text-xs text-slate-500">
            <Link to="/workspace" className="hover:text-slate-300 transition-colors">Workspace</Link>
            <Link to="/help" className="hover:text-slate-300 transition-colors">Help & Docs</Link>
            <Link to="/settings" className="hover:text-slate-300 transition-colors">Settings</Link>
            <span>© 2025 NovaMind AI</span>
          </div>
        </div>
      </div>
    </footer>
  );
}

// Landing Page
export default function LandingPage() {
  const [demoOpen, setDemoOpen] = useState(false);
  const navigate = useNavigate();

  return (
    <div className="min-h-screen">
      <HeroSection onOpenDemo={() => setDemoOpen(true)} />
      <FeaturesSection />
      <HowItWorksSection />
      <StatsSection />
      <TestimonialsSection />
      <FAQSection />
      <CTASection />
      <Footer />

      <DemoModal
        isOpen={demoOpen}
        onClose={() => setDemoOpen(false)}
        onStartWorkspace={() => navigate('/workspace')}
      />
    </div>
  );
}

// ============================================================
// NOVAMIND AI — CONSTANTS
// ============================================================

import type { AIMode, NavItem, Testimonial, FAQItem, Stat } from '../types';

export const APP_NAME = 'NovaMind AI';
export const APP_TAGLINE = 'Intelligence, Structured';
export const APP_DESCRIPTION = 'Transform any prompt into beautifully structured, interactive AI responses.';
export const APP_VERSION = '1.0.0';

export const DEMO_CREDENTIALS = {
  email: 'demo@novamind.ai',
  password: 'demo1234',
};

export const AI_MODES: Record<AIMode, {
  label: string;
  description: string;
  icon: string;
  color: string;
  gradient: string;
  outputType: string;
}> = {
  summarize: {
    label: 'Summarize',
    description: 'Get key insights from any content',
    icon: 'FileText',
    color: '#8b5cf6',
    gradient: 'from-violet-500 to-purple-600',
    outputType: 'summary',
  },
  quiz: {
    label: 'Quiz Generator',
    description: 'Create interactive quizzes',
    icon: 'HelpCircle',
    color: '#06b6d4',
    gradient: 'from-cyan-500 to-blue-600',
    outputType: 'quiz',
  },
  timeline: {
    label: 'Timeline',
    description: 'Visualize events chronologically',
    icon: 'Calendar',
    color: '#10b981',
    gradient: 'from-emerald-500 to-teal-600',
    outputType: 'timeline',
  },
  'action-plan': {
    label: 'Action Plan',
    description: 'Generate step-by-step plans',
    icon: 'Target',
    color: '#f59e0b',
    gradient: 'from-amber-500 to-orange-600',
    outputType: 'action-plan',
  },
  flashcards: {
    label: 'Flashcards',
    description: 'Create study flashcard decks',
    icon: 'BookOpen',
    color: '#ec4899',
    gradient: 'from-pink-500 to-rose-600',
    outputType: 'flashcards',
  },
  analysis: {
    label: 'Deep Analysis',
    description: 'SWOT & comprehensive analysis',
    icon: 'BarChart2',
    color: '#ef4444',
    gradient: 'from-red-500 to-rose-600',
    outputType: 'analysis',
  },
  checklist: {
    label: 'Checklist',
    description: 'Build actionable checklists',
    icon: 'CheckSquare',
    color: '#3b82f6',
    gradient: 'from-blue-500 to-indigo-600',
    outputType: 'checklist',
  },
  table: {
    label: 'Data Table',
    description: 'Organize data in tables',
    icon: 'Table',
    color: '#6366f1',
    gradient: 'from-indigo-500 to-violet-600',
    outputType: 'table',
  },
};

export const NAV_ITEMS: NavItem[] = [
  { label: 'Home', path: '/', icon: 'Home', requiresAuth: false },
  { label: 'Workspace', path: '/workspace', icon: 'Zap', requiresAuth: true },
  { label: 'History', path: '/history', icon: 'Clock', requiresAuth: true },
  { label: 'Saved', path: '/saved', icon: 'Bookmark', requiresAuth: true },
  { label: 'Settings', path: '/settings', icon: 'Settings', requiresAuth: true },
  { label: 'Help', path: '/help', icon: 'HelpCircle', requiresAuth: false },
];

export const STATS: Stat[] = [
  { label: 'Active Users', value: 50000, suffix: '+' },
  { label: 'Prompts Generated', value: 2500000, suffix: '+' },
  { label: 'Time Saved', value: 99, suffix: '%' },
  { label: 'Satisfaction Rate', value: 4.9, suffix: '/5', prefix: '' },
];

export const TESTIMONIALS: Testimonial[] = [
  {
    id: '1',
    name: 'Sarah Chen',
    role: 'Product Manager',
    company: 'Vercel',
    avatar: 'SC',
    content: 'NovaMind AI has completely transformed how I structure my product research. The timeline and action plan outputs are incredibly professional.',
    rating: 5,
  },
  {
    id: '2',
    name: 'Marcus Rivera',
    role: 'Senior Engineer',
    company: 'Linear',
    avatar: 'MR',
    content: 'The quiz generation feature alone saved me 10+ hours of prep work this month. The UI is absolutely stunning — my team loves it.',
    rating: 5,
  },
  {
    id: '3',
    name: 'Priya Sharma',
    role: 'UX Designer',
    company: 'Figma',
    avatar: 'PS',
    content: 'Finally an AI tool that doesn\'t just dump text at you. The structured outputs feel premium and are immediately usable.',
    rating: 5,
  },
  {
    id: '4',
    name: 'Alex Thompson',
    role: 'Startup Founder',
    company: 'Y Combinator',
    avatar: 'AT',
    content: 'We use NovaMind for market analysis, pitch deck content, and strategic planning. It\'s become our most used internal tool.',
    rating: 5,
  },
];

export const FAQ_ITEMS: FAQItem[] = [
  {
    id: '1',
    question: 'What makes NovaMind different from ChatGPT?',
    answer: 'NovaMind converts AI responses into beautiful, interactive structured outputs — not walls of text. You get timelines, quizzes, action plans, flashcard decks, and more, all rendered in a stunning dashboard UI designed for productivity.',
    category: 'General',
  },
  {
    id: '2',
    question: 'Can I upload files and documents?',
    answer: 'Yes! You can drag and drop PDFs, Word documents, images, and text files directly into the workspace. NovaMind will analyze the content and generate structured outputs from it.',
    category: 'Features',
  },
  {
    id: '3',
    question: 'Is my data secure and private?',
    answer: 'Absolutely. All prompts and responses are encrypted in transit and at rest. We never train our models on your private data, and you can delete your history at any time.',
    category: 'Security',
  },
  {
    id: '4',
    question: 'What AI modes are available?',
    answer: 'NovaMind offers 8 specialized AI modes: Summarize, Quiz Generator, Timeline Builder, Action Plan, Flashcard Creator, Deep Analysis (SWOT), Checklist Builder, and Data Table Generator.',
    category: 'Features',
  },
  {
    id: '5',
    question: 'Can I save and export my results?',
    answer: 'Yes! Every response can be saved to your library, copied to clipboard, or downloaded as formatted content. Pro users can also export to PDF and share with teammates.',
    category: 'Features',
  },
  {
    id: '6',
    question: 'Is there a free plan?',
    answer: 'We offer a generous free tier with 50 prompts per month. Pro plans start at $12/month for unlimited usage, advanced AI modes, priority processing, and team collaboration.',
    category: 'Pricing',
  },
];

export const FEATURES = [
  {
    icon: 'Layers',
    title: 'Structured Outputs',
    description: 'AI responses rendered as interactive cards, quizzes, timelines, and more — never plain text again.',
    color: '#8b5cf6',
  },
  {
    icon: 'Zap',
    title: 'Lightning Fast',
    description: 'Streaming responses with real-time rendering. See your structured output build in seconds.',
    color: '#06b6d4',
  },
  {
    icon: 'Shield',
    title: 'Enterprise Security',
    description: 'Bank-grade encryption, zero data retention policy, and SOC 2 compliance for peace of mind.',
    color: '#10b981',
  },
  {
    icon: 'Upload',
    title: 'File Intelligence',
    description: 'Upload PDFs, docs, and images. NovaMind extracts insights and structures them beautifully.',
    color: '#f59e0b',
  },
  {
    icon: 'Palette',
    title: 'Premium Design',
    description: 'Every output is crafted with attention to typography, spacing, and visual hierarchy.',
    color: '#ec4899',
  },
  {
    icon: 'Globe',
    title: 'Multi-format Export',
    description: 'Export to PDF, copy formatted content, or share via unique link with your team.',
    color: '#6366f1',
  },
];

export const SAMPLE_PROMPTS = [
  'Summarize the key concepts of machine learning for beginners',
  'Create a quiz on React hooks with 5 questions',
  'Build a 6-month action plan to launch a SaaS product',
  'Create flashcards for learning Spanish vocabulary',
  'Build a timeline of major AI breakthroughs from 2015 to 2024',
  'Analyze the pros and cons of remote work culture',
  'Create a checklist for a successful product launch',
  'Make a comparison table of top JavaScript frameworks',
];

export const LOCAL_STORAGE_KEYS = {
  AUTH_USER: 'novamind_user',
  THEME: 'novamind_theme',
  HISTORY: 'novamind_history',
  SAVED: 'novamind_saved',
  SETTINGS: 'novamind_settings',
};

export const KEYBOARD_SHORTCUTS = [
  { key: '⌘ + Enter', action: 'Generate response' },
  { key: '⌘ + K', action: 'Open command palette' },
  { key: '⌘ + /', action: 'Toggle sidebar' },
  { key: '⌘ + S', action: 'Save response' },
  { key: '⌘ + C', action: 'Copy response' },
  { key: 'Escape', action: 'Clear / Close dialog' },
];

export const MAX_PROMPT_LENGTH = 4000;
export const MAX_FILE_SIZE = 10 * 1024 * 1024; // 10MB
export const ACCEPTED_FILE_TYPES = [
  'application/pdf',
  'application/msword',
  'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
  'text/plain',
  'text/markdown',
  'image/jpeg',
  'image/png',
  'image/webp',
];

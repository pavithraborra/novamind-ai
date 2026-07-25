// ============================================================
// NOVAMIND AI — TYPE DEFINITIONS
// ============================================================

export type Theme = 'dark' | 'light';

export type AIMode = 
  | 'summarize' 
  | 'quiz' 
  | 'timeline' 
  | 'action-plan' 
  | 'flashcards' 
  | 'analysis'
  | 'checklist'
  | 'table';

export type OutputType = 
  | 'summary'
  | 'quiz'
  | 'timeline'
  | 'action-plan'
  | 'flashcards'
  | 'analysis'
  | 'checklist'
  | 'table'
  | 'raw';

export interface User {
  id: string;
  name: string;
  email: string;
  avatar?: string;
  plan: 'free' | 'pro' | 'enterprise';
  createdAt: string;
  usage: {
    promptsUsed: number;
    promptsLimit: number;
  };
}

export interface AuthState {
  user: User | null;
  isAuthenticated: boolean;
  isLoading: boolean;
}

export interface UploadedFile {
  id: string;
  name: string;
  size: number;
  type: string;
  content?: string;
  url?: string;
}

export interface QuizQuestion {
  id: string;
  question: string;
  options: string[];
  correctIndex: number;
  explanation?: string;
}

export interface TimelineEvent {
  id: string;
  date: string;
  title: string;
  description: string;
  category?: string;
  icon?: string;
}

export interface ActionPlanStep {
  id: string;
  step: number;
  title: string;
  description: string;
  priority: 'high' | 'medium' | 'low';
  timeEstimate?: string;
  completed?: boolean;
}

export interface Flashcard {
  id: string;
  front: string;
  back: string;
  category?: string;
}

export interface ChecklistItem {
  id: string;
  text: string;
  checked: boolean;
  category?: string;
}

export interface TableData {
  headers: string[];
  rows: string[][];
  caption?: string;
}

export interface SummaryCard {
  title: string;
  content: string;
  keyPoints: string[];
  tags: string[];
  readingTime?: string;
}

export interface AnalysisData {
  overview: string;
  strengths: string[];
  weaknesses: string[];
  opportunities: string[];
  threats: string[];
  score?: number;
  recommendation: string;
}

export interface AIResponse {
  id: string;
  type: OutputType;
  mode: AIMode;
  prompt: string;
  createdAt: string;
  data: 
    | SummaryCard 
    | QuizQuestion[] 
    | TimelineEvent[] 
    | ActionPlanStep[] 
    | Flashcard[] 
    | ChecklistItem[] 
    | TableData 
    | AnalysisData
    | string;
  metadata: {
    model: string;
    tokensUsed: number;
    processingTime: number;
  };
}

export interface PromptHistory {
  id: string;
  prompt: string;
  mode: AIMode;
  response: AIResponse;
  createdAt: string;
  saved: boolean;
  tags: string[];
}

export type ToastType = 'success' | 'error' | 'warning' | 'info';

export interface Toast {
  id: string;
  type: ToastType;
  title: string;
  message?: string;
  duration?: number;
}

export interface WorkspaceState {
  prompt: string;
  files: UploadedFile[];
  selectedMode: AIMode;
  isGenerating: boolean;
  response: AIResponse | null;
  error: string | null;
  streamingText: string;
}

export interface Testimonial {
  id: string;
  name: string;
  role: string;
  company: string;
  avatar: string;
  content: string;
  rating: number;
}

export interface FAQItem {
  id: string;
  question: string;
  answer: string;
  category: string;
}

export interface Feature {
  id: string;
  icon: string;
  title: string;
  description: string;
  color: string;
}

export interface Stat {
  label: string;
  value: number;
  suffix: string;
  prefix?: string;
}

export interface NavItem {
  label: string;
  path: string;
  icon: string;
  badge?: string;
  requiresAuth?: boolean;
}

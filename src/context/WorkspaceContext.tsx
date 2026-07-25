import React, { createContext, useContext, useReducer, useCallback, useRef, type ReactNode } from 'react';
import type { WorkspaceState, AIMode, UploadedFile, AIResponse } from '../types';
import { generateId } from '../utils';
import { aiService } from '../services/aiService';
import { LOCAL_STORAGE_KEYS } from '../constants';
import { useAuth } from './AuthContext';

type WorkspaceAction =
  | { type: 'SET_PROMPT'; payload: string }
  | { type: 'SET_MODE'; payload: AIMode }
  | { type: 'ADD_FILE'; payload: UploadedFile }
  | { type: 'REMOVE_FILE'; payload: string }
  | { type: 'CLEAR_FILES' }
  | { type: 'SET_GENERATING'; payload: boolean }
  | { type: 'SET_RESPONSE'; payload: AIResponse | null }
  | { type: 'SET_ERROR'; payload: string | null }
  | { type: 'SET_STREAMING'; payload: string }
  | { type: 'CLEAR_WORKSPACE' };

const initialState: WorkspaceState = {
  prompt: '',
  files: [],
  selectedMode: 'summarize',
  isGenerating: false,
  response: null,
  error: null,
  streamingText: '',
};

function workspaceReducer(state: WorkspaceState, action: WorkspaceAction): WorkspaceState {
  switch (action.type) {
    case 'SET_PROMPT': return { ...state, prompt: action.payload };
    case 'SET_MODE': return { ...state, selectedMode: action.payload };
    case 'ADD_FILE': return { ...state, files: [...state.files, action.payload] };
    case 'REMOVE_FILE': return { ...state, files: state.files.filter((f) => f.id !== action.payload) };
    case 'CLEAR_FILES': return { ...state, files: [] };
    case 'SET_GENERATING': return { ...state, isGenerating: action.payload };
    case 'SET_RESPONSE': return { ...state, response: action.payload, error: null };
    case 'SET_ERROR': return { ...state, error: action.payload, isGenerating: false };
    case 'SET_STREAMING': return { ...state, streamingText: action.payload };
    case 'CLEAR_WORKSPACE': return { ...initialState };
    default: return state;
  }
}

interface WorkspaceContextValue {
  state: WorkspaceState;
  setPrompt: (prompt: string) => void;
  setMode: (mode: AIMode) => void;
  addFile: (file: UploadedFile) => void;
  removeFile: (id: string) => void;
  clearFiles: () => void;
  generate: () => Promise<void>;
  clearWorkspace: () => void;
  saveResponse: () => boolean;
  cancelGeneration: () => void;
  retry: () => Promise<void>;
}

const WorkspaceContext = createContext<WorkspaceContextValue | null>(null);

export function WorkspaceProvider({ children }: { children: ReactNode }) {
  const [state, dispatch] = useReducer(workspaceReducer, initialState);
  const { incrementPromptUsage } = useAuth();
  const abortControllerRef = useRef<AbortController | null>(null);
  const lastPromptRef = useRef<{ prompt: string; mode: AIMode }>({ prompt: '', mode: 'summarize' });

  const setPrompt = useCallback((prompt: string) => dispatch({ type: 'SET_PROMPT', payload: prompt }), []);
  const setMode = useCallback((mode: AIMode) => dispatch({ type: 'SET_MODE', payload: mode }), []);
  const addFile = useCallback((file: UploadedFile) => dispatch({ type: 'ADD_FILE', payload: file }), []);
  const removeFile = useCallback((id: string) => dispatch({ type: 'REMOVE_FILE', payload: id }), []);
  const clearFiles = useCallback(() => dispatch({ type: 'CLEAR_FILES' }), []);
  const clearWorkspace = useCallback(() => dispatch({ type: 'CLEAR_WORKSPACE' }), []);

  const cancelGeneration = useCallback(() => {
    if (abortControllerRef.current) {
      abortControllerRef.current.abort();
      abortControllerRef.current = null;
    }
    dispatch({ type: 'SET_GENERATING', payload: false });
    dispatch({ type: 'SET_STREAMING', payload: '' });
  }, []);

  const generate = useCallback(async () => {
    if (!state.prompt.trim() && state.files.length === 0) return;

    if (abortControllerRef.current) {
      abortControllerRef.current.abort();
    }
    abortControllerRef.current = new AbortController();

    lastPromptRef.current = { prompt: state.prompt, mode: state.selectedMode };

    dispatch({ type: 'SET_GENERATING', payload: true });
    dispatch({ type: 'SET_RESPONSE', payload: null });
    dispatch({ type: 'SET_ERROR', payload: null });
    dispatch({ type: 'SET_STREAMING', payload: '' });

    try {
      const streamCallback = (chunk: string) => {
        dispatch({ type: 'SET_STREAMING', payload: chunk });
      };

      const response = await aiService.generate(
        state.prompt,
        state.selectedMode,
        state.files,
        streamCallback,
        abortControllerRef.current.signal
      );

      dispatch({ type: 'SET_RESPONSE', payload: response });
      dispatch({ type: 'SET_STREAMING', payload: '' });

      // Increment prompt counter live
      incrementPromptUsage();

      // Save to history
      const history = JSON.parse(localStorage.getItem(LOCAL_STORAGE_KEYS.HISTORY) || '[]');
      const historyItem = {
        id: generateId(),
        prompt: state.prompt || (state.files.length > 0 ? `Analysis of ${state.files.map(f=>f.name).join(', ')}` : 'AI Prompt'),
        mode: state.selectedMode,
        response,
        createdAt: new Date().toISOString(),
        saved: false,
        tags: [],
      };
      localStorage.setItem(LOCAL_STORAGE_KEYS.HISTORY, JSON.stringify([historyItem, ...history].slice(0, 100)));

    } catch (err: unknown) {
      if (err instanceof Error && err.name === 'AbortError') return;
      dispatch({
        type: 'SET_ERROR',
        payload: err instanceof Error ? err.message : 'Generation error. Please try again.',
      });
    } finally {
      dispatch({ type: 'SET_GENERATING', payload: false });
    }
  }, [state.prompt, state.selectedMode, state.files, incrementPromptUsage]);

  const retry = useCallback(async () => {
    if (lastPromptRef.current.prompt || state.files.length > 0) {
      dispatch({ type: 'SET_ERROR', payload: null });
      await generate();
    }
  }, [generate, state.files]);

  const saveResponse = useCallback(() => {
    if (!state.response) return false;
    const saved = JSON.parse(localStorage.getItem(LOCAL_STORAGE_KEYS.SAVED) || '[]');
    const item = {
      id: generateId(),
      prompt: state.prompt || (state.files.length > 0 ? `Analysis of ${state.files.map(f=>f.name).join(', ')}` : 'AI Output'),
      mode: state.selectedMode,
      response: state.response,
      createdAt: new Date().toISOString(),
      saved: true,
      tags: [],
    };
    const exists = saved.some((s: { response: { id: string } }) => s.response.id === state.response?.id);
    if (!exists) {
      localStorage.setItem(LOCAL_STORAGE_KEYS.SAVED, JSON.stringify([item, ...saved]));
    }
    return !exists;
  }, [state.response, state.prompt, state.selectedMode, state.files]);

  return (
    <WorkspaceContext.Provider value={{
      state, setPrompt, setMode, addFile, removeFile, clearFiles,
      generate, clearWorkspace, saveResponse, cancelGeneration, retry,
    }}>
      {children}
    </WorkspaceContext.Provider>
  );
}

export function useWorkspace(): WorkspaceContextValue {
  const ctx = useContext(WorkspaceContext);
  if (!ctx) throw new Error('useWorkspace must be used within WorkspaceProvider');
  return ctx;
}

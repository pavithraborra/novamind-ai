import React, { useState, useCallback, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Zap, Upload, X, FileText, Image, File, ChevronDown,
  Copy, Download, Bookmark, RotateCcw, Trash2,
  Sparkles, AlertCircle, StopCircle,
} from 'lucide-react';
import { useWorkspace } from '../../context/WorkspaceContext';
import { useToast } from '../../context/ToastContext';
import { AI_MODES, SAMPLE_PROMPTS, MAX_PROMPT_LENGTH, MAX_FILE_SIZE, ACCEPTED_FILE_TYPES } from '../../constants';
import { cn, copyToClipboard, downloadAsFile, formatFileSize, generateId } from '../../utils';
import { extractTextFromFile } from '../../utils/fileExtractor';
import type { AIMode, UploadedFile } from '../../types';
import { Button } from '../ui/Button';
import { PulseLoader } from '../ui/Skeleton';
import { Badge } from '../ui/index';
import { ResponseRenderer } from './ResponseRenderer';

// AI Mode Selector
function ModeSelector({ selectedMode, onSelect }: { selectedMode: AIMode; onSelect: (mode: AIMode) => void }) {
  return (
    <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
      {(Object.keys(AI_MODES) as AIMode[]).map((mode) => {
        const cfg = AI_MODES[mode];
        const isSelected = selectedMode === mode;
        return (
          <motion.button
            key={mode}
            onClick={() => onSelect(mode)}
            whileHover={{ y: -1 }}
            whileTap={{ scale: 0.97 }}
            className={cn(
              'flex flex-col items-start gap-1.5 p-3 rounded-xl border text-left transition-all duration-200 text-xs cursor-pointer',
              isSelected
                ? 'border-transparent bg-gradient-to-br text-white shadow-lg'
                : 'border-white/10 bg-white/4 text-slate-400 hover:bg-white/8 hover:text-slate-200',
            )}
            style={isSelected ? {
              background: `linear-gradient(135deg, ${cfg.color}40, ${cfg.color}20)`,
              borderColor: `${cfg.color}50`,
              boxShadow: `0 4px 20px ${cfg.color}25`,
            } : {}}
            aria-pressed={isSelected}
            aria-label={cfg.label}
          >
            <span className="text-lg">
              {mode === 'summarize' ? '📄' : mode === 'quiz' ? '❓' : mode === 'timeline' ? '📅' :
               mode === 'action-plan' ? '🎯' : mode === 'flashcards' ? '🃏' : mode === 'analysis' ? '📊' :
               mode === 'checklist' ? '✅' : '📋'}
            </span>
            <span className="font-semibold" style={isSelected ? { color: cfg.color } : {}}>{cfg.label}</span>
            <span className="text-xs opacity-70 leading-tight">{cfg.description}</span>
          </motion.button>
        );
      })}
    </div>
  );
}

// File uploader with Mammoth .docx parser & text extraction
function FileUploader({ files, onAdd, onRemove }: {
  files: UploadedFile[];
  onAdd: (file: UploadedFile) => void;
  onRemove: (id: string) => void;
}) {
  const [isDragging, setIsDragging] = useState(false);
  const { error: toastError, success: toastSuccess } = useToast();
  const inputRef = useRef<HTMLInputElement>(null);

  const processFile = useCallback(async (file: File) => {
    if (file.size > MAX_FILE_SIZE) {
      toastError('File too large', `Max file size is ${formatFileSize(MAX_FILE_SIZE)}`);
      return;
    }

    try {
      const extractedContent = await extractTextFromFile(file);
      const newFile: UploadedFile = {
        id: generateId(),
        name: file.name,
        size: file.size,
        type: file.type || 'application/octet-stream',
        content: extractedContent.slice(0, 15000), // pass clean extracted text to AI context
      };
      onAdd(newFile);
      toastSuccess('File uploaded', `Analyzed text from ${file.name}`);
    } catch {
      toastError('Upload error', `Could not parse ${file.name}`);
    }
  }, [onAdd, toastError, toastSuccess]);

  const handleDrop = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
    Array.from(e.dataTransfer.files).forEach(processFile);
  }, [processFile]);

  const handleChange = useCallback((e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files) Array.from(e.target.files).forEach(processFile);
  }, [processFile]);

  const fileIcon = (type: string, name: string) => {
    if (type.startsWith('image/')) return <Image size={14} />;
    if (type.includes('pdf') || name.endsWith('.pdf')) return <FileText size={14} />;
    if (name.endsWith('.docx') || name.endsWith('.doc')) return <FileText size={14} className="text-blue-400" />;
    return <File size={14} />;
  };

  return (
    <div className="space-y-2">
      <div
        className={cn('drop-zone p-4 text-center cursor-pointer transition-all', isDragging && 'drag-over')}
        onDragOver={(e) => { e.preventDefault(); setIsDragging(true); }}
        onDragLeave={() => setIsDragging(false)}
        onDrop={handleDrop}
        onClick={() => inputRef.current?.click()}
        role="button"
        tabIndex={0}
        onKeyDown={(e) => e.key === 'Enter' && inputRef.current?.click()}
        aria-label="Upload files"
      >
        <input
          ref={inputRef}
          type="file"
          multiple
          className="hidden"
          accept={ACCEPTED_FILE_TYPES.join(',')}
          onChange={handleChange}
          aria-hidden="true"
        />
        <Upload size={18} className="mx-auto mb-1.5 text-violet-400 opacity-70" />
        <p className="text-xs text-slate-400 font-medium">
          Drop files here or <span className="text-violet-400 font-semibold underline">browse</span>
        </p>
        <p className="text-xs text-slate-500 mt-0.5">PDF, Word (.docx), TXT, CSV, JSON — max 10MB</p>
      </div>

      {files.length > 0 && (
        <div className="flex flex-wrap gap-2">
          {files.map((file) => (
            <motion.div
              key={file.id}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              className="flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg bg-white/6 border border-white/10 text-xs text-slate-300"
            >
              <span className="text-violet-400">{fileIcon(file.type, file.name)}</span>
              <span className="max-w-[140px] truncate font-medium">{file.name}</span>
              <span className="text-slate-500">({formatFileSize(file.size)})</span>
              <button
                onClick={(e) => { e.stopPropagation(); onRemove(file.id); }}
                className="ml-1 text-slate-500 hover:text-red-400 transition-colors p-0.5 cursor-pointer"
                aria-label={`Remove ${file.name}`}
              >
                <X size={12} />
              </button>
            </motion.div>
          ))}
        </div>
      )}
    </div>
  );
}

// Streaming indicator
function StreamingIndicator({ text }: { text: string }) {
  return (
    <div className="flex flex-col items-center justify-center py-16 gap-6">
      <div className="relative">
        <motion.div
          className="w-20 h-20 rounded-full border-2 border-violet-500/30"
          animate={{ scale: [1, 1.2, 1], opacity: [0.5, 1, 0.5] }}
          transition={{ duration: 2, repeat: Infinity }}
        />
        <motion.div
          className="absolute inset-3 rounded-full border-2 border-violet-500/60"
          animate={{ scale: [1, 0.8, 1], opacity: [1, 0.5, 1] }}
          transition={{ duration: 2, repeat: Infinity, delay: 0.3 }}
        />
        <div className="absolute inset-0 flex items-center justify-center">
          <Sparkles size={24} className="text-violet-400" />
        </div>
      </div>
      <div className="text-center">
        <p className="text-sm font-medium text-slate-300 mb-2">{text}</p>
        <PulseLoader />
      </div>
    </div>
  );
}

// Sample prompts
function SamplePrompts({ onSelect }: { onSelect: (p: string) => void }) {
  const [show, setShow] = useState(false);
  const samples = SAMPLE_PROMPTS.slice(0, 4);

  return (
    <div>
      <button
        onClick={() => setShow(!show)}
        className="flex items-center gap-1.5 text-xs text-slate-500 hover:text-slate-400 transition-colors cursor-pointer"
      >
        <Sparkles size={12} className="text-violet-400" />
        Sample prompts
        <ChevronDown size={12} className={cn('transition-transform', show && 'rotate-180')} />
      </button>
      <AnimatePresence>
        {show && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="overflow-hidden mt-2 space-y-1.5"
          >
            {samples.map((prompt) => (
              <button
                key={prompt}
                onClick={() => { onSelect(prompt); setShow(false); }}
                className="w-full text-left text-xs px-3 py-2 rounded-lg bg-white/4 border border-white/8 text-slate-400 hover:text-slate-200 hover:bg-white/8 transition-all truncate cursor-pointer"
              >
                {prompt}
              </button>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

// Main Workspace Component
export function WorkspaceEditor() {
  const { state, setPrompt, setMode, addFile, removeFile, generate, clearWorkspace, saveResponse, cancelGeneration, retry } = useWorkspace();
  const { success, error: toastError, info } = useToast();

  const handleCopy = useCallback(async () => {
    if (!state.response) return;
    const text = JSON.stringify(state.response.data, null, 2);
    const ok = await copyToClipboard(text);
    if (ok) success('Copied!', 'Response copied to clipboard');
  }, [state.response, success]);

  const handleDownload = useCallback(() => {
    if (!state.response) return;
    downloadAsFile(JSON.stringify(state.response.data, null, 2), `novamind-${state.response.mode}-${Date.now()}.json`);
    success('Downloaded!', 'Response saved to your downloads folder');
  }, [state.response, success]);

  const handleSave = useCallback(() => {
    const saved = saveResponse();
    if (saved) success('Saved!', 'Response added to your library');
    else info('Already saved', 'This response is already in your library');
  }, [saveResponse, success, info]);

  const handleGenerate = useCallback(async () => {
    if (!state.prompt.trim() && state.files.length === 0) {
      toastError('Input required', 'Please enter a prompt or upload a file before generating');
      return;
    }
    await generate();
  }, [state.prompt, state.files, generate, toastError]);

  const handleKeyDown = useCallback((e: React.KeyboardEvent) => {
    if ((e.metaKey || e.ctrlKey) && e.key === 'Enter') {
      e.preventDefault();
      handleGenerate();
    }
    if (e.key === 'Escape' && state.isGenerating) {
      cancelGeneration();
    }
  }, [handleGenerate, state.isGenerating, cancelGeneration]);

  const wordCount = state.prompt.trim().split(/\s+/).filter(Boolean).length;

  return (
    <div className="max-w-6xl mx-auto p-4 md:p-6 lg:p-8 space-y-6">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        className="flex items-center justify-between"
      >
        <div>
          <h1 className="text-2xl md:text-3xl font-black text-white flex items-center gap-3">
            <Zap size={28} className="text-violet-400" />
            AI Workspace
          </h1>
          <p className="text-slate-500 text-sm mt-1">Transform prompts & files into structured, interactive results</p>
        </div>
        {(state.response || state.error) && (
          <Button variant="ghost" size="sm" leftIcon={<Trash2 size={14} />} onClick={clearWorkspace}>
            Clear Workspace
          </Button>
        )}
      </motion.div>

      <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">
        {/* Input Panel */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.1 }}
          className="space-y-4"
        >
          {/* Mode selector */}
          <div className="card p-5 space-y-4">
            <h2 className="text-sm font-semibold text-slate-300 flex items-center gap-2">
              <span className="w-5 h-5 rounded bg-violet-500/20 flex items-center justify-center text-xs text-violet-400 font-bold">1</span>
              Choose AI Mode
            </h2>
            <ModeSelector selectedMode={state.selectedMode} onSelect={setMode} />
          </div>

          {/* Prompt */}
          <div className="card p-5 space-y-4">
            <h2 className="text-sm font-semibold text-slate-300 flex items-center gap-2">
              <span className="w-5 h-5 rounded bg-violet-500/20 flex items-center justify-center text-xs text-violet-400 font-bold">2</span>
              Enter Your Prompt
            </h2>
            <div className="relative">
              <textarea
                value={state.prompt}
                onChange={(e) => setPrompt(e.target.value)}
                onKeyDown={handleKeyDown}
                placeholder={`What would you like to ${AI_MODES[state.selectedMode].label.toLowerCase()}?`}
                maxLength={MAX_PROMPT_LENGTH}
                rows={6}
                className="input-field px-4 py-3 text-sm resize-none w-full"
                aria-label="Prompt input"
              />
              <div className="absolute bottom-3 right-3 text-xs text-slate-600">
                {state.prompt.length} / {MAX_PROMPT_LENGTH}
              </div>
            </div>
            <div className="flex items-center justify-between">
              <SamplePrompts onSelect={setPrompt} />
              <span className="text-xs text-slate-600">{wordCount} words</span>
            </div>
          </div>

          {/* File upload */}
          <div className="card p-5 space-y-3">
            <h2 className="text-sm font-semibold text-slate-300 flex items-center gap-2">
              <span className="w-5 h-5 rounded bg-violet-500/20 flex items-center justify-center text-xs text-violet-400 font-bold">3</span>
              Upload Files <span className="text-xs text-slate-500 font-normal">(AI analyzes file text)</span>
            </h2>
            <FileUploader files={state.files} onAdd={addFile} onRemove={removeFile} />
          </div>

          {/* Generate button */}
          <div className="flex gap-3">
            {state.isGenerating ? (
              <Button
                variant="danger"
                fullWidth
                size="lg"
                leftIcon={<StopCircle size={18} />}
                onClick={cancelGeneration}
              >
                Stop Generation
              </Button>
            ) : (
              <Button
                fullWidth
                size="lg"
                leftIcon={<Zap size={18} />}
                onClick={handleGenerate}
                disabled={!state.prompt.trim() && state.files.length === 0}
                className="shadow-2xl shadow-violet-500/30 cursor-pointer"
              >
                Generate — {AI_MODES[state.selectedMode].label}
              </Button>
            )}
            {state.error && (
              <Button variant="outline" size="lg" leftIcon={<RotateCcw size={16} />} onClick={retry}>
                Retry
              </Button>
            )}
          </div>
          <p className="text-xs text-center text-slate-600">
            Press <kbd className="px-1.5 py-0.5 rounded bg-white/8 border border-white/12 font-mono">⌘ Enter</kbd> to generate
          </p>
        </motion.div>

        {/* Output Panel */}
        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.2 }}
        >
          <div className="card p-5 h-full min-h-[500px] flex flex-col">
            {/* Output header */}
            <div className="flex items-center justify-between mb-4 pb-4 border-b border-white/8">
              <h2 className="text-sm font-semibold text-slate-300 flex items-center gap-2">
                <span className="w-5 h-5 rounded bg-emerald-500/20 flex items-center justify-center text-xs text-emerald-400 font-bold">✓</span>
                AI Output
                {state.response && (
                  <Badge variant="accent" size="sm">{AI_MODES[state.response.mode].label}</Badge>
                )}
              </h2>
              {state.response && (
                <div className="flex items-center gap-1">
                  <button onClick={handleCopy} className="p-2 rounded-lg text-slate-500 hover:text-slate-200 hover:bg-white/8 transition-all cursor-pointer" title="Copy">
                    <Copy size={14} />
                  </button>
                  <button onClick={handleDownload} className="p-2 rounded-lg text-slate-500 hover:text-slate-200 hover:bg-white/8 transition-all cursor-pointer" title="Download">
                    <Download size={14} />
                  </button>
                  <button onClick={handleSave} className="p-2 rounded-lg text-slate-500 hover:text-amber-400 hover:bg-white/8 transition-all cursor-pointer" title="Save">
                    <Bookmark size={14} />
                  </button>
                </div>
              )}
            </div>

            {/* Output content */}
            <div className="flex-1 overflow-y-auto">
              <AnimatePresence mode="wait">
                {state.isGenerating ? (
                  <motion.div
                    key="generating"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                  >
                    <StreamingIndicator text={state.streamingText || 'Extracting document context...'} />
                  </motion.div>
                ) : state.error ? (
                  <motion.div
                    key="error"
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0 }}
                    className="flex flex-col items-center justify-center py-12 text-center"
                  >
                    <AlertCircle size={40} className="text-red-400/60 mb-4" />
                    <p className="text-base font-semibold text-slate-300 mb-2">Generation Failed</p>
                    <p className="text-sm text-slate-500 max-w-xs">{state.error}</p>
                    <button onClick={retry} className="mt-4 px-4 py-2 text-sm font-medium text-violet-400 border border-violet-500/30 rounded-xl hover:bg-violet-500/10 transition-all cursor-pointer">
                      Try Again
                    </button>
                  </motion.div>
                ) : state.response ? (
                  <motion.div
                    key="response"
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                  >
                    <ResponseRenderer response={state.response} />
                  </motion.div>
                ) : (
                  <motion.div
                    key="empty"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    className="flex flex-col items-center justify-center py-20 text-center"
                  >
                    <div className="w-16 h-16 rounded-3xl bg-violet-500/10 border border-violet-500/20 flex items-center justify-center mb-4">
                      <Sparkles size={28} className="text-violet-400/60" />
                    </div>
                    <p className="text-slate-400 font-semibold mb-1">Your structured output will appear here</p>
                    <p className="text-xs text-slate-500">Enter a prompt or upload files and click Generate</p>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* Response metadata */}
            {state.response?.metadata && (
              <div className="pt-3 border-t border-white/8 flex items-center justify-between text-xs text-slate-500">
                <span>{state.response.metadata.model}</span>
                <span>{state.response.metadata.tokensUsed} tokens</span>
                <span>{(state.response.metadata.processingTime / 1000).toFixed(1)}s</span>
              </div>
            )}
          </div>
        </motion.div>
      </div>
    </div>
  );
}

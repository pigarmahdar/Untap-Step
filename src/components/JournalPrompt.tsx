import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Sparkles, Feather, Compass, Flame, Leaf, Wind, RefreshCw, Send, Layers, X, CornerDownLeft } from 'lucide-react';

interface JournalPromptProps {
  onSubmit: (text: string) => void;
  loading: boolean;
  onOpenPrimer: () => void;
}

const INSPIRATION_PROMPTS = [
  {
    icon: Flame,
    label: "Creative Ambition",
    prompt: "I feel an intense drive to start something new, but I'm wrestling with self-doubt and fear of failure."
  },
  {
    icon: Leaf,
    label: "Overwhelm & Rest",
    prompt: "Lately I've been giving too much of myself away to obligations. I feel depleted and yearn for grounded peace."
  },
  {
    icon: Compass,
    label: "Crossroads",
    prompt: "I am standing before two diverging paths in my life or career, and I cannot tell if my fear is holding me back or protecting me."
  },
  {
    icon: Wind,
    label: "Letting Go",
    prompt: "I am struggling to close the chapter on an old dynamic or attachment that no longer serves who I am becoming."
  }
];

const LOADING_STAGES = [
  "Attuning to your emotional frequency...",
  "Analyzing oracle mechanics & flavor text...",
  "Searching the Multiverse across the 5-color mana wheel...",
  "Synthesizing your 4-pillar archetypal triad..."
];

export const JournalPrompt: React.FC<JournalPromptProps> = ({ onSubmit, loading, onOpenPrimer }) => {
  const [text, setText] = useState('');
  const [loadingStage, setLoadingStage] = useState(0);

  useEffect(() => {
    if (!loading) {
      setLoadingStage(0);
      return;
    }
    const interval = setInterval(() => {
      setLoadingStage((prev) => (prev + 1) % LOADING_STAGES.length);
    }, 2400);
    return () => clearInterval(interval);
  }, [loading]);

  const handleSubmit = (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    if (text.trim().length < 5 || loading) return;
    onSubmit(text.trim());
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    // Support Cmd + Enter or Ctrl + Enter for quick consultation
    if ((e.metaKey || e.ctrlKey) && e.key === 'Enter') {
      e.preventDefault();
      handleSubmit();
    }
  };

  const handleClear = () => {
    setText('');
  };

  return (
    <div className="w-full max-w-3xl mx-auto space-y-8" id="journal-input-section">
      <form onSubmit={handleSubmit} className="space-y-6">
        <div className="bg-[#0d1326] backdrop-blur-md rounded-[28px] p-5 sm:p-7 md:p-8 shadow-2xl border border-[#1e293b] transition-all duration-300 focus-within:border-indigo-500/60 focus-within:shadow-[0_0_30px_rgba(99,102,241,0.15)]">
          <div className="flex items-center justify-between mb-4 border-b border-[#1e293b] pb-3.5 gap-2">
            <div className="flex items-center gap-2 text-indigo-400">
              <Feather size={18} strokeWidth={1.75} />
              <span className="text-xs uppercase tracking-widest font-bold text-slate-200">Your Inner Reflection</span>
            </div>
            
            <div className="flex items-center gap-2 sm:gap-3">
              {text.trim().length > 0 && !loading && (
                <button
                  type="button"
                  onClick={handleClear}
                  id="clear-journal-btn"
                  className="text-[11px] font-semibold text-slate-400 hover:text-rose-300 flex items-center gap-1 px-2.5 py-1 rounded-lg hover:bg-rose-500/10 border border-transparent hover:border-rose-500/20 transition-colors min-h-[32px] cursor-pointer"
                  title="Clear reflection text"
                >
                  <X size={12} />
                  <span>Clear</span>
                </button>
              )}

              <button
                type="button"
                onClick={onOpenPrimer}
                id="primer-badge-btn"
                className="text-[10px] uppercase font-bold text-indigo-300 hover:text-white flex items-center gap-1 bg-indigo-500/10 hover:bg-indigo-500/20 border border-indigo-500/20 px-3 py-1.5 rounded-full transition-colors min-h-[32px] cursor-pointer"
              >
                <Layers size={11} className="text-indigo-400" />
                <span>4-Pillar Algorithm</span>
              </button>

              <span className="text-[11px] text-slate-400 hidden sm:inline font-mono">
                {text.trim().split(/\s+/).filter(Boolean).length} words
              </span>
            </div>
          </div>

          <div className="relative">
            <textarea
              id="journal-textarea"
              value={text}
              onChange={(e) => setText(e.target.value)}
              onKeyDown={handleKeyDown}
              disabled={loading}
              placeholder="Write freely about what is occupying your mind, heart, or life right now... What are you seeking clarity on?"
              rows={5}
              className="w-full bg-[#070a14]/60 border border-[#1e293b]/80 rounded-2xl p-4 sm:p-5 focus:ring-1 focus:ring-indigo-500 focus:border-indigo-500 text-base md:text-lg text-slate-100 placeholder:text-slate-500 resize-none leading-relaxed outline-none font-sans"
            />
          </div>

          <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-4 border-t border-[#1e293b] mt-3">
            <div className="flex items-center gap-2 text-[11px] text-slate-400 italic text-center sm:text-left">
              <span>Deconstructed across Oracle mechanics, flavor lore, and mana philosophy.</span>
            </div>

            <div className="flex items-center gap-3 w-full sm:w-auto">
              <button
                type="submit"
                id="submit-journal-btn"
                disabled={text.trim().length < 5 || loading}
                className="w-full sm:w-auto min-h-[48px] px-8 py-3.5 bg-indigo-600 hover:bg-indigo-500 text-white rounded-2xl text-xs uppercase tracking-[0.15em] font-bold shadow-[0_0_20px_rgba(99,102,241,0.4)] hover:shadow-[0_0_30px_rgba(99,102,241,0.6)] transition-all duration-300 disabled:opacity-40 disabled:cursor-not-allowed flex items-center justify-center gap-2 group shrink-0 hover:scale-[1.02] active:scale-[0.98] cursor-pointer"
              >
                {loading ? (
                  <>
                    <RefreshCw className="animate-spin" size={16} />
                    <span>Consulting...</span>
                  </>
                ) : (
                  <>
                    <span>Consult the Multiverse</span>
                    <Send size={14} className="group-hover:translate-x-0.5 transition-transform" />
                  </>
                )}
              </button>
            </div>
          </div>
        </div>
      </form>

      {/* Loading Staged State */}
      <AnimatePresence>
        {loading && (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="p-8 text-center bg-[#0d1326] rounded-[28px] border border-indigo-500/30 shadow-[0_0_30px_rgba(99,102,241,0.15)] space-y-3"
            id="loading-stage-indicator"
          >
            <div className="inline-flex items-center justify-center p-3.5 rounded-2xl bg-indigo-600/20 border border-indigo-500/30 text-indigo-400 mb-1">
              <Sparkles className="animate-pulse" size={24} />
            </div>
            <motion.p
              key={loadingStage}
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              className="text-base font-sans text-indigo-200 font-semibold"
            >
              {LOADING_STAGES[loadingStage]}
            </motion.p>
            <p className="text-xs text-slate-400">Evaluating rules mechanics, flavor resonance, and mana wheel psychodynamics</p>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Inspiration Starters */}
      {!loading && (
        <div className="space-y-3 pt-2">
          <p className="text-xs uppercase tracking-wider font-semibold text-slate-400 text-center">
            Or begin with an archetypal spark:
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {INSPIRATION_PROMPTS.map((item, idx) => {
              const Icon = item.icon;
              return (
                <button
                  key={idx}
                  type="button"
                  id={`starter-prompt-${idx}`}
                  onClick={() => setText(item.prompt)}
                  className="flex items-start gap-3.5 p-4 text-left bg-[#0d1326] hover:bg-[#131b35] border border-[#1e293b] hover:border-indigo-500/40 rounded-2xl transition-all duration-200 group shadow-lg hover:shadow-indigo-950/50 min-h-[56px] cursor-pointer"
                >
                  <div className="p-2.5 rounded-xl bg-[#070a14] border border-[#1e293b] text-indigo-400 group-hover:bg-indigo-600 group-hover:text-white transition-colors shrink-0 mt-0.5 shadow-sm">
                    <Icon size={16} strokeWidth={1.75} />
                  </div>
                  <div className="space-y-1">
                    <span className="text-xs font-bold text-white block">{item.label}</span>
                    <span className="text-[11px] text-slate-400 line-clamp-2 leading-relaxed font-sans group-hover:text-slate-300">
                      "{item.prompt}"
                    </span>
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
};




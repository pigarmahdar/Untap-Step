import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ArrowRight, RefreshCw, X } from 'lucide-react';

interface JournalPromptProps {
  onSubmit: (text: string) => void;
  loading: boolean;
  onOpenPrimer: () => void;
}

const INSPIRATION_PROMPTS = [
  {
    index: '01',
    label: 'Creative Ambition',
    prompt:
      "I feel an intense drive to start something new, but I'm wrestling with self-doubt and fear of failure.",
  },
  {
    index: '02',
    label: 'Overwhelm & Rest',
    prompt:
      "Lately I've been giving too much of myself away to obligations. I feel depleted and yearn for grounded peace.",
  },
  {
    index: '03',
    label: 'Crossroads',
    prompt:
      'I am standing before two diverging paths in my life or career, and I cannot tell if my fear is holding me back or protecting me.',
  },
  {
    index: '04',
    label: 'Letting Go',
    prompt:
      'I am struggling to close the chapter on an old dynamic or attachment that no longer serves who I am becoming.',
  },
];

const LOADING_STAGES = [
  'Listening for the dominant emotional texture...',
  'Mapping tensions to game mechanics and lore...',
  'Drawing three resonant cards across the color wheel...',
  'Composing your contemplative mirror...',
];

export const JournalPrompt: React.FC<JournalPromptProps> = ({
  onSubmit,
  loading,
}) => {
  const [text, setText] = useState('');
  const [loadingStage, setLoadingStage] = useState(0);
  const textareaRef = useRef<HTMLTextAreaElement | null>(null);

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

  const wordCount = text.trim() ? text.trim().split(/\s+/).filter(Boolean).length : 0;

  const handleSubmit = (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    if (text.trim().length < 5 || loading) return;
    onSubmit(text.trim());
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if ((e.metaKey || e.ctrlKey) && e.key === 'Enter') {
      e.preventDefault();
      handleSubmit();
    }
  };

  const handleSelectPrompt = (prompt: string) => {
    setText(prompt);
    requestAnimationFrame(() => {
      textareaRef.current?.focus();
    });
  };

  const handleClear = () => {
    setText('');
    textareaRef.current?.focus();
  };

  return (
    <div className="w-full max-w-3xl mx-auto space-y-12" id="journal-input-section">
      {/* Unified Archival Writing Sheet (single elevation, no nested box) */}
      <form onSubmit={handleSubmit}>
        <div className="bg-[#181613] rounded-xl border border-[#2A2621] focus-within:border-[#C6A46C]/60 transition-colors duration-200">
          <div className="p-6 sm:p-8 pb-4">
            <label htmlFor="journal-textarea" className="sr-only">
              Your reflection
            </label>
            <textarea
              ref={textareaRef}
              id="journal-textarea"
              value={text}
              onChange={(e) => setText(e.target.value)}
              onKeyDown={handleKeyDown}
              disabled={loading}
              placeholder="Write what is present for you today—a tension, a crossroads, something you are holding or ready to release..."
              rows={6}
              className="w-full bg-transparent text-base sm:text-[17px] text-[#EFECE6] placeholder:text-[#847D72] resize-none leading-[1.75] outline-none font-sans disabled:opacity-60"
            />
          </div>

          <div className="px-6 sm:px-8 py-4 border-t border-[#2A2621] flex flex-wrap items-center justify-between gap-4">
            <div className="flex items-center gap-3 text-xs text-[#847D72]">
              <span className="tabular-meta">
                {wordCount} {wordCount === 1 ? 'word' : 'words'}
              </span>
              <span className="hidden sm:inline" aria-hidden="true">
                ·
              </span>
              <span className="hidden sm:inline">⌘ / Ctrl + Enter</span>
              {text.trim().length > 0 && !loading && (
                <>
                  <span aria-hidden="true">·</span>
                  <button
                    type="button"
                    onClick={handleClear}
                    id="clear-journal-btn"
                    className="inline-flex items-center gap-1 text-[#B5AEA2] hover:text-[#EFECE6] transition-colors py-1 cursor-pointer"
                    title="Clear reflection text"
                  >
                    <X size={13} />
                    <span>Clear</span>
                  </button>
                </>
              )}
            </div>

            <button
              type="submit"
              id="submit-journal-btn"
              disabled={text.trim().length < 5 || loading}
              className="w-full sm:w-auto min-h-[44px] px-6 py-2.5 rounded-md bg-[#C6A46C] hover:bg-[#D8B983] text-[#11100E] text-sm font-semibold tracking-wide transition-colors duration-150 disabled:opacity-35 disabled:cursor-not-allowed inline-flex items-center justify-center gap-2 whitespace-nowrap shrink-0 cursor-pointer"
            >
              {loading ? (
                <>
                  <RefreshCw className="animate-spin" size={15} />
                  <span>Reflecting...</span>
                </>
              ) : (
                <>
                  <span>Reflect</span>
                  <ArrowRight size={15} />
                </>
              )}
            </button>
          </div>
        </div>
      </form>

      {/* Quiet Staged Loading Progress */}
      <AnimatePresence>
        {loading && (
          <motion.div
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.2 }}
            className="max-w-xl mx-auto text-center space-y-4 py-4"
            id="loading-stage-indicator"
            aria-live="polite"
          >
            <div className="w-40 h-px bg-[#2A2621] mx-auto overflow-hidden">
              <motion.div
                className="h-full bg-[#C6A46C]"
                initial={{ x: '-100%' }}
                animate={{ x: '100%' }}
                transition={{ repeat: Infinity, duration: 2.2, ease: 'easeInOut' }}
              />
            </div>
            <AnimatePresence mode="wait">
              <motion.p
                key={loadingStage}
                initial={{ opacity: 0, y: 4 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -4 }}
                transition={{ duration: 0.2 }}
                className="font-serif italic text-xl text-[#EFECE6]"
              >
                {LOADING_STAGES[loadingStage]}
              </motion.p>
            </AnimatePresence>
            <p className="text-xs text-[#847D72]">
              Not a diagnosis—only a quiet reflection of what you brought to the page.
            </p>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Starter Prompts — Clean 2x2 Editorial Index */}
      {!loading && (
        <section className="space-y-5 pt-2" aria-label="Starting prompts">
          <div className="flex items-center justify-between border-b border-[#2A2621] pb-3">
            <h2 className="text-xs font-medium text-[#847D72]">
              Or begin from a starting prompt
            </h2>
            <span className="tabular-meta text-xs text-[#847D72]">01 — 04</span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-2">
            {INSPIRATION_PROMPTS.map((item, idx) => (
              <button
                key={item.index}
                type="button"
                id={`starter-prompt-${idx}`}
                onClick={() => handleSelectPrompt(item.prompt)}
                className="group text-left py-4 border-b border-[#2A2621] hover:border-[#C6A46C]/50 transition-colors duration-150 flex items-baseline gap-4 min-h-[64px] cursor-pointer"
              >
                <span className="tabular-meta text-xs text-[#847D72] group-hover:text-[#C6A46C] transition-colors shrink-0">
                  {item.index}
                </span>
                <div className="space-y-1.5 min-w-0">
                  <span className="text-sm font-medium text-[#EFECE6] group-hover:text-[#C6A46C] transition-colors block">
                    {item.label}
                  </span>
                  <span className="text-[13px] text-[#847D72] group-hover:text-[#B5AEA2] transition-colors line-clamp-2 leading-relaxed block">
                    “{item.prompt}”
                  </span>
                </div>
              </button>
            ))}
          </div>
        </section>
      )}
    </div>
  );
};





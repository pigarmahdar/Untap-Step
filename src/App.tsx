import React, { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { AlertCircle } from 'lucide-react';
import { MTGCard, PsychicReading } from './types';
import { JournalPrompt } from './components/JournalPrompt';
import { ReadingView } from './components/ReadingView';
import { AlgorithmPrimerModal, ReferenceTab } from './components/AlgorithmPrimerModal';
import { analyzeJournalAndRecommend } from './services/gemini';
import { getThemeColors } from './utils/theme';

export default function App() {
  const [selectedCards, setSelectedCards] = useState<MTGCard[]>([]);
  const [reading, setReading] = useState<PsychicReading | null>(null);
  const [loading, setLoading] = useState(false);
  const [loadingReroll, setLoadingReroll] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [isPrimerOpen, setIsPrimerOpen] = useState(false);
  const [primerTab, setPrimerTab] = useState<ReferenceTab>('protocol');
  const [lastJournal, setLastJournal] = useState<string>('');

  const themeColors = useMemo(() => getThemeColors(selectedCards), [selectedCards]);

  const openReference = (tab: ReferenceTab = 'protocol') => {
    setPrimerTab(tab);
    setIsPrimerOpen(true);
  };

  const handleJournalSubmit = async (journalText: string) => {
    setLoading(true);
    setError(null);
    setLastJournal(journalText);
    try {
      const result = await analyzeJournalAndRecommend(journalText);
      setSelectedCards(result.cards);
      setReading(result.reading);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } catch (err) {
      console.error(err);
      setError('We could not complete your reflection right now. Please try submitting again.');
    } finally {
      setLoading(false);
    }
  };

  const handleRerollAlternateCards = async () => {
    const journalText = reading?.seekerJournal || lastJournal;
    if (!journalText) return;

    setLoadingReroll(true);
    setError(null);
    try {
      const currentCardNames = selectedCards.map((c) => c.name);
      const result = await analyzeJournalAndRecommend(journalText, currentCardNames);
      setSelectedCards(result.cards);
      setReading(result.reading);
    } catch (err) {
      console.error(err);
      setError('Could not draw alternate cards right now. Please try again.');
    } finally {
      setLoadingReroll(false);
    }
  };

  const handleReset = () => {
    setSelectedCards([]);
    setReading(null);
    setError(null);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleFocusJournal = () => {
    if (reading) {
      handleReset();
      return;
    }
    const el = document.getElementById('journal-textarea');
    if (el) {
      el.focus();
      el.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }
  };

  return (
    <div
      className="min-h-screen bg-[#11100E] text-[#EFECE6] font-sans flex flex-col relative overflow-x-hidden"
      style={themeColors as React.CSSProperties}
    >
      {/* Subtle mana-tinted archival top hairline when a reading is active */}
      <div
        className="w-full h-[2px] transition-colors duration-700"
        style={{
          backgroundColor: reading ? 'var(--mana-accent, #C6A46C)' : 'transparent',
          opacity: reading ? 0.65 : 0,
        }}
        aria-hidden="true"
      />

      {/* 3-Zone Editorial Top Bar */}
      <header className="w-full border-b border-[#2A2621]">
        <div className="max-w-6xl mx-auto px-5 sm:px-8 h-[72px] flex items-center justify-between gap-8">
          {/* Zone 1: Single-element brand wordmark */}
          <button
            type="button"
            onClick={handleReset}
            className="font-serif text-[26px] font-medium tracking-tight text-[#EFECE6] hover:text-[#C6A46C] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            Untap Step
          </button>

          {/* Zone 2: Clean single-line navigation links */}
          <nav
            aria-label="Primary"
            className="hidden md:flex items-center gap-7 text-sm text-[#B5AEA2]"
          >
            <button
              type="button"
              onClick={handleFocusJournal}
              className={`whitespace-nowrap shrink-0 py-1 transition-colors hover:text-[#EFECE6] cursor-pointer ${
                !reading ? 'text-[#EFECE6] underline underline-offset-8 decoration-[#C6A46C]' : ''
              }`}
            >
              Journal
            </button>
            <button
              type="button"
              id="open-primer-header-btn"
              onClick={() => openReference('protocol')}
              className="whitespace-nowrap shrink-0 py-1 transition-colors hover:text-[#EFECE6] hover:underline underline-offset-8 decoration-[#3F3930] cursor-pointer"
            >
              Method
            </button>
            <button
              type="button"
              onClick={() => openReference('library')}
              className="whitespace-nowrap shrink-0 py-1 transition-colors hover:text-[#EFECE6] hover:underline underline-offset-8 decoration-[#3F3930] cursor-pointer"
            >
              Metaphors
            </button>
            <button
              type="button"
              onClick={() => openReference('novelty')}
              className="whitespace-nowrap shrink-0 py-1 transition-colors hover:text-[#EFECE6] hover:underline underline-offset-8 decoration-[#3F3930] cursor-pointer"
            >
              Card Pool
            </button>
          </nav>

          {/* Zone 3: Single primary contextual action */}
          <div className="flex items-center shrink-0">
            {reading ? (
              <button
                type="button"
                onClick={handleReset}
                className="min-h-[40px] px-4 py-2 rounded-md bg-[#C6A46C] hover:bg-[#D8B983] text-[#11100E] text-xs font-semibold tracking-wide transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                New Reflection
              </button>
            ) : (
              <button
                type="button"
                onClick={() => openReference('protocol')}
                className="min-h-[40px] px-4 py-2 rounded-md border border-[#2A2621] hover:border-[#C6A46C]/60 text-[#EFECE6] hover:text-[#C6A46C] text-xs font-medium tracking-wide transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                Reference
              </button>
            )}
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="w-full max-w-6xl mx-auto px-5 sm:px-8 flex-grow">
        <AnimatePresence mode="wait">
          {!reading ? (
            <motion.div
              key="journal-input"
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
              className="py-12 sm:py-16 md:py-20 space-y-10"
            >
              {/* Quiet Editorial Opening */}
              <section className="max-w-2xl mx-auto text-center space-y-4">
                <h1 className="font-editorial text-4xl sm:text-5xl md:text-[3.25rem] font-medium leading-[1.12] tracking-tight text-[#EFECE6]">
                  Set down what is occupying your mind.
                </h1>
                <p className="text-sm sm:text-[15px] text-[#B5AEA2] max-w-lg mx-auto leading-relaxed">
                  Write freely. Untap Step reflects your words back through a three-card
                  archetypal mirror—drawing on color philosophy, game mechanics, and poetic lore.
                </p>
              </section>

              <JournalPrompt
                onSubmit={handleJournalSubmit}
                loading={loading}
                onOpenPrimer={() => openReference('protocol')}
              />

              {error && (
                <motion.div
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="max-w-xl mx-auto px-5 py-4 rounded-lg bg-[#1C1413] border border-[#5C312B] text-[#E6B8B0] flex items-center gap-3 text-sm"
                  role="alert"
                >
                  <AlertCircle size={18} className="shrink-0 text-[#C47B66]" />
                  <span>{error}</span>
                </motion.div>
              )}
            </motion.div>
          ) : (
            <motion.div
              key="reading-output"
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
              className="py-10 sm:py-14"
            >
              {error && (
                <div
                  className="max-w-2xl mx-auto mb-8 px-5 py-3.5 rounded-lg bg-[#1C1413] border border-[#5C312B] text-[#E6B8B0] flex items-center gap-3 text-sm"
                  role="alert"
                >
                  <AlertCircle size={17} className="shrink-0 text-[#C47B66]" />
                  <span>{error}</span>
                </div>
              )}
              <ReadingView
                reading={reading}
                cards={selectedCards}
                onReset={handleReset}
                onReroll={handleRerollAlternateCards}
                loadingReroll={loadingReroll}
              />
            </motion.div>
          )}
        </AnimatePresence>
      </main>

      {/* Quiet Editorial Colophon Footer */}
      <footer className="w-full border-t border-[#2A2621] mt-auto">
        <div className="max-w-6xl mx-auto px-5 sm:px-8 py-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#847D72]">
          <div className="flex items-center gap-2 text-[#B5AEA2]">
            <span className="font-serif text-sm text-[#EFECE6]">Untap Step</span>
            <span aria-hidden="true">·</span>
            <span>Contemplative Mirror</span>
          </div>

          <div className="flex items-center gap-5">
            <button
              type="button"
              id="footer-primer-link"
              onClick={() => openReference('protocol')}
              className="hover:text-[#EFECE6] transition-colors cursor-pointer whitespace-nowrap"
            >
              Method
            </button>
            <button
              type="button"
              onClick={() => openReference('library')}
              className="hover:text-[#EFECE6] transition-colors cursor-pointer whitespace-nowrap"
            >
              Metaphors
            </button>
            <button
              type="button"
              onClick={() => openReference('novelty')}
              className="hover:text-[#EFECE6] transition-colors cursor-pointer whitespace-nowrap"
            >
              Card Pool
            </button>
          </div>

          <span className="text-[#847D72]">Card artwork &amp; text via Scryfall</span>
        </div>
      </footer>

      {/* Reference Index Sheet Modal */}
      <AlgorithmPrimerModal
        isOpen={isPrimerOpen}
        initialTab={primerTab}
        onClose={() => setIsPrimerOpen(false)}
      />
    </div>
  );
}


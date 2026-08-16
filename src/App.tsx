import React, { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { BookOpen, AlertCircle, Sparkles, Layers, ShieldCheck, Compass } from 'lucide-react';
import { MTGCard, PsychicReading } from './types';
import { JournalPrompt } from './components/JournalPrompt';
import { ReadingView } from './components/ReadingView';
import { AlgorithmPrimerModal } from './components/AlgorithmPrimerModal';
import { analyzeJournalAndRecommend } from './services/gemini';
import { getThemeColors } from './utils/theme';

export default function App() {
  const [selectedCards, setSelectedCards] = useState<MTGCard[]>([]);
  const [reading, setReading] = useState<PsychicReading | null>(null);
  const [loading, setLoading] = useState(false);
  const [loadingReroll, setLoadingReroll] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [isPrimerOpen, setIsPrimerOpen] = useState(false);
  const [lastJournal, setLastJournal] = useState<string>('');

  const themeColors = useMemo(() => getThemeColors(selectedCards), [selectedCards]);

  const handleJournalSubmit = async (journalText: string) => {
    setLoading(true);
    setError(null);
    setLastJournal(journalText);
    try {
      const result = await analyzeJournalAndRecommend(journalText);
      setSelectedCards(result.cards);
      setReading(result.reading);
    } catch (err) {
      console.error(err);
      setError("The Multiverse connection was disrupted. Please try submitting your reflection again.");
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
      // Exclude current cards specifically in addition to recent cache
      const currentCardNames = selectedCards.map(c => c.name);
      const result = await analyzeJournalAndRecommend(journalText, currentCardNames);
      setSelectedCards(result.cards);
      setReading(result.reading);
    } catch (err) {
      console.error(err);
      setError("Could not rotate cards. Please try again.");
    } finally {
      setLoadingReroll(false);
    }
  };

  const handleReset = () => {
    setSelectedCards([]);
    setReading(null);
    setError(null);
  };

  return (
    <div 
      className="min-h-screen bg-[#070a14] text-slate-100 font-sans selection:bg-indigo-500/30 flex flex-col items-center transition-colors duration-1000 relative overflow-x-hidden"
      style={themeColors as React.CSSProperties}
    >
      {/* Background Ambient Glows */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[350px] bg-gradient-to-b from-indigo-900/20 via-indigo-950/10 to-transparent blur-3xl pointer-events-none -z-10" />

      {/* Top Navbar / Header matching screenshot */}
      <header className="w-full max-w-6xl px-6 pt-8 pb-6 flex flex-col sm:flex-row items-center justify-between gap-4 border-b border-[#1e293b]/70">
        {/* Brand Logo & Name */}
        <div className="flex items-center gap-3.5">
          <div className="relative">
            <div className="w-11 h-11 rounded-2xl bg-[#0f172a] border border-[#1e293b] flex items-center justify-center shadow-lg shadow-indigo-950/40 text-indigo-400">
              <BookOpen size={22} className="text-indigo-400" />
            </div>
            <div className="absolute -top-1 -right-1 w-5 h-5 rounded-full bg-indigo-600 text-white flex items-center justify-center shadow-[0_0_10px_rgba(99,102,241,0.8)]">
              <Sparkles size={11} />
            </div>
          </div>
          <div>
            <h1 className="text-lg sm:text-xl font-bold tracking-tight text-white leading-tight">
              Untap Step
            </h1>
            <p className="text-xs sm:text-sm font-medium text-indigo-400 leading-tight">
              Psychodynamic Card Oracle
            </p>
          </div>
        </div>

        {/* Header Action Buttons */}
        <div className="flex items-center gap-2.5">
          <button
            onClick={() => setIsPrimerOpen(true)}
            id="open-primer-header-btn"
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-300 hover:text-white bg-[#0d1326] hover:bg-[#151d38] border border-[#1e293b] hover:border-indigo-500/40 px-3.5 py-2 rounded-xl transition-all shadow-sm cursor-pointer"
          >
            <Layers size={14} className="text-indigo-400" />
            <span>Algorithm Primer & Metaphors</span>
          </button>
        </div>
      </header>

      {/* Hero Welcome Banner */}
      <section className="text-center pt-10 pb-4 px-6 max-w-2xl mx-auto space-y-3">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-indigo-500/10 border border-indigo-500/20 text-indigo-300 text-xs font-medium"
        >
          <Sparkles size={13} className="text-indigo-400" />
          <span>4-Pillar Multiverse Oracle Engine</span>
        </motion.div>
        <motion.h2 
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="text-3xl sm:text-4xl md:text-5xl font-extrabold tracking-tight text-white"
        >
          Untap Step
        </motion.h2>
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.3 }}
          className="text-sm sm:text-base text-slate-400 max-w-lg mx-auto leading-relaxed"
        >
          A contemplative space to reset your mental bandwidth, inscribe your inner reflections, and uncover your psychodynamic triad through the Multiverse.
        </motion.p>
      </section>

      {/* Main App Content */}
      <main className="w-full max-w-6xl px-4 sm:px-6 py-6 sm:py-8 flex-grow">
        <AnimatePresence mode="wait">
          {!reading ? (
            <motion.div
              key="journal-input"
              initial={{ opacity: 0, scale: 0.98 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 1.02 }}
              className="space-y-8"
            >
              <JournalPrompt 
                onSubmit={handleJournalSubmit} 
                loading={loading} 
                onOpenPrimer={() => setIsPrimerOpen(true)}
              />

              {error && (
                <motion.div 
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="max-w-md mx-auto p-4 rounded-2xl bg-red-950/40 border border-red-800/50 text-red-300 flex items-center gap-3 text-sm shadow-xl"
                >
                  <AlertCircle size={18} className="shrink-0 text-red-400" />
                  <span>{error}</span>
                </motion.div>
              )}
            </motion.div>
          ) : (
            <ReadingView 
              reading={reading} 
              cards={selectedCards} 
              onReset={handleReset} 
              onOpenPrimer={() => setIsPrimerOpen(true)}
              onReroll={handleRerollAlternateCards}
              loadingReroll={loadingReroll}
            />
          )}
        </AnimatePresence>
      </main>

      {/* Footer */}
      <footer className="w-full bg-[#050810] border-t border-[#1e293b]/70 flex flex-col md:flex-row items-center justify-between px-6 md:px-16 mt-auto py-5 gap-3 text-xs text-slate-500">
         <div className="flex items-center gap-2 text-slate-400 font-medium">
           <BookOpen size={14} className="text-indigo-400" />
           <span>Untap Step &bull; 4-Pillar Oracle</span>
         </div>
         <button
           onClick={() => setIsPrimerOpen(true)}
           id="footer-primer-link"
           className="text-indigo-400 hover:text-indigo-300 underline underline-offset-2 transition-colors font-medium cursor-pointer"
         >
           Browse Mechanical Metaphor Library & Algorithm Primer
         </button>
         <span className="italic text-slate-500">kwain.gg &bull; Powered by Gemini 3.7 Flash & Scryfall API</span>
      </footer>

      {/* Methodology & Algorithm Primer Modal */}
      <AlgorithmPrimerModal 
        isOpen={isPrimerOpen} 
        onClose={() => setIsPrimerOpen(false)} 
      />
    </div>
  );
}

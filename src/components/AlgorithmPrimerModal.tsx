import React from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, Sparkles, BookOpen, Cpu, Quote, Compass, Layers, ShieldCheck } from 'lucide-react';

interface AlgorithmPrimerModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const AlgorithmPrimerModal: React.FC<AlgorithmPrimerModalProps> = ({ isOpen, onClose }) => {
  if (!isOpen) return null;

  return (
    <AnimatePresence>
      <div 
        className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-black/80 backdrop-blur-md overflow-y-auto"
        id="algorithm-primer-modal"
      >
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 15 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 15 }}
          className="bg-[#0d1326] border border-[#1e293b] rounded-[28px] max-w-3xl w-full p-6 sm:p-9 shadow-2xl space-y-7 my-8 relative overflow-hidden text-slate-200"
          id="algorithm-primer-content"
        >
          {/* Header */}
          <div className="flex items-start justify-between border-b border-[#1e293b] pb-5">
            <div className="space-y-1.5">
              <div className="flex items-center gap-2 text-indigo-400">
                <Sparkles size={18} />
                <span className="text-xs uppercase tracking-[0.2em] font-bold">Methodology & Engine</span>
              </div>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-white">
                The 4-Pillar Recommendation Algorithm
              </h2>
              <p className="text-xs sm:text-sm text-slate-400 italic">
                How Untap Step transforms your written reflection into symbolic Magic: The Gathering archetypes.
              </p>
            </div>

            <button
              onClick={onClose}
              id="close-primer-modal-btn"
              className="p-2.5 rounded-xl bg-[#070a14] border border-[#1e293b] hover:border-indigo-500/50 text-slate-400 hover:text-white transition-colors min-h-[44px] min-w-[44px] flex items-center justify-center cursor-pointer shrink-0"
              aria-label="Close modal"
            >
              <X size={20} />
            </button>
          </div>

          {/* Core Concept Overview */}
          <div className="p-5 rounded-2xl bg-[#070a14]/80 border border-[#1e293b] text-sm leading-relaxed space-y-2 text-slate-300">
            <p className="font-sans text-indigo-200 font-semibold text-sm">
              Magic: The Gathering is more than a game—it is one of modern culture's richest mythopoetic lexicons.
            </p>
            <p className="text-xs sm:text-sm text-slate-400">
              Rather than matching keywords or generic titles, our recommendation algorithm parses your inner dialogue against four interconnected dimensions of card design to produce a psychodynamic triad.
            </p>
          </div>

          {/* 4 Pillars Grid */}
          <div className="space-y-3.5">
            <h3 className="text-xs uppercase tracking-[0.15em] font-bold text-indigo-400 flex items-center gap-2">
              <Layers size={14} /> The Four Dimensions of Card Selection
            </h3>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
              {/* Pillar 1 */}
              <div className="p-4 sm:p-5 bg-[#070a14]/60 rounded-2xl border border-[#1e293b] hover:border-indigo-500/40 space-y-2 transition-colors">
                <div className="flex items-center gap-2 text-indigo-400">
                  <div className="p-2 rounded-xl bg-indigo-600/20 text-indigo-400 border border-indigo-500/30">
                    <Cpu size={15} />
                  </div>
                  <h4 className="font-bold text-xs uppercase tracking-wider text-white">1. Mechanical Metaphor</h4>
                </div>
                <span className="text-[10px] font-semibold text-indigo-400/80 block">Oracle Rules Text</span>
                <p className="text-xs text-slate-400 leading-relaxed">
                  Card mechanics act as physical metaphors for psychological processes. For example, <em className="text-slate-300">sacrificing resources to draw cards</em> mirrors letting go of an outgrown identity to gain clarity; <em className="text-slate-300">phasing out / protection</em> mirrors healthy psychological boundary setting.
                </p>
              </div>

              {/* Pillar 2 */}
              <div className="p-4 sm:p-5 bg-[#070a14]/60 rounded-2xl border border-[#1e293b] hover:border-indigo-500/40 space-y-2 transition-colors">
                <div className="flex items-center gap-2 text-indigo-400">
                  <div className="p-2 rounded-xl bg-indigo-600/20 text-indigo-400 border border-indigo-500/30">
                    <Quote size={15} />
                  </div>
                  <h4 className="font-bold text-xs uppercase tracking-wider text-white">2. Poetic Resonance & Lore</h4>
                </div>
                <span className="text-[10px] font-semibold text-indigo-400/80 block">Flavor Text & Narrative</span>
                <p className="text-xs text-slate-400 leading-relaxed">
                  Flavor text contains decades of philosophical reflections on grief, courage, discipline, and transformation. The engine selects cards whose narrative quotes offer emotional comfort and philosophical clarity to your specific struggle.
                </p>
              </div>

              {/* Pillar 3 */}
              <div className="p-4 sm:p-5 bg-[#070a14]/60 rounded-2xl border border-[#1e293b] hover:border-indigo-500/40 space-y-2 transition-colors">
                <div className="flex items-center gap-2 text-indigo-400">
                  <div className="p-2 rounded-xl bg-indigo-600/20 text-indigo-400 border border-indigo-500/30">
                    <Compass size={15} />
                  </div>
                  <h4 className="font-bold text-xs uppercase tracking-wider text-white">3. The 5-Color Mana Wheel</h4>
                </div>
                <span className="text-[10px] font-semibold text-indigo-400/80 block">Psychological Frequencies</span>
                <p className="text-xs text-slate-400 leading-relaxed">
                  Each mana identity addresses a fundamental human drive: <strong className="text-slate-200">White</strong> (Duty/Order), <strong className="text-slate-200">Blue</strong> (Intellect/Curiosity), <strong className="text-slate-200">Black</strong> (Autonomy/Shadow), <strong className="text-slate-200">Red</strong> (Passion/Authenticity), and <strong className="text-slate-200">Green</strong> (Acceptance/Growth).
                </p>
              </div>

              {/* Pillar 4 */}
              <div className="p-4 sm:p-5 bg-[#070a14]/60 rounded-2xl border border-[#1e293b] hover:border-indigo-500/40 space-y-2 transition-colors">
                <div className="flex items-center gap-2 text-indigo-400">
                  <div className="p-2 rounded-xl bg-indigo-600/20 text-indigo-400 border border-indigo-500/30">
                    <BookOpen size={15} />
                  </div>
                  <h4 className="font-bold text-xs uppercase tracking-wider text-white">4. The Archetypal Triad</h4>
                </div>
                <span className="text-[10px] font-semibold text-indigo-400/80 block">Symbolic Structuring</span>
                <p className="text-xs text-slate-400 leading-relaxed">
                  The cards are orchestrated into a three-part journey: <strong className="text-slate-200">The Root Anchor</strong> (subconscious reality), <strong className="text-slate-200">The Active Catalyst</strong> (current friction or challenge), and <strong className="text-slate-200">The Horizon</strong> (integrative wisdom for moving forward).
                </p>
              </div>
            </div>
          </div>

          {/* Engine Lifecycle Flow */}
          <div className="p-5 rounded-2xl bg-indigo-950/30 border border-indigo-500/30 space-y-3">
            <h4 className="text-xs uppercase tracking-wider font-bold text-indigo-300 flex items-center gap-2">
              <ShieldCheck size={16} className="text-indigo-400" /> The Live Multiverse Verification Pipeline
            </h4>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs text-slate-300 pt-1">
              <div className="space-y-1 bg-[#070a14]/80 p-3 rounded-xl border border-[#1e293b]">
                <span className="font-bold text-indigo-300 block">1. Semantic Parsing</span>
                <span className="text-slate-400">Gemini deconstructs unvoiced emotional currents in your text.</span>
              </div>
              <div className="space-y-1 bg-[#070a14]/80 p-3 rounded-xl border border-[#1e293b]">
                <span className="font-bold text-indigo-300 block">2. 4-Pillar Synthesis</span>
                <span className="text-slate-400">Matches rules, flavor quotes, and colors to your psychodynamics.</span>
              </div>
              <div className="space-y-1 bg-[#070a14]/80 p-3 rounded-xl border border-[#1e293b]">
                <span className="font-bold text-indigo-300 block">3. Scryfall Resolution</span>
                <span className="text-slate-400">Fetches official high-res art and renders ambient dynamic themes.</span>
              </div>
            </div>
          </div>

          {/* Footer Action */}
          <div className="text-center pt-2">
            <button
              onClick={onClose}
              id="dismiss-primer-btn"
              className="px-8 py-3 bg-indigo-600 hover:bg-indigo-500 text-white rounded-2xl text-xs uppercase tracking-widest font-bold shadow-[0_0_20px_rgba(99,102,241,0.4)] transition-all hover:scale-[1.02] active:scale-[0.98]"
            >
              Understood
            </button>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};


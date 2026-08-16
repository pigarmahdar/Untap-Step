import React, { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  X, 
  Sparkles, 
  Cpu, 
  Quote, 
  Compass, 
  Layers, 
  ShieldCheck, 
  Radio, 
  BookOpen, 
  RotateCcw, 
  Search, 
  Tag, 
  RefreshCw,
  Trash2
} from 'lucide-react';
import { MECHANICAL_METAPHOR_LIBRARY, MetaphorEntry } from '../utils/mechanicalMetaphors';
import { getRecentCardsHistory, clearRecentCardsHistory } from '../services/gemini';

interface AlgorithmPrimerModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const AlgorithmPrimerModal: React.FC<AlgorithmPrimerModalProps> = ({ isOpen, onClose }) => {
  const [activeTab, setActiveTab] = useState<'protocol' | 'library' | 'novelty'>('protocol');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [recentCards, setRecentCards] = useState<string[]>([]);

  // Update recent cards on modal open
  React.useEffect(() => {
    if (isOpen) {
      setRecentCards(getRecentCardsHistory());
    }
  }, [isOpen]);

  const handleClearHistory = () => {
    clearRecentCardsHistory();
    setRecentCards([]);
  };

  const filteredLibrary = useMemo(() => {
    return MECHANICAL_METAPHOR_LIBRARY.filter((item) => {
      const matchesSearch = 
        item.term.toLowerCase().includes(searchQuery.toLowerCase()) ||
        item.psychologicalCounterpart.toLowerCase().includes(searchQuery.toLowerCase()) ||
        item.notes.toLowerCase().includes(searchQuery.toLowerCase()) ||
        item.representativeCards.some(c => c.toLowerCase().includes(searchQuery.toLowerCase()));

      const matchesCategory = 
        selectedCategory === 'all' || item.category === selectedCategory;

      return matchesSearch && matchesCategory;
    });
  }, [searchQuery, selectedCategory]);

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
          className="bg-[#0d1326] border border-[#1e293b] rounded-[28px] max-w-4xl w-full p-6 sm:p-8 shadow-2xl space-y-6 my-8 relative overflow-hidden text-slate-200 flex flex-col max-h-[90vh]"
          id="algorithm-primer-content"
        >
          {/* Header */}
          <div className="flex items-start justify-between border-b border-[#1e293b] pb-4 shrink-0">
            <div className="space-y-1">
              <div className="flex items-center gap-2 text-indigo-400">
                <Sparkles size={16} />
                <span className="text-xs uppercase tracking-[0.2em] font-bold">Methodology & Knowledge Base</span>
              </div>
              <h2 className="text-xl sm:text-2xl font-extrabold text-white">
                Untap Step & Mechanical Metaphor Primer
              </h2>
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

          {/* Navigation Tabs */}
          <div className="flex items-center gap-2 border-b border-[#1e293b] pb-3 shrink-0 overflow-x-auto">
            <button
              onClick={() => setActiveTab('protocol')}
              className={`px-4 py-2 rounded-xl text-xs font-semibold tracking-wide transition-all flex items-center gap-2 shrink-0 ${
                activeTab === 'protocol'
                  ? 'bg-indigo-600 text-white shadow-[0_0_12px_rgba(99,102,241,0.5)]'
                  : 'bg-[#070a14] text-slate-400 hover:text-slate-200 border border-[#1e293b]'
              }`}
            >
              <Layers size={14} />
              <span>4-Pillar Scry & FSS Registers</span>
            </button>

            <button
              onClick={() => setActiveTab('library')}
              className={`px-4 py-2 rounded-xl text-xs font-semibold tracking-wide transition-all flex items-center gap-2 shrink-0 ${
                activeTab === 'library'
                  ? 'bg-indigo-600 text-white shadow-[0_0_12px_rgba(99,102,241,0.5)]'
                  : 'bg-[#070a14] text-slate-400 hover:text-slate-200 border border-[#1e293b]'
              }`}
            >
              <BookOpen size={14} />
              <span>Mechanical Metaphor Library</span>
              <span className="text-[10px] px-1.5 py-0.5 rounded-full bg-indigo-950 text-indigo-300 border border-indigo-500/30">
                {MECHANICAL_METAPHOR_LIBRARY.length}
              </span>
            </button>

            <button
              onClick={() => setActiveTab('novelty')}
              className={`px-4 py-2 rounded-xl text-xs font-semibold tracking-wide transition-all flex items-center gap-2 shrink-0 ${
                activeTab === 'novelty'
                  ? 'bg-indigo-600 text-white shadow-[0_0_12px_rgba(99,102,241,0.5)]'
                  : 'bg-[#070a14] text-slate-400 hover:text-slate-200 border border-[#1e293b]'
              }`}
            >
              <RefreshCw size={14} />
              <span>Card Diversity & Novelty</span>
              {recentCards.length > 0 && (
                <span className="text-[10px] px-1.5 py-0.5 rounded-full bg-emerald-950 text-emerald-300 border border-emerald-500/30">
                  {recentCards.length}
                </span>
              )}
            </button>
          </div>

          {/* Tab 1: Protocol & Scry */}
          {activeTab === 'protocol' && (
            <div className="space-y-6 overflow-y-auto pr-1">
              <div className="p-4 rounded-2xl bg-[#070a14]/80 border border-[#1e293b] text-sm leading-relaxed space-y-2 text-slate-300">
                <p className="font-sans text-indigo-200 font-semibold text-sm">
                  Untap Step is a contemplative mirror, not an oracle or a therapist.
                </p>
                <p className="text-xs sm:text-sm text-slate-400">
                  It uses the mythopoetic vocabulary of Magic: The Gathering—the color wheel, game rules, flavor lore, and archetypal dynamics—to reflect back what you are already carrying in a suggestive, non-diagnostic manner.
                </p>
              </div>

              {/* 4 Pillars Grid */}
              <div className="space-y-3">
                <h3 className="text-xs uppercase tracking-[0.15em] font-bold text-indigo-400 flex items-center gap-2">
                  <Layers size={14} /> Step 1: The Four Dimensions of Card Scrying
                </h3>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
                  <div className="p-4 bg-[#070a14]/60 rounded-2xl border border-[#1e293b] hover:border-indigo-500/40 space-y-1.5 transition-colors">
                    <div className="flex items-center gap-2 text-indigo-400">
                      <div className="p-1.5 rounded-xl bg-indigo-600/20 text-indigo-400 border border-indigo-500/30">
                        <Compass size={14} />
                      </div>
                      <h4 className="font-bold text-xs uppercase tracking-wider text-white">1. Mana Color Philosophy</h4>
                    </div>
                    <p className="text-xs text-slate-400 leading-relaxed">
                      Maps emotional texture across White (order, belonging, protection), Blue (insight, foresight, curiosity), Black (self-preservation, agency), Red (catharsis, passion, authentic expression), and Green (acceptance, organic trust).
                    </p>
                  </div>

                  <div className="p-4 bg-[#070a14]/60 rounded-2xl border border-[#1e293b] hover:border-indigo-500/40 space-y-1.5 transition-colors">
                    <div className="flex items-center gap-2 text-indigo-400">
                      <div className="p-1.5 rounded-xl bg-indigo-600/20 text-indigo-400 border border-indigo-500/30">
                        <Cpu size={14} />
                      </div>
                      <h4 className="font-bold text-xs uppercase tracking-wider text-white">2. Mechanical Metaphors</h4>
                    </div>
                    <p className="text-xs text-slate-400 leading-relaxed">
                      Translates psychological tension into game mechanics: <em className="text-slate-300">Discard to Draw</em> (cathartic release), <em className="text-slate-300">Phasing Out</em> (sacred boundaries), <em className="text-slate-300">Scrying</em> (foresight), and <em className="text-slate-300">Tapping Out</em> (vulnerable openness).
                    </p>
                  </div>

                  <div className="p-4 bg-[#070a14]/60 rounded-2xl border border-[#1e293b] hover:border-indigo-500/40 space-y-1.5 transition-colors">
                    <div className="flex items-center gap-2 text-indigo-400">
                      <div className="p-1.5 rounded-xl bg-indigo-600/20 text-indigo-400 border border-indigo-500/30">
                        <Quote size={14} />
                      </div>
                      <h4 className="font-bold text-xs uppercase tracking-wider text-white">3. Poetic Flavor & Lore</h4>
                    </div>
                    <p className="text-xs text-slate-400 leading-relaxed">
                      Evaluates narrative texture and tonal worldbuilding resonance. Identifies which mythic story or plane in MTG echoes your internal journey.
                    </p>
                  </div>

                  <div className="p-4 bg-[#070a14]/60 rounded-2xl border border-[#1e293b] hover:border-indigo-500/40 space-y-1.5 transition-colors">
                    <div className="flex items-center gap-2 text-indigo-400">
                      <div className="p-1.5 rounded-xl bg-indigo-600/20 text-indigo-400 border border-indigo-500/30">
                        <ShieldCheck size={14} />
                      </div>
                      <h4 className="font-bold text-xs uppercase tracking-wider text-white">4. Archetypal & Shadow Dynamics</h4>
                    </div>
                    <p className="text-xs text-slate-400 leading-relaxed">
                      Uncovers the unconscious patterns operating below the surface, the hidden strengths not yet recognized, and the growth edges where tension invites evolution.
                    </p>
                  </div>
                </div>
              </div>

              {/* FSS Resonance Overview */}
              <div className="p-4 sm:p-5 rounded-2xl bg-indigo-950/30 border border-indigo-500/30 space-y-3">
                <h4 className="text-xs uppercase tracking-wider font-bold text-indigo-300 flex items-center gap-2">
                  <Radio size={16} className="text-indigo-400" /> Step 3: FSS Relational Registers
                </h4>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs text-slate-300 pt-1">
                  <div className="space-y-1 bg-[#070a14]/80 p-3 rounded-xl border border-[#1e293b]">
                    <span className="font-bold text-emerald-300 block">Fountain</span>
                    <span className="text-slate-400">Replenishment and generous outward sharing. "What does the table need?"</span>
                  </div>
                  <div className="space-y-1 bg-[#070a14]/80 p-3 rounded-xl border border-[#1e293b]">
                    <span className="font-bold text-amber-300 block">Spotlight</span>
                    <span className="text-slate-400">Visibility and directed attention. "How am I being perceived?"</span>
                  </div>
                  <div className="space-y-1 bg-[#070a14]/80 p-3 rounded-xl border border-[#1e293b]">
                    <span className="font-bold text-purple-300 block">Shadow</span>
                    <span className="text-slate-400">Strategic opacity and holding close. "What am I not saying — and why?"</span>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Tab 2: Mechanical Metaphor Library */}
          {activeTab === 'library' && (
            <div className="space-y-4 overflow-y-auto pr-1 flex-1">
              <div className="flex flex-col sm:flex-row items-center gap-3">
                {/* Search Bar */}
                <div className="relative flex-1 w-full">
                  <Search size={15} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-500" />
                  <input
                    type="text"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="Search mechanics, keywords, psychological counterparts..."
                    className="w-full bg-[#070a14] border border-[#1e293b] focus:border-indigo-500/60 rounded-xl pl-9 pr-4 py-2 text-xs text-slate-200 placeholder-slate-500 outline-none"
                  />
                </div>

                {/* Category Filter */}
                <select
                  value={selectedCategory}
                  onChange={(e) => setSelectedCategory(e.target.value)}
                  className="bg-[#070a14] border border-[#1e293b] text-slate-300 text-xs rounded-xl px-3 py-2 outline-none w-full sm:w-auto shrink-0"
                >
                  <option value="all">All Categories</option>
                  <option value="turn_phase">Turn Phases</option>
                  <option value="card_type">Card Types</option>
                  <option value="movement_presence">Movement & Presence</option>
                  <option value="combat_conflict">Combat & Conflict</option>
                  <option value="transformation_change">Transformation & Change</option>
                  <option value="resource_exchange">Resource & Exchange</option>
                  <option value="social_political">Social & Political</option>
                  <option value="board_state">Board States</option>
                </select>
              </div>

              {/* Items List */}
              <div className="space-y-2.5">
                {filteredLibrary.map((item, idx) => (
                  <div 
                    key={idx}
                    className="p-3.5 bg-[#070a14]/70 rounded-xl border border-[#1e293b] hover:border-indigo-500/40 transition-colors space-y-1.5"
                  >
                    <div className="flex items-center justify-between gap-2 flex-wrap">
                      <div className="flex items-center gap-2">
                        <span className="font-bold text-xs text-white">{item.term}</span>
                        <span className="text-[10px] px-2 py-0.5 rounded-full bg-slate-800 text-slate-400 font-mono">
                          {item.category.replace('_', ' ')}
                        </span>
                      </div>
                      <span className={`text-[10px] px-2 py-0.5 rounded-md font-bold ${
                        item.fssLean === 'F' ? 'bg-emerald-950 text-emerald-300 border border-emerald-500/30' :
                        item.fssLean === 'Sp' ? 'bg-amber-950 text-amber-300 border border-amber-500/30' :
                        item.fssLean === 'Sh' ? 'bg-purple-950 text-purple-300 border border-purple-500/30' :
                        'bg-indigo-950 text-indigo-300 border border-indigo-500/30'
                      }`}>
                        FSS: {item.fssLean}
                      </span>
                    </div>

                    <p className="text-xs text-indigo-200 font-medium">
                      <strong className="text-slate-400 font-normal">Psychological Counterpart:</strong> {item.psychologicalCounterpart}
                    </p>

                    <p className="text-[11px] text-slate-400">
                      {item.notes}
                    </p>

                    {item.representativeCards && item.representativeCards.length > 0 && (
                      <div className="flex items-center gap-1.5 flex-wrap pt-1">
                        <span className="text-[10px] text-slate-500">Representative Cards:</span>
                        {item.representativeCards.map((cardName, cIdx) => (
                          <span key={cIdx} className="text-[10px] px-1.5 py-0.5 rounded bg-[#0d1326] border border-[#1e293b] text-indigo-300 font-mono">
                            {cardName}
                          </span>
                        ))}
                      </div>
                    )}
                  </div>
                ))}

                {filteredLibrary.length === 0 && (
                  <div className="text-center py-8 text-slate-500 text-xs">
                    No mechanics match your search query.
                  </div>
                )}
              </div>
            </div>
          )}

          {/* Tab 3: Card Diversity & Novelty Engine */}
          {activeTab === 'novelty' && (
            <div className="space-y-5 overflow-y-auto pr-1 flex-1">
              <div className="p-4 rounded-2xl bg-indigo-950/20 border border-indigo-500/30 space-y-2">
                <div className="flex items-center gap-2 text-indigo-300 font-bold text-sm">
                  <RefreshCw size={16} />
                  <span>Card Rotation & Anti-Repetition Mechanics</span>
                </div>
                <p className="text-xs text-slate-300 leading-relaxed">
                  To prevent recommendations from repeating the same common staples, Untap Step utilizes an active rotation memory. Each time you consult the Multiverse, recent cards are logged into an exclusion cache. The engine is instructed to explore the broader universe of over 25,000+ MTG cards, Sagas, Enchantments, and Legends.
                </p>
              </div>

              <div className="p-4 rounded-2xl bg-[#070a14] border border-[#1e293b] space-y-3">
                <div className="flex items-center justify-between">
                  <div>
                    <h4 className="text-xs uppercase tracking-wider font-bold text-white">
                      Active Novelty Exclusion Pool
                    </h4>
                    <p className="text-[11px] text-slate-400">
                      {recentCards.length} recently recommended cards currently being rotated out:
                    </p>
                  </div>

                  {recentCards.length > 0 && (
                    <button
                      onClick={handleClearHistory}
                      className="inline-flex items-center gap-1.5 text-xs text-rose-400 hover:text-rose-300 bg-rose-950/30 hover:bg-rose-950/60 border border-rose-500/30 px-3 py-1.5 rounded-xl transition-all"
                    >
                      <Trash2 size={13} />
                      <span>Clear Rotation Memory</span>
                    </button>
                  )}
                </div>

                {recentCards.length > 0 ? (
                  <div className="flex flex-wrap gap-2 pt-2">
                    {recentCards.map((cardName, idx) => (
                      <span 
                        key={idx}
                        className="text-xs px-2.5 py-1 rounded-lg bg-[#0d1326] border border-[#1e293b] text-indigo-300 font-medium"
                      >
                        {cardName}
                      </span>
                    ))}
                  </div>
                ) : (
                  <p className="text-xs text-slate-500 italic py-2">
                    No cards in rotation memory yet. Cards recommended in future readings will appear here to prevent repetition.
                  </p>
                )}
              </div>
            </div>
          )}

          {/* Footer Action */}
          <div className="border-t border-[#1e293b] pt-4 flex items-center justify-between shrink-0">
            <span className="text-[11px] text-slate-500 hidden sm:inline">
              kwain.gg • Psychodynamic MTG Oracle
            </span>

            <button
              onClick={onClose}
              id="dismiss-primer-btn"
              className="px-6 py-2.5 bg-indigo-600 hover:bg-indigo-500 text-white rounded-xl text-xs uppercase tracking-widest font-bold shadow-[0_0_15px_rgba(99,102,241,0.4)] transition-all hover:scale-[1.02] active:scale-[0.98] cursor-pointer ml-auto"
            >
              Close Primer
            </button>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};

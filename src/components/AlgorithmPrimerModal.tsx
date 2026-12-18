import React, { useState, useMemo, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, Search, Trash2 } from 'lucide-react';
import { MECHANICAL_METAPHOR_LIBRARY } from '../utils/mechanicalMetaphors';
import { getRecentCardsHistory, clearRecentCardsHistory } from '../services/gemini';

export type ReferenceTab = 'protocol' | 'library' | 'novelty';

interface AlgorithmPrimerModalProps {
  isOpen: boolean;
  initialTab?: ReferenceTab;
  onClose: () => void;
}

const CATEGORY_LABELS: Record<string, string> = {
  turn_phase: 'Turn phase',
  card_type: 'Card type',
  movement_presence: 'Movement & presence',
  combat_conflict: 'Combat & conflict',
  transformation_change: 'Transformation & change',
  resource_exchange: 'Resource & exchange',
  social_political: 'Social & political',
  board_state: 'Board state',
};

export const AlgorithmPrimerModal: React.FC<AlgorithmPrimerModalProps> = ({
  isOpen,
  initialTab = 'protocol',
  onClose,
}) => {
  const [activeTab, setActiveTab] = useState<ReferenceTab>(initialTab);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [recentCards, setRecentCards] = useState<string[]>([]);

  useEffect(() => {
    if (isOpen) {
      setActiveTab(initialTab);
      setRecentCards(getRecentCardsHistory());
    }
  }, [isOpen, initialTab]);

  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  const handleClearHistory = () => {
    clearRecentCardsHistory();
    setRecentCards([]);
  };

  const filteredLibrary = useMemo(() => {
    const query = searchQuery.toLowerCase();
    return MECHANICAL_METAPHOR_LIBRARY.filter((item) => {
      const matchesSearch =
        item.term.toLowerCase().includes(query) ||
        item.psychologicalCounterpart.toLowerCase().includes(query) ||
        item.notes.toLowerCase().includes(query) ||
        item.representativeCards.some((c) => c.toLowerCase().includes(query));

      const matchesCategory =
        selectedCategory === 'all' || item.category === selectedCategory;

      return matchesSearch && matchesCategory;
    });
  }, [searchQuery, selectedCategory]);

  if (!isOpen) return null;

  return (
    <AnimatePresence>
      <div
        className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-[#0A0908]/90 backdrop-blur-sm overflow-y-auto"
        id="algorithm-primer-modal"
        onClick={onClose}
        role="dialog"
        aria-modal="true"
        aria-labelledby="reference-modal-title"
      >
        <motion.div
          initial={{ opacity: 0, y: 12, scale: 0.98 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 8, scale: 0.98 }}
          transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
          className="bg-[#181613] border border-[#2A2621] rounded-xl max-w-4xl w-full p-6 sm:p-8 shadow-2xl space-y-6 my-8 relative text-[#EFECE6] flex flex-col max-h-[88vh]"
          id="algorithm-primer-content"
          onClick={(e) => e.stopPropagation()}
        >
          {/* Header */}
          <div className="flex items-start justify-between gap-4 border-b border-[#2A2621] pb-5 shrink-0">
            <div className="space-y-1">
              <span className="text-xs text-[#C6A46C] font-medium block">
                Reference Index
              </span>
              <h2
                id="reference-modal-title"
                className="font-serif text-2xl sm:text-3xl font-medium text-[#EFECE6] leading-tight"
              >
                Method, Metaphors &amp; Card Pool
              </h2>
            </div>

            <button
              type="button"
              onClick={onClose}
              id="close-primer-modal-btn"
              className="min-h-[44px] min-w-[44px] rounded-md border border-[#2A2621] hover:border-[#3F3930] bg-[#11100E] text-[#B5AEA2] hover:text-[#EFECE6] transition-colors flex items-center justify-center shrink-0 cursor-pointer"
              aria-label="Close reference"
            >
              <X size={18} />
            </button>
          </div>

          {/* Underline Navigation Tabs */}
          <div
            className="flex items-center gap-6 border-b border-[#2A2621] shrink-0 overflow-x-auto"
            role="tablist"
            aria-label="Reference sections"
          >
            <button
              type="button"
              role="tab"
              aria-selected={activeTab === 'protocol'}
              onClick={() => setActiveTab('protocol')}
              className={`min-h-[42px] pb-3 text-xs font-medium border-b-2 -mb-px transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                activeTab === 'protocol'
                  ? 'border-[#C6A46C] text-[#EFECE6]'
                  : 'border-transparent text-[#847D72] hover:text-[#B5AEA2]'
              }`}
            >
              Method
            </button>

            <button
              type="button"
              role="tab"
              aria-selected={activeTab === 'library'}
              onClick={() => setActiveTab('library')}
              className={`min-h-[42px] pb-3 text-xs font-medium border-b-2 -mb-px transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                activeTab === 'library'
                  ? 'border-[#C6A46C] text-[#EFECE6]'
                  : 'border-transparent text-[#847D72] hover:text-[#B5AEA2]'
              }`}
            >
              <span>Metaphor Library</span>
              <span className="tabular-meta text-[#847D72] ml-1.5">
                ({MECHANICAL_METAPHOR_LIBRARY.length})
              </span>
            </button>

            <button
              type="button"
              role="tab"
              aria-selected={activeTab === 'novelty'}
              onClick={() => setActiveTab('novelty')}
              className={`min-h-[42px] pb-3 text-xs font-medium border-b-2 -mb-px transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                activeTab === 'novelty'
                  ? 'border-[#C6A46C] text-[#EFECE6]'
                  : 'border-transparent text-[#847D72] hover:text-[#B5AEA2]'
              }`}
            >
              <span>Card Pool</span>
              {recentCards.length > 0 && (
                <span className="tabular-meta text-[#C6A46C] ml-1.5">
                  ({recentCards.length})
                </span>
              )}
            </button>
          </div>

          {/* Tab 1: Method & Registers */}
          {activeTab === 'protocol' && (
            <div className="space-y-8 overflow-y-auto pr-1 flex-1">
              <div className="space-y-2 max-w-[65ch]">
                <p className="font-serif italic text-xl text-[#EFECE6] leading-snug">
                  Untap Step is a contemplative mirror, not an oracle or a therapist.
                </p>
                <p className="text-sm text-[#B5AEA2] leading-[1.75]">
                  It borrows the mythopoetic vocabulary of Magic: The Gathering—the five-color
                  wheel, game mechanics, flavor lore, and archetypal tension—to reflect back what
                  you are already carrying in suggestive, non-diagnostic language.
                </p>
              </div>

              <div className="space-y-4">
                <h3 className="text-xs font-medium text-[#C6A46C]">
                  The Four-Pillar Scry
                </h3>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-6 border-t border-[#2A2621] pt-5">
                  <div className="space-y-1.5">
                    <h4 className="text-sm font-medium text-[#EFECE6]">
                      <span className="tabular-meta text-xs text-[#847D72] mr-2">01</span>
                      Mana Color Philosophy
                    </h4>
                    <p className="text-xs text-[#B5AEA2] leading-relaxed">
                      Maps emotional texture across White (order, belonging, protection), Blue
                      (insight, foresight, curiosity), Black (self-preservation, boundaries,
                      agency), Red (catharsis, passion, authentic expression), and Green
                      (acceptance, patience, organic trust).
                    </p>
                  </div>

                  <div className="space-y-1.5">
                    <h4 className="text-sm font-medium text-[#EFECE6]">
                      <span className="tabular-meta text-xs text-[#847D72] mr-2">02</span>
                      Mechanical Metaphors
                    </h4>
                    <p className="text-xs text-[#B5AEA2] leading-relaxed">
                      Translates psychological situations into game rules: <em>Discard to Draw</em>{' '}
                      (cathartic release), <em>Phasing Out</em> (sacred boundaries), <em>Scrying</em>{' '}
                      (intuitive foresight), and <em>Tapping Out</em> (vulnerable openness).
                    </p>
                  </div>

                  <div className="space-y-1.5">
                    <h4 className="text-sm font-medium text-[#EFECE6]">
                      <span className="tabular-meta text-xs text-[#847D72] mr-2">03</span>
                      Poetic Flavor &amp; Lore
                    </h4>
                    <p className="text-xs text-[#B5AEA2] leading-relaxed">
                      Listens for narrative tone and worldbuilding resonance—identifying which
                      archetypal stories or planes echo the atmosphere of your reflection.
                    </p>
                  </div>

                  <div className="space-y-1.5">
                    <h4 className="text-sm font-medium text-[#EFECE6]">
                      <span className="tabular-meta text-xs text-[#847D72] mr-2">04</span>
                      Archetypal &amp; Shadow Dynamics
                    </h4>
                    <p className="text-xs text-[#B5AEA2] leading-relaxed">
                      Surfaces the pattern operating beneath awareness, the unrecognized strength
                      already present, and the growth edge where friction invites evolution.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Tab 2: Mechanical Metaphor Library */}
          {activeTab === 'library' && (
            <div className="space-y-5 overflow-y-auto pr-1 flex-1">
              <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
                <div className="relative flex-1">
                  <Search
                    size={15}
                    className="absolute left-3.5 top-1/2 -translate-y-1/2 text-[#847D72]"
                  />
                  <input
                    type="text"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="Search mechanics, counterparts, or cards..."
                    className="w-full min-h-[42px] bg-[#11100E] border border-[#2A2621] focus:border-[#C6A46C]/60 rounded-md pl-10 pr-4 py-2 text-xs text-[#EFECE6] placeholder-[#847D72] outline-none"
                  />
                </div>

                <select
                  value={selectedCategory}
                  onChange={(e) => setSelectedCategory(e.target.value)}
                  aria-label="Filter by category"
                  className="min-h-[42px] bg-[#11100E] border border-[#2A2621] focus:border-[#C6A46C]/60 text-[#EFECE6] text-xs rounded-md px-3.5 py-2 outline-none w-full sm:w-auto shrink-0 cursor-pointer"
                >
                  <option value="all">All categories</option>
                  <option value="turn_phase">Turn phases</option>
                  <option value="card_type">Card types</option>
                  <option value="movement_presence">Movement &amp; presence</option>
                  <option value="combat_conflict">Combat &amp; conflict</option>
                  <option value="transformation_change">Transformation &amp; change</option>
                  <option value="resource_exchange">Resource &amp; exchange</option>
                  <option value="social_political">Social &amp; political</option>
                  <option value="board_state">Board states</option>
                </select>
              </div>

              <div className="divide-y divide-[#2A2621] border-t border-[#2A2621]">
                {filteredLibrary.map((item, idx) => (
                  <div key={idx} className="py-4 space-y-1.5">
                    <div className="flex flex-wrap items-baseline justify-between gap-2">
                      <span className="text-sm font-medium text-[#EFECE6]">{item.term}</span>
                      <span className="text-xs text-[#847D72]">
                        {CATEGORY_LABELS[item.category] || item.category.replace('_', ' ')}
                      </span>
                    </div>

                    <p className="text-xs text-[#C6A46C] font-medium">
                      {item.psychologicalCounterpart}
                    </p>

                    <p className="text-xs text-[#B5AEA2] leading-relaxed">{item.notes}</p>

                    {item.representativeCards && item.representativeCards.length > 0 && (
                      <p className="text-xs text-[#847D72] pt-0.5">
                        Cards: {item.representativeCards.join(', ')}
                      </p>
                    )}
                  </div>
                ))}

                {filteredLibrary.length === 0 && (
                  <div className="text-center py-10 text-[#847D72] text-sm">
                    No mechanics match your filter.
                  </div>
                )}
              </div>
            </div>
          )}

          {/* Tab 3: Card Pool & Anti-Repetition */}
          {activeTab === 'novelty' && (
            <div className="space-y-6 overflow-y-auto pr-1 flex-1">
              <div className="space-y-2 max-w-[65ch]">
                <h3 className="font-serif text-xl font-medium text-[#EFECE6]">
                  Card Rotation &amp; Novelty
                </h3>
                <p className="text-sm text-[#B5AEA2] leading-[1.75]">
                  To keep reflections fresh rather than cycling through familiar staples, Untap
                  Step keeps a local rotation memory of recently drawn cards and asks each new
                  reading to explore deeper across Magic’s catalog of 25,000+ cards.
                </p>
              </div>

              <div className="border-t border-[#2A2621] pt-5 space-y-4">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div>
                    <h4 className="text-sm font-medium text-[#EFECE6]">
                      Currently rotated out
                    </h4>
                    <p className="text-xs text-[#847D72]">
                      <span className="tabular-meta">{recentCards.length}</span>{' '}
                      {recentCards.length === 1 ? 'card' : 'cards'} held aside from immediate
                      repeat draws
                    </p>
                  </div>

                  {recentCards.length > 0 && (
                    <button
                      type="button"
                      onClick={handleClearHistory}
                      className="min-h-[40px] inline-flex items-center gap-1.5 text-xs font-medium text-[#E6B8B0] hover:text-[#EFECE6] border border-[#5C312B] hover:border-[#C47B66] px-3.5 py-2 rounded-md transition-colors cursor-pointer"
                    >
                      <Trash2 size={13} />
                      <span>Clear Rotation Memory</span>
                    </button>
                  )}
                </div>

                {recentCards.length > 0 ? (
                  <ul className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-x-6 gap-y-2 border-t border-[#2A2621] pt-4 text-xs text-[#D8D3C9]">
                    {recentCards.map((cardName, idx) => (
                      <li key={idx} className="py-1 flex items-baseline gap-2.5 truncate">
                        <span className="tabular-meta text-[#847D72] text-[11px] shrink-0">
                          {String(idx + 1).padStart(2, '0')}
                        </span>
                        <span className="truncate">{cardName}</span>
                      </li>
                    ))}
                  </ul>
                ) : (
                  <p className="text-xs text-[#847D72] italic py-2">
                    No cards in rotation memory yet. Cards drawn in future readings will appear
                    here automatically.
                  </p>
                )}
              </div>
            </div>
          )}

          {/* Footer */}
          <div className="border-t border-[#2A2621] pt-4 flex items-center justify-between gap-4 shrink-0">
            <span className="text-xs text-[#847D72] hidden sm:inline">
              kwain.gg · Contemplative Mirror Reference
            </span>

            <button
              type="button"
              onClick={onClose}
              id="dismiss-primer-btn"
              className="min-h-[42px] px-5 py-2 rounded-md bg-[#C6A46C] hover:bg-[#D8B983] text-[#11100E] text-xs font-semibold tracking-wide transition-colors cursor-pointer ml-auto"
            >
              Close
            </button>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};


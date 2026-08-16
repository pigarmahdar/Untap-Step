import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { PsychicReading, MTGCard } from '../types';
import { 
  BookOpen, 
  Sparkles, 
  HelpCircle, 
  Compass, 
  Quote, 
  Cpu, 
  Layers, 
  RotateCcw, 
  ZoomIn, 
  Copy, 
  Check, 
  Download, 
  Share2, 
  Flame, 
  Droplet, 
  Trees, 
  Sun, 
  Skull 
} from 'lucide-react';
import { CardPreviewModal } from './CardPreviewModal';
import { calculateManaResonance } from '../utils/manaIdentity';

interface ReadingViewProps {
  reading: PsychicReading;
  cards: MTGCard[];
  onReset: () => void;
  onOpenPrimer: () => void;
}

export const ReadingView: React.FC<ReadingViewProps> = ({ reading, cards, onReset, onOpenPrimer }) => {
  const [activeTabByCard, setActiveTabByCard] = useState<Record<number, 'analysis' | 'mechanics' | 'lore'>>({
    0: 'analysis',
    1: 'analysis',
    2: 'analysis'
  });

  const [previewCard, setPreviewCard] = useState<{ card: MTGCard; roleLabel: string } | null>(null);
  const [copied, setCopied] = useState(false);

  const manaResonance = calculateManaResonance(cards);

  const handleTabChange = (cardIdx: number, tab: 'analysis' | 'mechanics' | 'lore') => {
    setActiveTabByCard((prev) => ({ ...prev, [cardIdx]: tab }));
  };

  const generateExportText = (): string => {
    let output = `# UNTAP STEP — Psychodynamic Card Oracle Reading\n\n`;
    
    if (reading.seekerJournal) {
      output += `## Inscribed Reflection\n> "${reading.seekerJournal}"\n\n`;
    }

    output += `## Dominant Mana Resonance: ${manaResonance.name} (${manaResonance.colorNames.join('/')})\n`;
    output += `*Psychological Dimension:* ${manaResonance.psychologicalTheme}\n\n`;

    output += `## Psychodynamic Analysis & Emotional Landscape\n${reading.summary}\n\n`;

    output += `## Recommended Archetypal Triad\n\n`;
    reading.archetypes.forEach((archetype, idx) => {
      const card = cards[idx];
      const role = archetype.role || (idx === 0 ? "The Root Anchor" : idx === 1 ? "The Active Catalyst" : "The Horizon");
      output += `### ${idx + 1}. [${role}] ${archetype.cardName} — ${archetype.title}\n`;
      if (archetype.colorPhilosophy) {
        output += `*Mana Philosophy:* ${archetype.colorPhilosophy}\n`;
      }
      output += `\n**Psychological Analysis:**\n${archetype.description}\n\n`;
      output += `**Mechanical Metaphor:**\n${archetype.mechanicalMetaphor}\n`;
      if (card?.oracle_text) {
        output += `*Oracle Rules:* "${card.oracle_text}"\n`;
      }
      output += `\n**Poetic Lore / Flavor:**\n> "${archetype.flavorQuote || card?.flavor_text || ''}"\n\n---\n\n`;
    });

    if (reading.reflectiveQuestions && reading.reflectiveQuestions.length > 0) {
      output += `## Reflective Inquiries for Personal Contemplation\n`;
      reading.reflectiveQuestions.forEach((q, idx) => {
        output += `${idx + 1}. ${q}\n`;
      });
      output += `\n`;
    }

    output += `Generated via Untap Step (4-Pillar Algorithmic Scry)`;
    return output;
  };

  const handleCopy = async () => {
    const text = generateExportText();
    try {
      if (navigator.clipboard && window.isSecureContext) {
        await navigator.clipboard.writeText(text);
      } else {
        // Fallback for older browsers / iframe security
        const textArea = document.createElement("textarea");
        textArea.value = text;
        textArea.style.position = "fixed";
        textArea.style.left = "-999999px";
        textArea.style.top = "-999999px";
        document.body.appendChild(textArea);
        textArea.focus();
        textArea.select();
        document.execCommand('copy');
        textArea.remove();
      }
      setCopied(true);
      setTimeout(() => setCopied(false), 2600);
    } catch (e) {
      console.error('Failed to copy reading:', e);
    }
  };

  const handleDownload = () => {
    const text = generateExportText();
    const blob = new Blob([text], { type: 'text/markdown;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `untap-step-reflection-${new Date().toISOString().slice(0, 10)}.md`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  const renderColorIcon = (color: string) => {
    switch (color) {
      case 'W':
        return <Sun size={13} className="text-amber-200" />;
      case 'U':
        return <Droplet size={13} className="text-sky-300" />;
      case 'B':
        return <Skull size={13} className="text-purple-300" />;
      case 'R':
        return <Flame size={13} className="text-rose-400" />;
      case 'G':
        return <Trees size={13} className="text-emerald-400" />;
      default:
        return <Compass size={13} className="text-slate-300" />;
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="max-w-4xl mx-auto space-y-10 sm:space-y-12 pb-24 px-1"
      id="reading-view"
    >
      {/* Section Header */}
      <section className="text-center space-y-3">
        <motion.div 
          initial={{ scale: 0.9, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ delay: 0.2 }}
          className="inline-block p-3.5 rounded-2xl bg-indigo-600/20 border border-indigo-500/30 text-indigo-400 mb-1 shadow-[0_0_20px_rgba(99,102,241,0.2)]"
        >
          <Sparkles size={24} strokeWidth={1.75} />
        </motion.div>
        <h2 className="text-2xl sm:text-4xl tracking-tight text-white font-extrabold uppercase">
          Archetypal Constellation
        </h2>
        
        <div className="flex flex-wrap items-center justify-center gap-2 sm:gap-3">
          <p className="text-[11px] sm:text-xs tracking-widest uppercase font-semibold text-slate-400">
            3 Cards Recommended by the 4-Pillar Algorithm
          </p>
          <button
            onClick={onOpenPrimer}
            id="view-methodology-btn"
            className="text-[10px] uppercase font-bold text-indigo-300 bg-[#0d1326] border border-[#1e293b] hover:border-indigo-500/50 hover:text-white px-3 py-1.5 rounded-full transition-all flex items-center gap-1.5 shadow-sm min-h-[36px] cursor-pointer"
          >
            <Layers size={11} className="text-indigo-400" />
            <span>Methodology</span>
          </button>
        </div>

        {/* Action Bar (Copy & Download) */}
        <div className="flex items-center justify-center gap-2 sm:gap-3 pt-2">
          <button
            type="button"
            onClick={handleCopy}
            id="copy-reading-btn"
            className={`min-h-[40px] px-4 py-2 rounded-xl text-xs font-bold transition-all flex items-center gap-2 border cursor-pointer ${
              copied
                ? 'bg-emerald-600 text-white border-emerald-500 shadow-[0_0_15px_rgba(16,185,129,0.4)]'
                : 'bg-[#0d1326] hover:bg-[#151c36] text-slate-200 hover:text-white border-[#1e293b] hover:border-indigo-500/40 shadow-sm'
            }`}
          >
            {copied ? (
              <>
                <Check size={14} className="text-white" />
                <span>Copied to Clipboard!</span>
              </>
            ) : (
              <>
                <Copy size={14} className="text-indigo-400" />
                <span>Copy Reading</span>
              </>
            )}
          </button>

          <button
            type="button"
            onClick={handleDownload}
            id="download-reading-btn"
            className="min-h-[40px] px-4 py-2 rounded-xl text-xs font-bold bg-[#0d1326] hover:bg-[#151c36] text-slate-200 hover:text-white border border-[#1e293b] hover:border-indigo-500/40 transition-all flex items-center gap-2 shadow-sm cursor-pointer"
            title="Download reading as Markdown note"
          >
            <Download size={14} className="text-indigo-400" />
            <span className="hidden sm:inline">Download Note</span>
            <span className="sm:hidden">Export</span>
          </button>
        </div>

        <div className="w-24 h-px bg-[#1e293b] mx-auto mt-2" />
      </section>

      {/* Seeker Journal Quote */}
      {reading.seekerJournal && (
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="bg-[#0d1326] border border-[#1e293b] rounded-[24px] p-5 sm:p-6 text-center max-w-2xl mx-auto relative shadow-xl shadow-indigo-950/20"
        >
          <Quote size={20} className="text-indigo-400/40 mx-auto mb-2" />
          <p className="text-sm font-normal text-slate-200 leading-relaxed font-sans">
            "{reading.seekerJournal}"
          </p>
          <span className="text-[10px] uppercase tracking-widest text-indigo-400 font-bold block mt-3">
            Your Inscribed Reflection
          </span>
        </motion.div>
      )}

      {/* Dominant Mana Identity Pill */}
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.35 }}
        className="max-w-2xl mx-auto p-4 sm:p-5 rounded-[22px] bg-gradient-to-r from-indigo-950/40 via-[#0d1326] to-indigo-950/40 border border-indigo-500/30 text-center space-y-1.5 shadow-lg shadow-indigo-950/30"
        id="dominant-mana-resonance"
      >
        <div className="flex items-center justify-center gap-2">
          <span className="text-[10px] uppercase font-bold tracking-[0.2em] text-indigo-400">
            Dominant Mana Resonance:
          </span>
          <div className="flex items-center gap-1.5">
            {manaResonance.colors.map((c) => (
              <span
                key={c}
                className="w-5 h-5 rounded-full bg-[#1e293b] border border-indigo-400/40 flex items-center justify-center shadow-xs"
                title={`${c} Mana`}
              >
                {renderColorIcon(c)}
              </span>
            ))}
            <span className="text-xs font-bold text-white ml-1">
              {manaResonance.name}
            </span>
          </div>
        </div>
        <p className="text-xs text-slate-300 font-sans leading-relaxed">
          {manaResonance.psychologicalTheme}
        </p>
      </motion.div>

      {/* Synthesis & Reflections */}
      <div className="flex flex-col lg:flex-row gap-6 sm:gap-8 items-stretch">
        <motion.div
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.4 }}
          className="flex-1 bg-[#0d1326] rounded-[28px] p-5 sm:p-8 shadow-2xl border border-[#1e293b] relative overflow-hidden"
        >
          <div className="absolute -top-4 -right-4 p-8 opacity-5 text-indigo-400">
             <BookOpen size={160} />
          </div>
          
          <div className="relative z-10 space-y-5">
            <div>
              <h3 className="text-lg sm:text-xl text-white mb-1 flex items-center font-bold">
                 <span className="w-2.5 h-2.5 bg-indigo-500 rounded-full mr-3 shadow-[0_0_8px_rgba(99,102,241,0.8)]"></span>
                 Emotional Environment & Psychodynamics
              </h3>
              <p className="text-xs text-slate-400 italic ml-5.5">An empathetic analysis of your internal landscape and emerging energies.</p>
            </div>
            <div className="space-y-4 text-sm sm:text-base leading-relaxed text-slate-300 font-sans">
              {reading.summary.split('\n\n').map((para, i) => (
                <p key={i}>{para}</p>
              ))}
            </div>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.6 }}
          className="lg:w-[360px] flex flex-col gap-4 sm:gap-5"
        >
          <div className="bg-gradient-to-br from-indigo-950/80 via-[#0d1326] to-[#070a14] text-white rounded-[28px] p-5 sm:p-7 border border-indigo-500/30 shadow-[0_0_25px_rgba(99,102,241,0.15)] flex-1">
            <div className="mb-4 sm:mb-5">
              <div className="flex items-center gap-2.5 mb-1 text-indigo-400">
                <HelpCircle size={20} />
                <h3 className="text-xs uppercase tracking-widest font-bold text-slate-100">Reflections</h3>
              </div>
              <p className="text-[10px] text-slate-400 italic ml-7">Questions to inspire further journaling and personal growth.</p>
            </div>
            <ul className="space-y-4 sm:space-y-5">
              {reading.reflectiveQuestions.map((q, i) => (
                <motion.li 
                  key={i}
                  initial={{ x: -10, opacity: 0 }}
                  animate={{ x: 0, opacity: 1 }}
                  transition={{ delay: 0.8 + (i * 0.1) }}
                  className="pb-3.5 border-b border-[#1e293b] last:border-0"
                >
                  <p className="text-xs sm:text-sm font-sans leading-relaxed text-indigo-100">"{q}"</p>
                </motion.li>
              ))}
            </ul>
          </div>
          
          <button 
             id="begin-another-journey-btn"
             onClick={onReset}
             className="w-full min-h-[48px] py-3.5 sm:py-4 bg-[#0f172a] hover:bg-[#1e293b] text-slate-200 hover:text-white rounded-2xl text-xs uppercase tracking-widest font-bold border border-[#1e293b] hover:border-indigo-500/40 transition-all shadow-lg flex items-center justify-center gap-2 hover:scale-[1.01] active:scale-[0.98] cursor-pointer"
          >
             <RotateCcw size={14} className="text-indigo-400" />
             <span>Reflect on Another Thought</span>
          </button>
        </motion.div>
      </div>

      {/* Triad Cards (Interactive Layout with Zoom Preview) */}
      <section className="space-y-4 pt-4">
        <div className="text-center space-y-1">
          <span className="text-[11px] uppercase tracking-[0.25em] font-bold text-indigo-400">
            Recommended Archetypal Triad
          </span>
          <p className="text-xs text-slate-400">
            Tap or click any card to inspect full-size art, rules, and flavor text
          </p>
        </div>

        <div className="grid grid-cols-3 gap-2.5 sm:gap-6 max-w-3xl mx-auto items-start">
          {cards.map((card, i) => {
            const archetypeInfo = reading.archetypes[i];
            const roleLabel = card.role || archetypeInfo?.role || (i === 0 ? "The Root Anchor" : i === 1 ? "The Active Catalyst" : "The Horizon");
            
            return (
              <motion.div
                key={card.id || i}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.8 + (i * 0.15) }}
                className="flex flex-col items-center gap-2 sm:gap-2.5 w-full"
              >
                <button
                  type="button"
                  onClick={() => setPreviewCard({ card, roleLabel })}
                  className="w-full max-w-[190px] shadow-[0_15px_30px_-8px_rgba(0,0,0,0.7)] rounded-xl sm:rounded-2xl overflow-hidden border border-[#1e293b] hover:border-indigo-500 hover:shadow-[0_0_30px_rgba(99,102,241,0.35)] transform hover:scale-105 active:scale-95 transition-all duration-300 bg-[#0d1326] relative group cursor-pointer text-left focus:outline-none focus:ring-2 focus:ring-indigo-500"
                  id={`card-image-btn-${i}`}
                  aria-label={`Preview larger image of ${card.name}`}
                >
                  {card.image_uris?.normal ? (
                    <img 
                      src={card.image_uris.normal} 
                      alt={card.name} 
                      className="w-full h-auto object-cover transition-transform duration-500 group-hover:scale-105" 
                      referrerPolicy="no-referrer" 
                    />
                  ) : (
                    <div className="aspect-[3/4] flex flex-col items-center justify-center p-2 sm:p-3 text-center bg-[#0d1326]">
                      <Compass size={24} className="text-indigo-400 mb-1" />
                      <span className="font-bold text-xs text-white line-clamp-2">{card.name}</span>
                    </div>
                  )}

                  {/* Hover & Touch Hint */}
                  <div className="absolute inset-0 bg-indigo-950/60 opacity-0 group-hover:opacity-100 transition-opacity flex flex-col items-center justify-center gap-1 p-2 text-white text-center backdrop-blur-[2px]">
                    <div className="p-2 rounded-full bg-indigo-600/90 text-white shadow-lg">
                      <ZoomIn size={16} />
                    </div>
                    <span className="text-[9px] sm:text-[10px] font-bold uppercase tracking-wider">Inspect</span>
                  </div>
                </button>

                <div className="text-center space-y-1 w-full px-0.5">
                  <span className="inline-block px-2 sm:px-3 py-0.5 sm:py-1 bg-indigo-600/30 border border-indigo-500/40 text-indigo-300 text-[7.5px] sm:text-[9px] uppercase font-bold tracking-wider sm:tracking-widest rounded-full shadow-sm truncate max-w-full">
                    {roleLabel}
                  </span>
                  <p className="font-bold text-[11px] sm:text-sm text-slate-100 truncate w-full font-sans">
                    {card.name}
                  </p>
                </div>
              </motion.div>
            );
          })}
        </div>
      </section>

      {/* Archetypes Detailed 4-Pillar Breakdown */}
      <section className="grid grid-cols-1 md:grid-cols-3 gap-5 sm:gap-6 pt-2">
        {reading.archetypes.map((archetype, i) => {
          const card = cards[i];
          const activeTab = activeTabByCard[i] || 'analysis';
          const roleLabel = archetype.role || (i === 0 ? "The Root Anchor" : i === 1 ? "The Active Catalyst" : "The Horizon");

          return (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1.1 + (i * 0.1) }}
              className="bg-[#0d1326] rounded-[24px] p-5 sm:p-6 shadow-2xl border border-[#1e293b] flex flex-col justify-between space-y-4 hover:border-indigo-500/30 transition-colors"
              id={`archetype-card-breakdown-${i}`}
            >
              <div className="space-y-3.5">
                {/* Card Triad Header */}
                <div className="flex items-center justify-between gap-2 border-b border-[#1e293b] pb-2.5">
                  <span className="text-[10px] uppercase font-bold tracking-widest text-indigo-400">
                    {archetype.role}
                  </span>
                  <button
                    type="button"
                    onClick={() => card && setPreviewCard({ card, roleLabel })}
                    className="text-[11px] font-bold text-slate-200 hover:text-indigo-400 font-sans truncate max-w-[130px] flex items-center gap-1 transition-colors min-h-[32px] cursor-pointer"
                  >
                    <span>{archetype.cardName}</span>
                    <ZoomIn size={11} className="shrink-0 text-slate-400" />
                  </button>
                </div>

                {/* Concept Title */}
                <div>
                  <h4 className="font-bold text-base text-white leading-tight uppercase tracking-tight font-sans">
                    {archetype.title}
                  </h4>
                  {archetype.colorPhilosophy && (
                    <span className="text-[10px] font-medium text-indigo-300/80 mt-1 block">
                      {archetype.colorPhilosophy}
                    </span>
                  )}
                </div>

                {/* Pillar Navigation Tabs */}
                <div className="flex items-center gap-1 p-1 bg-[#070a14] rounded-xl border border-[#1e293b] text-[10px] font-bold">
                  <button
                    type="button"
                    onClick={() => handleTabChange(i, 'analysis')}
                    className={`flex-1 py-2 px-1.5 rounded-lg transition-all text-center min-h-[36px] flex items-center justify-center cursor-pointer ${
                      activeTab === 'analysis'
                        ? 'bg-indigo-600 text-white shadow-[0_0_12px_rgba(99,102,241,0.4)]'
                        : 'text-slate-400 hover:text-slate-200'
                    }`}
                  >
                    Analysis
                  </button>
                  <button
                    type="button"
                    onClick={() => handleTabChange(i, 'mechanics')}
                    className={`flex-1 py-2 px-1.5 rounded-lg transition-all text-center min-h-[36px] flex items-center justify-center cursor-pointer ${
                      activeTab === 'mechanics'
                        ? 'bg-indigo-600 text-white shadow-[0_0_12px_rgba(99,102,241,0.4)]'
                        : 'text-slate-400 hover:text-slate-200'
                    }`}
                  >
                    Mechanic
                  </button>
                  <button
                    type="button"
                    onClick={() => handleTabChange(i, 'lore')}
                    className={`flex-1 py-2 px-1.5 rounded-lg transition-all text-center min-h-[36px] flex items-center justify-center cursor-pointer ${
                      activeTab === 'lore'
                        ? 'bg-indigo-600 text-white shadow-[0_0_12px_rgba(99,102,241,0.4)]'
                        : 'text-slate-400 hover:text-slate-200'
                    }`}
                  >
                    Lore
                  </button>
                </div>

                {/* Tab Content */}
                <div className="min-h-[140px] text-xs text-slate-300 leading-relaxed pt-1">
                  {activeTab === 'analysis' && (
                    <p className="font-sans leading-relaxed">
                      {archetype.description}
                    </p>
                  )}

                  {activeTab === 'mechanics' && (
                    <div className="space-y-2 bg-[#070a14]/70 p-3.5 rounded-xl border border-[#1e293b]">
                      <div className="flex items-center gap-1.5 text-indigo-400 font-bold text-[10px] uppercase">
                        <Cpu size={12} />
                        <span>Mechanical Metaphor</span>
                      </div>
                      <p className="font-sans text-indigo-200/90 leading-relaxed">
                        {archetype.mechanicalMetaphor}
                      </p>
                      {card?.oracle_text && (
                        <div className="pt-2 border-t border-[#1e293b] text-[10px] text-slate-400 font-mono leading-normal">
                          <span className="font-semibold block text-indigo-400/80 mb-0.5">Oracle Text:</span>
                          "{card.oracle_text}"
                        </div>
                      )}
                    </div>
                  )}

                  {activeTab === 'lore' && (
                    <div className="space-y-2 bg-[#070a14]/70 p-3.5 rounded-xl border border-[#1e293b]">
                      <div className="flex items-center gap-1.5 text-indigo-400 font-bold text-[10px] uppercase">
                        <Quote size={12} />
                        <span>Poetic Lore & Quote</span>
                      </div>
                      <p className="font-sans italic text-xs text-indigo-200 leading-relaxed">
                        "{archetype.flavorQuote || card?.flavor_text || "The multiverse echoes with unseen threads of intention."}"
                      </p>
                    </div>
                  )}
                </div>
              </div>
            </motion.div>
          );
        })}
      </section>

      {/* Card High-Res Image Preview Modal */}
      <CardPreviewModal
        card={previewCard?.card || null}
        roleLabel={previewCard?.roleLabel}
        onClose={() => setPreviewCard(null)}
      />
    </motion.div>
  );
};




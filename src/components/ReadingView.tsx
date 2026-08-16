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
  Flame, 
  Droplet, 
  Trees, 
  Sun, 
  Skull,
  Radio,
  Eye,
  Shield,
  ArrowRight,
  Split,
  RefreshCw
} from 'lucide-react';
import { CardPreviewModal } from './CardPreviewModal';
import { calculateManaResonance } from '../utils/manaIdentity';

interface ReadingViewProps {
  reading: PsychicReading;
  cards: MTGCard[];
  onReset: () => void;
  onOpenPrimer: () => void;
  onReroll?: () => void;
  loadingReroll?: boolean;
}

export const ReadingView: React.FC<ReadingViewProps> = ({ 
  reading, 
  cards, 
  onReset, 
  onOpenPrimer,
  onReroll,
  loadingReroll = false
}) => {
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
    const rootName = reading.archetypes[0]?.cardName || 'Root Anchor';
    const catalystName = reading.archetypes[1]?.cardName || 'Catalyst';
    const horizonName = reading.archetypes[2]?.cardName || 'Horizon';

    let output = `┌─────────────────────────────────────────────┐\n`;
    output += `│         Archetypal Constellation             │\n`;
    output += `│                                               │\n`;
    output += `│  [Root Anchor]     [Catalyst]     [Horizon]  │\n`;
    output += `│  ${rootName.padEnd(16)}  ${catalystName.padEnd(14)}  ${horizonName.padEnd(10)} │\n`;
    output += `│                                               │\n`;
    output += `│  Dominant Mana Resonance: ${(manaResonance.colorNames.join('/') || 'Colorless').padEnd(18)} │\n`;
    output += `└─────────────────────────────────────────────┘\n\n`;

    if (reading.seekerJournal) {
      output += `## Inscribed Reflection\n> "${reading.seekerJournal}"\n\n`;
    }

    output += `## 1. Dominant Mana Resonance\n**${manaResonance.name}** (${manaResonance.colorNames.join('/')})\n`;
    output += `*Psychological Dimension:* ${manaResonance.psychologicalTheme}\n\n`;

    output += `## 2. Contemplative Analysis & Emotional Landscape\n${reading.summary}\n\n`;

    output += `## 3. Recommended Archetypal Triad\n\n`;
    reading.archetypes.forEach((archetype, idx) => {
      const card = cards[idx];
      const role = archetype.role || (idx === 0 ? "The Root Anchor" : idx === 1 ? "The Catalyst" : "The Horizon");
      output += `### [${role}] ${archetype.cardName}${archetype.setName ? ` (${archetype.setName})` : ''} — ${archetype.title}\n`;
      if (archetype.colorPhilosophy) {
        output += `*Mana Philosophy:* ${archetype.colorPhilosophy}\n`;
      }
      if (archetype.oracleTextBrief || card?.oracle_text) {
        output += `*Oracle Text:* "${archetype.oracleTextBrief || card?.oracle_text}"\n`;
      }
      output += `\n**Why it resonates:**\n${archetype.description}\n\n`;
      output += `**Mechanical Metaphor:**\n${archetype.mechanicalMetaphor}\n`;
      if (archetype.flavorQuote || card?.flavor_text) {
        output += `\n**Poetic Lore / Flavor:**\n> "${archetype.flavorQuote || card?.flavor_text}"\n`;
      }
      if (archetype.pillarsEmergence && archetype.pillarsEmergence.length > 0) {
        output += `*Emerges from:* ${archetype.pillarsEmergence.join(', ')}\n`;
      }
      output += `\n---\n\n`;
    });

    if (reading.fssResonance) {
      output += `## 4. FSS Resonance (Relational Registers)\n\n`;
      output += `**Dominant Register:** ${reading.fssResonance.dominantRegister}\n\n`;
      if (reading.fssResonance.registerTension) {
        output += `**Register Tension:** ${reading.fssResonance.registerTension}\n\n`;
      }
      if (reading.fssResonance.emergingRegister) {
        output += `**Emerging Register:** ${reading.fssResonance.emergingRegister}\n\n`;
      }
      if (reading.fssResonance.detailedAnalysis) {
        output += `**Register Reading:**\n${reading.fssResonance.detailedAnalysis}\n\n`;
      }
      output += `**A Question to Sit With:**\n> "${reading.fssResonance.questionToSitWith}"\n\n`;
    }

    if (reading.fourPillarScry) {
      const scry = reading.fourPillarScry;
      output += `## 5. Four-Pillar Scry Deep Dive\n\n`;
      if (scry.manaPhilosophy) {
        output += `### Mana Color Philosophy\n- Dominant: ${scry.manaPhilosophy.dominant}\n`;
        if (scry.manaPhilosophy.secondary) output += `- Secondary: ${scry.manaPhilosophy.secondary}\n`;
        output += `- Note: ${scry.manaPhilosophy.explanation}\n\n`;
      }
      if (scry.mechanicalMetaphors && scry.mechanicalMetaphors.length > 0) {
        output += `### Mechanical Metaphors\n`;
        scry.mechanicalMetaphors.forEach((m) => {
          output += `- **${m.mechanic} → ${m.counterpart}:** ${m.reflectionMapping}\n`;
        });
        output += `\n`;
      }
      if (scry.archetypalShadow) {
        output += `### Archetypal & Shadow Dynamics\n`;
        output += `- **Unconscious Pattern:** ${scry.archetypalShadow.unconsciousPattern}\n`;
        output += `- **Hidden Strength:** ${scry.archetypalShadow.hiddenStrength}\n`;
        output += `- **Growth Edge:** ${scry.archetypalShadow.growthEdge}\n\n`;
      }
    }

    if (reading.reflectiveQuestions && reading.reflectiveQuestions.length > 0) {
      output += `## 6. Reflective Inquiries for Contemplation\n`;
      reading.reflectiveQuestions.forEach((q, idx) => {
        output += `${idx + 1}. ${q}\n`;
      });
      output += `\n`;
    }

    output += `Generated via Untap Step (Contemplative Mirror & 4-Pillar Scry)`;
    return output;
  };

  const handleCopy = async () => {
    const text = generateExportText();
    try {
      if (navigator.clipboard && window.isSecureContext) {
        await navigator.clipboard.writeText(text);
      } else {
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
      {/* Section Header & Constellation Box */}
      <section className="space-y-4">
        <div className="text-center space-y-3">
          <motion.div 
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ delay: 0.2 }}
            className="inline-block p-3.5 rounded-2xl bg-indigo-600/20 border border-indigo-500/30 text-indigo-400 mb-1 shadow-[0_0_20px_rgba(99,102,241,0.2)]"
          >
            <Sparkles size={24} strokeWidth={1.75} />
          </motion.div>
          
          <h2 className="text-2xl sm:text-4xl tracking-tight text-white font-extrabold uppercase font-sans">
            Archetypal Constellation
          </h2>
          
          <div className="flex flex-wrap items-center justify-center gap-2 sm:gap-3">
            <p className="text-[11px] sm:text-xs tracking-widest uppercase font-semibold text-slate-400">
              Four-Pillar Scry & Relational Registers
            </p>
            <button
              onClick={onOpenPrimer}
              id="view-methodology-btn"
              className="text-[10px] uppercase font-bold text-indigo-300 bg-[#0d1326] border border-[#1e293b] hover:border-indigo-500/50 hover:text-white px-3 py-1.5 rounded-full transition-all flex items-center gap-1.5 shadow-sm min-h-[36px] cursor-pointer"
            >
              <Layers size={11} className="text-indigo-400" />
              <span>Scry Methodology</span>
            </button>
          </div>

          {/* Action Bar (Reroll, Copy & Download) */}
          <div className="flex flex-wrap items-center justify-center gap-2 sm:gap-3 pt-2">
            {onReroll && (
              <button
                type="button"
                onClick={onReroll}
                disabled={loadingReroll}
                id="reroll-cards-btn"
                className="min-h-[40px] px-4 py-2 rounded-xl text-xs font-bold bg-indigo-600/20 hover:bg-indigo-600/40 text-indigo-200 hover:text-white border border-indigo-500/40 hover:border-indigo-500 transition-all flex items-center gap-2 shadow-sm cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed"
                title="Rotate out current cards and discover an alternate triad for this reflection"
              >
                <RefreshCw size={14} className={`text-indigo-400 ${loadingReroll ? 'animate-spin' : ''}`} />
                <span>{loadingReroll ? 'Rotating Multiverse...' : 'Explore Alternate Cards'}</span>
              </button>
            )}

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
                  <span>Copied Constellation!</span>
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
        </div>

        {/* ASCII-Inspired Constellation Frame Box */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.25 }}
          className="max-w-2xl mx-auto p-5 sm:p-6 rounded-[24px] bg-[#070a14] border border-indigo-500/40 shadow-2xl relative overflow-hidden text-center space-y-4"
        >
          <div className="space-y-1">
            <span className="text-[10px] uppercase tracking-[0.3em] font-extrabold text-indigo-400 block">
              Archetypal Constellation
            </span>
            <div className="flex items-center justify-center gap-2 sm:gap-6 pt-2 font-mono text-xs sm:text-sm text-slate-200 font-bold">
              <span className="text-indigo-300">[Root Anchor]</span>
              <span className="text-slate-600">•</span>
              <span className="text-indigo-300">[Catalyst]</span>
              <span className="text-slate-600">•</span>
              <span className="text-indigo-300">[Horizon]</span>
            </div>
            <div className="grid grid-cols-3 gap-2 pt-1 text-[11px] sm:text-xs text-slate-400 font-sans">
              <span className="truncate">{reading.archetypes[0]?.cardName || "Anchor"}</span>
              <span className="truncate">{reading.archetypes[1]?.cardName || "Catalyst"}</span>
              <span className="truncate">{reading.archetypes[2]?.cardName || "Horizon"}</span>
            </div>
          </div>

          <div className="pt-3 border-t border-[#1e293b] flex flex-wrap items-center justify-between gap-2 text-xs">
            <div className="flex items-center gap-2">
              <span className="text-[10px] uppercase font-bold tracking-wider text-slate-400">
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
                <span className="text-xs font-bold text-white">
                  {manaResonance.name} ({manaResonance.colorNames.join('/')})
                </span>
              </div>
            </div>

            <div className="inline-flex items-center gap-1 text-[10px] text-emerald-400 bg-emerald-950/40 border border-emerald-500/30 px-2 py-0.5 rounded-full">
              <RefreshCw size={10} />
              <span>Anti-Repetition Active</span>
            </div>
          </div>
        </motion.div>
      </section>

      {/* Seeker Journal Reflection Quote */}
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
            Inscribed Journal Reflection
          </span>
        </motion.div>
      )}

      {/* Synthesis & Reflective Prompts */}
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
                 Contemplative Synthesis & Emotional Mirror
              </h3>
              <p className="text-xs text-slate-400 italic ml-5.5">A reflective synthesis holding up the mirror to what you are already carrying.</p>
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
                <h3 className="text-xs uppercase tracking-widest font-bold text-slate-100">Inquiries to Sit With</h3>
              </div>
              <p className="text-[10px] text-slate-400 italic ml-7">Open-ended questions to carry through your day.</p>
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

      {/* Triad Cards (Interactive Zoom & High-Res Inspection) */}
      <section className="space-y-4 pt-2">
        <div className="text-center space-y-1">
          <span className="text-[11px] uppercase tracking-[0.25em] font-bold text-indigo-400">
            The Triad
          </span>
          <p className="text-xs text-slate-400">
            Root Anchor • Catalyst • Horizon — Tap any card to inspect full art and Oracle text
          </p>
        </div>

        <div className="grid grid-cols-3 gap-2.5 sm:gap-6 max-w-3xl mx-auto items-start">
          {cards.map((card, i) => {
            const archetypeInfo = reading.archetypes[i];
            const roleLabel = card.role || archetypeInfo?.role || (i === 0 ? "The Root Anchor" : i === 1 ? "The Catalyst" : "The Horizon");
            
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

      {/* Triad Breakdown Cards (Analysis, Mechanics, Lore) */}
      <section className="grid grid-cols-1 md:grid-cols-3 gap-5 sm:gap-6 pt-2">
        {reading.archetypes.map((archetype, i) => {
          const card = cards[i];
          const activeTab = activeTabByCard[i] || 'analysis';
          const roleLabel = archetype.role || (i === 0 ? "The Root Anchor" : i === 1 ? "The Catalyst" : "The Horizon");

          return (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1.0 + (i * 0.1) }}
              className="bg-[#0d1326] rounded-[24px] p-5 sm:p-6 shadow-2xl border border-[#1e293b] flex flex-col justify-between space-y-4 hover:border-indigo-500/30 transition-colors"
              id={`archetype-card-breakdown-${i}`}
            >
              <div className="space-y-3.5">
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

                <div>
                  <h4 className="font-bold text-base text-white leading-tight uppercase tracking-tight font-sans">
                    {archetype.title}
                  </h4>
                  {archetype.colorPhilosophy && (
                    <span className="text-[10px] font-medium text-indigo-300/80 mt-1 block">
                      {archetype.colorPhilosophy}
                    </span>
                  )}
                  {archetype.setName && (
                    <span className="text-[9px] uppercase tracking-wider text-slate-500 font-semibold mt-0.5 block">
                      Set: {archetype.setName}
                    </span>
                  )}
                </div>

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
                    Resonance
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
                    Mechanics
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

                <div className="min-h-[140px] text-xs text-slate-300 leading-relaxed pt-1">
                  {activeTab === 'analysis' && (
                    <div className="space-y-2">
                      <p className="font-sans leading-relaxed">
                        {archetype.description}
                      </p>
                      {archetype.pillarsEmergence && archetype.pillarsEmergence.length > 0 && (
                        <div className="pt-2 border-t border-[#1e293b]/60 flex flex-wrap gap-1 items-center">
                          <span className="text-[9px] text-slate-500 font-semibold uppercase">Pillars:</span>
                          {archetype.pillarsEmergence.map((p, pIdx) => (
                            <span key={pIdx} className="text-[9px] px-2 py-0.5 bg-[#070a14] rounded-md border border-[#1e293b] text-indigo-300">
                              {p}
                            </span>
                          ))}
                        </div>
                      )}
                    </div>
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
                      {(archetype.oracleTextBrief || card?.oracle_text) && (
                        <div className="pt-2 border-t border-[#1e293b] text-[10px] text-slate-400 font-mono leading-normal">
                          <span className="font-semibold block text-indigo-400/80 mb-0.5">Oracle Rules:</span>
                          "{archetype.oracleTextBrief || card?.oracle_text}"
                        </div>
                      )}
                    </div>
                  )}

                  {activeTab === 'lore' && (
                    <div className="space-y-2 bg-[#070a14]/70 p-3.5 rounded-xl border border-[#1e293b]">
                      <div className="flex items-center gap-1.5 text-indigo-400 font-bold text-[10px] uppercase">
                        <Quote size={12} />
                        <span>Poetic Flavor & Lore</span>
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

      {/* STEP 3: FSS RESONANCE SECTION (Flows naturally below the triad) */}
      {reading.fssResonance && (
        <motion.section
          initial={{ opacity: 0, y: 25 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.2 }}
          className="bg-gradient-to-br from-[#0c142c] via-[#090d1c] to-[#060914] rounded-[28px] p-6 sm:p-9 border border-indigo-500/40 shadow-2xl space-y-6 relative overflow-hidden"
          id="fss-resonance-section"
        >
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-[#1e293b] pb-5">
            <div className="space-y-1">
              <div className="flex items-center gap-2 text-indigo-400">
                <Radio size={18} className="animate-pulse" />
                <span className="text-xs uppercase tracking-[0.2em] font-extrabold">Relational Register Reading</span>
              </div>
              <h3 className="text-xl sm:text-2xl font-bold text-white tracking-tight">
                FSS Resonance: Fountain • Spotlight • Shadow
              </h3>
              <p className="text-xs text-slate-400 italic">
                How the constellation reflects your shifting posture in social and relational space.
              </p>
            </div>

            <div className="flex flex-wrap gap-1.5 shrink-0">
              <span className="text-[10px] px-3 py-1 bg-emerald-950/60 border border-emerald-500/30 text-emerald-300 rounded-full font-bold">
                Fountain
              </span>
              <span className="text-[10px] px-3 py-1 bg-amber-950/60 border border-amber-500/30 text-amber-300 rounded-full font-bold">
                Spotlight
              </span>
              <span className="text-[10px] px-3 py-1 bg-purple-950/60 border border-purple-500/30 text-purple-300 rounded-full font-bold">
                Shadow
              </span>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {/* Dominant Register */}
            <div className="p-4 sm:p-5 rounded-2xl bg-[#070a14]/80 border border-[#1e293b] space-y-2">
              <span className="text-[10px] uppercase font-bold tracking-wider text-indigo-400 flex items-center gap-1.5">
                <Eye size={13} /> Dominant Register
              </span>
              <h4 className="font-bold text-sm sm:text-base text-white">
                {reading.fssResonance.dominantRegister}
              </h4>
              <p className="text-xs text-slate-400 leading-relaxed">
                The primary relational frequency echoing through the constellation's active energies.
              </p>
            </div>

            {/* Register Tension */}
            {reading.fssResonance.registerTension && (
              <div className="p-4 sm:p-5 rounded-2xl bg-[#070a14]/80 border border-[#1e293b] space-y-2">
                <span className="text-[10px] uppercase font-bold tracking-wider text-rose-400 flex items-center gap-1.5">
                  <Split size={13} /> Register Tension
                </span>
                <p className="text-xs sm:text-sm font-medium text-slate-200 leading-relaxed">
                  {reading.fssResonance.registerTension}
                </p>
              </div>
            )}

            {/* Emerging Register */}
            {reading.fssResonance.emergingRegister && (
              <div className="p-4 sm:p-5 rounded-2xl bg-[#070a14]/80 border border-[#1e293b] space-y-2">
                <span className="text-[10px] uppercase font-bold tracking-wider text-emerald-400 flex items-center gap-1.5">
                  <ArrowRight size={13} /> Emerging Direction
                </span>
                <h4 className="font-bold text-sm sm:text-base text-white">
                  {reading.fssResonance.emergingRegister}
                </h4>
                <p className="text-xs text-slate-400 leading-relaxed">
                  The direction of travel indicated as the Horizon energy integrates into your life.
                </p>
              </div>
            )}
          </div>

          {/* Detailed Analysis if present */}
          {reading.fssResonance.detailedAnalysis && (
            <div className="p-5 rounded-2xl bg-[#070a14]/60 border border-[#1e293b] text-xs sm:text-sm text-slate-300 leading-relaxed font-sans">
              <p>{reading.fssResonance.detailedAnalysis}</p>
            </div>
          )}

          {/* Open-Ended Question to Sit With Callout */}
          <div className="p-5 sm:p-6 rounded-2xl bg-indigo-950/40 border border-indigo-500/40 space-y-2 text-center">
            <span className="text-[10px] uppercase tracking-[0.2em] font-extrabold text-indigo-300 block">
              A Question to Sit With
            </span>
            <p className="text-sm sm:text-base font-semibold text-white italic font-sans max-w-xl mx-auto">
              "{reading.fssResonance.questionToSitWith}"
            </p>
          </div>
        </motion.section>
      )}

      {/* Four-Pillar Scry Deep Dive (Accordions/Cards) */}
      {reading.fourPillarScry && (
        <motion.section
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.3 }}
          className="bg-[#0d1326] rounded-[28px] p-6 sm:p-8 border border-[#1e293b] space-y-6"
        >
          <div className="border-b border-[#1e293b] pb-4">
            <h3 className="text-lg sm:text-xl font-bold text-white flex items-center gap-2">
              <Layers size={18} className="text-indigo-400" />
              <span>Four-Pillar Scry Dimensions</span>
            </h3>
            <p className="text-xs text-slate-400 italic mt-1">
              The four foundational pillars underpinning your archetypal card selection.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {/* Mana Philosophy */}
            {reading.fourPillarScry.manaPhilosophy && (
              <div className="p-4 sm:p-5 rounded-2xl bg-[#070a14]/60 border border-[#1e293b] space-y-2">
                <span className="text-[10px] uppercase font-bold tracking-wider text-indigo-400 block">
                  1. Mana Color Philosophy (WUBRG)
                </span>
                <div className="flex items-center gap-2 text-xs font-bold text-white">
                  <span>Dominant: {reading.fourPillarScry.manaPhilosophy.dominant}</span>
                  {reading.fourPillarScry.manaPhilosophy.secondary && (
                    <span className="text-slate-400 font-normal">| Secondary: {reading.fourPillarScry.manaPhilosophy.secondary}</span>
                  )}
                </div>
                <p className="text-xs text-slate-300 leading-relaxed">
                  {reading.fourPillarScry.manaPhilosophy.explanation}
                </p>
              </div>
            )}

            {/* Poetic Lore */}
            {reading.fourPillarScry.poeticFlavorLore && (
              <div className="p-4 sm:p-5 rounded-2xl bg-[#070a14]/60 border border-[#1e293b] space-y-2">
                <span className="text-[10px] uppercase font-bold tracking-wider text-indigo-400 block">
                  2. Poetic Flavor & Lore Resonance
                </span>
                <p className="text-xs text-slate-300 leading-relaxed italic">
                  "{reading.fourPillarScry.poeticFlavorLore}"
                </p>
              </div>
            )}

            {/* Mechanical Metaphors */}
            {reading.fourPillarScry.mechanicalMetaphors && reading.fourPillarScry.mechanicalMetaphors.length > 0 && (
              <div className="p-4 sm:p-5 rounded-2xl bg-[#070a14]/60 border border-[#1e293b] space-y-2 md:col-span-2">
                <div className="flex items-center justify-between">
                  <span className="text-[10px] uppercase font-bold tracking-wider text-indigo-400 block">
                    3. Mechanical Metaphors (kwain.gg Library)
                  </span>
                  <button
                    onClick={onOpenPrimer}
                    className="text-[10px] text-indigo-400 hover:text-indigo-300 underline font-medium cursor-pointer"
                  >
                    Browse Library
                  </button>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 pt-1">
                  {reading.fourPillarScry.mechanicalMetaphors.map((m, mIdx) => (
                    <div key={mIdx} className="p-3.5 rounded-xl bg-[#070a14] border border-[#1e293b] space-y-1.5 text-xs hover:border-indigo-500/40 transition-colors">
                      <div className="flex items-center justify-between gap-1">
                        <span className="font-bold text-indigo-300">{m.mechanic}</span>
                        {m.fssLean && (
                          <span className="text-[9px] px-1.5 py-0.5 rounded bg-indigo-950 text-indigo-300 border border-indigo-500/30 font-semibold">
                            FSS: {m.fssLean}
                          </span>
                        )}
                      </div>
                      <span className="text-slate-200 font-medium text-[11px] block">↳ {m.counterpart}</span>
                      <p className="text-slate-400 text-[11px] leading-relaxed">{m.reflectionMapping}</p>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Archetypal & Shadow */}
            {reading.fourPillarScry.archetypalShadow && (
              <div className="p-4 sm:p-5 rounded-2xl bg-[#070a14]/60 border border-[#1e293b] space-y-2.5 md:col-span-2">
                <span className="text-[10px] uppercase font-bold tracking-wider text-indigo-400 block">
                  4. Archetypal & Shadow Dynamics
                </span>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs">
                  <div className="p-3 bg-[#070a14] rounded-xl border border-[#1e293b] space-y-1">
                    <span className="text-[10px] font-bold text-purple-400 uppercase tracking-wider block">Unconscious Pattern</span>
                    <p className="text-slate-300">{reading.fourPillarScry.archetypalShadow.unconsciousPattern}</p>
                  </div>
                  <div className="p-3 bg-[#070a14] rounded-xl border border-[#1e293b] space-y-1">
                    <span className="text-[10px] font-bold text-emerald-400 uppercase tracking-wider block">Hidden Strength</span>
                    <p className="text-slate-300">{reading.fourPillarScry.archetypalShadow.hiddenStrength}</p>
                  </div>
                  <div className="p-3 bg-[#070a14] rounded-xl border border-[#1e293b] space-y-1">
                    <span className="text-[10px] font-bold text-amber-400 uppercase tracking-wider block">Growth Edge</span>
                    <p className="text-slate-300">{reading.fourPillarScry.archetypalShadow.growthEdge}</p>
                  </div>
                </div>
              </div>
            )}
          </div>
        </motion.section>
      )}

      {/* Card High-Res Image Preview Modal */}
      <CardPreviewModal
        card={previewCard?.card || null}
        roleLabel={previewCard?.roleLabel}
        onClose={() => setPreviewCard(null)}
      />
    </motion.div>
  );
};

import React, { useState } from 'react';
import { motion } from 'motion/react';
import { PsychicReading, MTGCard } from '../types';
import {
  RotateCcw,
  ZoomIn,
  Copy,
  Check,
  Download,
  RefreshCw,
} from 'lucide-react';
import { CardPreviewModal } from './CardPreviewModal';
import { calculateManaResonance } from '../utils/manaIdentity';

interface ReadingViewProps {
  reading: PsychicReading;
  cards: MTGCard[];
  onReset: () => void;
  onReroll?: () => void;
  loadingReroll?: boolean;
}

const DEFAULT_ROLES = ['Root Anchor', 'Catalyst', 'Horizon'];

const cleanRoleLabel = (role?: string, index = 0): string => {
  const raw = role || DEFAULT_ROLES[index] || 'Archetype';
  return raw.replace(/^The\s+/i, '').trim();
};

export const ReadingView: React.FC<ReadingViewProps> = ({
  reading,
  cards,
  onReset,
  onReroll,
  loadingReroll = false,
}) => {
  const [activeTabByCard, setActiveTabByCard] = useState<
    Record<number, 'analysis' | 'mechanics' | 'lore'>
  >({
    0: 'analysis',
    1: 'analysis',
    2: 'analysis',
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
      output += `## Your Reflection\n> "${reading.seekerJournal}"\n\n`;
    }

    output += `## 1. Mana Resonance\n**${manaResonance.name}** (${manaResonance.colorNames.join('/') || 'Colorless'})\n`;
    output += `${manaResonance.psychologicalTheme}\n\n`;

    output += `## 2. Contemplative Mirror\n${reading.summary}\n\n`;

    output += `## 3. The Triad\n\n`;
    reading.archetypes.forEach((archetype, idx) => {
      const card = cards[idx];
      const role = cleanRoleLabel(archetype.role, idx);
      output += `### [${role}] ${archetype.cardName}${archetype.setName ? ` (${archetype.setName})` : ''} — ${archetype.title}\n`;
      if (archetype.colorPhilosophy) {
        output += `*Mana Philosophy:* ${archetype.colorPhilosophy}\n`;
      }
      if (archetype.oracleTextBrief || card?.oracle_text) {
        output += `*Oracle Text:* "${archetype.oracleTextBrief || card?.oracle_text}"\n`;
      }
      output += `\n**Resonance:**\n${archetype.description}\n\n`;
      output += `**Mechanical Metaphor:**\n${archetype.mechanicalMetaphor}\n`;
      if (archetype.flavorQuote || card?.flavor_text) {
        output += `\n**Flavor & Lore:**\n> "${archetype.flavorQuote || card?.flavor_text}"\n`;
      }
      output += `\n---\n\n`;
    });

    if (reading.reflectiveQuestions && reading.reflectiveQuestions.length > 0) {
      output += `## 4. Inquiries to Sit With\n`;
      reading.reflectiveQuestions.forEach((q, idx) => {
        output += `${idx + 1}. ${q}\n`;
      });
      output += `\n`;
    }

    output += `Generated via Untap Step — Contemplative Reflection Mirror`;
    return output;
  };

  const handleCopy = async () => {
    const text = generateExportText();
    try {
      if (navigator.clipboard && window.isSecureContext) {
        await navigator.clipboard.writeText(text);
      } else {
        const textArea = document.createElement('textarea');
        textArea.value = text;
        textArea.style.position = 'fixed';
        textArea.style.left = '-999999px';
        textArea.style.top = '-999999px';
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

  const manaColorSummary =
    manaResonance.colorNames.length > 0 ? manaResonance.colorNames.join(' / ') : 'Colorless';

  return (
    <div className="max-w-5xl mx-auto space-y-16 sm:space-y-20 pb-20" id="reading-view">
      {/* 1. QUIET READING HEADER & UTILITY BAR */}
      <header className="text-center space-y-5">
        <div className="flex flex-wrap items-center justify-center gap-x-2.5 gap-y-1 text-xs text-[#847D72]">
          <span
            className="font-medium"
            style={{ color: 'var(--mana-accent, #C6A46C)' }}
          >
            {manaResonance.name}
          </span>
          <span aria-hidden="true">·</span>
          <span>{manaColorSummary}</span>
        </div>

        <h1 className="font-editorial text-4xl sm:text-5xl font-medium tracking-tight text-[#EFECE6] leading-[1.1]">
          Archetypal Constellation
        </h1>

        <p className="text-sm text-[#B5AEA2] max-w-xl mx-auto leading-relaxed">
          {manaResonance.psychologicalTheme}
        </p>

        {/* Utility Action Strip */}
        <div className="flex flex-wrap items-center justify-center gap-2.5 pt-2">
          {onReroll && (
            <button
              type="button"
              onClick={onReroll}
              disabled={loadingReroll}
              id="reroll-cards-btn"
              className="min-h-[42px] px-4 py-2 rounded-md border border-[#2A2621] hover:border-[#C6A46C]/60 bg-[#181613] hover:bg-[#1F1C18] text-[#EFECE6] text-xs font-medium transition-colors duration-150 inline-flex items-center gap-2 whitespace-nowrap shrink-0 cursor-pointer disabled:opacity-45 disabled:cursor-not-allowed"
              title="Draw three different cards for this same reflection"
            >
              <RefreshCw
                size={14}
                className={`text-[#C6A46C] ${loadingReroll ? 'animate-spin' : ''}`}
              />
              <span>{loadingReroll ? 'Drawing Alternates...' : 'Alternate Cards'}</span>
            </button>
          )}

          <button
            type="button"
            onClick={handleCopy}
            id="copy-reading-btn"
            className={`min-h-[42px] px-4 py-2 rounded-md border text-xs font-medium transition-colors duration-150 inline-flex items-center gap-2 whitespace-nowrap shrink-0 cursor-pointer ${
              copied
                ? 'border-[#82A186]/60 bg-[#171E18] text-[#D4E6D6]'
                : 'border-[#2A2621] hover:border-[#3F3930] bg-transparent hover:bg-[#181613] text-[#B5AEA2] hover:text-[#EFECE6]'
            }`}
          >
            {copied ? (
              <>
                <Check size={14} className="text-[#82A186]" />
                <span>Copied</span>
              </>
            ) : (
              <>
                <Copy size={14} />
                <span>Copy Reading</span>
              </>
            )}
          </button>

          <button
            type="button"
            onClick={handleDownload}
            id="download-reading-btn"
            className="min-h-[42px] px-4 py-2 rounded-md border border-[#2A2621] hover:border-[#3F3930] bg-transparent hover:bg-[#181613] text-[#B5AEA2] hover:text-[#EFECE6] text-xs font-medium transition-colors duration-150 inline-flex items-center gap-2 whitespace-nowrap shrink-0 cursor-pointer"
            title="Download reading as Markdown note"
          >
            <Download size={14} />
            <span>Download Note</span>
          </button>
        </div>
      </header>

      {/* 2. THE TRIAD STAGE — FOCAL ANCHOR (CARDS FIRST) */}
      <section aria-label="The Card Triad" className="space-y-4">
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-10 sm:gap-7 max-w-4xl mx-auto items-start">
          {cards.map((card, i) => {
            const archetypeInfo = reading.archetypes[i];
            const roleLabel = cleanRoleLabel(card.role || archetypeInfo?.role, i);
            const figNumber = `0${i + 1}`;

            return (
              <motion.figure
                key={card.id || i}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{
                  duration: 0.28,
                  delay: i * 0.08,
                  ease: [0.16, 1, 0.3, 1],
                }}
                className="flex flex-col items-center w-full max-w-[270px] mx-auto"
              >
                <button
                  type="button"
                  onClick={() => setPreviewCard({ card, roleLabel })}
                  id={`card-image-btn-${i}`}
                  aria-label={`Inspect ${card.name}`}
                  className="group relative w-full rounded-[14px] overflow-hidden bg-[#181613] shadow-[0_24px_48px_-16px_rgba(0,0,0,0.8)] ring-1 ring-white/10 hover:ring-[#C6A46C]/60 transition-all duration-200 hover:-translate-y-1 cursor-pointer text-left"
                >
                  {card.image_uris?.normal ? (
                    <img
                      src={card.image_uris.normal}
                      alt={card.name}
                      className="w-full h-auto block object-cover"
                      referrerPolicy="no-referrer"
                    />
                  ) : (
                    <div className="aspect-[5/7] flex flex-col items-center justify-center p-6 text-center bg-[#181613] border border-[#2A2621]">
                      <span className="tabular-meta text-[11px] text-[#847D72] mb-2">
                        {figNumber} · {roleLabel}
                      </span>
                      <span className="font-serif text-xl text-[#EFECE6] leading-snug">
                        {card.name}
                      </span>
                    </div>
                  )}

                  {/* Subtle museum hover caption scrim */}
                  <div className="absolute inset-x-0 bottom-0 pt-10 pb-3 px-3.5 bg-gradient-to-t from-black/85 via-black/45 to-transparent opacity-0 group-hover:opacity-100 group-focus-visible:opacity-100 transition-opacity duration-150 flex items-center justify-between text-[#EFECE6]">
                    <span className="text-xs font-medium">Inspect plate</span>
                    <ZoomIn size={14} className="text-[#C6A46C]" />
                  </div>
                </button>

                <figcaption className="mt-4 text-center space-y-1 w-full">
                  <div className="flex items-center justify-center gap-2 text-xs text-[#847D72]">
                    <span className="tabular-meta">{figNumber}</span>
                    <span aria-hidden="true">·</span>
                    <span className="text-[#C6A46C] font-medium">{roleLabel}</span>
                  </div>
                  <p className="font-serif text-[22px] font-medium text-[#EFECE6] leading-tight">
                    {card.name}
                  </p>
                  {archetypeInfo?.title && (
                    <p className="text-xs text-[#B5AEA2] leading-snug">
                      {archetypeInfo.title}
                    </p>
                  )}
                </figcaption>
              </motion.figure>
            );
          })}
        </div>
      </section>

      {/* 3. YOUR REFLECTION PULL-QUOTE & 70/30 EDITORIAL MIRROR ESSAY */}
      <section className="border-t border-[#2A2621] pt-12 space-y-12">
        {reading.seekerJournal && (
          <blockquote className="max-w-2xl mx-auto text-center space-y-3 pb-10 border-b border-[#2A2621]">
            <p className="font-serif italic text-2xl sm:text-[1.7rem] text-[#EFECE6] leading-relaxed">
              “{reading.seekerJournal}”
            </p>
            <footer className="text-xs text-[#847D72]">Your reflection</footer>
          </blockquote>
        )}

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Primary Reading Column (70%) */}
          <div className="lg:col-span-8 space-y-5">
            <div className="space-y-1.5">
              <h2 className="font-editorial text-2xl sm:text-3xl font-medium text-[#EFECE6]">
                Contemplative Mirror
              </h2>
              <p className="text-xs text-[#847D72]">
                A reflective synthesis holding up what you brought to the page.
              </p>
            </div>

            <div className="max-w-[65ch] space-y-5 text-[15px] sm:text-base leading-[1.8] text-[#D8D3C9]">
              {reading.summary.split('\n\n').map((para, i) => (
                <p key={i}>{para}</p>
              ))}
            </div>
          </div>

          {/* Margin Notes Rail (30%) — Inquiries to Sit With */}
          <aside className="lg:col-span-4 lg:border-l lg:border-[#2A2621] lg:pl-8 border-t lg:border-t-0 border-[#2A2621] pt-8 lg:pt-0 space-y-5">
            <div className="space-y-1">
              <h3 className="font-editorial text-xl font-medium text-[#EFECE6]">
                Inquiries to sit with
              </h3>
              <p className="text-xs text-[#847D72]">
                Questions to carry lightly, without rushing to answer.
              </p>
            </div>

            <ol className="divide-y divide-[#2A2621]">
              {reading.reflectiveQuestions.map((q, i) => (
                <li key={i} className="py-4 first:pt-1 last:pb-0 flex items-baseline gap-3.5">
                  <span className="tabular-meta text-xs text-[#C6A46C] shrink-0">
                    0{i + 1}
                  </span>
                  <p className="text-sm text-[#D8D3C9] leading-relaxed">{q}</p>
                </li>
              ))}
            </ol>
          </aside>
        </div>
      </section>

      {/* 4. INDIVIDUAL CARD NOTES (UNBOXED HAIRLINE COLUMNS + UNDERLINE TABS) */}
      <section className="border-t border-[#2A2621] pt-12 space-y-8" aria-label="Triad Breakdown">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2">
          <div className="space-y-1">
            <h2 className="font-editorial text-2xl sm:text-3xl font-medium text-[#EFECE6]">
              Reading the Triad
            </h2>
            <p className="text-xs text-[#847D72]">
              Each card’s resonance, mechanical metaphor, and flavor lore.
            </p>
          </div>
          <span className="text-xs text-[#847D72]">
            Select any card name to inspect full text
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-10 md:gap-8">
          {reading.archetypes.map((archetype, i) => {
            const card = cards[i];
            const activeTab = activeTabByCard[i] || 'analysis';
            const roleLabel = cleanRoleLabel(archetype.role, i);

            return (
              <article
                key={i}
                id={`archetype-card-breakdown-${i}`}
                className="border-t border-[#2A2621] pt-5 flex flex-col space-y-4"
              >
                {/* Card Role & Title Header */}
                <div className="space-y-1.5">
                  <div className="flex items-center justify-between gap-2 text-xs">
                    <span className="text-[#C6A46C] font-medium">
                      <span className="tabular-meta text-[#847D72] mr-1.5">0{i + 1}</span>
                      {roleLabel}
                    </span>
                    {card && (
                      <button
                        type="button"
                        onClick={() => setPreviewCard({ card, roleLabel })}
                        className="inline-flex items-center gap-1 text-xs text-[#847D72] hover:text-[#EFECE6] transition-colors py-1 cursor-pointer whitespace-nowrap shrink-0"
                      >
                        <span>Inspect</span>
                        <ZoomIn size={12} />
                      </button>
                    )}
                  </div>

                  <button
                    type="button"
                    onClick={() => card && setPreviewCard({ card, roleLabel })}
                    className="text-left group cursor-pointer block"
                  >
                    <h3 className="font-serif text-2xl font-medium text-[#EFECE6] group-hover:text-[#C6A46C] transition-colors leading-tight">
                      {archetype.cardName}
                    </h3>
                  </button>

                  <p className="text-sm text-[#B5AEA2] font-medium leading-snug">
                    {archetype.title}
                  </p>

                  {(archetype.setName || archetype.colorPhilosophy) && (
                    <p className="text-xs text-[#847D72] leading-relaxed">
                      {[archetype.setName, archetype.colorPhilosophy]
                        .filter(Boolean)
                        .join(' · ')}
                    </p>
                  )}
                </div>

                {/* Underline Tab Strip */}
                <div
                  className="flex items-center gap-5 border-b border-[#2A2621]"
                  role="tablist"
                  aria-label={`${archetype.cardName} reading lenses`}
                >
                  {(
                    [
                      { id: 'analysis', label: 'Resonance' },
                      { id: 'mechanics', label: 'Mechanics' },
                      { id: 'lore', label: 'Lore' },
                    ] as const
                  ).map((tab) => {
                    const isActive = activeTab === tab.id;
                    return (
                      <button
                        key={tab.id}
                        type="button"
                        role="tab"
                        aria-selected={isActive}
                        onClick={() => handleTabChange(i, tab.id)}
                        className={`min-h-[40px] pb-2.5 text-xs font-medium transition-colors border-b-2 -mb-px whitespace-nowrap shrink-0 cursor-pointer ${
                          isActive
                            ? 'border-[#C6A46C] text-[#EFECE6]'
                            : 'border-transparent text-[#847D72] hover:text-[#B5AEA2]'
                        }`}
                      >
                        {tab.label}
                      </button>
                    );
                  })}
                </div>

                {/* Tab Panel Prose */}
                <div className="min-h-[140px] pt-1 text-sm leading-[1.75] text-[#D8D3C9]">
                  {activeTab === 'analysis' && <p>{archetype.description}</p>}

                  {activeTab === 'mechanics' && (
                    <div className="space-y-4">
                      <p>{archetype.mechanicalMetaphor}</p>
                      {(archetype.oracleTextBrief || card?.oracle_text) && (
                        <div className="pt-3 border-t border-[#2A2621]/80 space-y-1">
                          <span className="text-xs text-[#847D72] block">Oracle text</span>
                          <p className="font-mono text-xs text-[#B5AEA2] leading-relaxed whitespace-pre-line">
                            {archetype.oracleTextBrief || card?.oracle_text}
                          </p>
                        </div>
                      )}
                    </div>
                  )}

                  {activeTab === 'lore' && (
                    <p className="font-serif italic text-lg text-[#EFECE6] leading-relaxed">
                      “
                      {archetype.flavorQuote ||
                        card?.flavor_text ||
                        'Quiet currents move beneath the surface of this card.'}
                      ”
                    </p>
                  )}
                </div>
              </article>
            );
          })}
        </div>
      </section>

      {/* 5. CLOSING REFLECTION ACTION */}
      <div className="border-t border-[#2A2621] pt-10 flex flex-wrap items-center justify-center gap-4">
        <button
          id="begin-another-journey-btn"
          type="button"
          onClick={onReset}
          className="min-h-[44px] px-6 py-2.5 rounded-md bg-[#C6A46C] hover:bg-[#D8B983] text-[#11100E] text-sm font-semibold tracking-wide transition-colors duration-150 inline-flex items-center gap-2 whitespace-nowrap cursor-pointer"
        >
          <RotateCcw size={15} />
          <span>Reflect on Another Thought</span>
        </button>
      </div>

      {/* High-Res Museum Card Inspector */}
      <CardPreviewModal
        card={previewCard?.card || null}
        roleLabel={previewCard?.roleLabel}
        onClose={() => setPreviewCard(null)}
      />
    </div>
  );
};


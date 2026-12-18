import React, { useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, ArrowUpRight } from 'lucide-react';
import { MTGCard } from '../types';

interface CardPreviewModalProps {
  card: MTGCard | null;
  roleLabel?: string;
  onClose: () => void;
}

const MANA_COLOR_NAMES: Record<string, string> = {
  W: 'White',
  U: 'Blue',
  B: 'Black',
  R: 'Red',
  G: 'Green',
};

export const CardPreviewModal: React.FC<CardPreviewModalProps> = ({
  card,
  roleLabel,
  onClose,
}) => {
  useEffect(() => {
    if (!card) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [card, onClose]);

  if (!card) return null;

  const highResImage =
    card.image_uris?.large || card.image_uris?.normal || card.image_uris?.png;

  const manaIdentityText =
    card.colors && card.colors.length > 0
      ? card.colors.map((c) => MANA_COLOR_NAMES[c] || c).join(' · ')
      : 'Colorless';

  return (
    <AnimatePresence>
      <div
        className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-[#0A0908]/90 backdrop-blur-sm overflow-y-auto"
        id="card-image-preview-modal"
        onClick={onClose}
        role="dialog"
        aria-modal="true"
        aria-labelledby="card-preview-title"
      >
        <motion.div
          initial={{ opacity: 0, y: 12, scale: 0.98 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 8, scale: 0.98 }}
          transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
          className="bg-[#181613] border border-[#2A2621] rounded-xl max-w-4xl w-full p-6 sm:p-8 shadow-2xl space-y-6 my-auto relative text-[#EFECE6]"
          onClick={(e) => e.stopPropagation()}
        >
          {/* Header */}
          <div className="flex items-start justify-between gap-4 border-b border-[#2A2621] pb-5">
            <div className="space-y-1 min-w-0">
              {roleLabel && (
                <span className="text-xs font-medium text-[#C6A46C] block">
                  {roleLabel}
                </span>
              )}
              <h3
                id="card-preview-title"
                className="font-serif text-2xl sm:text-3xl font-medium text-[#EFECE6] leading-tight"
              >
                {card.name}
              </h3>
              <p className="text-xs text-[#B5AEA2]">{card.type_line}</p>
            </div>

            <button
              type="button"
              onClick={onClose}
              id="close-card-preview-btn"
              className="min-h-[44px] min-w-[44px] rounded-md border border-[#2A2621] hover:border-[#3F3930] bg-[#11100E] text-[#B5AEA2] hover:text-[#EFECE6] transition-colors flex items-center justify-center shrink-0 cursor-pointer"
              aria-label="Close card preview"
            >
              <X size={18} />
            </button>
          </div>

          {/* Museum Plate & Accession Detail */}
          <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-start">
            {/* Left: High-Res Card Plate */}
            <div className="md:col-span-6 flex flex-col items-center">
              <div className="w-full max-w-[330px] rounded-[14px] overflow-hidden bg-[#0D0C0A] shadow-[0_24px_50px_-15px_rgba(0,0,0,0.85)] ring-1 ring-white/10">
                {highResImage ? (
                  <img
                    src={highResImage}
                    alt={card.name}
                    className="w-full h-auto block object-contain"
                    referrerPolicy="no-referrer"
                  />
                ) : (
                  <div className="aspect-[5/7] flex flex-col items-center justify-center p-8 text-center">
                    <span className="font-serif text-2xl text-[#EFECE6]">{card.name}</span>
                  </div>
                )}
              </div>
              <span className="text-xs text-[#847D72] mt-3">
                High-resolution plate via Scryfall
              </span>
            </div>

            {/* Right: Hairline Accession Metadata & Text */}
            <div className="md:col-span-6 space-y-6 text-left">
              <dl className="divide-y divide-[#2A2621] border-y border-[#2A2621] text-xs">
                <div className="py-3 flex items-center justify-between gap-4">
                  <dt className="text-[#847D72]">Mana identity</dt>
                  <dd className="text-[#EFECE6] font-medium">{manaIdentityText}</dd>
                </div>

                {card.mana_cost && (
                  <div className="py-3 flex items-center justify-between gap-4">
                    <dt className="text-[#847D72]">Mana cost</dt>
                    <dd className="tabular-meta text-[#C6A46C] font-medium">
                      {card.mana_cost}
                    </dd>
                  </div>
                )}

                {card.rarity && (
                  <div className="py-3 flex items-center justify-between gap-4">
                    <dt className="text-[#847D72]">Rarity</dt>
                    <dd className="capitalize text-[#EFECE6]">{card.rarity}</dd>
                  </div>
                )}
              </dl>

              {card.oracle_text && (
                <div className="space-y-2">
                  <span className="text-xs text-[#847D72] block">Oracle rules</span>
                  <p className="text-sm text-[#D8D3C9] whitespace-pre-line leading-[1.75]">
                    {card.oracle_text}
                  </p>
                </div>
              )}

              {card.flavor_text && (
                <div className="pt-4 border-t border-[#2A2621] space-y-1.5">
                  <span className="text-xs text-[#847D72] block">Flavor lore</span>
                  <p className="font-serif italic text-lg text-[#EFECE6] leading-relaxed">
                    “{card.flavor_text}”
                  </p>
                </div>
              )}

              {card.scryfall_uri && (
                <div className="pt-2">
                  <a
                    href={card.scryfall_uri}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1.5 text-xs font-medium text-[#C6A46C] hover:text-[#D8B983] transition-colors"
                  >
                    <span>View full record on Scryfall</span>
                    <ArrowUpRight size={14} />
                  </a>
                </div>
              )}
            </div>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};


import React, { useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, ExternalLink, Sparkles, Shield, Cpu, Quote, Layers } from 'lucide-react';
import { MTGCard } from '../types';

interface CardPreviewModalProps {
  card: MTGCard | null;
  roleLabel?: string;
  onClose: () => void;
}

export const CardPreviewModal: React.FC<CardPreviewModalProps> = ({ card, roleLabel, onClose }) => {
  // Listen for Escape key to close modal
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [onClose]);

  if (!card) return null;

  const highResImage = card.image_uris?.large || card.image_uris?.normal || card.image_uris?.png;
  const artCropImage = card.image_uris?.art_crop;

  return (
    <AnimatePresence>
      <div 
        className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-black/85 backdrop-blur-md overflow-y-auto"
        id="card-image-preview-modal"
        onClick={onClose}
      >
        <motion.div
          initial={{ opacity: 0, scale: 0.9, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.9, y: 20 }}
          transition={{ type: 'spring', damping: 25, stiffness: 300 }}
          className="bg-[#0d1326] border border-[#1e293b] rounded-[28px] max-w-4xl w-full p-5 sm:p-8 shadow-2xl space-y-6 my-auto relative text-slate-100 overflow-hidden"
          onClick={(e) => e.stopPropagation()}
        >
          {/* Header */}
          <div className="flex items-center justify-between border-b border-[#1e293b] pb-4">
            <div className="flex items-center gap-3">
              <div className="p-2 rounded-xl bg-indigo-600/20 border border-indigo-500/30 text-indigo-400 shrink-0">
                <Sparkles size={18} />
              </div>
              <div>
                <div className="flex items-center gap-2 flex-wrap">
                  <h3 className="text-lg sm:text-xl font-extrabold text-white">{card.name}</h3>
                  {roleLabel && (
                    <span className="px-2.5 py-0.5 rounded-full bg-indigo-600/30 border border-indigo-500/40 text-indigo-300 text-[10px] uppercase font-bold tracking-wider">
                      {roleLabel}
                    </span>
                  )}
                </div>
                <p className="text-xs text-slate-400 mt-0.5">{card.type_line}</p>
              </div>
            </div>

            <button
              onClick={onClose}
              id="close-card-preview-btn"
              className="p-2.5 rounded-xl bg-[#070a14] border border-[#1e293b] hover:border-indigo-500/50 text-slate-400 hover:text-white transition-colors min-h-[44px] min-w-[44px] flex items-center justify-center cursor-pointer"
              aria-label="Close card preview"
            >
              <X size={20} />
            </button>
          </div>

          {/* Body Content */}
          <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-center">
            {/* Left: High-Res Card Image */}
            <div className="md:col-span-6 flex flex-col items-center justify-center">
              <div className="relative rounded-2xl overflow-hidden shadow-[0_20px_50px_rgba(0,0,0,0.8)] border border-[#1e293b] max-w-[340px] w-full group bg-[#070a14]">
                {highResImage ? (
                  <img
                    src={highResImage}
                    alt={card.name}
                    className="w-full h-auto object-contain rounded-2xl"
                    referrerPolicy="no-referrer"
                  />
                ) : (
                  <div className="aspect-[3/4] flex flex-col items-center justify-center p-6 text-center">
                    <Sparkles className="text-indigo-400 mb-2" size={48} />
                    <span className="font-bold text-lg text-white">{card.name}</span>
                  </div>
                )}
              </div>
              <span className="text-[11px] text-slate-500 mt-2.5">
                High-Resolution Card Art from Scryfall
              </span>
            </div>

            {/* Right: Detailed Card Attributes & Rules */}
            <div className="md:col-span-6 space-y-4 text-left">
              {/* Mana Cost & Type Info */}
              <div className="p-4 rounded-2xl bg-[#070a14]/80 border border-[#1e293b] space-y-2">
                <div className="flex items-center justify-between text-xs">
                  <span className="text-slate-400 font-semibold uppercase tracking-wider text-[10px]">Mana Identity</span>
                  <div className="flex items-center gap-1">
                    {card.colors && card.colors.length > 0 ? (
                      card.colors.map((c) => (
                        <span key={c} className="w-5 h-5 rounded-full bg-[#1e293b] flex items-center justify-center text-[10px] font-bold text-slate-200">
                          {c}
                        </span>
                      ))
                    ) : (
                      <span className="text-slate-400 text-xs">Colorless</span>
                    )}
                  </div>
                </div>
                {card.mana_cost && (
                  <div className="flex items-center justify-between text-xs pt-1.5 border-t border-[#1e293b]/60">
                    <span className="text-slate-400 font-semibold uppercase tracking-wider text-[10px]">Mana Cost</span>
                    <span className="font-mono text-indigo-300 font-bold">{card.mana_cost}</span>
                  </div>
                )}
                {card.rarity && (
                  <div className="flex items-center justify-between text-xs pt-1.5 border-t border-[#1e293b]/60">
                    <span className="text-slate-400 font-semibold uppercase tracking-wider text-[10px]">Rarity</span>
                    <span className="capitalize text-slate-300 font-medium">{card.rarity}</span>
                  </div>
                )}
              </div>

              {/* Oracle Rules Text */}
              {card.oracle_text && (
                <div className="p-4 rounded-2xl bg-[#070a14]/80 border border-[#1e293b] space-y-1.5">
                  <div className="flex items-center gap-1.5 text-indigo-400 font-bold text-[10px] uppercase tracking-wider">
                    <Cpu size={13} />
                    <span>Oracle Rules Text</span>
                  </div>
                  <p className="text-xs text-slate-200 whitespace-pre-line leading-relaxed">
                    {card.oracle_text}
                  </p>
                </div>
              )}

              {/* Flavor Text */}
              {card.flavor_text && (
                <div className="p-4 rounded-2xl bg-[#070a14]/80 border border-[#1e293b] space-y-1.5">
                  <div className="flex items-center gap-1.5 text-indigo-400 font-bold text-[10px] uppercase tracking-wider">
                    <Quote size={13} />
                    <span>Flavor Lore</span>
                  </div>
                  <p className="text-xs italic text-indigo-200/90 leading-relaxed">
                    "{card.flavor_text}"
                  </p>
                </div>
              )}

              {/* Scryfall Link */}
              {card.scryfall_uri && (
                <div className="pt-2">
                  <a
                    href={card.scryfall_uri}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-2 text-xs text-indigo-400 hover:text-indigo-300 transition-colors font-medium"
                  >
                    <span>View full card details on Scryfall</span>
                    <ExternalLink size={13} />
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

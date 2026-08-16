import React from 'react';
import { motion } from 'motion/react';
import { MTGCard } from '../types';
import { X, Sparkles } from 'lucide-react';

interface CardItemProps {
  card: MTGCard;
  onRemove?: () => void;
  isLarge?: boolean;
}

export const CardItem: React.FC<CardItemProps> = ({ card, onRemove, isLarge = false }) => {
  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 20, scale: 0.9 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      exit={{ opacity: 0, scale: 0.8 }}
      whileHover={{ y: -5 }}
      className={`relative group bg-[#0d1326] border border-[#1e293b] rounded-2xl p-2 overflow-hidden shadow-xl ${isLarge ? 'w-[20rem]' : 'w-[18rem]'}`}
      id={`card-${card.id}`}
    >
      {onRemove && (
        <button
          onClick={onRemove}
          className="absolute top-4 right-4 z-10 p-2 bg-indigo-600 text-white rounded-full opacity-0 group-hover:opacity-100 transition-all hover:bg-indigo-500 shadow-lg"
          id={`remove-card-${card.id}`}
        >
          <X size={18} />
        </button>
      )}

      <div className="relative aspect-[3/4] rounded-xl overflow-hidden bg-[#070a14]">
        {card.image_uris?.normal ? (
          <img
            src={card.image_uris.normal}
            alt={card.name}
            className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
            referrerPolicy="no-referrer"
          />
        ) : (
          <div className="w-full h-full flex flex-col items-center justify-center p-6 text-center bg-[#070a14]">
            <Sparkles className="text-indigo-400 mb-2" size={48} strokeWidth={1} />
            <span className="font-bold text-white text-xl">{card.name}</span>
          </div>
        )}
      </div>
    </motion.div>
  );
};


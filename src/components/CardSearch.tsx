import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Search, Loader2 } from 'lucide-react';
import { searchCards } from '../services/scryfall';
import { MTGCard } from '../types';

interface CardSearchProps {
  onSelect: (card: MTGCard) => void;
  disabled?: boolean;
}

export const CardSearch: React.FC<CardSearchProps> = ({ onSelect, disabled }) => {
  const [query, setQuery] = useState('');
  const [results, setResults] = useState<MTGCard[]>([]);
  const [loading, setLoading] = useState(false);
  const [focused, setFocused] = useState(false);

  useEffect(() => {
    const timer = setTimeout(async () => {
      if (query.trim().length >= 3) {
        setLoading(true);
        const cards = await searchCards(query);
        setResults(cards.slice(0, 8));
        setLoading(false);
      } else {
        setResults([]);
      }
    }, 500);

    return () => clearTimeout(timer);
  }, [query]);

  const handleSelect = (card: MTGCard) => {
    onSelect(card);
    setQuery('');
    setResults([]);
    setFocused(false);
  };

  return (
    <div className="relative w-full max-w-xl mx-auto" id="card-search-container">
      <div className={`relative flex items-center transition-all duration-300 ${focused ? 'scale-[1.02]' : ''}`}>
        <Search className="absolute left-4 text-indigo-400" size={20} />
        <input
          type="text"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          onFocus={() => setFocused(true)}
          onBlur={() => setTimeout(() => setFocused(false), 200)}
          placeholder="Summon a card by name..."
          disabled={disabled}
          className="w-full pl-12 pr-12 py-3.5 rounded-2xl bg-[#0d1326] border border-[#1e293b] focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 font-sans text-base text-slate-100 placeholder:text-slate-500 shadow-xl placeholder:italic disabled:opacity-50 outline-none"
          id="card-search-input"
        />
        {loading && <Loader2 className="absolute right-4 text-indigo-400 animate-spin" size={20} />}
      </div>

      <AnimatePresence>
        {focused && results.length > 0 && (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 10 }}
            className="absolute top-full left-0 right-0 mt-2 bg-[#0d1326] backdrop-blur-xl rounded-2xl shadow-2xl border border-[#1e293b] z-50 max-h-80 overflow-y-auto"
            id="search-results"
          >
            {results.map((card) => (
              <button
                key={card.id}
                onMouseDown={(e) => {
                  e.preventDefault();
                  handleSelect(card);
                }}
                className="w-full flex items-center gap-4 p-3 hover:bg-[#151d38] transition-colors border-b border-[#1e293b]/60 last:border-0 text-left"
                id={`select-result-${card.id}`}
              >
                <div className="w-12 h-16 flex-shrink-0 bg-[#070a14] rounded-lg overflow-hidden border border-[#1e293b] shadow-sm">
                   {card.image_uris?.art_crop && (
                      <img src={card.image_uris.art_crop} className="w-full h-full object-cover" alt="" referrerPolicy="no-referrer" />
                   )}
                </div>
                <div className="text-left">
                  <div className="font-bold text-white text-sm">{card.name}</div>
                  <div className="text-xs text-indigo-300/80 italic">{card.type_line}</div>
                </div>
              </button>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};


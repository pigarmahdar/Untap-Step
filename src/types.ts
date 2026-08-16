export interface MTGCard {
  id: string;
  name: string;
  type_line: string;
  oracle_text?: string;
  mana_cost?: string;
  rarity?: string;
  scryfall_uri?: string;
  colors: string[];
  image_uris?: {
    small?: string;
    normal: string;
    large?: string;
    png?: string;
    art_crop: string;
  };
  flavor_text?: string;
  role?: string;
}

export interface ArchetypeAnalysis {
  cardName: string;
  role: string;
  title: string;
  description: string;
  mechanicalMetaphor: string;
  flavorQuote?: string;
  colorPhilosophy: string;
}

export interface PsychicReading {
  summary: string;
  seekerJournal?: string;
  archetypes: ArchetypeAnalysis[];
  reflectiveQuestions: string[];
}


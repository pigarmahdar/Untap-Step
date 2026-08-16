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

export interface ManaColorDetail {
  dominant: string;
  secondary?: string;
  explanation: string;
}

export interface MechanicalMetaphorItem {
  mechanic: string;
  counterpart: string;
  reflectionMapping: string;
  fssLean?: 'Fountain' | 'Spotlight' | 'Shadow' | 'F/Sp' | 'F/Sh' | 'Sp/Sh';
}

export interface ShadowDynamics {
  unconsciousPattern: string;
  hiddenStrength: string;
  growthEdge: string;
}

export interface FourPillarScry {
  manaPhilosophy?: ManaColorDetail;
  mechanicalMetaphors?: MechanicalMetaphorItem[];
  poeticFlavorLore?: string;
  archetypalShadow?: ShadowDynamics;
}

export interface ArchetypeAnalysis {
  cardName: string;
  setName?: string;
  role: string;
  title: string;
  description: string;
  mechanicalMetaphor: string;
  flavorQuote?: string;
  colorPhilosophy: string;
  oracleTextBrief?: string;
  pillarsEmergence?: string[];
}

export interface FSSResonance {
  dominantRegister: string;
  registerTension?: string;
  emergingRegister?: string;
  questionToSitWith: string;
  detailedAnalysis?: string;
}

export interface PsychicReading {
  summary: string;
  seekerJournal?: string;
  fourPillarScry?: FourPillarScry;
  archetypes: ArchetypeAnalysis[];
  fssResonance?: FSSResonance;
  reflectiveQuestions: string[];
  noveltyMeta?: {
    excludedCount?: number;
    rotatedCards?: string[];
  };
}

import { MTGCard } from '../types';

export interface ManaResonance {
  name: string;
  colors: string[];
  psychologicalTheme: string;
  colorNames: string[];
}

const COLOR_NAMES: Record<string, string> = {
  W: 'White',
  U: 'Blue',
  B: 'Black',
  R: 'Red',
  G: 'Green',
};

const COLOR_MAP: Record<string, { name: string; theme: string }> = {
  // Mono
  W: { name: 'Solar Order', theme: 'Structure, Moral Clarity & Peaceful Equilibrium' },
  U: { name: 'Oceanic Intellect', theme: 'Mastery, Deep Curiosity & Cognitive Clarity' },
  B: { name: 'Shadow Agency', theme: 'Self-Preservation, Pragmatism & Inner Boundaries' },
  R: { name: 'Primal Spark', theme: 'Emotional Authenticity, Passion & Creative Fire' },
  G: { name: 'Verdant Grounding', theme: 'Acceptance, Organic Growth & Rooted Presence' },

  // Guilds (2 colors)
  WU: { name: 'Azorius Clarity', theme: 'Principled Foresight, Calm Analysis & Order' },
  UB: { name: 'Dimir Depths', theme: 'Introspective Shadow-Work & Tactical Intuition' },
  BR: { name: 'Rakdos Catharsis', theme: 'Raw Emotional Release & Radical Self-Expression' },
  RG: { name: 'Gruul Vitality', theme: 'Instinctive Authenticity & Reconnecting with Nature' },
  GW: { name: 'Selesnya Wholeness', theme: 'Communal Harmony, Compassion & Holistic Healing' },
  WB: { name: 'Orzhov Boundaries', theme: 'Pragmatic Self-Worth & Sacred Boundary-Setting' },
  UR: { name: 'Izzet Epiphany', theme: 'Creative Experimentation, Curiosity & Breakthrough Sparks' },
  BG: { name: 'Golgari Resilience', theme: 'Psychological Compost, Healing & Cycles of Renewal' },
  RW: { name: 'Boros Conviction', theme: 'Courageous Resolve, Honor & Decisive Action' },
  GU: { name: 'Simic Evolution', theme: 'Self-Actualization, Adaptation & Organic Discovery' },

  // Shards & Wedges (3 colors)
  WUB: { name: 'Esper Structure', theme: 'Architectural Intellect & Refined Control' },
  UBR: { name: 'Grixis Alchemy', theme: 'Fierce Transformation & Uncompromising Ambition' },
  BRG: { name: 'Jund Grit', theme: 'Primal Resilience & Unstoppable Survival Drive' },
  RGW: { name: 'Naya Radiance', theme: 'Celebration of Life, Vitality & Communal Spirit' },
  GWU: { name: 'Bant Serenity', theme: 'Collective Guardianship & Sacred Inner Peace' },
  WBG: { name: 'Abzan Endurance', theme: 'Ancestral Strength, Loyalty & Grounded Tenacity' },
  URW: { name: 'Jeskai Flow', theme: 'Disciplined Ingenuity, Mindfulness & Flow State' },
  BGU: { name: 'Sultai Wisdom', theme: 'Deep Psychological Mastery & Resourceful Growth' },
  RWB: { name: 'Mardu Momentum', theme: 'Unyielding Willpower & Fierce Purpose' },
  GUR: { name: 'Temur Wonder', theme: 'Elemental Curiosity, Open Exploration & Wild Flow' },
};

/**
 * Calculates dominant mana blend and psychological resonance from the active cards
 */
export function calculateManaResonance(cards: MTGCard[]): ManaResonance {
  if (!cards || cards.length === 0) {
    return {
      name: 'Unbound Aether',
      colors: [],
      psychologicalTheme: 'Transcendent Stillness & Pure Potential',
      colorNames: ['Colorless']
    };
  }

  // Aggregate colors present across the triad
  const colorCounts: Record<string, number> = { W: 0, U: 0, B: 0, R: 0, G: 0 };
  let totalPoints = 0;

  cards.forEach(card => {
    if (card.colors && card.colors.length > 0) {
      card.colors.forEach(c => {
        if (colorCounts[c] !== undefined) {
          colorCounts[c]++;
          totalPoints++;
        }
      });
    }
  });

  // Extract unique active colors, ordered by standard WUBRG
  const activeColors = ['W', 'U', 'B', 'R', 'G'].filter(c => colorCounts[c] > 0);

  if (activeColors.length === 0) {
    return {
      name: 'Artifact of Stillness',
      colors: [],
      psychologicalTheme: 'Neutral Clarity, Self-Containment & Untapped Potential',
      colorNames: ['Colorless']
    };
  }

  // 4 or 5 colors -> Prismatic
  if (activeColors.length >= 4) {
    return {
      name: 'Prismatic Multiverse',
      colors: activeColors,
      psychologicalTheme: 'Holistic Alignment, Complex Multi-Layered Dynamics & Total Integration',
      colorNames: activeColors.map(c => COLOR_NAMES[c])
    };
  }

  // Look up in color map
  const key = activeColors.join('');
  if (COLOR_MAP[key]) {
    return {
      name: COLOR_MAP[key].name,
      colors: activeColors,
      psychologicalTheme: COLOR_MAP[key].theme,
      colorNames: activeColors.map(c => COLOR_NAMES[c])
    };
  }

  // Fallback to dominant single color
  let maxColor = activeColors[0];
  let maxVal = colorCounts[maxColor];
  activeColors.forEach(c => {
    if (colorCounts[c] > maxVal) {
      maxVal = colorCounts[c];
      maxColor = c;
    }
  });

  return {
    name: COLOR_MAP[maxColor]?.name || 'Elemental Resonance',
    colors: [maxColor],
    psychologicalTheme: COLOR_MAP[maxColor]?.theme || 'Focused Intent & Emotional Harmony',
    colorNames: [COLOR_NAMES[maxColor] || 'Mana']
  };
}

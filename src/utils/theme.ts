import { MTGCard } from '../types';

export function getThemeColors(cards: MTGCard[]) {
  const baseTheme = {
    '--app-bg': '#070a14',
    '--app-text': '#f1f5f9',
    '--app-accent': '#6366f1', // Electric Indigo
    '--app-accent-fg': '#ffffff',
    '--app-border': '#1e293b',
    '--app-card-border': '#1b254b',
    '--app-secondary': '#0d1326',
    '--app-secondary-hover': '#141c36',
    '--app-panel': '#0f172a',
  };

  if (!cards || cards.length === 0) {
    return baseTheme;
  }

  // Count colors
  const colorCounts: Record<string, number> = { W: 0, U: 0, B: 0, R: 0, G: 0 };
  let totalColors = 0;
  
  cards.forEach(card => {
    if (card.colors && card.colors.length > 0) {
      card.colors.forEach(c => {
        if (colorCounts[c] !== undefined) {
          colorCounts[c]++;
          totalColors++;
        }
      });
    }
  });

  if (totalColors === 0) {
    // Colorless / Artifact - Dark Slate & Steel
    return {
      ...baseTheme,
      '--app-accent': '#94a3b8',
      '--app-card-border': '#1e293b',
      '--app-secondary': '#0b1020',
      '--app-secondary-hover': '#131b33',
    };
  }

  // Find dominant color
  let dominant = 'W';
  let max = 0;
  let isMulticolor = false;

  for (const [color, count] of Object.entries(colorCounts)) {
    if (count > max) {
      max = count;
      dominant = color;
    } else if (count === max && count > 0) {
      isMulticolor = true;
    }
  }

  // If multicolor / 3+ colors, cosmic gold/amber
  if (isMulticolor || totalColors >= 3) {
    return {
      ...baseTheme,
      '--app-accent': '#f59e0b', // Amber / Gold glow
      '--app-card-border': '#382b10',
      '--app-secondary': '#0d111d',
      '--app-secondary-hover': '#181b2e',
    };
  }

  // Map individual mana colors with dark mode accents
  switch (dominant) {
    case 'W': // White - Ethereal Silver / Platinum / Light Slate
      return {
        ...baseTheme,
        '--app-accent': '#cbd5e1', 
        '--app-card-border': '#222f46',
        '--app-secondary': '#0b1122',
        '--app-secondary-hover': '#131e3b',
      };
    case 'U': // Blue - Electric Cyan / Sapphire
      return {
        ...baseTheme,
        '--app-accent': '#38bdf8', // Sky / Cyan
        '--app-card-border': '#0c3258',
        '--app-secondary': '#071226',
        '--app-secondary-hover': '#0b1d3d',
      };
    case 'B': // Black - Deep Void / Amethyst / Obsidian
      return {
        ...baseTheme,
        '--app-accent': '#a855f7', // Purple / Amethyst glow
        '--app-card-border': '#2e1065',
        '--app-secondary': '#0a0914',
        '--app-secondary-hover': '#151326',
      };
    case 'R': // Red - Crimson Ember / Flame
      return {
        ...baseTheme,
        '--app-accent': '#f43f5e', // Rose / Ember red
        '--app-card-border': '#4c0519',
        '--app-secondary': '#130910',
        '--app-secondary-hover': '#24101d',
      };
    case 'G': // Green - Verdant Emerald
      return {
        ...baseTheme,
        '--app-accent': '#10b981', // Emerald
        '--app-card-border': '#064e3b',
        '--app-secondary': '#071311',
        '--app-secondary-hover': '#0d221e',
      };
  }

  return baseTheme;
}


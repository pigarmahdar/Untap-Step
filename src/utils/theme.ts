import { MTGCard } from '../types';

export function getThemeColors(cards: MTGCard[]): Record<string, string> {
  const baseTheme: Record<string, string> = {
    '--app-bg': '#11100E',
    '--app-surface': '#181613',
    '--app-border': '#2A2621',
    '--app-text': '#EFECE6',
    '--app-accent': '#C6A46C',
    '--mana-accent': '#C6A46C',
    '--mana-accent-soft': 'rgba(198, 164, 108, 0.22)',
  };

  if (!cards || cards.length === 0) {
    return baseTheme;
  }

  const colorCounts: Record<string, number> = { W: 0, U: 0, B: 0, R: 0, G: 0 };
  let totalColors = 0;

  cards.forEach((card) => {
    if (card.colors && card.colors.length > 0) {
      card.colors.forEach((c) => {
        if (colorCounts[c] !== undefined) {
          colorCounts[c]++;
          totalColors++;
        }
      });
    }
  });

  if (totalColors === 0) {
    // Colorless / Artifact — Warm Pewter
    return {
      ...baseTheme,
      '--mana-accent': '#A9A297',
      '--mana-accent-soft': 'rgba(169, 162, 151, 0.22)',
    };
  }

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

  if (isMulticolor || totalColors >= 3) {
    // Multicolor — Archival Brass
    return baseTheme;
  }

  // Desaturated, museum-grade mineral pigments for hairline accents
  switch (dominant) {
    case 'W': // Alabaster
      return {
        ...baseTheme,
        '--mana-accent': '#DFD6C0',
        '--mana-accent-soft': 'rgba(223, 214, 192, 0.22)',
      };
    case 'U': // Muted Lapis
      return {
        ...baseTheme,
        '--mana-accent': '#7E9EB8',
        '--mana-accent-soft': 'rgba(126, 158, 184, 0.24)',
      };
    case 'B': // Dusty Plum-Obsidian
      return {
        ...baseTheme,
        '--mana-accent': '#A488AC',
        '--mana-accent-soft': 'rgba(164, 136, 172, 0.24)',
      };
    case 'R': // Ochre-Rust
      return {
        ...baseTheme,
        '--mana-accent': '#C47B66',
        '--mana-accent-soft': 'rgba(196, 123, 102, 0.24)',
      };
    case 'G': // Archival Moss
      return {
        ...baseTheme,
        '--mana-accent': '#82A186',
        '--mana-accent-soft': 'rgba(130, 161, 134, 0.24)',
      };
    default:
      return baseTheme;
  }
}



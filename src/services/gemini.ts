import { MTGCard, PsychicReading } from "../types";
import { getCardByName } from "./scryfall";
import { generatePsychodynamicFallback } from "./archetypeFallback";

const RECENT_CARDS_STORAGE_KEY = "untap_step_recent_cards_v1";
const MAX_RECENT_CARDS = 30;

export function getRecentCardsHistory(): string[] {
  try {
    if (typeof window !== "undefined" && window.localStorage) {
      const stored = localStorage.getItem(RECENT_CARDS_STORAGE_KEY);
      if (stored) {
        const parsed = JSON.parse(stored);
        if (Array.isArray(parsed)) {
          return parsed.filter((name) => typeof name === "string");
        }
      }
    }
  } catch (e) {
    console.warn("Could not read recent cards history:", e);
  }
  return [];
}

export function saveCardsToRecentHistory(cardNames: string[]): void {
  try {
    if (typeof window !== "undefined" && window.localStorage) {
      const current = getRecentCardsHistory();
      const newHistory = [...cardNames, ...current.filter((n) => !cardNames.includes(n))].slice(
        0,
        MAX_RECENT_CARDS
      );
      localStorage.setItem(RECENT_CARDS_STORAGE_KEY, JSON.stringify(newHistory));
    }
  } catch (e) {
    console.warn("Could not save recent cards history:", e);
  }
}

export function clearRecentCardsHistory(): void {
  try {
    if (typeof window !== "undefined" && window.localStorage) {
      localStorage.removeItem(RECENT_CARDS_STORAGE_KEY);
    }
  } catch (e) {
    console.warn("Could not clear recent cards history:", e);
  }
}

export const analyzeJournalAndRecommend = async (
  journalText: string,
  extraExcludeCards: string[] = []
): Promise<{ reading: PsychicReading; cards: MTGCard[] }> => {
  const trimmed = journalText.trim();
  if (!trimmed) {
    throw new Error("Please write a reflection before consulting the Multiverse.");
  }

  // Collect recently seen cards to ensure diversity and prevent repetition
  const recentHistory = getRecentCardsHistory();
  const excludeCards = Array.from(new Set([...recentHistory, ...extraExcludeCards]));

  let aiData: PsychicReading;

  try {
    const response = await fetch("/api/reflect", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        journalText: trimmed,
        excludeCards,
      }),
    });

    if (response.ok) {
      aiData = await response.json();
    } else {
      aiData = generatePsychodynamicFallback(trimmed, excludeCards);
    }
  } catch (err) {
    console.warn("API request failed, invoking psychodynamic engine fallback:", err);
    aiData = generatePsychodynamicFallback(trimmed, excludeCards);
  }

  if (!aiData || !aiData.archetypes || !Array.isArray(aiData.archetypes) || aiData.archetypes.length < 3) {
    aiData = generatePsychodynamicFallback(trimmed, excludeCards);
  }

  // Fetch the MTG cards from Scryfall cache or API
  const cardPromises = aiData.archetypes.map(async (archetype) => {
    try {
      const card = await getCardByName(archetype.cardName, archetype.role);
      if (card) {
        return card;
      }
    } catch {
      // ignore
    }

    // Fallback if specific card resolution encounters an issue
    const fallbackCard = await getCardByName("Ponder", archetype.role);
    return (
      fallbackCard || {
        id: `card-${Math.random()}`,
        name: archetype.cardName,
        type_line: "Sorcery",
        colors: ["U"],
        role: archetype.role,
      }
    );
  });

  const fetchedCards = await Promise.all(cardPromises);

  // Save new cards to history to prevent future repetition
  const newCardNames = fetchedCards.map((c) => c.name).filter(Boolean);
  saveCardsToRecentHistory(newCardNames);

  const reading: PsychicReading = {
    summary: aiData.summary,
    seekerJournal: journalText,
    fourPillarScry: aiData.fourPillarScry,
    archetypes: aiData.archetypes,
    fssResonance: aiData.fssResonance,
    reflectiveQuestions: aiData.reflectiveQuestions,
    noveltyMeta: {
      excludedCount: excludeCards.length,
      rotatedCards: newCardNames,
    },
  };

  return { reading, cards: fetchedCards };
};

import { MTGCard, PsychicReading } from "../types";
import { getCardByName } from "./scryfall";
import { generatePsychodynamicFallback } from "./archetypeFallback";

interface AIJournalResponse {
  summary: string;
  archetypes: {
    cardName: string;
    role: string;
    title: string;
    description: string;
    mechanicalMetaphor: string;
    flavorQuote?: string;
    colorPhilosophy: string;
  }[];
  reflectiveQuestions: string[];
}

export const analyzeJournalAndRecommend = async (journalText: string): Promise<{ reading: PsychicReading; cards: MTGCard[] }> => {
  const trimmed = journalText.trim();
  if (!trimmed) {
    throw new Error("Please write a reflection before consulting the Multiverse.");
  }

  let aiData: AIJournalResponse;

  try {
    const response = await fetch("/api/reflect", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ journalText: trimmed }),
    });

    if (response.ok) {
      aiData = await response.json();
    } else {
      // In case server returns a non-200, use the local algorithmic engine immediately
      aiData = generatePsychodynamicFallback(trimmed);
    }
  } catch (err) {
    console.warn("API request failed, invoking psychodynamic engine fallback:", err);
    aiData = generatePsychodynamicFallback(trimmed);
  }

  if (!aiData || !aiData.archetypes || !Array.isArray(aiData.archetypes) || aiData.archetypes.length < 3) {
    aiData = generatePsychodynamicFallback(trimmed);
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
    return fallbackCard || {
      id: `card-${Math.random()}`,
      name: archetype.cardName,
      type_line: "Sorcery",
      colors: ["U"],
      role: archetype.role
    };
  });

  const fetchedCards = await Promise.all(cardPromises);

  const reading: PsychicReading = {
    summary: aiData.summary,
    seekerJournal: journalText,
    archetypes: aiData.archetypes,
    reflectiveQuestions: aiData.reflectiveQuestions
  };

  return { reading, cards: fetchedCards };
};

import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI, Type } from "@google/genai";
import dotenv from "dotenv";
import { generatePsychodynamicFallback } from "./src/services/archetypeFallback";

dotenv.config();

let aiClient: GoogleGenAI | null = null;
let keyValidationFailed = false;

function getAIClient(): GoogleGenAI | null {
  if (keyValidationFailed) {
    return null;
  }

  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey || apiKey.trim() === "" || apiKey === "placeholder" || apiKey.includes("your_api_key")) {
    return null;
  }

  if (!aiClient) {
    aiClient = new GoogleGenAI({ apiKey });
  }
  return aiClient;
}

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(express.json());

  // Health check endpoint
  app.get("/api/health", (_req, res) => {
    res.json({ status: "ok", timestamp: new Date().toISOString() });
  });

  // Psychodynamic Scrying & MTG Recommendation Endpoint
  app.post("/api/reflect", async (req, res) => {
    const { journalText } = req.body;

    if (!journalText || typeof journalText !== "string" || journalText.trim().length < 5) {
      return res.status(400).json({ error: "Please provide a journal reflection with at least 5 characters." });
    }

    try {
      const ai = getAIClient();

      if (!ai) {
        const fallback = generatePsychodynamicFallback(journalText);
        return res.json(fallback);
      }

      const prompt = `You are a master psychodynamic intuitive, analytical counselor, and deep scholar of Magic: The Gathering lore, mechanics, and 5-color philosophy (White: Order, Duty & Morality; Blue: Intellect, Scrying & Transformation; Black: Ambition, Agency & Shadow-Work; Red: Passion, Impulse & Authenticity; Green: Growth, Harmony & Acceptance).

A seeker has shared this personal reflection of what is occupying their mind, emotions, and life:
"""
${journalText.trim()}
"""

YOUR TASK — EXECUTE THE ENHANCED 4-PILLAR RECOMMENDATION ALGORITHM:
Carefully deconstruct the seeker's conscious thoughts, emotional currents, underlying tensions, and unvoiced desires. Then, select EXACTLY THREE canonical, real Magic: The Gathering cards to form an archetypal triad:
- Triad 1 (Role: "The Root Anchor"): The foundational condition, subconscious anchor, or source reality underlying what they are feeling.
- Triad 2 (Role: "The Active Catalyst"): The immediate tension, emotional friction, energetic surge, or crucible currently challenging them.
- Triad 3 (Role: "The Horizon"): The guiding wisdom, transmutative energy, or higher archetype to integrate for growth and balance.

FOR EACH OF THE 3 CARDS, YOU MUST GROUND YOUR RECOMMENDATION IN THE 4 PILLARS:
1. PILLAR 1: MECHANICAL METAPHOR (Oracle Rules Text)
   - How does the card's actual gameplay mechanics/rules text (e.g., drawing cards, sacrificing resources, scrying, protection/phasing, ramping, counterspelling, graveyard recursion, life payment) function as an exact metaphor for the seeker's psychological process?
2. PILLAR 2: POETIC RESONANCE & LORE (Flavor Text)
   - What poetic quote, flavor text, or narrative lore associated with this card mirrors the seeker's lived emotional struggle? (Include a relevant quote or lore reference).
3. PILLAR 3: COLOR PHILOSOPHY (Mana Wheel Alignment)
   - Explain why the card's mana color alignment (White, Blue, Black, Red, Green, or Colorless/Multicolor) represents the psychological frequency needed to address or understand this part of their journey.
4. PILLAR 4: ARCHETYPAL FORM (Card Name & Symbolic Mirror)
   - Provide an evocative archetypal title and a rich synthesis of how this card stands as a mirror for their inner state.

CARD SELECTION CRITERIA:
- Choose real, official Magic: The Gathering cards with their exact canonical English names (e.g., "Cathartic Reunion", "Sylvan Library", "Path to Exile", "Thoughtseize", "Heroic Intervention", "Opt", "Ponder", "Restoration Angel", "Dark Confidant", "Teferi's Protection", "Crucible of Worlds", "Growth Spiral", "Balance", "Time Warp", "Faithless Looting", "Regrowth", "Birthing Pod", "Sol Ring", "Enlightened Tutor", "Swan Song", "Boseiju, Who Endures", etc.).
- Ensure all 3 cards are distinctly different cards and resonate deeply with the 4 pillars.

Return strictly valid JSON matching the schema.`;

      // Supported models
      const modelsToTry = [
        "gemini-2.5-flash-lite",
        "gemini-2.5-flash",
        "gemini-2.0-flash"
      ];

      let aiData: any = null;

      for (const model of modelsToTry) {
        try {
          const response = await ai.models.generateContent({
            model: model,
            contents: prompt,
            config: {
              responseMimeType: "application/json",
              responseSchema: {
                type: Type.OBJECT,
                required: ["summary", "archetypes", "reflectiveQuestions"],
                properties: {
                  summary: {
                    type: Type.STRING,
                    description: "A 2-3 paragraph deep psychodynamic overview synthesizing the seeker's emotional landscape."
                  },
                  archetypes: {
                    type: Type.ARRAY,
                    description: "Three card archetypal mirrors evaluating the 4 pillars across Root Anchor, Active Catalyst, and The Horizon.",
                    items: {
                      type: Type.OBJECT,
                      required: ["cardName", "role", "title", "description", "mechanicalMetaphor", "colorPhilosophy"],
                      properties: {
                        cardName: { type: Type.STRING, description: "The exact canonical English name of the real MTG card." },
                        role: { type: Type.STRING, description: "The triad role: 'The Root Anchor', 'The Active Catalyst', or 'The Horizon'." },
                        title: { type: Type.STRING, description: "Evocative archetypal concept title." },
                        description: { type: Type.STRING, description: "Core psychodynamic analysis connecting this archetype to the seeker." },
                        mechanicalMetaphor: { type: Type.STRING, description: "Pillar 1: Explicit explanation of how the card's Oracle rules mechanics symbolize the psychological action." },
                        flavorQuote: { type: Type.STRING, description: "Pillar 2: Poetic quote or flavor text reflection resonant with the seeker." },
                        colorPhilosophy: { type: Type.STRING, description: "Pillar 3: The mana color philosophy and its psychological frequency." }
                      }
                    }
                  },
                  reflectiveQuestions: {
                    type: Type.ARRAY,
                    description: "3 deep, tailored reflection questions for introspective journaling.",
                    items: { type: Type.STRING }
                  }
                }
              }
            }
          });

          if (response.text) {
            aiData = JSON.parse(response.text.trim());
            if (aiData && Array.isArray(aiData.archetypes) && aiData.archetypes.length >= 3) {
              break;
            }
          }
        } catch (mErr: any) {
          const errString = mErr?.message || "";
          if (errString.includes("API key not valid") || errString.includes("API_KEY_INVALID")) {
            // Mark validation failed to avoid repeated failed network requests and terminal noise
            keyValidationFailed = true;
            break;
          }
        }
      }

      if (aiData) {
        return res.json(aiData);
      }

      // If key is invalid or model failed, serve algorithmic engine smoothly
      const fallback = generatePsychodynamicFallback(journalText);
      return res.json(fallback);
    } catch {
      const fallback = generatePsychodynamicFallback(journalText);
      return res.json(fallback);
    }
  });

  // Vite middleware for development
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (_req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

startServer();

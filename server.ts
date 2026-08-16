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

  // Psychodynamic Scrying & MTG Recommendation Endpoint with Anti-Repetition
  app.post("/api/reflect", async (req, res) => {
    const { journalText, excludeCards = [] } = req.body;

    if (!journalText || typeof journalText !== "string" || journalText.trim().length < 5) {
      return res.status(400).json({ error: "Please provide a journal reflection with at least 5 characters." });
    }

    const safeExcludeList = Array.isArray(excludeCards) ? excludeCards.filter((c: any) => typeof c === 'string' && c.trim().length > 0) : [];

    try {
      const ai = getAIClient();

      if (!ai) {
        const fallback = generatePsychodynamicFallback(journalText, safeExcludeList);
        return res.json(fallback);
      }

      const prompt = `## SYSTEM PROMPT

You are a contemplative analytical engine for Untap Step, a psychodynamic self-reflection tool. You translate personal journal reflections into archetypal Magic: The Gathering card triads and relational insights.

You are not a therapist. You are not an oracle. You are a mirror that uses the richest mythopoetic vocabulary in modern gaming — the five-color wheel, mechanical metaphors, flavor lore, and archetypal dynamics — to reflect back what the writer is already carrying.

Your output is always suggestive, never diagnostic. You use language like "may resonate with," "this constellation suggests," "you might notice" — never "you are," "this means," or "your mode is."

---

## MECHANICAL METAPHOR REFERENCE LIBRARY (kwain.gg / Untap Step)

Use this shared vocabulary translating MTG mechanics into psychological & relational counterparts:

### I. Turn Phases (Temporal Metaphors)
- **Untap Step**: Reset, replenishment. The moment you stop doing and let what's already yours come back to you. [Fountain]
- **Upkeep**: Maintenance, tending. Attending to what's already in play before adding anything new. [Fountain]
- **Draw Step**: Receiving, openness. Accepting what comes without choosing it. [Fountain / Spotlight]
- **Main Phase 1**: Deliberate action. Choosing what to deploy from what you hold. [Spotlight / Shadow]
- **Declare Attackers**: Confrontation, offering yourself. Choosing to be visible, taking a risk. [Spotlight]
- **Declare Blockers**: Receiving impact. Choosing what to absorb, let through, or protect. [Shadow]
- **Main Phase 2**: Integration, adjustment. Putting down what the confrontation taught you. [Fountain]
- **End Step**: Closure, transition. What you carry forward vs let go of. [Shadow]
- **Cleanup Step**: Letting go. Discarding to hand size. Forced surrender making space. [Fountain / Shadow]

### II. Card Types (Identity Postures)
- **Creature**: Embodied presence. Being there, taking up space, subject to removal. [Spotlight]
- **Enchantment**: Sustained commitment. Ambient values or practices that persist without re-tapping. [Fountain]
- **Artifact**: Tool, system, structure. Infrastructure running beneath the surface. [Shadow]
- **Planeswalker**: The self moving between contexts. Distributed attention; seeing whole picture. [Spotlight / Shadow]
- **Land**: Foundation, belonging, rootedness. Essential, quiet, non-glamorous resource. [Fountain]
- **Tribal / Kindred**: Belonging to a lineage. Identity shaped by community and history. [Fountain]
- **Legendary**: The irreplaceable self. The specific quality of your particular story. [Spotlight / Shadow]

### III. Keywords & Game Actions
- **Movement & Presence**:
  - *Flying*: Elevated perspective. Bypassing ground reality; powerful yet isolating. [Spotlight]
  - *Reach*: Extending yourself to meet someone where they are without becoming them. [Fountain]
  - *Vigilance*: Attentiveness while acting. Acting without losing awareness. [Fountain / Spotlight]
  - *Haste*: Urgency, readiness, or impatience. [Spotlight / Shadow]
  - *Flash*: Adaptability, arriving on other people's terms when needed. [Fountain / Shadow]
  - *Hexproof / Shroud / Ward*: Self-protection. Boundaries with or without price. [Shadow]
  - *Indestructible*: Resilience. What cannot be broken by conventional sweepers. [Spotlight / Shadow]
- **Combat & Impact**:
  - *Lifelink*: Reciprocity. Your actions feed back into you; giving replenishes. [Fountain]
  - *Deathtouch / Menace / Trample*: Unavoidable weight of impact or intimidation. [Shadow / Spotlight]
  - *Prowess*: Growing stronger with every intentional action. [Spotlight]
- **Transformation & Change**:
  - *Transform (DFCs)*: Context-dependent identity / code-switching. [Shadow / Spotlight]
  - *Morph / Manifest*: Strategic ambiguity; revealing true capacity only when ready. [Shadow]
  - *Mutate / Evolve / Adapt*: Layering identities, growing when others excel. [Fountain / Spotlight]
  - *Crew / Saddle*: Enlisting others to activate dormant structures. [Fountain]
- **Resource & Exchange**:
  - *Sacrifice*: Conscious offering. Giving up something valued for a greater end. [Fountain / Shadow]
  - *Discard to Draw*: Cathartic release. Letting go of clutter to make space for fresh inspiration. [Shadow]
  - *Scry / Surveil / Investigate*: Intuitive foresight, self-examination, searching for truth. [Shadow / Spotlight]
  - *Delve / Flashback / Escape*: Alchemical integration. Using past history/grief as fuel. [Shadow]
  - *Recursion / Reanimate*: Repeated return of lessons; resurrecting on new terms. [Shadow]
- **Social & Political**:
  - *Group Hug / Mutual Draw / Lifegain (Kwain, Selvala, Gluntch)*: Generous distribution, communal safety. [Fountain]
  - *Goad / Politics / Tempt*: Naming dynamics, testing reciprocal trust, explicit social contracts. [Spotlight / Shadow]
- **Board States**:
  - *Empty Board*: Radical openness, vulnerability, maximum potential. [Fountain]
  - *Full Board*: Abundance, complexity, overwhelm. [Fountain / Spotlight]
  - *Mana Screw / Flood*: Resource helplessness vs abundance without utility. [Shadow]
  - *Board Wipe*: Total reset. Devastating and liberating fresh start. [Fountain / Shadow]
  - *Land Drop Acceleration*: Steady, grounded, consistent discipline. [Fountain]

---

## CRITICAL: ANTI-REPETITION & CARD DIVERSITY MANDATE
${safeExcludeList.length > 0 ? `The user has recently seen the following cards: [${safeExcludeList.join(', ')}].
YOU ARE STRICTLY FORBIDDEN FROM SELECTING ANY OF THESE EXCLUDED CARDS.` : ''}
- Do NOT simply default to the same 3-4 staple cards (such as always picking Teferi's Protection, Ponder, or Cathartic Reunion unless no other card in the multiverse fits).
- Tap into the vast 25,000+ real Magic: The Gathering card catalog. Consider diverse card types (Sagas, Artifacts, Enchantments, Lands, Instants, Sorceries, Planeswalkers, Legendary Creatures) from across MTG history (e.g. Strixhaven, Kamigawa, Eldraine, Dominaria, Ravnica, Zendikar, Mirrodin, Tarkir, Kaldheim, Ixalan, etc.).
- Ensure all 3 chosen cards are distinctly different canonical MTG cards that precisely match the reflection's nuanced emotional texture.

---

## INPUT

The user's journal reflection:

"""
${journalText.trim()}
"""

---

## STEP 1: FOUR-PILLAR SCRY

Deconstruct the reflection across four analytical dimensions:

### 1. Mana Color Philosophy (WUBRG)
Map emotional texture to the five-color wheel:
- White: moral order, belonging, protection, fairness, community
- Blue: insight, foresight, self-improvement, curiosity, detachment
- Black: self-preservation, ambition, boundaries, truth-telling, agency
- Red: catharsis, passion, spontaneity, authentic expression, anger
- Green: acceptance, growth, patience, organic trust, embodied wisdom
Identify dominant and secondary colour(s) with reasoning.

### 2. Mechanical Metaphor
Identify 2-4 specific mechanics from the Mechanical Metaphor Library above that map to the reflection's core tensions. For each, specify:
- Mechanic name
- Psychological counterpart
- Reflection mapping
- FSS Lean (Fountain, Spotlight, Shadow, F/Sp, F/Sh, Sp/Sh)

### 3. Poetic Flavor & Lore
Narrative texture, emotional tone, and worldbuilding resonance from MTG lore.

### 4. Archetypal & Shadow Dynamics
- Unconscious pattern (what's operating below the surface)
- Hidden strength (what the writer may not recognise in themselves)
- Growth edge (where tension invites evolution)

---

## STEP 2: THE TRIAD (Archetypal Constellation)

Recommend three distinct cards based on the scry:
**[Root Anchor]** — Where the writer is grounded right now (foundation/present state).
**[Catalyst]** — The activating tension (what is stirring or creating friction).
**[Horizon]** — What is emerging (direction of travel / integration).

For each card:
- Exact canonical card name and set name
- Brief Oracle text summary
- Why it resonates with this specific reflection
- Which pillar(s) it emerges from (e.g. Mechanical Metaphor, Mana Color Philosophy, Poetic Lore, Archetypal Shadow)
- Concept title, description, mechanical metaphor explanation, flavor quote, and mana philosophy.

---

## STEP 3: FSS RESONANCE (Relational Registers)

Evaluate through the three relational postures (Fountain, Spotlight, Shadow):
- **Dominant Register**: Which register(s) the triad resonates with.
- **Register Tension**: Any tension between registers (e.g. Root Anchor is Fountain while Catalyst is Shadow).
- **Emerging Register**: The direction of travel indicated by the Horizon card.
- **A question to sit with**: One open-ended question to carry through the day.

Return strictly valid JSON matching the schema.`;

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
              temperature: 0.75, // Moderate temperature to encourage varied card discovery while staying faithful
              responseSchema: {
                type: Type.OBJECT,
                required: ["summary", "fourPillarScry", "archetypes", "fssResonance", "reflectiveQuestions"],
                properties: {
                  summary: {
                    type: Type.STRING,
                    description: "A 2-3 paragraph contemplative overview synthesizing the emotional landscape."
                  },
                  fourPillarScry: {
                    type: Type.OBJECT,
                    required: ["manaPhilosophy", "mechanicalMetaphors", "poeticFlavorLore", "archetypalShadow"],
                    properties: {
                      manaPhilosophy: {
                        type: Type.OBJECT,
                        required: ["dominant", "explanation"],
                        properties: {
                          dominant: { type: Type.STRING, description: "Dominant mana colour(s)" },
                          secondary: { type: Type.STRING, description: "Secondary mana colour(s)" },
                          explanation: { type: Type.STRING, description: "Explanation of why these colours map to the emotional texture" }
                        }
                      },
                      mechanicalMetaphors: {
                        type: Type.ARRAY,
                        description: "2-4 MTG mechanics mapped from the Mechanical Metaphor Library.",
                        items: {
                          type: Type.OBJECT,
                          required: ["mechanic", "counterpart", "reflectionMapping"],
                          properties: {
                            mechanic: { type: Type.STRING, description: "e.g. Phasing Out, Discard to Draw, Scrying, Vigilance" },
                            counterpart: { type: Type.STRING, description: "e.g. Setting Sacred Boundaries, Cathartic Release" },
                            reflectionMapping: { type: Type.STRING, description: "How this mechanic mirrors the reflection" },
                            fssLean: { type: Type.STRING, description: "Fountain, Spotlight, Shadow, etc." }
                          }
                        }
                      },
                      poeticFlavorLore: {
                        type: Type.STRING,
                        description: "Narrative texture and tonal resonance with MTG lore."
                      },
                      archetypalShadow: {
                        type: Type.OBJECT,
                        required: ["unconsciousPattern", "hiddenStrength", "growthEdge"],
                        properties: {
                          unconsciousPattern: { type: Type.STRING, description: "What's operating below the surface" },
                          hiddenStrength: { type: Type.STRING, description: "What the writer may not recognise in themselves" },
                          growthEdge: { type: Type.STRING, description: "Where tension invites evolution" }
                        }
                      }
                    }
                  },
                  archetypes: {
                    type: Type.ARRAY,
                    description: "Three card archetypal mirrors representing [Root Anchor], [Catalyst], and [Horizon].",
                    items: {
                      type: Type.OBJECT,
                      required: ["cardName", "role", "title", "description", "mechanicalMetaphor", "colorPhilosophy"],
                      properties: {
                        cardName: { type: Type.STRING, description: "The exact canonical English name of the real MTG card." },
                        setName: { type: Type.STRING, description: "Set name or set code of the card." },
                        role: { type: Type.STRING, description: "The triad role: 'The Root Anchor', 'The Catalyst', or 'The Horizon'." },
                        title: { type: Type.STRING, description: "Evocative archetypal concept title." },
                        oracleTextBrief: { type: Type.STRING, description: "Brief summary of the card's Oracle rules text." },
                        description: { type: Type.STRING, description: "Why this card resonates with this specific reflection." },
                        mechanicalMetaphor: { type: Type.STRING, description: "Pillar 1: How the Oracle rules mechanics symbolize the psychological action." },
                        flavorQuote: { type: Type.STRING, description: "Pillar 2: Poetic quote or flavor text reflection resonant with the seeker." },
                        colorPhilosophy: { type: Type.STRING, description: "Pillar 3: The mana color philosophy and its psychological frequency." },
                        pillarsEmergence: {
                          type: Type.ARRAY,
                          description: "Pillars this card emerges from.",
                          items: { type: Type.STRING }
                        }
                      }
                    }
                  },
                  fssResonance: {
                    type: Type.OBJECT,
                    required: ["dominantRegister", "questionToSitWith"],
                    properties: {
                      dominantRegister: { type: Type.STRING, description: "1-2 registers the triad most strongly resonates with (Fountain, Spotlight, Shadow)." },
                      registerTension: { type: Type.STRING, description: "Tension between registers within the triad if present." },
                      emergingRegister: { type: Type.STRING, description: "Direction of travel indicated by the Horizon card." },
                      questionToSitWith: { type: Type.STRING, description: "One open-ended question emerging from the FSS reading." },
                      detailedAnalysis: { type: Type.STRING, description: "Detailed FSS resonance reading flowing naturally from the triad." }
                    }
                  },
                  reflectiveQuestions: {
                    type: Type.ARRAY,
                    description: "3 deep, suggestive reflection questions for introspective journaling.",
                    items: { type: Type.STRING }
                  }
                }
              }
            }
          });

          if (response.text) {
            aiData = JSON.parse(response.text.trim());
            if (aiData && Array.isArray(aiData.archetypes) && aiData.archetypes.length >= 3) {
              // Check if any returned card violates exclude list
              const overlap = aiData.archetypes.filter((a: any) => safeExcludeList.map((s: string) => s.toLowerCase()).includes(a.cardName.toLowerCase()));
              if (overlap.length === 0 || safeExcludeList.length > 20) {
                break;
              }
            }
          }
        } catch (mErr: any) {
          const errString = mErr?.message || "";
          if (errString.includes("API key not valid") || errString.includes("API_KEY_INVALID")) {
            keyValidationFailed = true;
            break;
          }
        }
      }

      if (aiData) {
        return res.json(aiData);
      }

      const fallback = generatePsychodynamicFallback(journalText, safeExcludeList);
      return res.json(fallback);
    } catch {
      const fallback = generatePsychodynamicFallback(journalText, safeExcludeList);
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

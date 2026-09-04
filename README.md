# Untap Step 🔮

> A psychodynamic self-reflection tool that translates your journal reflections into archetypal Magic: The Gathering card triads.

I built **Untap Step** because I’ve always found Magic: The Gathering to be far more than just a strategic trading card game. Over thirty years of design, Magic has created one of modern culture’s richest mythopoetic lexicons—spanning a five-color philosophical wheel, intricate mechanical metaphors, and vivid flavor lore. 

In competitive play, the *Untap Step* is the very first phase of your turn: the moment you restore your exhausted resources, reset your permanents, and prepare your mind for what lies ahead. I wanted to build a contemplative digital sanctuary where you can do the exact same thing for your inner life—inscribe your thoughts, reset your mental bandwidth, and uncover symbolic clarity through the Multiverse.

You can view Untap Step here: https://untap-step.ai.studio/

---

## Why Untap Step?

Traditional journaling prompts often feel generic or clinical, while standard card games focus purely on competitive optimization and meta-efficiency. **Untap Step** bridges the gap between psychodynamic self-inquiry, game design semiotics, and the archetypal universe of MTG.

By analyzing the emotional texture, dilemmas, and subtext of your writing across a proprietary **4-Pillar Algorithmic Scry**, Untap Step recommends a tailored **Triad** of symbolic cards:
1. **The Root Anchor:** The foundational psychological reality or emotional baseline currently grounding you.
2. **The Active Catalyst:** The dynamic agency, conflict, or actionable force stirring within your subconscious.
3. **The Horizon:** The emerging potential, integration, or perspective calling you forward.

---

## The Core: 4-Pillar Algorithmic Scry

Every reflection is deconstructed across four distinct analytical dimensions:

```
                  ┌──────────────────────────────────────────────┐
                  │                 Untap Step                   │
                  │   (Inscribed Reflection & Intent Analysis)   │
                  └──────────────────────┬───────────────────────┘
                                         │
                                         ▼
                  ┌──────────────────────────────────────────────┐
                  │          4-Pillar Recommendation             │
                  │  ┌───────────────┬────────────────────────┐  │
                  │  │ 1. Mana Wheel │ 2. Mechanical Metaphor │  │
                  │  │  (WUBRG Axis) │   (kwain.gg Library)   │  │
                  │  ├───────────────┼────────────────────────┤  │
                  │  │ 3. Flavor Lore│ 4. Archetypal Shadow   │  │
                  │  │  (Mythopoetics) (FSS Register Dynamics)│  │
                  │  └───────────────┴────────────────────────┘  │
                  └──────────────────────┬───────────────────────┘
                                         │
                                         ▼
                  ┌──────────────────────────────────────────────┐
                  │               The Scryfall Engine            │
                  │  (Two-Tier Cached Database & Resolution)     │
                  └──────────────────────┬───────────────────────┘
                                         │
                                         ▼
                  ┌──────────────────────────────────────────────┐
                  │          Archetypal Constellation            │
                  │   [Root Anchor] • [Catalyst] • [Horizon]     │
                  │  + Dominant Mana Resonance & Self-Inquiries  │
                  │  + Anti-Repetition & Multi-Deck Rotation     │
                  └──────────────────────────────────────────────┘
```

1. **Mana Color Philosophy (WUBRG):** Maps emotional states to the 5-color wheel (e.g., White's quest for moral order, Blue's hunger for insight, Black's self-preservation, Red's raw emotional catharsis, Green's organic acceptance).
2. **Mechanical Metaphor (kwain.gg Lexicon):** Translates game mechanics and turn phases into psychological counterparts:
   - *Turn Phases (Temporal Metaphors):* Untap Step (Reset & Replenishment), Upkeep (Daily Maintenance & Tending), Draw Step (Receiving & Openness), Main Phase 1 (Deliberate Action), Declare Attackers (Confrontation), Declare Blockers (Receiving Impact), Main Phase 2 (Integration), End Step (Closure), Cleanup Step (Letting Go).
   - *Card Types (Identity Postures):* Creature (Embodied Presence), Enchantment (Sustained Commitment), Artifact (Subsurface Systems), Planeswalker (Distributed Attention), Land (Foundational Roots), Tribal/Kindred (Lineage Belonging), Legendary (Irreplaceable Self).
   - *Movement, Combat & Resource Keywords:* Phasing Out (Sacred Boundaries), Hexproof/Ward (Boundary Costs), Lifelink (Reciprocity), Delve/Escape (Alchemical Past Integration), Scrying (Intuitive Foresight), Group Hug (Mutual Flourishing).
3. **Poetic Flavor & Lore:** Evaluates narrative quotes and worldbuilding resonance to reflect your subjective emotional tone.
4. **Archetypal & Shadow Dynamics (FSS Registers):** Identifies unconscious patterns, hidden strengths, and growth edges across the **Fountain (F)**, **Spotlight (Sp)**, and **Shadow (Sh)** registers.

---

## What's New & Key Features

- **Mechanical Metaphor Library & Interactive Browser:**
  - Full integration of the comprehensive `kwain.gg` vocabulary mapping MTG mechanical systems directly to psychological counterparts.
  - Searchable, category-filtered **Algorithm Primer & Metaphor Library** modal with direct keyword lookup, psychological descriptions, and representative card examples.
- **Anti-Repetition & Card Novelty Rotation Engine:**
  - **Dynamic Card Pool Rotation:** Every generated card is tracked across a rolling history cache to prevent repetitive recommendations and encourage discovery across Magic's 25,000+ card library (including Sagas, Enchantments, Lands, and historic Legends).
  - **"Explore Alternate Cards" (Reroll Action):** Instantly rotate out the current card triad and discover an alternate archetypal perspective for the same journal reflection with a single click.
  - **Novelty Pool Inspector:** View the current excluded rotation pool inside the primer modal with the ability to clear cache whenever desired.
- **Empathetic AI Scrying:** Powered by Gemini 3.7 Flash via server-side API proxy, delivering deep psychodynamic synthesis, archetypal breakdowns, and guided self-inquiry prompts with minimal latency.
- **Scryfall Dual-Tier Database Caching:**
  - **Memory Cache (RAM):** Instantaneous $O(1)$ lookups for active card sessions.
  - **Persistent Local Database (`localStorage`):** Retains card art, Oracle rules, and lore across visits, eliminating redundant network requests.
  - **Throttled API Pipeline:** Respects Scryfall’s rate-limit requirements with robust fallback handling.
- **Dominant Mana Resonance:** Automatically computes your composite color identity (e.g., *Izzet Epiphany*, *Selesnya Wholeness*, *Dimir Depths*, *Golgari Renewal*) and displays its core psychological dimension.
- **Interactive Card Inspector Modal:** Tap or click any card image or title to inspect full high-resolution artwork, exact Oracle text, mana costs, and flavor lore.
- **Export & Share Pipeline:** 
  - **Copy Reading to Clipboard:** Instant markdown formatting of the reflection, mana resonance, triad breakdowns, and reflective questions.
  - **Download Note (`.md`):** One-click export for Obsidian, Notion, or personal archives.
- **Fluid Keyboard & Touch UX:**
  - `Cmd + Enter` / `Ctrl + Enter` instant consultation shortcut.
  - Quick-clear button for prompt swapping.
  - Accessible $\ge 44\text{px}$ touch targets across mobile, tablet, and desktop viewports.

---

## How to Get Started

1. **Inscribe Your Thought:** Write freely in the reflection area about what is occupying your mind, heart, or life. 
2. **Archetypal Sparks:** If you feel stuck, tap one of the suggested sparks (*Creative Burnout*, *Boundaries & Agency*, *The Decision Threshold*, etc.) as a starting seed.
3. **Consult the Multiverse:** Press `Cmd + Enter` or click **Consult the Multiverse**.
4. **Sit with the Triad:** Explore your psychological analysis, flip between **Analysis**, **Mechanics**, and **Lore** tabs, and click any card to inspect full-size card art.
5. **Rotate & Explore Alternates:** Tap **Explore Alternate Cards** if you want to scry an alternate symbolic triad for the exact same reflection.
6. **Browse the Metaphor Primer:** Open the **Algorithm Primer & Metaphors** modal anytime to study how turn phases, card types, and keywords mirror human consciousness.
7. **Take the Reading with You:** Click **Copy Reading** or **Download Note** to save the inquiry into your personal journal.

---

## Technology Stack

| Technology | Purpose | Key Benefit |
| :--- | :--- | :--- |
| **React 18** | UI Framework | Declarative, component-driven reactive interface. |
| **Vite + Express** | Build & Server Architecture | Fast dev workflow and secure server-side API key proxying. |
| **TypeScript** | Language | Strict end-to-end type safety for MTG card schemas and psychodynamic responses. |
| **Gemini 3.7 Flash** | AI Engine | High-speed, cost-effective structured psychodynamic and archetypal synthesis. |
| **Scryfall API** | Card Knowledge Base | Real-time card metadata, Oracle rules text, and high-resolution art. |
| **Tailwind CSS** | Styling System | High-contrast, dark-mode styling with zero CSS bloat. |
| **Motion** | Animations | Hardware-accelerated UI transitions and modal physics. |
| **Lucide React** | Iconography | Clean, legible vector icons. |

---

## A Note on the Build

I didn’t build this as a fortune-telling gimmick or an oracle that predicts your future. I built it as a mirror—a structured, creative way to step back from the noise of daily life and examine your thoughts through the lens of one of the richest artistic and mechanical vocabularies ever designed.

Whenever you find your mental resources exhausted, take your **Untap Step**.

*Technical Note: Built through iterative development in Google AI Studio. Your written reflections and cached card records stay private in your local browser session.*

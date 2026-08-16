# Untap Step 🔮

> A psychodynamic self-reflection tool that translates your journal reflections into archetypal Magic: The Gathering card triads.

I built **Untap Step** because I’ve always found Magic: The Gathering to be far more than just a strategic trading card game. Over thirty years of design, Magic has created one of modern culture’s richest mythopoetic lexicons—spanning a five-color philosophical wheel, intricate mechanical metaphors, and vivid flavor lore. 

In competitive play, the *Untap Step* is the very first phase of your turn: the moment you restore your exhausted resources, reset your permanents, and prepare your mind for what lies ahead. I wanted to build a contemplative digital sanctuary where you can do the exact same thing for your inner life—inscribe your thoughts, reset your mental bandwidth, and uncover symbolic clarity through the Multiverse.

---

## Why Untap Step?

Traditional journaling prompts often feel generic or clinical, while standard card games focus purely on competitive optimization and meta-efficiency. **Untap Step** bridges the gap between psychodynamic self-inquiry and the archetypal universe of MTG.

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
                  │  ├───────────────┼────────────────────────┤  │
                  │  │ 3. Flavor Lore│ 4. Archetypal Shadow   │  │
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
                  └──────────────────────────────────────────────┘
```

1. **Mana Color Philosophy (WUBRG):** Maps emotional states to the 5-color wheel (e.g., White's quest for moral order, Blue's hunger for insight, Black's self-preservation, Red's raw emotional catharsis, Green's organic acceptance).
2. **Mechanical Metaphor:** Translates game mechanics into psychological counterparts (e.g., *Discarding to Draw* $\rightarrow$ Cathartic Release; *Phasing Out* $\rightarrow$ Setting Sacred Boundaries; *Scrying* $\rightarrow$ Intuitive Foresight).
3. **Poetic Flavor & Lore:** Evaluates narrative quotes and worldbuilding resonance to reflect your subjective emotional tone.
4. **Archetypal & Shadow Dynamics:** Identifies unconscious patterns, hidden strengths, and growth edges.

---

## Features

- **Empathetic AI Scrying:** Powered by `gemini-3.1-flash-lite`, delivering deep psychodynamic synthesis, archetypal breakdowns, and guided self-inquiry prompts with minimal latency and optimal efficiency.
- **Scryfall Dual-Tier Database Caching:**
  - **Memory Cache (RAM):** Instantaneous $O(1)$ lookups for active card sessions.
  - **Persistent Local Database (`localStorage`):** Retains card art, Oracle rules, and lore across visits, completely eliminating redundant network requests.
  - **Throttled API Pipeline:** Respects Scryfall’s rate-limit requirements (60ms queue intervals).
- **Dominant Mana Resonance:** Automatically computes your composite color identity (e.g., *Izzet Epiphany*, *Selesnya Wholeness*, *Dimir Depths*) and displays its core psychological dimension.
- **Interactive Card Inspector Modal:** Tap or click any card image or title to inspect full high-resolution artwork, exact Oracle text, mana costs, and flavor lore.
- **Export & Share Pipeline:** 
  - **Copy Reading to Clipboard:** Instant markdown formatting of the reflection, mana resonance, triad breakdowns, and reflective questions.
  - **Download Note (`.md`):** One-click export for Obsidian, Notion, or personal archives.
- **Fluid Keyboard & Touch UX:**
  - `Cmd + Enter` / `Ctrl + Enter` instant consultation shortcut.
  - Quick-clear button for prompt swapping.
  - Accessible $\ge 44\text{px}$ touch targets across mobile and tablet viewports.

---

## How to Get Started

1. **Inscribe Your Thought:** Write freely in the reflection area about what is occupying your mind, heart, or life. 
2. **Archetypal Sparks:** If you feel stuck, tap one of the suggested sparks (*Creative Burnout*, *Boundaries & Agency*, *The Decision Threshold*, etc.) as a starting seed.
3. **Consult the Multiverse:** Press `Cmd + Enter` or click **Consult the Multiverse**.
4. **Sit with the Triad:** Explore your psychological analysis, flip between **Analysis**, **Mechanics**, and **Lore** tabs, and click any card to inspect full-size card art.
5. **Take the Reading with You:** Click **Copy Reading** or **Download Note** to save the inquiry into your personal journal.

---

## Technology Stack

| Technology | Purpose | Key Benefit |
| :--- | :--- | :--- |
| **React 18** | UI Framework | Declarative, component-driven reactive interface. |
| **Vite** | Build Tool | Lightning-fast development builds and tree-shaken production bundles. |
| **TypeScript** | Language | Strict end-to-end type safety for MTG card schemas and psychodynamic responses. |
| **Gemini 3.1 Flash Lite** | AI Engine | High-speed, cost-effective structured psychodynamic and archetypal synthesis. |
| **Scryfall API** | Card Knowledge Base | Real-time card metadata, Oracle rules text, and high-resolution art. |
| **Tailwind CSS** | Styling System | High-contrast, dark-mode styling with zero CSS bloat. |
| **Motion** | Animations | Hardware-accelerated UI transitions and modal physics. |
| **Lucide React** | Iconography | Clean, legible vector icons. |

---

## A Note on the Build

I didn’t build this as a fortune-telling gimmick or an oracle that predicts your future. I built it as a mirror—a structured, creative way to step back from the noise of daily life and examine your thoughts through the lens of one of the richest artistic and mechanical vocabularies ever designed.

Whenever you find your mental resources exhausted, take your **Untap Step**.

*Technical Note: Built through iterative development in Google AI Studio. Your written reflections and cached card records stay private in your local browser session.*

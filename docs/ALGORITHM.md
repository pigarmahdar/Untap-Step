# Enhanced 4-Pillar Recommendation Algorithm Primer

## Overview
**Tapping In** utilizes the **Enhanced 4-Pillar Recommendation Algorithm** to transform natural language reflections, stream-of-consciousness journaling, and emotional inquiries into a 3-card psychodynamic Magic: The Gathering triad.

Rather than performing simple keyword matching or relying purely on card titles, the engine performs psychodynamic deconstruction across four foundational dimensions of Magic card design and philosophy.

---

## The Four Pillars

### 1. Mechanical Metaphor (Oracle Rules Text)
* **Definition**: How the card's physical rules and gameplay mechanisms operate in Magic: The Gathering.
* **Psychological Translation**: Card mechanics are treated as direct metaphors for cognitive and emotional behaviors:
  * **Sacrifice / Rebirth**: Letting go of an outgrown habit, relationship, or identity to catalyze fresh growth.
  * **Scry / Card Draw / Search**: Seeking intellectual clarity, prioritizing mental focus, and uncovering unvoiced truths.
  * **Protection / Phasing**: Setting healthy psychological boundaries and shielding oneself from emotional depletion.
  * **Mana Ramp / Expansion**: Cultivating inner endurance, patience, and foundational energy reserves.
  * **Exile / Cleansing**: Irrevocably putting past burdens to rest.

### 2. Poetic Lore & Resonance (Flavor Text)
* **Definition**: The narrative quotes, worldbuilding, and poetic reflections inscribed onto the card.
* **Psychological Translation**: Decades of lore provide philosophical reflections on perseverance, courage, grief, and self-mastery. The algorithm identifies flavor text quotes that speak directly to the seeker's current lived experience.

### 3. The 5-Color Mana Wheel (Mana Philosophy)
* **Definition**: Magic's five colors representing fundamental human motivations and worldviews:
  * **White (Plains)**: Duty, order, morality, peace, structural harmony, collective responsibility.
  * **Blue (Islands)**: Intellect, curiosity, adaptation, mastery, emotional objectivity.
  * **Black (Swamps)**: Autonomy, agency, ambition, shadow-work, pragmatism, self-sovereignty.
  * **Red (Mountains)**: Passion, authenticity, impulse, raw emotion, creative fire, courage.
  * **Green (Forests)**: Acceptance, natural growth, interconnectedness, instinct, grounded patience.
* **Psychological Translation**: Matches the emotional frequency required to balance or illuminate the seeker's state.

### 4. Archetypal Triad Structuring (Symbolic Form)
* **Definition**: Orchestrating three cards into a classic psychodynamic triad:
  * **The Root Anchor (Card 1)**: The subconscious reality, origin condition, or emotional anchor beneath what the seeker is consciously feeling.
  * **The Active Catalyst (Card 2)**: The immediate tension, crucible, energetic surge, or challenge currently demanding attention.
  * **The Horizon (Card 3)**: The transmutative wisdom, integration point, or higher archetype to step into for balance.

---

## Technical Architecture & Pipeline

```
[ Seeker Journal Text ]
          │
          ▼
[ Gemini 3.7 Flash Model ] ──► Psychodynamic semantic parsing
          │               ──► 4-Pillar alignment (Oracle, Lore, Mana, Triad)
          │               ──► Canonical MTG card selection & synthesis
          ▼
[ Scryfall Live Multiverse API ] ──► Real-time card asset resolution
          │                    ──► Hi-res art & frame extraction
          ▼
[ Ambient Theme Engine ] ──► Dynamic color-shifting canvas reflecting mana identities
          │
          ▼
[ Interactive Constellation ] ──► 3-Card Triad with deep mechanical & lore breakdowns
```

---

## Live Verification & Resilience
- **Real Card Canonical Matching**: Card names are verified against the official Scryfall database via exact, fuzzy, and query fallbacks.
- **Double-Faced Card Handling**: Supports transform and modal double-faced cards (MDFCs) to ensure high-fidelity imagery and complete oracle text.
- **Responsive Dynamic Themes**: The visual environment harmonizes with the mana identity of the generated cards.

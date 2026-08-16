export interface MetaphorEntry {
  term: string;
  category: 'turn_phase' | 'card_type' | 'movement_presence' | 'combat_conflict' | 'transformation_change' | 'resource_exchange' | 'social_political' | 'board_state' | 'meta_mechanic';
  psychologicalCounterpart: string;
  fssLean: string;
  notes: string;
  representativeCards: string[];
}

export const MECHANICAL_METAPHOR_LIBRARY: MetaphorEntry[] = [
  // I. Turn Phases
  {
    term: "Untap Step",
    category: "turn_phase",
    psychologicalCounterpart: "Reset, replenishment. The moment you stop doing and let what's already yours come back to you.",
    fssLean: "F",
    notes: "Returning to full capacity before acting. The foundation of FSS.",
    representativeCards: ["Seedborn Muse", "Awakening", "Wilderness Reclamation", "Unwind", "Reset"]
  },
  {
    term: "Upkeep",
    category: "turn_phase",
    psychologicalCounterpart: "Maintenance, tending. Attending to what's already in play before adding anything new. Checking commitments, honoring obligations.",
    fssLean: "F",
    notes: "The quiet work of care that nobody sees.",
    representativeCards: ["Smothering Tithe", "Phyrexian Arena", "Rhystic Study", "Sylvan Library", "Braids, Conjurer Adept"]
  },
  {
    term: "Draw Step",
    category: "turn_phase",
    psychologicalCounterpart: "Receiving, openness. Accepting what comes without choosing it.",
    fssLean: "F/Sp",
    notes: "The practice of receiving gifts, feedback, or unplanned information.",
    representativeCards: ["Kwain, Itinerant Meddler", "Howling Mine", "Font of Mythos", "Rites of Flourishing", "Secret Rendezvous"]
  },
  {
    term: "Main Phase 1",
    category: "turn_phase",
    psychologicalCounterpart: "Deliberate action. Choosing what to deploy from what you hold.",
    fssLean: "Sp/Sh",
    notes: "Where strategy becomes visible. What you put forward first speaks to your values.",
    representativeCards: ["Enlightened Tutor", "Demonic Tutor", "Idyllic Tutor", "Fabricate", "Mystical Tutor"]
  },
  {
    term: "Declare Attackers",
    category: "turn_phase",
    psychologicalCounterpart: "Confrontation, offering yourself. Choosing to be visible, taking a risk.",
    fssLean: "Sp",
    notes: "The moment of commitment. Being honest about what you want.",
    representativeCards: ["Aurelia, the Warleader", "Karlach, Fury of Avernus", "Adeline, Resplendent Cathar", "Iroas, God of Victory"]
  },
  {
    term: "Declare Blockers",
    category: "turn_phase",
    psychologicalCounterpart: "Receiving impact. Choosing what to absorb, what to let through, what to protect.",
    fssLean: "Sh",
    notes: "In relationships: what you let affect you and what you shield yourself from.",
    representativeCards: ["Wall of Omens", "Selfless Savior", "Mother of Runes", "Kami of False Hope", "Fog"]
  },
  {
    term: "Main Phase 2",
    category: "turn_phase",
    psychologicalCounterpart: "Integration, adjustment. Doing what you couldn't do before the confrontation.",
    fssLean: "F",
    notes: "Where you put down what the confrontation taught you.",
    representativeCards: ["Second Sunrise", "Faith's Reward", "Regrowth", "Eternal Witness", "Cosmic Rebirth"]
  },
  {
    term: "End Step",
    category: "turn_phase",
    psychologicalCounterpart: "Closure, transition. The boundary between now and next.",
    fssLean: "Sh",
    notes: "The moment of honest accounting: what changed, what didn't, what you're still holding.",
    representativeCards: ["Nexus of Fate", "Wilderness Reclamation", "Thassa, Deep-Dwelling", "Conjurer's Closet"]
  },
  {
    term: "Cleanup Step",
    category: "turn_phase",
    psychologicalCounterpart: "Letting go. Discarding to hand size. Releasing what no longer serves.",
    fssLean: "F/Sh",
    notes: "The forced surrender that creates space.",
    representativeCards: ["Reliquary Tower", "Thought Vessel", "Decanter of Endless Water", "One with Nothing"]
  },

  // II. Card Types
  {
    term: "Creature",
    category: "card_type",
    psychologicalCounterpart: "Embodied presence. Being there, taking up space, subject to removal.",
    fssLean: "Sp",
    notes: "The posture of someone who is fully present in the room and therefore vulnerable.",
    representativeCards: ["Esper Sentinel", "Selfless Spirit", "Birds of Paradise", "Noble Hierarch", "Delver of Secrets"]
  },
  {
    term: "Enchantment",
    category: "card_type",
    psychologicalCounterpart: "Sustained commitment. A value, relationship, or practice that persists.",
    fssLean: "F",
    notes: "Enchantments don't tap. Ambient, persistent commitment.",
    representativeCards: ["Ghostly Prison", "Sphere of Safety", "Propaganda", "Mirari's Wake", "Sterling Grove"]
  },
  {
    term: "Artifact",
    category: "card_type",
    psychologicalCounterpart: "Tool, system, structure. An infrastructure running beneath the surface.",
    fssLean: "Sh",
    notes: "The quiet scaffolding that keeps the machine moving.",
    representativeCards: ["Crucible of Worlds", "Aetherflux Reservoir", "Alhammarret's Archive", "Panharmonicon", "Mox Amber"]
  },
  {
    term: "Planeswalker",
    category: "card_type",
    psychologicalCounterpart: "The self that moves between contexts. Distributed attention.",
    fssLean: "Sp/Sh",
    notes: "The cost and power of being the one who sees the whole picture.",
    representativeCards: ["Tamiyo, the Moon Sage", "Teferi, Time Raveler", "Elspeth, Sun's Champion", "Ugin, the Spirit Dragon"]
  },
  {
    term: "Land",
    category: "card_type",
    psychologicalCounterpart: "Foundation, belonging, rootedness. Where you come from.",
    fssLean: "F",
    notes: "The most essential and least glamorous resource.",
    representativeCards: ["Boseiju, Who Endures", "Otawara, Soaring City", "Field of the Dead", "Ancient Tomb", "Nykthos, Shrine to Nyx"]
  },
  {
    term: "Tribal / Kindred",
    category: "card_type",
    psychologicalCounterpart: "Belonging to a lineage. Identity shaped by community and history.",
    fssLean: "F",
    notes: "Carrying the patterns of your lineage and community.",
    representativeCards: ["Realmwalker", "Door of Destinies", "Vanquisher's Banner", "Herald's Horn"]
  },
  {
    term: "Legendary",
    category: "card_type",
    psychologicalCounterpart: "The irreplaceable self. The specific quality of your particular story.",
    fssLean: "Sp/Sh",
    notes: "The loneliness and power of being unrepeatable.",
    representativeCards: ["Thalia, Guardian of Thraben", "Urza, Lord High Artificer", "Yawgmoth, Thran Physician", "Omnath, Locus of Creation"]
  },

  // III. Keywords & Mechanics
  {
    term: "Phasing Out",
    category: "movement_presence",
    psychologicalCounterpart: "Setting Sacred Boundaries. Becoming temporarily unseen to preserve integrity.",
    fssLean: "Sh",
    notes: "Withdrawing so no external demands can deplete you.",
    representativeCards: ["Teferi's Protection", "The Phasing of Zhalfir", "Clever Concealment", "March of Swirling Mist", "Galadhrim Ambush"]
  },
  {
    term: "Hexproof / Shroud / Ward",
    category: "movement_presence",
    psychologicalCounterpart: "Self-protection. Establishing firm or conditional boundaries.",
    fssLean: "Sh",
    notes: "Ward creates a relational boundary with cost; Hexproof is absolute safety.",
    representativeCards: ["Heroic Intervention", "Tamiyo's Safekeeping", "Tyvar's Stand", "Leyline of Sanctity", "Swiftfoot Boots"]
  },
  {
    term: "Vigilance",
    category: "movement_presence",
    psychologicalCounterpart: "Attentiveness while acting. Staying alert even when engaged.",
    fssLean: "F/Sp",
    notes: "The facilitator's double attention: taking action without losing presence.",
    representativeCards: ["Sun Titan", "Serra Angel", "Heliod, Sun-Crowned", "Brave the Sands"]
  },
  {
    term: "Lifelink",
    category: "combat_conflict",
    psychologicalCounterpart: "Reciprocity. Your actions feed back into you; what you give returns.",
    fssLean: "F",
    notes: "Sustainable giving where engaging replenishes you.",
    representativeCards: ["Shadowspear", "Whip of Erebos", "Loxodon Warhammer", "Baneslayer Angel"]
  },
  {
    term: "Discard to Draw",
    category: "resource_exchange",
    psychologicalCounterpart: "Cathartic Release. Letting go of old certainties to make space for fresh inspiration.",
    fssLean: "Sh",
    notes: "Releasing what was held to receive what is emerging.",
    representativeCards: ["Cathartic Reunion", "Faithless Looting", "Bitter Reunion", "Seasoned Pyromancer", "Big Score"]
  },
  {
    term: "Scrying / Surveil",
    category: "resource_exchange",
    psychologicalCounterpart: "Intuitive Foresight & Self-Examination. Sensing what's coming and filtering noise.",
    fssLean: "Sh/Sp",
    notes: "Inspecting upcoming possibilities with calm discernment.",
    representativeCards: ["Opt", "Ponder", "Preordain", "Consider", "Serum Visions", "Brainstorm", "Curate"]
  },
  {
    term: "Sacrifice to Growth",
    category: "resource_exchange",
    psychologicalCounterpart: "Conscious Offering & Metamorphosis. Choosing to surrender something valued for a greater transformation.",
    fssLean: "F/Sh",
    notes: "Agency in giving up the old form for an evolved state.",
    representativeCards: ["Birthing Pod", "Evolutionary Leap", "Greater Good", "Village Rites", "Phyrexian Tower", "Eldritch Evolution"]
  },
  {
    term: "Delve / Flashback / Escape",
    category: "resource_exchange",
    psychologicalCounterpart: "Alchemical Integration. Using past history and processed grief as fuel for renewal.",
    fssLean: "Sh",
    notes: "Nothing is wasted; the past becomes the raw resource for forward momentum.",
    representativeCards: ["Underworld Breach", "Kroxa, Titan of Death's Hunger", "Uro, Titan of Nature's Wrath", "Dig Through Time", "Treasure Cruise"]
  },
  {
    term: "Group Hug / Mutual Gift",
    category: "social_political",
    psychologicalCounterpart: "Generous Replenishment. Creating the conditions for the whole table to flourish.",
    fssLean: "F",
    notes: "Giving from genuine abundance and expanding collective joy.",
    representativeCards: ["Kwain, Itinerant Meddler", "Selvala, Explorer Returned", "Gluntch, the Bestower", "Master of Ceremonies", "Cut a Deal", "Tempt with Discovery"]
  },
  {
    term: "Goad / Politics / Social Contracts",
    category: "social_political",
    psychologicalCounterpart: "Naming the dynamics. Bringing underlying tensions into clear visibility.",
    fssLean: "Sp/Sh",
    notes: "Making unspoken interpersonal contracts explicit.",
    representativeCards: ["Disrupt Decorum", "Bothii, the Shadow Arbiter", "Bothersome Quasit", "Marisi, Breaker of the Coil", "Xantcha, Sleeper Agent"]
  },
  {
    term: "Empty Board vs Full Board",
    category: "board_state",
    psychologicalCounterpart: "Vulnerability vs Overwhelm. Balancing empty possibility against heavy commitments.",
    fssLean: "F/Sp",
    notes: "Recognizing when your emotional board state needs pruning or patient seeds.",
    representativeCards: ["Supreme Verdict", "Farewell", "Blasphemous Act", "Cyclonic Rift", "Austere Command"]
  },
  {
    term: "Land Drop Acceleration",
    category: "board_state",
    psychologicalCounterpart: "Grounded Foundation. The quiet discipline of establishing root reserves every day.",
    fssLean: "F",
    notes: "Steady, non-glamorous, indispensable progress.",
    representativeCards: ["Growth Spiral", "Explore", "Cultivate", "Kodama's Reach", "Burgeoning", "Exploration"]
  }
];

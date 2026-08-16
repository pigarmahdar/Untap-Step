import { FourPillarScry, ArchetypeAnalysis, FSSResonance } from '../types';

interface TriadOption {
  summary: string;
  fourPillarScry: FourPillarScry;
  archetypes: ArchetypeAnalysis[];
  fssResonance: FSSResonance;
  reflectiveQuestions: string[];
}

// Rich multi-option catalog mapping to diverse themes from the Mechanical Metaphor Library
const BURNOUT_TRIADS: TriadOption[] = [
  {
    summary: "This constellation suggests a present state operating beyond natural mana capacity. In Magic, tap mechanics symbolize the expenditure of finite resources; when permanents remain tapped without a deliberate untap phase, stagnation ensues. Your reflection carries the subtle signature of generous distribution that has tipped into depletion, inviting a mindful shift toward sacred boundaries and organic replenishment.",
    fourPillarScry: {
      manaPhilosophy: {
        dominant: "White & Green",
        secondary: "Blue",
        explanation: "White represents the moral impulse toward community and responsibility, while Green brings the wisdom of organic seasons and biological replenishment. Blue whispers as a secondary longing for contemplative mental stillness."
      },
      mechanicalMetaphors: [
        {
          mechanic: "Phasing Out",
          counterpart: "Setting Sacred Boundaries",
          reflectionMapping: "Temporarily stepping out of the visible zone of interaction so that no external demands can deplete your life total.",
          fssLean: "Shadow"
        },
        {
          mechanic: "Tapping Out",
          counterpart: "Resource Over-Commitment",
          reflectionMapping: "Expending all available mana reserves on others' turns, leaving zero mana open for self-preservation.",
          fssLean: "F/Sp"
        },
        {
          mechanic: "Cumulative Upkeep",
          counterpart: "Escalating Relational Cost",
          reflectionMapping: "The longer you hold onto certain unwritten expectations, the more vital energy it costs to sustain them.",
          fssLean: "F/Sh"
        }
      ],
      poeticFlavorLore: "Echoes the tranquil sanctuaries of Bant and the ancient canopies of Boseiju, where nature insists on fallow winters before new growth can emerge.",
      archetypalShadow: {
        unconsciousPattern: "Equating personal worth with continuous availability and selfless distribution.",
        hiddenStrength: "A deep reservoir of generative care that only needs structural protection to thrive.",
        growthEdge: "Allowing yourself to become temporarily unavailable without internal guilt."
      }
    },
    archetypes: [
      {
        cardName: "Teferi's Protection",
        setName: "Commander 2017",
        role: "The Root Anchor",
        title: "The Sanctuary of Phasing Out",
        oracleTextBrief: "Until your next turn, your life total can't change and you gain protection from everything. All permanents you control phase out.",
        description: "This card suggests a grounded foundation in the sacred right to step back. Stepping away from worldly demands is not abandonment—it is the creation of an inviolable space where your core integrity remains untouched.",
        mechanicalMetaphor: "Phasing out all permanents and protecting your life total symbolizes withdrawing temporarily so that no incoming demands can damage your spirit.",
        flavorQuote: "\"I will return when the time is right. Until then, protect the quiet spaces.\"",
        colorPhilosophy: "White: The moral right to safety, sanctuary, and inviolable boundaries.",
        pillarsEmergence: ["Mechanical Metaphor", "Mana Color Philosophy"]
      },
      {
        cardName: "Sylvan Library",
        setName: "Legends / Commander Collection: Green",
        role: "The Catalyst",
        title: "The Discerning Sifter",
        oracleTextBrief: "At the beginning of your draw step, you may draw two additional cards. If you do, choose two cards in your hand drawn this turn. For each, pay 4 life or put it on top of your library.",
        description: "This card names the activating tension between desire for engagement and vital depletion. You may notice an impulse to take on more mental input than your energetic reserves can freely sustain.",
        mechanicalMetaphor: "Drawing extra cards with the choice to pay life or return them to the top of your library mirrors deciding which obligations are worth your vital life force.",
        flavorQuote: "Knowledge is rooted in the quietest soils.",
        colorPhilosophy: "Green: Natural equilibrium and knowing when to let unessential burdens return to the soil.",
        pillarsEmergence: ["Mechanical Metaphor", "Archetypal & Shadow Dynamics"]
      },
      {
        cardName: "Heroic Intervention",
        setName: "Aether Revolt",
        role: "The Horizon",
        title: "The Indestructible Core",
        oracleTextBrief: "Permanents you control gain hexproof and indestructible until end of turn.",
        description: "This card points toward an emerging posture of rooted self-compassion. The reflection is moving toward an enduring resilience where your peace is shielded against unexpected external sweepers.",
        mechanicalMetaphor: "Granting hexproof and indestructible preserves everything you have cultivated on your battlefield without needing to fight or explain.",
        flavorQuote: "\"Hold fast. We do not yield what was given to us.\"",
        colorPhilosophy: "Green: Rooted endurance, organic resilience, and protective stewardship.",
        pillarsEmergence: ["Poetic Flavor & Lore", "Archetypal & Shadow Dynamics"]
      }
    ],
    fssResonance: {
      dominantRegister: "Fountain (with Shadow Undertone)",
      registerTension: "Your Root Anchor and Catalyst reveal a tension between the Fountain register (giving outward from perceived abundance) and the Shadow register (withholding exhaustion behind closed doors). You may be performing replenishable care while quietly running on empty.",
      emergingRegister: "Protected Fountain",
      questionToSitWith: "What does your inner garden need before you open the gates to the next visitor?",
      detailedAnalysis: "The triad strongly resonates with Fountain energy in its outward generosity, yet the presence of Teferi's Protection indicates that a Shadow boundary is actively seeking expression. As you move toward the Horizon of Heroic Intervention, you may notice an invitation to let your generosity arise only from genuine overflow rather than sacrificial duty."
    },
    reflectiveQuestions: [
      "What is one obligation you are maintaining out of guilt rather than genuine alignment?",
      "How would your daily rhythm shift if you treated rest as your most essential permanent?",
      "Where can you 'phase out' for 24 hours to restore your emotional reserves?"
    ]
  },
  {
    summary: "This constellation reflects the restorative wisdom of the Untap Step. When the board is congested with endless upkeep triggers and unresolved combat damage, the most potent action is not casting another spell, but allowing the land to lie fallow and recovering your untap cycle.",
    fourPillarScry: {
      manaPhilosophy: {
        dominant: "Green & Blue (Simic Equilibrium)",
        secondary: "White",
        explanation: "Green models organic rest and biological restoration. Blue introduces mindful detachment, watching the tide recede before taking action."
      },
      mechanicalMetaphors: [
        {
          mechanic: "Wilderness Reclamation",
          counterpart: "Untapping at End Step",
          reflectionMapping: "Untapping all lands at the close of every turn, ensuring you are never left defenseless or exhausted.",
          fssLean: "Fountain"
        },
        {
          mechanic: "Ward with High Cost",
          counterpart: "Clear Accessibility Boundaries",
          reflectionMapping: "Setting an energetic tariff on anyone seeking your time or presence.",
          fssLean: "Shadow"
        },
        {
          mechanic: "Enchantment Persistence",
          counterpart: "Ambient Values",
          reflectionMapping: "Letting enduring principles sustain you without needing to actively perform every minute.",
          fssLean: "Fountain"
        }
      ],
      poeticFlavorLore: "Echoes the peaceful grove of Yavimaya and the moonlit pools of Kamigawa, where power awakens in absolute stillness.",
      archetypalShadow: {
        unconsciousPattern: "Mistaking stillness for laziness, feeling compelled to constantly tap out.",
        hiddenStrength: "A capacity for deep, regenerative rest that naturally recharges everyone around you.",
        growthEdge: "Establishing non-negotiable recovery windows as essential infrastructure."
      }
    },
    archetypes: [
      {
        cardName: "Wilderness Reclamation",
        setName: "Ravnica Allegiance",
        role: "The Root Anchor",
        title: "The Automatic Untap",
        oracleTextBrief: "At the beginning of your end step, untap all lands you control.",
        description: "This card represents where you are grounded: the vital necessity of returning to full mana capacity at the end of each cycle. You are reclaiming the right to end the day with resources still held in reserve.",
        mechanicalMetaphor: "Untapping all your lands at the end step ensures that after engaging with the world, your internal reserves are immediately replenished.",
        flavorQuote: "Civilization retreats with the setting sun. The wild claims its rightful peace.",
        colorPhilosophy: "Green: Natural rhythm, restorative replenishment, and organic recovery.",
        pillarsEmergence: ["Mechanical Metaphor", "Turn Phase Architecture"]
      },
      {
        cardName: "Tamiyo's Safekeeping",
        setName: "Kamigawa: Neon Dynasty",
        role: "The Catalyst",
        title: "The Unshakeable Ward",
        oracleTextBrief: "Target permanent you control gains hexproof and indestructible until end of turn. You gain 2 life.",
        description: "This card names the activating friction: when external demands arrive, will you sacrifice your core or preserve your sanctuary? It affirms that safeguarding your peace gains you life.",
        mechanicalMetaphor: "Granting immediate hexproof and life gain mirrors taking swift, self-respecting action to protect your boundaries without guilt.",
        flavorQuote: "\"A story protected is a future assured.\"",
        colorPhilosophy: "Green: Protective presence, embodied wholeness, and self-preservation.",
        pillarsEmergence: ["Mechanical Metaphor", "Archetypal & Shadow Dynamics"]
      },
      {
        cardName: "Seedborn Muse",
        setName: "Legions / Tenth Edition",
        role: "The Horizon",
        title: "The Endless Wellspring",
        oracleTextBrief: "Untap all permanents you control during each other player's untap step.",
        description: "This card points toward an emerging mastery: living in a state of continuous replenishment, where you untap not just once, but with every passing rhythm of life.",
        mechanicalMetaphor: "Untapping all permanents during everyone else's turn represents moving from scarcity into a self-renewing flow of vital energy.",
        flavorQuote: "Her presence breathes life into stone and awakens dormant seeds.",
        colorPhilosophy: "Green: Infinite generative abundance arising from true alignment with natural law.",
        pillarsEmergence: ["Poetic Flavor & Lore", "Relational Register Integration"]
      }
    ],
    fssResonance: {
      dominantRegister: "Fountain (Reclaiming Source)",
      registerTension: "Tension between wanting to provide resources for others (Fountain) while desperately needing a Shadow perimeter to recharge.",
      emergingRegister: "Sovereign Fountain",
      questionToSitWith: "What changes when you realize your rest is a gift to the entire ecosystem, not a subtraction from it?",
      detailedAnalysis: "The constellation emphasizes that sustainable Fountain presence requires a robust Untap cycle. By anchoring in Wilderness Reclamation and moving toward Seedborn Muse, you are learning to replenish from depth rather than depletion."
    },
    reflectiveQuestions: [
      "What is one commitment that is demanding mana you never agreed to supply?",
      "How can you structure your end step tonight to ensure a complete untap tomorrow?",
      "What boundary would feel like an act of genuine self-love right now?"
    ]
  }
];

const CREATIVITY_TRIADS: TriadOption[] = [
  {
    summary: "This constellation reflects the electric tension between creative impulse and vulnerability. In psychodynamic MTG theory, creation is an Izzet dance—the raw elemental spark of Red seeking the structural refinement and panoramic mastery of Blue. Your self-doubt may simply be the friction of bringing an unmanifested vision across the threshold into tangible form.",
    fourPillarScry: {
      manaPhilosophy: {
        dominant: "Red & Blue (Izzet)",
        secondary: "Green",
        explanation: "Red brings authentic passion, emotional urgency, and the courage to begin. Blue introduces analytical refinement, curiosity, and foresight. Green grounds the emerging vision into organic growth."
      },
      mechanicalMetaphors: [
        {
          mechanic: "Discard to Draw",
          counterpart: "Cathartic Release",
          reflectionMapping: "Releasing outdated concepts or perfectionist standards as the fuel required to draw fresh inspiration.",
          fssLean: "Shadow"
        },
        {
          mechanic: "Scrying 1",
          counterpart: "Intuitive Foresight",
          reflectionMapping: "Gazing at the next immediate creative choice and filtering away extraneous noise.",
          fssLean: "Sp/Sh"
        },
        {
          mechanic: "Land Acceleration",
          counterpart: "Grounded Expansion",
          reflectionMapping: "Laying steady foundational roots alongside dynamic ideation.",
          fssLean: "Fountain"
        }
      ],
      poeticFlavorLore: "Echoes the inventive workshops of Kaladesh and the lightning spires of Ravnica, where creative ignition requires both reckless curiosity and patient craft.",
      archetypalShadow: {
        unconsciousPattern: "Expecting the first draft to mirror the idealized vision without the messy middle of iteration.",
        hiddenStrength: "A singular creative voice capable of authentic vulnerability and bold expression.",
        growthEdge: "Embracing small, imperfect experiments over paralyzing grand designs."
      }
    },
    archetypes: [
      {
        cardName: "Cathartic Reunion",
        setName: "Kaladesh",
        role: "The Root Anchor",
        title: "The Crucible of Release",
        oracleTextBrief: "As an additional cost to cast this spell, discard two cards. Draw three cards.",
        description: "This card represents where you are grounded: the threshold of creative release. Meaningful creation often asks us to discard our grip on familiar certainties before fresh creative currents can enter.",
        mechanicalMetaphor: "Discarding two cards as an additional cost to draw three represents clearing out internal clutter to receive fresh inspiration.",
        flavorQuote: "For the first time in years, she felt unburdened, as if the weight of a dozen worlds had lifted.",
        colorPhilosophy: "Red: Emotional honesty, authentic release, and welcoming creative vulnerability.",
        pillarsEmergence: ["Mechanical Metaphor", "Poetic Flavor & Lore"]
      },
      {
        cardName: "Opt",
        setName: "Ixalan / Dominaria",
        role: "The Catalyst",
        title: "The Selective Gaze",
        oracleTextBrief: "Scry 1. Draw a card.",
        description: "This card names the activating friction: the desire to see the entire horizon at once versus attending to the next single choice. It invites gentle scrying of the immediate brushstroke.",
        mechanicalMetaphor: "Scrying 1 before drawing allows you to filter away what does not serve your vision, focusing purely on the next actionable spark.",
        flavorQuote: "A single choice can alter the current of an entire life.",
        colorPhilosophy: "Blue: Deliberate focus, cognitive discernment, and incremental mastery.",
        pillarsEmergence: ["Mechanical Metaphor", "Mana Color Philosophy"]
      },
      {
        cardName: "Growth Spiral",
        setName: "Ravnica Allegiance",
        role: "The Horizon",
        title: "The Unfolding Expansion",
        oracleTextBrief: "Draw a card. You may put a land card from your hand onto the battlefield.",
        description: "This card points toward an emerging synergy between imaginative vision and physical momentum. The reflection is moving toward sustainable creative rhythm.",
        mechanicalMetaphor: "Drawing a card and immediately developing an additional land represents synchronizing mental clarity with grounded material momentum.",
        flavorQuote: "Cyclical patterns reveal the quiet logic of organic expansion.",
        colorPhilosophy: "Simic (Green/Blue): Harmonizing vision with natural, steady execution.",
        pillarsEmergence: ["Mechanical Metaphor", "Archetypal & Shadow Dynamics"]
      }
    ],
    fssResonance: {
      dominantRegister: "Spotlight (Desiring Expression)",
      registerTension: "Your triad holds a tension between the Spotlight register (wanting to be seen, bringing creative vision into the light) and the Shadow register (protecting the unfinished art from judgment).",
      emergingRegister: "Fountain (Generative Overflow)",
      questionToSitWith: "What would happen if you created purely for the joy of the craft, with zero concern for how the room responds?",
      detailedAnalysis: "The constellation resonates strongly with Spotlight energy—the urge to make a meaningful mark and express an authentic voice. As the Catalyst (Opt) and Horizon (Growth Spiral) weave in Blue and Green currents, the posture naturally evolves toward a Fountain state, where the work becomes an act of generous play rather than anxious performance."
    },
    reflectiveQuestions: [
      "What perfectionist belief must you discard before your genuine voice can emerge?",
      "What is the single smallest step you can take today that requires zero approval from others?",
      "If failure were stripped of its shame, what would you begin making tonight?"
    ]
  },
  {
    summary: "This constellation reflects the sacred alchemical fire of ideation and bold manifestation. In the lore of the Multiverse, visionary artifacts are not born in quiet safety—they are forged through unexpected combinations, reckless curiosity, and the willingness to let old forms melt away.",
    fourPillarScry: {
      manaPhilosophy: {
        dominant: "Red & White (Boros/Lorehold)",
        secondary: "Blue",
        explanation: "Red fuels spontaneous courage and emotional fire. White brings structured discipline, commitment, and dedicated craft. Blue aids research and pattern recognition."
      },
      mechanicalMetaphors: [
        {
          mechanic: "Flashback & Looting",
          counterpart: "Alchemical Iteration",
          reflectionMapping: "Sifting through raw sketches, keeping the essence, and utilizing discarded attempts as fertile fuel.",
          fssLean: "F/Sh"
        },
        {
          mechanic: "Prowess / Spellcraft",
          counterpart: "Momentum through Action",
          reflectionMapping: "Becoming stronger and clearer with every brushstroke or sentence committed to the page.",
          fssLean: "Spotlight"
        },
        {
          mechanic: "Creating Clue Tokens (Investigate)",
          counterpart: "Searching for Creative Truth",
          reflectionMapping: "Investing effort now to unlock deep breakthrough insights down the road.",
          fssLean: "F/Sp"
        }
      ],
      poeticFlavorLore: "Echoes the great libraries of Lorehold and the forge of Purphoros, where past stories and living fires unite into enduring art.",
      archetypalShadow: {
        unconsciousPattern: "Hesitating to build because the initial attempt feels unrefined.",
        hiddenStrength: "An unquenchable passion that creates contagious enthusiasm wherever it is shared.",
        growthEdge: "Allowing yourself to be an amateur in public as the necessary bridge to mastery."
      }
    },
    archetypes: [
      {
        cardName: "Faithless Looting",
        setName: "Dark Ascension / Mystical Archive",
        role: "The Root Anchor",
        title: "The Alchemical Sifter",
        oracleTextBrief: "Draw two cards, then discard two cards. Flashback {2}{R}.",
        description: "This card represents where you are grounded: the active process of sifting and shaping. You don't need a finished masterpiece right away; you need the freedom to draw and discard without judgment.",
        mechanicalMetaphor: "Drawing two and discarding two represents rapidly testing concepts and keeping only the most vibrant sparks.",
        flavorQuote: "\"Doubt is a useful fire—it burns away what is brittle and leaves behind pure gold.\"",
        colorPhilosophy: "Red: Spontaneous exploration, raw vitality, and freedom from perfectionism.",
        pillarsEmergence: ["Mechanical Metaphor", "Resource & Exchange"]
      },
      {
        cardName: "Monastery Swiftspear",
        setName: "Khans of Tarkir",
        role: "The Catalyst",
        title: "The Momentum Spark",
        oracleTextBrief: "Haste. Prowess (Whenever you cast a noncreature spell, this creature gets +1/+1 until end of turn.)",
        description: "This card names the activating tension: moving from hesitation into kinetic motion. It suggests that clarity follows action, not the other way around.",
        mechanicalMetaphor: "Haste and Prowess embody acting immediately and growing stronger through continuous creative output.",
        flavorQuote: "\"The secret to swiftness is simple: never stop to measure the distance.\"",
        colorPhilosophy: "Red: Immediate engagement, courage, and kinetic presence.",
        pillarsEmergence: ["Movement and Presence", "Archetypal & Shadow Dynamics"]
      },
      {
        cardName: "Alhammarret's Archive",
        setName: "Magic Origins",
        role: "The Horizon",
        title: "The Amplified Horizon",
        oracleTextBrief: "If you would gain life, you gain twice that much life instead. If you would draw a card except the first one in each of your draw steps, draw two cards instead.",
        description: "This card points toward an emerging state of doubled creative resonance and emotional nourishment, where every insight you discover compounds.",
        mechanicalMetaphor: "Doubling both your life gain and additional card draw mirrors reaching a creative state where insights compound into effortless abundance.",
        flavorQuote: "Every page reveals another world; every world reveals the boundless self.",
        colorPhilosophy: "Colorless/Artifact: Structural infrastructure that multiplies your inherent gifts.",
        pillarsEmergence: ["Card Types (Artifact)", "Relational Register Integration"]
      }
    ],
    fssResonance: {
      dominantRegister: "Spotlight (Bold Visibility)",
      registerTension: "Tension between wanting to hide the work in the Shadow register until it's flawless versus stepping into the Spotlight with an imperfect, living offering.",
      emergingRegister: "Generative Fountain",
      questionToSitWith: "What if the messy exploration is itself the art you are here to share?",
      detailedAnalysis: "The constellation urges an active leap into creative motion. Starting with Faithless Looting and building through Monastery Swiftspear into Alhammarret's Archive, your journey transforms from isolated self-doubt into a compounding fountain of expressive confidence."
    },
    reflectiveQuestions: [
      "What piece of work are you holding back out of fear that it won't be understood?",
      "How can you give yourself permission to create three bad drafts before evaluating the result?",
      "Where in your life can you replace deliberation with a single decisive step?"
    ]
  }
];

const CROSSROADS_TRIADS: TriadOption[] = [
  {
    summary: "This constellation reflects the courage required to navigate transitional thresholds and sacred departures. In Magic, leaving one zone of play for another is not an act of destruction, but vital pruning that enables fresh mana to flow. You may notice an invitation to reclaim conscious agency over your inner battlefield.",
    fourPillarScry: {
      manaPhilosophy: {
        dominant: "Black & White (Orzhov Tension)",
        secondary: "Blue",
        explanation: "Black claims healthy boundaries, truth-telling, and self-preservation. White upholds principled closure, fairness, and moral peace. Blue guides the horizon toward panoramic foresight."
      },
      mechanicalMetaphors: [
        {
          mechanic: "Revealing & Discarding",
          counterpart: "Shadow Discernment",
          reflectionMapping: "Examining unvoiced fears or attachments directly in the light of conscious awareness.",
          fssLean: "Shadow"
        },
        {
          mechanic: "Exile to Basic Land",
          counterpart: "Sacred Departure",
          reflectionMapping: "Closing a chapter permanently while receiving a foundational, grounded resource in return.",
          fssLean: "F/Sh"
        },
        {
          mechanic: "Pondering / Shuffling",
          counterpart: "Autonomous Foresight",
          reflectionMapping: "Inspecting upcoming possibilities with the agency to rearrange or reset your library.",
          fssLean: "Sp/Sh"
        }
      ],
      poeticFlavorLore: "Echoes the grand crossroads of the Multiverse—from the desert passages of Amonkhet to the tranquil shorelines of Dominaria, where every exile makes room for a new dawn.",
      archetypalShadow: {
        unconsciousPattern: "Holding onto familiar discomfort because the unknown feels more dangerous than stagnation.",
        hiddenStrength: "An unshakeable capacity to discern what is truly aligned with your core truth.",
        growthEdge: "Trusting that closing one door does not leave you empty-handed."
      }
    },
    archetypes: [
      {
        cardName: "Thoughtseize",
        setName: "Lorwyn / Theros",
        role: "The Root Anchor",
        title: "The Shadow Discernment",
        oracleTextBrief: "Target player reveals their hand. You choose a nonland card from it. That player discards that card. You lose 2 life.",
        description: "This card represents where you are grounded: confronting what has been hidden in the subconscious hand. It suggests looking directly at unspoken truths, even when the honesty requires a brief toll.",
        mechanicalMetaphor: "Revealing the hidden hand and discarding a targeted card symbolizes identifying and releasing unconscious self-limiting attachments.",
        flavorQuote: "\"Any dream is a vulnerability if someone else knows it.\"",
        colorPhilosophy: "Black: Pragmatic agency, radical self-honesty, and healthy self-interest.",
        pillarsEmergence: ["Mechanical Metaphor", "Archetypal & Shadow Dynamics"]
      },
      {
        cardName: "Path to Exile",
        setName: "Conflux / Modern Masters",
        role: "The Catalyst",
        title: "The Sacred Departure",
        oracleTextBrief: "Exile target creature. Its controller may search their library for a basic land card, put it onto the battlefield tapped, then shuffle.",
        description: "This card names the activating tension around letting go. Exiling an attachment from the active board permanently frees up space, while providing a basic land as a grounded beginning.",
        mechanicalMetaphor: "Exiling a permanent forever while granting a basic land reflects closing a chapter cleanly while receiving a foundational resource in return.",
        flavorQuote: "There is freedom in being cast adrift.",
        colorPhilosophy: "White: Principled detachment, clarity of purpose, and unconditional release.",
        pillarsEmergence: ["Mechanical Metaphor", "Poetic Flavor & Lore"]
      },
      {
        cardName: "Ponder",
        setName: "Lorwyn / Magic 2010",
        role: "The Horizon",
        title: "The Cleared Vision",
        oracleTextBrief: "Look at the top three cards of your library, then put them back in any order. You may shuffle. Draw a card.",
        description: "This card points toward an emerging clarity. Once the old dynamics have been released, you are gifted the spaciousness to contemplate your next steps with deliberate curiosity.",
        mechanicalMetaphor: "Looking at the top three cards with the option to shuffle gives you full autonomy over the possibilities ahead.",
        flavorQuote: "Tomorrow belongs to those who prepare for it today.",
        colorPhilosophy: "Blue: Expansive wisdom, mindful perspective, and thoughtful alignment.",
        pillarsEmergence: ["Mechanical Metaphor", "Mana Color Philosophy"]
      }
    ],
    fssResonance: {
      dominantRegister: "Shadow (Operating Below Surface)",
      registerTension: "The triad shows a tension between the Shadow register (holding thoughts close, self-protective opacity) and the Spotlight register (the call to declare a clear, visible choice at the crossroads).",
      emergingRegister: "Clarity & Autonomous Direction",
      questionToSitWith: "What basic truth about your life becomes unmistakable when you stop negotiating with what has already ended?",
      detailedAnalysis: "The Root Anchor (Thoughtseize) places you in deep dialogue with the Shadow register—evaluating hidden motives and quiet self-preservation. The Catalyst (Path to Exile) and Horizon (Ponder) show a steady movement toward visible, principled peace, where your choices are made from clarity rather than fear."
    },
    reflectiveQuestions: [
      "What dynamic are you keeping in play simply because it is familiar?",
      "What basic truth about your worth becomes clear when you step back from this situation?",
      "How can you honor what this past chapter taught you without letting it dictate your next turn?"
    ]
  },
  {
    summary: "This constellation illuminates the profound power of alchemical metamorphosis and conscious evolution. When you stand at an existential threshold, you do not need to discard everything you've built; you can sacrifice the obsolete vessel to tutor up an evolved iteration of your true self.",
    fourPillarScry: {
      manaPhilosophy: {
        dominant: "Green & Black (Golgari / Witherbloom)",
        secondary: "Blue",
        explanation: "Green embraces the natural lifecycle of death and rebirth. Black claims the agency to make hard choices without flinching. Blue navigates the horizon of intentional design."
      },
      mechanicalMetaphors: [
        {
          mechanic: "Birthing Pod (Podding up)",
          counterpart: "Conscious Metamorphosis",
          reflectionMapping: "Sacrificing a permanent of mana value N to search your library for a permanent of N+1.",
          fssLean: "F/Sh"
        },
        {
          mechanic: "Demonic / Grim Tutor",
          counterpart: "Unapologetic Clarity",
          reflectionMapping: "Searching your inner library for the exact card you need without leaving it to chance.",
          fssLean: "Spotlight"
        },
        {
          mechanic: "Boseiju's Channeling",
          counterpart: "Pruning Stagnant Structures",
          reflectionMapping: "Channeling a resource to remove an artificial restriction while leaving natural roots intact.",
          fssLean: "Fountain"
        }
      ],
      poeticFlavorLore: "Echoes the great Undercity of Ravnica and the cycle of the seasons in Innistrad, where decay is simply the fertile cradle for tomorrow's canopy.",
      archetypalShadow: {
        unconsciousPattern: "Clinging to an outdated identity out of loyalty to who you used to be.",
        hiddenStrength: "A fearless ability to reinvent yourself whenever a lifecycle reaches completion.",
        growthEdge: "Allowing the old version of you to retire with grace and gratitude."
      }
    },
    archetypes: [
      {
        cardName: "Birthing Pod",
        setName: "New Phyrexia",
        role: "The Root Anchor",
        title: "The Engine of Metamorphosis",
        oracleTextBrief: "{1}{G/P}, {T}, Sacrifice a creature: Search your library for a creature card with mana value equal to 1 plus the sacrificed creature's mana value, put it onto the battlefield, then shuffle.",
        description: "This card represents where you are grounded: the realization that growth requires offering up what has served its purpose in order to summon what is next.",
        mechanicalMetaphor: "Sacrificing a creature to summon a creature with greater mana value mirrors trading an old habit or role for an upgraded posture.",
        flavorQuote: "\"True perfection is not a static pedestal—it is an endless climb.\"",
        colorPhilosophy: "Golgari (Green/Black): Biological evolution through honest endings and bold transformation.",
        pillarsEmergence: ["Resource & Exchange (Sacrifice)", "Transformation & Change"]
      },
      {
        cardName: "Crucible of Worlds",
        setName: "Fifth Dawn / Core 2019",
        role: "The Catalyst",
        title: "The Reclaimed Foundation",
        oracleTextBrief: "You may play land cards from your graveyard.",
        description: "This card names the activating tension: discovering that what you thought was lost or discarded can actually become your most stable foundation.",
        mechanicalMetaphor: "Playing lands directly from your graveyard means reclaiming past setbacks, grief, or broken ground as lasting strength.",
        flavorQuote: "Amidst the ruins of ancient epochs, the earth remembers how to bloom.",
        colorPhilosophy: "Colorless/Artifact: Enduring structural wisdom that redeems what was spent.",
        pillarsEmergence: ["Card Types (Artifact)", "Board States"]
      },
      {
        cardName: "Boseiju, Who Endures",
        setName: "Kamigawa: Neon Dynasty",
        role: "The Horizon",
        title: "The Ancient Roots",
        oracleTextBrief: "Channel — {1}{G}, Discard Boseiju: Destroy target artifact, enchantment, or nonbasic land an opponent controls. That player searches for a basic land...",
        description: "This card points toward an emerging state of grounded sovereignty, where you can gently dissolve artificial pressures while preserving essential basic truths.",
        mechanicalMetaphor: "Channeling to remove artificial enchantments while leaving basic lands intact reflects clearing away toxic expectations and keeping only what is authentic.",
        flavorQuote: "\"The forest was here before the first spire was raised, and it will remain when the spires have crumbled.\"",
        colorPhilosophy: "Green: Ancient endurance, organic sovereignty, and deep groundedness.",
        pillarsEmergence: ["Card Types (Land)", "Mana Color Philosophy"]
      }
    ],
    fssResonance: {
      dominantRegister: "Shadow (Alchemical Privacy)",
      registerTension: "Tension between honoring an old social agreement (Fountain) and stepping into your sovereign agency (Shadow/Spotlight).",
      emergingRegister: "Rooted Horizon",
      questionToSitWith: "What part of your current identity is ready to be gently placed in the graveyard so your next chapter can enter the battlefield?",
      detailedAnalysis: "The constellation provides an empowering blueprint for navigating crossroads. Rooted in Birthing Pod and moving through Crucible of Worlds toward Boseiju, Who Endures, you are invited to see transitions not as tragedies of loss, but as the deliberate cultivation of enduring strength."
    },
    reflectiveQuestions: [
      "What belief about yourself have you outgrown, yet still continue to defend?",
      "If you could play one lesson from your past as a permanent resource today, what would it be?",
      "What artificial pressure can you channel away right now to make room for your authentic voice?"
    ]
  }
];

const RELATIONAL_FSS_TRIADS: TriadOption[] = [
  {
    summary: "This constellation reflects the delicate dance of interpersonal presence, social contracts, and mutual reciprocity. In Commander and multiplayer Magic, Group Hug is not naive altruism—it is a conscious relational art of creating space where everyone can untap, while maintaining clear boundaries around your own life total.",
    fourPillarScry: {
      manaPhilosophy: {
        dominant: "White & Blue (Azorius / Group Hug)",
        secondary: "Green",
        explanation: "White brings communal care, fairness, and mutual prosperity. Blue introduces social foresight, observing the politics of the table. Green grounds the generosity in organic trust."
      },
      mechanicalMetaphors: [
        {
          mechanic: "Mutual Draw & Lifegain",
          counterpart: "Generous Replenishment",
          reflectionMapping: "Offering resources to the room while gently nurturing your own health in the process.",
          fssLean: "Fountain"
        },
        {
          mechanic: "Rule Zero & Social Contracts",
          counterpart: "Explicit Relational Boundaries",
          reflectionMapping: "Agreeing on the terms of engagement before conflict occurs.",
          fssLean: "F/Sp"
        },
        {
          mechanic: "Tempting Offers / Strategic Gifting",
          counterpart: "Testing Reciprocal Trust",
          reflectionMapping: "Discovering who meets your generosity with goodwill and who seeks to exploit it.",
          fssLean: "Sp/Sh"
        }
      ],
      poeticFlavorLore: "Echoes the cheerful crossroads of Eldraine and the bustling markets of Ravnica, where shared tables create unbreakable alliances.",
      archetypalShadow: {
        unconsciousPattern: "Giving to others in hopes of being liked or avoiding direct confrontation.",
        hiddenStrength: "A magnetic capacity to foster genuine community and make others feel seen and welcomed.",
        growthEdge: "Learning to receive as graciously as you give, without keeping score."
      }
    },
    archetypes: [
      {
        cardName: "Kwain, Itinerant Meddler",
        setName: "Commander Legends",
        role: "The Root Anchor",
        title: "The Joyful Wellspring",
        oracleTextBrief: "{T}: Each player may draw a card, then each player who did gains 1 life.",
        description: "This card represents where you are grounded: the posture of the joyful Fountain. You find natural delight in sharing resources and creating an atmosphere of safety and abundance.",
        mechanicalMetaphor: "Tapping to let everyone draw a card and gain life reflects offering gentle, unconditional care to the room.",
        flavorQuote: "\"A gift given with an open heart leaves both hands full.\"",
        colorPhilosophy: "White/Blue: Generous distribution balanced with thoughtful social awareness.",
        pillarsEmergence: ["Social & Political Mechanics", "FSS Fountain Register"]
      },
      {
        cardName: "Secret Rendezvous",
        setName: "Strixhaven: School of Mages",
        role: "The Catalyst",
        title: "The Targeted Alliance",
        oracleTextBrief: "You and target opponent each draw three cards.",
        description: "This card names the activating tension: choosing where and with whom to build deep, reciprocal intimacy, rather than dispersing your energy diffusely.",
        mechanicalMetaphor: "Choosing one specific counterpart to draw three cards with mirrors deliberate, one-on-one relational investment.",
        flavorQuote: "\"Some conversations are meant for the whole square. Others are meant for the quiet balcony.\"",
        colorPhilosophy: "White: Fair partnerships, mutual uplift, and principled collaboration.",
        pillarsEmergence: ["Resource & Exchange", "Relational Register Dynamics"]
      },
      {
        cardName: "Gluntch, the Bestower",
        setName: "Commander Legends: Battle for Baldur's Gate",
        role: "The Horizon",
        title: "The Sovereign Bestower",
        oracleTextBrief: "At the beginning of your end step, choose a player who hasn't been chosen this turn: they choose +1/+1 counters, Treasure tokens, or card draw...",
        description: "This card points toward an emerging relational maturity: becoming a facilitator who empowers others according to their unique needs, without losing your own sovereignty.",
        mechanicalMetaphor: "Bestowing diverse gifts (Treasure, counters, cards) based on what each person truly needs reflects nuanced, mature leadership.",
        flavorQuote: "To give wisely is to understand the language of another's hunger.",
        colorPhilosophy: "Selesnya (Green/White): Harmonious community stewardship and graceful abundance.",
        pillarsEmergence: ["Social & Political Mechanics", "Poetic Flavor & Lore"]
      }
    ],
    fssResonance: {
      dominantRegister: "Fountain (Pure Relational Care)",
      registerTension: "Tension between being a public Fountain for everyone versus craving the intimate, selective connection of a targeted partnership.",
      emergingRegister: "Nuanced Facilitator",
      questionToSitWith: "Who in your circle genuinely feeds your spirit in return when you pour into them?",
      detailedAnalysis: "The constellation is a masterclass in Fountain and Spotlight integration. Rooted in Kwain's warm invitation, catalyzed by Secret Rendezvous, and expanding into Gluntch's mature stewardship, you are discovering how to be generous without becoming depleted."
    },
    reflectiveQuestions: [
      "Are you offering help to someone who is secretly draining your vitality?",
      "How would it feel to ask a trusted friend to replenish you today?",
      "What is the difference between giving from abundance versus giving to earn safety?"
    ]
  }
];

export function generatePsychodynamicFallback(
  journalText: string,
  excludeCards: string[] = []
): {
  summary: string;
  fourPillarScry: FourPillarScry;
  archetypes: ArchetypeAnalysis[];
  fssResonance: FSSResonance;
  reflectiveQuestions: string[];
} {
  const lower = journalText.toLowerCase();
  const excludeSet = new Set(excludeCards.map(c => c.toLowerCase().trim()));

  const hasBurnout = /burnout|overwhelm|tired|exhaust|depleted|too much|drained|rest|sleep|heavy|obligation|give|busy/i.test(lower);
  const hasCreativity = /create|creative|art|passion|build|spark|ambition|fire|idea|start|project|doubt|fail|write|paint/i.test(lower);
  const hasRelational = /friend|relationship|partner|love|social|people|group|hug|boundary|family|meeting|team|community/i.test(lower);

  let candidateTriads: TriadOption[];

  if (hasBurnout) {
    candidateTriads = BURNOUT_TRIADS;
  } else if (hasCreativity) {
    candidateTriads = CREATIVITY_TRIADS;
  } else if (hasRelational) {
    candidateTriads = RELATIONAL_FSS_TRIADS;
  } else {
    candidateTriads = CROSSROADS_TRIADS;
  }

  // Filter or rank candidates by least overlapping with excludeSet
  let bestTriad = candidateTriads[0];
  let minOverlap = Infinity;

  for (const triad of candidateTriads) {
    const overlap = triad.archetypes.filter(a => excludeSet.has(a.cardName.toLowerCase().trim())).length;
    if (overlap < minOverlap) {
      minOverlap = overlap;
      bestTriad = triad;
    }
  }

  // If even within candidateTriads there is overlap, pick from other themes or randomize
  if (minOverlap > 0 && candidateTriads.length === 1) {
    const allPools = [...BURNOUT_TRIADS, ...CREATIVITY_TRIADS, ...CROSSROADS_TRIADS, ...RELATIONAL_FSS_TRIADS];
    for (const alt of allPools) {
      const overlap = alt.archetypes.filter(a => excludeSet.has(a.cardName.toLowerCase().trim())).length;
      if (overlap < minOverlap) {
        minOverlap = overlap;
        bestTriad = alt;
        break;
      }
    }
  }

  return {
    summary: bestTriad.summary,
    fourPillarScry: bestTriad.fourPillarScry,
    archetypes: bestTriad.archetypes,
    fssResonance: bestTriad.fssResonance,
    reflectiveQuestions: bestTriad.reflectiveQuestions
  };
}

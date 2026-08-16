export interface FallbackArchetype {
  cardName: string;
  role: string;
  title: string;
  description: string;
  mechanicalMetaphor: string;
  flavorQuote: string;
  colorPhilosophy: string;
}

export interface FallbackReadingResult {
  summary: string;
  archetypes: FallbackArchetype[];
  reflectiveQuestions: string[];
}

export function generatePsychodynamicFallback(journalText: string): FallbackReadingResult {
  const lower = journalText.toLowerCase();

  // Pattern detection for personalized matching
  const hasBurnout = /burnout|overwhelm|tired|exhaust|depleted|too much|drained|rest|sleep|heavy|obligation/i.test(lower);
  const hasCreativity = /create|creative|art|passion|build|spark|ambition|fire|idea|start|project|doubt/i.test(lower);
  const hasBoundaries = /boundary|boundaries|saying no|people pleasing|protect|guilt|agency/i.test(lower);
  const hasLoss = /loss|grief|letting go|goodbye|end|breakup|change|past|regret|close the chapter|attachment/i.test(lower);
  const hasCrossroads = /crossroad|decision|path|choice|fear|uncertain|future|direction|which way|diverg/i.test(lower);

  if (hasBurnout || hasBoundaries) {
    return {
      summary: "Your reflection speaks of a soul operating beyond its natural mana pool. In Magic, tap mechanics symbolize the expenditure of finite willpower; when permanents are tapped continuously without an untap step, stagnation follows. You are being invited to recognize rest not as passive surrender, but as an essential phase of energetic restoration, sacred boundary setting, and self-preservation.",
      archetypes: [
        {
          cardName: "Teferi's Protection",
          role: "The Root Anchor",
          title: "The Sanctuary of Phasing Out",
          description: "A reminder that stepping away from worldly demands is not abandonment—it is the creation of an inviolable space where your inner life total is preserved.",
          mechanicalMetaphor: "Phasing out all permanents and protecting your life total symbolizes stepping out of the fray so that no incoming demands can damage your core integrity.",
          flavorQuote: "\"I will return when the time is right. Until then, protect the quiet spaces.\"",
          colorPhilosophy: "White: The divine right to safety, moral restoration, and inviolable boundaries."
        },
        {
          cardName: "Sylvan Library",
          role: "The Active Catalyst",
          title: "The Discerning Sifter",
          description: "Examine what mental commitments you are drawing into your mind each morning. You cannot keep every thought or obligation without paying life points for it.",
          mechanicalMetaphor: "Drawing extra cards with the choice to pay life or return them to the top of your library mirrors deciding which obligations are worth your vital life force.",
          flavorQuote: "Knowledge is rooted in the quietest soils.",
          colorPhilosophy: "Green: Natural equilibrium and knowing when to let unessential burdens return to the soil."
        },
        {
          cardName: "Heroic Intervention",
          role: "The Horizon",
          title: "The Indestructible Core",
          description: "Moving into your next season with self-compassion that renders your peace indestructible against external noise and guilt.",
          mechanicalMetaphor: "Granting hexproof and indestructible preserves everything you have cultivated on your battlefield from unexpected sweepers.",
          flavorQuote: "\"Hold fast. We do not yield what was given to us.\"",
          colorPhilosophy: "Green: Rooted endurance, organic resilience, and protective stewardship."
        }
      ],
      reflectiveQuestions: [
        "What is one obligation you are maintaining out of guilt rather than genuine alignment?",
        "How would your daily rhythm shift if you treated rest as your most essential permanent?",
        "Where can you 'phase out' for 24 hours to restore your emotional reserves?"
      ]
    };
  }

  if (hasCreativity) {
    return {
      summary: "Your inquiry pulses with the electric tension between creative impulse and vulnerability. In psychodynamic MTG theory, creation is an Izzet dance—the raw elemental spark of Red seeking the structural refinement and mastery of Blue. Your self-doubt is simply the friction of bringing an unmanifested vision across the threshold into reality.",
      archetypes: [
        {
          cardName: "Cathartic Reunion",
          role: "The Root Anchor",
          title: "The Crucible of Release",
          description: "True creation demands that you discard outdated self-perceptions and expectations before you can draw the fresh insights waiting for you.",
          mechanicalMetaphor: "Discarding two cards as an additional cost to draw three represents clearing out internal clutter to receive fresh inspiration.",
          flavorQuote: "For the first time in years, she felt unburdened, as if the weight of a dozen worlds had lifted.",
          colorPhilosophy: "Red: Emotional honesty, authentic release, and welcoming creative vulnerability."
        },
        {
          cardName: "Opt",
          role: "The Active Catalyst",
          title: "The Selective Gaze",
          description: "Rather than attempting to master the entire project in a single leap, make small, deliberate choices. Scry the next immediate step and trust the current.",
          mechanicalMetaphor: "Scrying 1 before drawing allows you to filter away what does not serve your vision, focusing purely on the next actionable spark.",
          flavorQuote: "A single choice can alter the current of an entire life.",
          colorPhilosophy: "Blue: Deliberate focus, cognitive discernment, and incremental mastery."
        },
        {
          cardName: "Growth Spiral",
          role: "The Horizon",
          title: "The Unfolding Expansion",
          description: "Trusting that your creative path will unfold in spiraling, organic momentum when nourished with consistency and playfulness.",
          mechanicalMetaphor: "Drawing a card and immediately developing an additional land represents synchronizing mental clarity with grounded material momentum.",
          flavorQuote: "Cyclical patterns reveal the quiet logic of organic expansion.",
          colorPhilosophy: "Simic (Green/Blue): Harmonizing vision with natural, steady execution."
        }
      ],
      reflectiveQuestions: [
        "What perfectionist belief must you discard before your genuine voice can emerge?",
        "What is the single smallest step you can take today that requires zero approval from others?",
        "If failure were stripped of its shame, what would you begin making tonight?"
      ]
    };
  }

  if (hasLoss || hasCrossroads) {
    return {
      summary: "Your words reflect the courage required to navigate transitional thresholds and sacred departures. In Magic, leaving one zone of play for another is not an act of destruction, but vital garden-pruning that enables new life to take root. You are reclaiming the agency over your own psychological space and future turns.",
      archetypes: [
        {
          cardName: "Thoughtseize",
          role: "The Root Anchor",
          title: "The Shadow Discernment",
          description: "Confronting the underlying fear or attachment directly, pulling it out from the subconscious shadows into conscious light.",
          mechanicalMetaphor: "Revealing the hidden hand and discarding a targeted card symbolizes identifying and releasing unconscious self-limiting attachments.",
          flavorQuote: "\"Any dream is a vulnerability if someone else knows it.\"",
          colorPhilosophy: "Black: Pragmatic agency, radical self-honesty, and healthy self-interest."
        },
        {
          cardName: "Path to Exile",
          role: "The Active Catalyst",
          title: "The Sacred Departure",
          description: "Exiling dynamics that no longer nurture your spirit, while recognizing that this departure leaves fertile ground for a basic, grounded beginning.",
          mechanicalMetaphor: "Exiling a permanent forever while granting a basic land reflects closing a chapter cleanly while receiving a foundational resource in return.",
          flavorQuote: "There is freedom in being cast adrift.",
          colorPhilosophy: "White: Principled detachment, clarity of purpose, and unconditional release."
        },
        {
          cardName: "Ponder",
          role: "The Horizon",
          title: "The Cleared Vision",
          description: "With old entanglements cleared, you are gifted the panoramic vision to contemplate your path forward with peace and spacious curiosity.",
          mechanicalMetaphor: "Looking at the top three cards with the option to shuffle gives you full autonomy over the possibilities ahead.",
          flavorQuote: "Tomorrow belongs to those who prepare for it today.",
          colorPhilosophy: "Blue: Expansive wisdom, mindful perspective, and thoughtful alignment."
        }
      ],
      reflectiveQuestions: [
        "What dynamic are you keeping in play simply because it is familiar?",
        "What basic truth about your worth becomes clear when you step back from this situation?",
        "How can you honor what this past chapter taught you without letting it dictate your next turn?"
      ]
    };
  }

  // Default general contemplative fallback
  return {
    summary: "Your reflection captures a moment of deep contemplative transition. By stepping back to inscribe your thoughts, you have initiated your Untap Step—recovering mental clarity, disengaging from autopilot, and observing the currents shaping your internal battlefield. The cards presented below mirror the archetypal balance between where you are rooted, the catalyst inviting transformation, and the horizon awaiting integration.",
    archetypes: [
      {
        cardName: "Ponder",
        role: "The Root Anchor",
        title: "The Observant Eye",
        description: "A foundational call to quiet observation. Before taking decisive action, take stock of the cards currently in your mental library.",
        mechanicalMetaphor: "Looking at the top three cards and deciding whether to keep their order or shuffle represents assessing your present options without premature commitment.",
        flavorQuote: "Tomorrow belongs to those who prepare for it today.",
        colorPhilosophy: "Blue: Mindfulness, intellectual honesty, and panoramic clarity."
      },
      {
        cardName: "Cathartic Reunion",
        role: "The Active Catalyst",
        title: "The Emotional Release",
        description: "The tension in your reflection asks for authentic emotional expression. Letting go of old certainties opens the channel for three new perspectives to arrive.",
        mechanicalMetaphor: "Discarding two cards to draw three mirrors releasing pent-up tension to receive new clarity.",
        flavorQuote: "For the first time in years, she felt unburdened, as if the weight of a dozen worlds had lifted.",
        colorPhilosophy: "Red: Emotional authenticity, passion, and liberating catharsis."
      },
      {
        cardName: "Growth Spiral",
        role: "The Horizon",
        title: "The Grounded Expansion",
        description: "Your horizon invites patient, continuous momentum. You do not need to solve the entire riddle at once; trust the rhythm of gradual, steady growth.",
        mechanicalMetaphor: "Drawing and developing an additional land in a single motion represents synchronizing vision with grounded real-world progress.",
        flavorQuote: "Cyclical patterns reveal the quiet logic of organic expansion.",
        colorPhilosophy: "Simic (Green/Blue): Harmonizing strategic insight with steady, natural growth."
      }
    ],
    reflectiveQuestions: [
      "What is the deepest truth your current feelings are trying to communicate to you?",
      "If you stopped trying to control the outcome, what action would feel most natural right now?",
      "Which part of your life is currently ready for its own Untap Step?"
    ]
  };
}

import { MTGCard } from '../types';

// Storage key and version
const STORAGE_CACHE_KEY = 'untap_step_scryfall_cache_v2';
const MAX_CACHE_ENTRIES = 500;

// In-Memory First-Tier Cache Maps
const memoryNameCache = new Map<string, MTGCard>();
const memoryIdCache = new Map<string, MTGCard>();
const memorySearchCache = new Map<string, MTGCard[]>();

// Rate-limiting queue to adhere to Scryfall guidelines (50-100ms spacing)
let lastRequestTimestamp = 0;
const MIN_REQUEST_INTERVAL_MS = 60;

const delay = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

async function throttleScryfallRequest(): Promise<void> {
  const now = Date.now();
  const timeSinceLast = now - lastRequestTimestamp;
  if (timeSinceLast < MIN_REQUEST_INTERVAL_MS) {
    await delay(MIN_REQUEST_INTERVAL_MS - timeSinceLast);
  }
  lastRequestTimestamp = Date.now();
}

/**
 * Normalizes card names for fuzzy/resilient cache matching
 * e.g., "Cathartic Reunion", "cathartic reunion", "Cathartic Reunion " all resolve to "cathartic reunion"
 */
function normalizeName(name: string): string {
  return name
    .toLowerCase()
    .trim()
    .replace(/[’']/g, "'")
    .replace(/\s+/g, ' ');
}

// Pre-seeded iconic staple cards to ensure instant zero-latency loads for common recommendations
const PRESEEDED_CARDS: MTGCard[] = [
  {
    id: "pre-cathartic-reunion",
    name: "Cathartic Reunion",
    type_line: "Sorcery",
    mana_cost: "{1}{R}",
    colors: ["R"],
    oracle_text: "As an additional cost to cast this spell, discard two cards.\nDraw three cards.",
    flavor_text: "For the first time in years, she felt unburdened, as if the weight of a dozen worlds had lifted.",
    rarity: "common",
    scryfall_uri: "https://scryfall.com/card/2xm/121/cathartic-reunion",
    image_uris: {
      normal: "https://cards.scryfall.io/normal/front/4/3/43d93cfd-06d1-4c6a-87f6-9b6eaa2a995f.jpg",
      large: "https://cards.scryfall.io/large/front/4/3/43d93cfd-06d1-4c6a-87f6-9b6eaa2a995f.jpg",
      art_crop: "https://cards.scryfall.io/art_crop/front/4/3/43d93cfd-06d1-4c6a-87f6-9b6eaa2a995f.jpg"
    }
  },
  {
    id: "pre-sylvan-library",
    name: "Sylvan Library",
    type_line: "Enchantment",
    mana_cost: "{1}{G}",
    colors: ["G"],
    oracle_text: "At the beginning of your draw step, you may draw two additional cards. If you do, choose two cards in your hand drawn this turn. For each of those cards, pay 4 life or put the card on top of your library.",
    flavor_text: "Knowledge is rooted in the quietest soils.",
    rarity: "rare",
    scryfall_uri: "https://scryfall.com/card/dmr/179/sylvan-library",
    image_uris: {
      normal: "https://cards.scryfall.io/normal/front/7/a/7a483778-b88b-473f-9217-7583e69b3e70.jpg",
      large: "https://cards.scryfall.io/large/front/7/a/7a483778-b88b-473f-9217-7583e69b3e70.jpg",
      art_crop: "https://cards.scryfall.io/art_crop/front/7/a/7a483778-b88b-473f-9217-7583e69b3e70.jpg"
    }
  },
  {
    id: "pre-ponder",
    name: "Ponder",
    type_line: "Sorcery",
    mana_cost: "{U}",
    colors: ["U"],
    oracle_text: "Look at the top three cards of your library, then put them back in any order. You may shuffle.\nDraw a card.",
    flavor_text: "Tomorrow belongs to those who prepare for it today.",
    rarity: "common",
    scryfall_uri: "https://scryfall.com/card/ncc/229/ponder",
    image_uris: {
      normal: "https://cards.scryfall.io/normal/front/4/4/44dcfc0c-b23d-48be-bf3a-a6fc6806c5e1.jpg",
      large: "https://cards.scryfall.io/large/front/4/4/44dcfc0c-b23d-48be-bf3a-a6fc6806c5e1.jpg",
      art_crop: "https://cards.scryfall.io/art_crop/front/4/4/44dcfc0c-b23d-48be-bf3a-a6fc6806c5e1.jpg"
    }
  },
  {
    id: "pre-teferis-protection",
    name: "Teferi's Protection",
    type_line: "Instant",
    mana_cost: "{2}{W}",
    colors: ["W"],
    oracle_text: "Until your next turn, your life total can't change and you have protection from everything. All permanents you control phase out.",
    flavor_text: "\"I will return when the time is right. Until then, protect the quiet spaces.\"",
    rarity: "rare",
    scryfall_uri: "https://scryfall.com/card/2x2/32/teferis-protection",
    image_uris: {
      normal: "https://cards.scryfall.io/normal/front/4/8/483fa1cb-1e35-44f2-a143-98c0f107f5ca.jpg",
      large: "https://cards.scryfall.io/large/front/4/8/483fa1cb-1e35-44f2-a143-98c0f107f5ca.jpg",
      art_crop: "https://cards.scryfall.io/art_crop/front/4/8/483fa1cb-1e35-44f2-a143-98c0f107f5ca.jpg"
    }
  },
  {
    id: "pre-thoughtseize",
    name: "Thoughtseize",
    type_line: "Sorcery",
    mana_cost: "{B}",
    colors: ["B"],
    oracle_text: "Target player reveals their hand. You choose a nonland card from it. That player discards that card. You lose 2 life.",
    flavor_text: "\"Any dream is a vulnerability if someone else knows it.\"",
    rarity: "rare",
    scryfall_uri: "https://scryfall.com/card/2xm/109/thoughtseize",
    image_uris: {
      normal: "https://cards.scryfall.io/normal/front/b/2/b281a308-ab6b-47b6-bec7-632c9aaecede.jpg",
      large: "https://cards.scryfall.io/large/front/b/2/b281a308-ab6b-47b6-bec7-632c9aaecede.jpg",
      art_crop: "https://cards.scryfall.io/art_crop/front/b/2/b281a308-ab6b-47b6-bec7-632c9aaecede.jpg"
    }
  },
  {
    id: "pre-path-to-exile",
    name: "Path to Exile",
    type_line: "Instant",
    mana_cost: "{W}",
    colors: ["W"],
    oracle_text: "Exile target creature. Its controller may search their library for a basic land card, put that card onto the battlefield tapped, then shuffle.",
    flavor_text: "There is freedom in being cast adrift.",
    rarity: "uncommon",
    scryfall_uri: "https://scryfall.com/card/otc/85/path-to-exile",
    image_uris: {
      normal: "https://cards.scryfall.io/normal/front/a/7/a7aed564-2d2d-42c4-bf11-812bc1a0284c.jpg",
      large: "https://cards.scryfall.io/large/front/a/7/a7aed564-2d2d-42c4-bf11-812bc1a0284c.jpg",
      art_crop: "https://cards.scryfall.io/art_crop/front/a/7/a7aed564-2d2d-42c4-bf11-812bc1a0284c.jpg"
    }
  },
  {
    id: "pre-heroic-intervention",
    name: "Heroic Intervention",
    type_line: "Instant",
    mana_cost: "{1}{G}",
    colors: ["G"],
    oracle_text: "Permanents you control gain hexproof and indestructible until end of turn.",
    flavor_text: "\"Hold fast. We do not yield what was given to us.\"",
    rarity: "rare",
    scryfall_uri: "https://scryfall.com/card/cmm/295/heroic-intervention",
    image_uris: {
      normal: "https://cards.scryfall.io/normal/front/e/3/e32c67d1-187f-40df-b3b3-6036f5c92834.jpg",
      large: "https://cards.scryfall.io/large/front/e/3/e32c67d1-187f-40df-b3b3-6036f5c92834.jpg",
      art_crop: "https://cards.scryfall.io/art_crop/front/e/3/e32c67d1-187f-40df-b3b3-6036f5c92834.jpg"
    }
  },
  {
    id: "pre-opt",
    name: "Opt",
    type_line: "Instant",
    mana_cost: "{U}",
    colors: ["U"],
    oracle_text: "Scry 1.\nDraw a card.",
    flavor_text: "A single choice can alter the current of an entire life.",
    rarity: "common",
    scryfall_uri: "https://scryfall.com/card/otc/104/opt",
    image_uris: {
      normal: "https://cards.scryfall.io/normal/front/6/7/67bcf3e7-2370-4247-b926-16fb0fb0055d.jpg",
      large: "https://cards.scryfall.io/large/front/6/7/67bcf3e7-2370-4247-b926-16fb0fb0055d.jpg",
      art_crop: "https://cards.scryfall.io/art_crop/front/6/7/67bcf3e7-2370-4247-b926-16fb0fb0055d.jpg"
    }
  },
  {
    id: "pre-growth-spiral",
    name: "Growth Spiral",
    type_line: "Instant",
    mana_cost: "{G}{U}",
    colors: ["G", "U"],
    oracle_text: "Draw a card. You may put a land card from your hand onto the battlefield.",
    flavor_text: "Cyclical patterns reveal the quiet logic of organic expansion.",
    rarity: "common",
    scryfall_uri: "https://scryfall.com/card/rvr/188/growth-spiral",
    image_uris: {
      normal: "https://cards.scryfall.io/normal/front/a/1/a1a70423-f38b-49aa-9742-e4210d7ce153.jpg",
      large: "https://cards.scryfall.io/large/front/a/1/a1a70423-f38b-49aa-9742-e4210d7ce153.jpg",
      art_crop: "https://cards.scryfall.io/art_crop/front/a/1/a1a70423-f38b-49aa-9742-e4210d7ce153.jpg"
    }
  },
  {
    id: "pre-kwain",
    name: "Kwain, Itinerant Meddler",
    type_line: "Legendary Creature — Rabbit Wizard",
    mana_cost: "{W}{U}",
    colors: ["W", "U"],
    oracle_text: "{T}: Each player may draw a card, then each player who drew a card this way gains 1 life.",
    flavor_text: "\"A gift given with an open heart leaves both hands full.\"",
    rarity: "rare",
    scryfall_uri: "https://scryfall.com/card/cmr/284/kwain-itinerant-meddler",
    image_uris: {
      normal: "https://cards.scryfall.io/normal/front/f/5/f571fef1-1fd2-4355-b803-5edccb6f4b94.jpg",
      large: "https://cards.scryfall.io/large/front/f/5/f571fef1-1fd2-4355-b803-5edccb6f4b94.jpg",
      art_crop: "https://cards.scryfall.io/art_crop/front/f/5/f571fef1-1fd2-4355-b803-5edccb6f4b94.jpg"
    }
  },
  {
    id: "pre-wilderness-reclamation",
    name: "Wilderness Reclamation",
    type_line: "Enchantment",
    mana_cost: "{3}{G}",
    colors: ["G"],
    oracle_text: "At the beginning of your end step, untap all lands you control.",
    flavor_text: "Civilization retreats with the setting sun. The wild claims its rightful peace.",
    rarity: "uncommon",
    scryfall_uri: "https://scryfall.com/card/rvr/166/wilderness-reclamation",
    image_uris: {
      normal: "https://cards.scryfall.io/normal/front/5/7/573416eb-b608-4aba-a773-492797e8ff41.jpg",
      large: "https://cards.scryfall.io/large/front/5/7/573416eb-b608-4aba-a773-492797e8ff41.jpg",
      art_crop: "https://cards.scryfall.io/art_crop/front/5/7/573416eb-b608-4aba-a773-492797e8ff41.jpg"
    }
  },
  {
    id: "pre-seedborn-muse",
    name: "Seedborn Muse",
    type_line: "Creature — Spirit",
    mana_cost: "{3}{G}{G}",
    colors: ["G"],
    oracle_text: "Untap all permanents you control during each other player's untap step.",
    flavor_text: "Her presence breathes life into stone and awakens dormant seeds.",
    rarity: "rare",
    scryfall_uri: "https://scryfall.com/card/mkc/186/seedborn-muse",
    image_uris: {
      normal: "https://cards.scryfall.io/normal/front/f/7/f7c0638d-4340-4c8d-b395-46df78c54555.jpg",
      large: "https://cards.scryfall.io/large/front/f/7/f7c0638d-4340-4c8d-b395-46df78c54555.jpg",
      art_crop: "https://cards.scryfall.io/art_crop/front/f/7/f7c0638d-4340-4c8d-b395-46df78c54555.jpg"
    }
  },
  {
    id: "pre-tamiyos-safekeeping",
    name: "Tamiyo's Safekeeping",
    type_line: "Instant",
    mana_cost: "{G}",
    colors: ["G"],
    oracle_text: "Target permanent you control gains hexproof and indestructible until end of turn. You gain 2 life.",
    flavor_text: "\"A story protected is a future assured.\"",
    rarity: "common",
    scryfall_uri: "https://scryfall.com/card/neo/211/tamiyos-safekeeping",
    image_uris: {
      normal: "https://cards.scryfall.io/normal/front/d/b/db9a5dc5-6029-45bc-9ce4-6723223a9759.jpg",
      large: "https://cards.scryfall.io/large/front/d/b/db9a5dc5-6029-45bc-9ce4-6723223a9759.jpg",
      art_crop: "https://cards.scryfall.io/art_crop/front/d/b/db9a5dc5-6029-45bc-9ce4-6723223a9759.jpg"
    }
  },
  {
    id: "pre-birthing-pod",
    name: "Birthing Pod",
    type_line: "Artifact",
    mana_cost: "{3}{G/P}",
    colors: ["G"],
    oracle_text: "{1}{G/P}, {T}, Sacrifice a creature: Search your library for a creature card with mana value equal to 1 plus the sacrificed creature's mana value, put that card onto the battlefield, then shuffle.",
    flavor_text: "\"True perfection is not a static pedestal—it is an endless climb.\"",
    rarity: "rare",
    scryfall_uri: "https://scryfall.com/card/nph/104/birthing-pod",
    image_uris: {
      normal: "https://cards.scryfall.io/normal/front/b/7/b768edd2-e53b-4670-8342-4c20da67b37b.jpg",
      large: "https://cards.scryfall.io/large/front/b/7/b768edd2-e53b-4670-8342-4c20da67b37b.jpg",
      art_crop: "https://cards.scryfall.io/art_crop/front/b/7/b768edd2-e53b-4670-8342-4c20da67b37b.jpg"
    }
  },
  {
    id: "pre-boseiju",
    name: "Boseiju, Who Endures",
    type_line: "Legendary Land",
    mana_cost: "",
    colors: [],
    oracle_text: "{T}: Add {G}.\nChannel — {1}{G}, Discard Boseiju, Who Endures: Destroy target artifact, enchantment, or nonbasic land an opponent controls...",
    flavor_text: "\"The forest was here before the first spire was raised, and it will remain when the spires have crumbled.\"",
    rarity: "rare",
    scryfall_uri: "https://scryfall.com/card/neo/266/boseiju-who-endures",
    image_uris: {
      normal: "https://cards.scryfall.io/normal/front/2/1/2135ac5a-187b-4dc9-8f82-34e8d1603416.jpg",
      large: "https://cards.scryfall.io/large/front/2/1/2135ac5a-187b-4dc9-8f82-34e8d1603416.jpg",
      art_crop: "https://cards.scryfall.io/art_crop/front/2/1/2135ac5a-187b-4dc9-8f82-34e8d1603416.jpg"
    }
  }
];

// Initialize in-memory cache with preseeded cards
PRESEEDED_CARDS.forEach((card) => {
  memoryNameCache.set(normalizeName(card.name), card);
  memoryIdCache.set(card.id, card);
});

// Load persistent cache from localStorage on startup
try {
  if (typeof window !== 'undefined' && window.localStorage) {
    const rawData = localStorage.getItem(STORAGE_CACHE_KEY);
    if (rawData) {
      const parsed: Record<string, MTGCard> = JSON.parse(rawData);
      Object.values(parsed).forEach((card) => {
        if (card && card.name && card.id) {
          memoryNameCache.set(normalizeName(card.name), card);
          memoryIdCache.set(card.id, card);
        }
      });
    }
  }
} catch (e) {
  console.warn('Scryfall cache initialization warning:', e);
}

/**
 * Saves a card into in-memory and persistent localStorage database
 */
function saveCardToDatabase(card: MTGCard): void {
  if (!card || !card.name) return;

  const key = normalizeName(card.name);
  memoryNameCache.set(key, card);
  if (card.id) {
    memoryIdCache.set(card.id, card);
  }

  // Persist asynchronously to localStorage
  try {
    if (typeof window !== 'undefined' && window.localStorage) {
      const rawData = localStorage.getItem(STORAGE_CACHE_KEY);
      const cacheStore: Record<string, MTGCard> = rawData ? JSON.parse(rawData) : {};
      
      // Limit storage entries to prevent quota limits
      const keys = Object.keys(cacheStore);
      if (keys.length > MAX_CACHE_ENTRIES) {
        delete cacheStore[keys[0]];
      }

      cacheStore[key] = card;
      localStorage.setItem(STORAGE_CACHE_KEY, JSON.stringify(cacheStore));
    }
  } catch (e) {
    // Non-blocking catch for quota errors
  }
}

function parseScryfallCard(card: any, role?: string): MTGCard {
  let image_uris = card.image_uris;
  
  // Handle double-faced / transform cards
  if (!image_uris && card.card_faces && card.card_faces.length > 0) {
    image_uris = card.card_faces[0].image_uris;
  }

  const colors = card.colors || (card.card_faces && card.card_faces[0]?.colors) || card.color_identity || [];

  return {
    id: card.id,
    name: card.name,
    type_line: card.type_line,
    oracle_text: card.oracle_text || (card.card_faces ? card.card_faces[0]?.oracle_text : undefined),
    mana_cost: card.mana_cost || (card.card_faces ? card.card_faces[0]?.mana_cost : undefined),
    rarity: card.rarity,
    scryfall_uri: card.scryfall_uri,
    colors: colors,
    image_uris: image_uris ? {
      small: image_uris.small,
      normal: image_uris.normal || image_uris.large || image_uris.small,
      large: image_uris.large || image_uris.normal,
      png: image_uris.png,
      art_crop: image_uris.art_crop || image_uris.normal
    } : undefined,
    flavor_text: card.flavor_text || (card.card_faces ? card.card_faces[0]?.flavor_text : undefined),
    role: role
  };
}

/**
 * Retrieves an MTG card by name from the local cached database first.
 * If not present in cache, requests from Scryfall API and saves to cache.
 */
export const getCardByName = async (name: string, role?: string): Promise<MTGCard | null> => {
  const cleanName = name.trim();
  if (!cleanName) return null;

  const normalized = normalizeName(cleanName);

  // 1. Level 1 Cache: In-memory lookup
  if (memoryNameCache.has(normalized)) {
    const cached = memoryNameCache.get(normalized)!;
    return role ? { ...cached, role } : cached;
  }

  // 2. Fetch from Scryfall with throttle protection
  try {
    await throttleScryfallRequest();

    // Exact Match
    const exactRes = await fetch(`https://api.scryfall.com/cards/named?exact=${encodeURIComponent(cleanName)}`);
    if (exactRes.ok) {
      const data = await exactRes.json();
      const card = parseScryfallCard(data, role);
      saveCardToDatabase(card);
      return card;
    }

    // Fuzzy Match
    await throttleScryfallRequest();
    const fuzzyRes = await fetch(`https://api.scryfall.com/cards/named?fuzzy=${encodeURIComponent(cleanName)}`);
    if (fuzzyRes.ok) {
      const data = await fuzzyRes.json();
      const card = parseScryfallCard(data, role);
      saveCardToDatabase(card);
      return card;
    }

    // Search Query Fallback
    await throttleScryfallRequest();
    const searchRes = await fetch(`https://api.scryfall.com/cards/search?q=${encodeURIComponent(cleanName)}&unique=cards`);
    if (searchRes.ok) {
      const data = await searchRes.json();
      if (data.data && data.data.length > 0) {
        const card = parseScryfallCard(data.data[0], role);
        saveCardToDatabase(card);
        return card;
      }
    }

    return null;
  } catch (error) {
    console.error(`Error fetching card "${name}":`, error);
    return null;
  }
};

/**
 * Searches for MTG cards with query-level caching
 */
export const searchCards = async (query: string): Promise<MTGCard[]> => {
  const cleanQuery = query.trim().toLowerCase();
  if (!cleanQuery || cleanQuery.length < 2) return [];

  // Check search cache
  if (memorySearchCache.has(cleanQuery)) {
    return memorySearchCache.get(cleanQuery)!;
  }

  try {
    await throttleScryfallRequest();
    const response = await fetch(`https://api.scryfall.com/cards/search?q=${encodeURIComponent(query)}&unique=cards`);
    if (!response.ok) return [];
    
    const data = await response.json();
    const results: MTGCard[] = (data.data || []).map((card: any) => {
      const parsed = parseScryfallCard(card);
      saveCardToDatabase(parsed);
      return parsed;
    });

    memorySearchCache.set(cleanQuery, results);
    return results;
  } catch (error) {
    console.error('Error searching cards:', error);
    return [];
  }
};

/**
 * Retrieves an MTG card by Scryfall ID with caching
 */
export const getCardById = async (id: string): Promise<MTGCard | null> => {
  if (!id) return null;

  if (memoryIdCache.has(id)) {
    return memoryIdCache.get(id)!;
  }

  try {
    await throttleScryfallRequest();
    const response = await fetch(`https://api.scryfall.com/cards/${id}`);
    if (!response.ok) return null;
    
    const data = await response.json();
    const card = parseScryfallCard(data);
    saveCardToDatabase(card);
    return card;
  } catch (error) {
    console.error('Error fetching card by ID:', error);
    return null;
  }
};

/**
 * Returns cache diagnostics & statistics
 */
export const getCardCacheStats = () => {
  return {
    inMemoryCardsCount: memoryNameCache.size,
    cachedSearchesCount: memorySearchCache.size
  };
};

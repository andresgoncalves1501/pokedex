export const POKEMON_TYPES_MAP = {
  Bug: "🐛",
  Dark: "🌑",
  Dragon: "🐉",
  Electric: "⚡",
  Fairy: "🧚",
  Fighting: "🥊",
  Fire: "🔥",
  Flying: "🕊️",
  Ghost: "👻",
  Grass: "🌿",
  Ground: "🐾",
  Ice: "❄️",
  Normal: "🦌",
  Poison: "☠️",
  Psychic: "🔮",
  Rock: "🪨",
  Steel: "⚙️",
  Water: "💧",
} as const;

export const POKEMON_TYPES = Object.keys(
  POKEMON_TYPES_MAP
) as (keyof typeof POKEMON_TYPES_MAP)[];

export const HEIGHT_FILTER_MAX = 100;
export const HEIGHT_FILTER_MIN = 0.1;

export const ITEMS_PER_PAGE = {
  sm: 12,
  md: 24,
  lg: 36,
  xl: 48,
  xxl: 96,
} as const;

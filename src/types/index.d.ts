import { POKEMON_TYPES } from "#/constants";

type PokemonType = (typeof POKEMON_TYPES)[number];

interface NamedResource {
  name: string;
  url: string;
}

interface PokemonAbility {
  is_hidden: boolean;
  slot: number;
  ability: NamedResource;
}

interface PokemonForm {
  name: string;
  url: string;
}

interface GameIndex {
  game_index: number;
  version: NamedResource;
}

interface HeldItemVersionDetail {
  rarity: number;
  version: NamedResource;
}

interface HeldItem {
  item: NamedResource;
  version_details: HeldItemVersionDetail[];
}

interface PokemonMoveEntry {
  move: NamedResource;
  version_group_details: VersionGroupDetail[];
}

interface VersionGroupDetail {
  level_learned_at: number;
  version_group: NamedResource;
  move_learn_method: NamedResource;
  order: number;
}

interface SpriteSet {
  front_default?: string | null;
  front_female?: string | null;
  front_shiny?: string | null;
  front_shiny_female?: string | null;
  back_default?: string | null;
  back_female?: string | null;
  back_shiny?: string | null;
  back_shiny_female?: string | null;
  back_gray?: string | null;
  front_gray?: string | null;
}

interface SpritesOther {
  dream_world?: SpriteSet;
  home?: SpriteSet;
  "official-artwork"?: SpriteSet;
  showdown?: SpriteSet;
}

interface PokemonSprites {
  back_default: string | null;
  back_female: string | null;
  back_shiny: string | null;
  back_shiny_female: string | null;
  front_default: string | null;
  front_female: string | null;
  front_shiny: string | null;
  front_shiny_female: string | null;
  other?: SpritesOther;
  versions?: Record<
    string,
    Record<string, SpriteSet & { animated?: SpriteSet }>
  >;
}

interface PokemonCries {
  latest: string;
  legacy: string;
}

interface PokemonStat {
  base_stat: number;
  effort: number;
  stat: NamedResource;
}

interface PokemonTypeSlot {
  slot: number;
  type: NamedResource;
}

interface PastType {
  generation: NamedResource;
  types: PokemonTypeSlot[];
}

interface PastAbilitySlot {
  ability: NamedResource | null;
  is_hidden: boolean;
  slot: number;
}

interface PastAbility {
  generation: NamedResource;
  abilities: PastAbilitySlot[];
}

export interface PokemonListItemDTO {
  name: string;
  url: string;
}

export interface PokeApiListDTO {
  count: number;
  next: string | null;
  previous: string | null;
  results: PokemonListItemDTO[];
}

export interface PokemonDTO {
  id: number;
  name: string;
  base_experience: number;
  height: number;
  is_default: boolean;
  order: number;
  weight: number;
  abilities: PokemonAbility[];
  forms: PokemonForm[];
  game_indices: GameIndex[];
  held_items: HeldItem[];
  location_area_encounters: string;
  moves: PokemonMoveEntry[];
  species: NamedResource;
  sprites: PokemonSprites;
  cries: PokemonCries;
  stats: PokemonStat[];
  types: PokemonTypeSlot[];
  past_types?: PastType[];
  past_abilities?: PastAbility[];
}

export interface Pokedex {
  [key: number]: string;
}

export type SortByOption = "none" | "name" | "height" | "type" | "timestamp";
export type SortOrder = "asc" | "desc";

export interface PokemonFilters {
  name: string;
  type: string;
  heightMin: number | null;
  heightMax: number | null;
  showCaught: boolean;
  showNotCaught: boolean;
}

export interface PokemonSort {
  sortBy: SortByOption;
  sortOrder: SortOrder;
}

export interface Pokemon {
  id: number;
  name: string;
  image: string | null;
  height: number;
  weight: number;
  hp: number;
  attack: number;
  defense: number;
  specialAttack: number;
  specialDefense: number;
  speed: number;
  types: PokemonType[];
  isCaught: boolean;
  caughtAt: string | null;
}

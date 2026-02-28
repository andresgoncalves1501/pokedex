import type { PokemonDTO } from "#/types";

export const getStat = (pokemon: PokemonDTO, statName: string): number => {
  const entry = pokemon.stats.find((s) => s.stat.name === statName);
  return entry?.base_stat ?? 0;
};

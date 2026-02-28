import { pipe, sortBy, reverse } from "remeda";
import type { Pokemon, PokemonSort, SortByOption } from "#/types";

const getPrimaryTypeName = (pokemon: Pokemon): string => pokemon.types[0] ?? "";

const parseCaughtAt = (caughtAt?: string | null): number =>
  caughtAt ? new Date(caughtAt).getTime() : 0;

const getSortKeyFn = (sortBy: SortByOption) => {
  switch (sortBy) {
    case "name":
      return (pokemon: Pokemon) => pokemon.name.toLowerCase();
    case "height":
      return (pokemon: Pokemon) => pokemon.height;
    case "type":
      return (pokemon: Pokemon) => getPrimaryTypeName(pokemon).toLowerCase();
    case "timestamp":
      return (pokemon: Pokemon) => parseCaughtAt(pokemon.caughtAt);
    default:
      return (pokemon: Pokemon) => pokemon.id;
  }
};

export const sortPokemon = (
  pokemons: Pokemon[],
  sort: PokemonSort
): Pokemon[] => {
  if (sort.sortBy === "none") return pokemons;

  const sortKeyFn = getSortKeyFn(sort.sortBy);

  return pipe(pokemons, sortBy(sortKeyFn), (sorted) =>
    sort.sortOrder === "desc" ? reverse(sorted) : sorted
  );
};

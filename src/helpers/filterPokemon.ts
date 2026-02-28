import type { Pokemon, PokemonFilters, PokemonType } from "#/types";

const filterPokemonByName = (
  pokemon: Pokemon,
  filters: PokemonFilters
): boolean =>
  filters.name
    ? pokemon.name.toLowerCase().includes(filters.name.trim().toLowerCase())
    : true;

const filterPokemonByCaught = (
  pokemon: Pokemon,
  filters: PokemonFilters
): boolean => {
  const showAll =
    (filters.showCaught && filters.showNotCaught) ||
    (!filters.showCaught && !filters.showNotCaught);
  if (showAll) return true;
  return (
    (filters.showCaught && pokemon.isCaught) ||
    (filters.showNotCaught && !pokemon.isCaught)
  );
};

const filterPokemonByType = (
  pokemon: Pokemon,
  filters: PokemonFilters
): boolean =>
  filters.type === "all"
    ? true
    : pokemon.types.includes(filters.type as PokemonType);

const filterPokemonByHeight = (
  pokemon: Pokemon,
  filters: PokemonFilters
): boolean => {
  if (filters.heightMin && !filters.heightMax) {
    return pokemon.height >= filters.heightMin;
  }
  if (!filters.heightMin && filters.heightMax) {
    return pokemon.height <= filters.heightMax;
  }
  if (filters.heightMin && filters.heightMax) {
    return (
      pokemon.height >= filters.heightMin && pokemon.height <= filters.heightMax
    );
  }
  return true;
};

export const filterPokemon = (
  pokemon: Pokemon,
  filters: PokemonFilters
): boolean =>
  filterPokemonByName(pokemon, filters) &&
  filterPokemonByCaught(pokemon, filters) &&
  filterPokemonByType(pokemon, filters) &&
  filterPokemonByHeight(pokemon, filters);

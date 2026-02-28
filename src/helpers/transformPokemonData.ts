import { toTitleCase } from "remeda";
import type { PokemonDTO, PokemonType } from "#/types";
import { getStat } from "./getStat";

export const transformPokemonData = (data: PokemonDTO) => {
  const { id, name } = data;
  const height = data.height / 10;
  const weight = data.weight / 10;
  const hp = getStat(data, "hp");
  const attack = getStat(data, "attack");
  const defense = getStat(data, "defense");
  const specialAttack = getStat(data, "special-attack");
  const specialDefense = getStat(data, "special-defense");
  const speed = getStat(data, "speed");
  const image =
    data.sprites.other?.["official-artwork"]?.front_default ||
    data.sprites.front_default;
  const types = data.types.map((type) =>
    toTitleCase(type.type.name)
  ) as PokemonType[];

  return {
    id,
    name,
    types,
    image,
    height,
    weight,
    hp,
    attack,
    defense,
    specialAttack,
    specialDefense,
    speed,
  };
};

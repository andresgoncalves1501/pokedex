import { useCallback } from "react";
import { useLocalStorage } from "usehooks-ts";
import type { Pokedex } from "#/types";

const STORAGE_KEY = "pokedex";

export const usePokedex = () => {
  const [pokedex, setPokedex] = useLocalStorage<Pokedex>(STORAGE_KEY, {});

  const catchPokemon = useCallback(
    (pokemons: number[]) => {
      setPokedex((prevPokedex) => {
        const newPokedex = { ...prevPokedex };
        for (const id of pokemons) {
          if (!newPokedex[id]) {
            newPokedex[id] = new Date().toISOString();
          }
        }
        return newPokedex;
      });
    },
    [setPokedex]
  );

  const releasePokemon = useCallback(
    (pokemons: number[]) => {
      setPokedex((prevPokedex) => {
        const newPokedex = { ...prevPokedex };
        for (const id of pokemons) {
          if (newPokedex[id]) {
            delete newPokedex[id];
          }
        }
        return newPokedex;
      });
    },
    [setPokedex]
  );

  return { pokedex, catchPokemon, releasePokemon };
};

import { useCallback } from "react";
import { usePokedex } from "#/hooks";
import { CircleBackslashIcon } from "@radix-ui/react-icons";
import { Button } from "./Button";
import { Pokeball, PokeballOff } from "#/icons";

interface SelectedBarProps {
  selected: Set<number>;
  onClear: () => void;
}

export const SelectedBar = ({ selected, onClear }: SelectedBarProps) => {
  const { pokedex, catchPokemon, releasePokemon } = usePokedex();

  const onCatch = useCallback(() => {
    const pokemons = Array.from(selected).filter((id) => !pokedex[id]);
    catchPokemon(pokemons);
  }, [catchPokemon, pokedex, selected]);

  const onRelease = useCallback(() => {
    const pokemons = Array.from(selected).filter((id) => pokedex[id]);
    releasePokemon(pokemons);
  }, [releasePokemon, pokedex, selected]);

  if (selected.size === 0) return null;

  const isCatchEnabled = Array.from(selected).every((name) => pokedex[name]);
  const isReleaseEnabled = Array.from(selected).every((name) => !pokedex[name]);

  return (
    <div
      aria-label="Selection actions"
      className="flex flex-row items-center gap-2 mb-4 px-4 py-2 sticky top-4 z-10 rounded-lg border border-gray-200 bg-white shadow-sm"
      role="toolbar"
    >
      <span className="text-sm text-gray-600 mr-auto">{selected.size} selected</span>
      <Button
        aria-label="Catch selected Pokémon"
        className="px-3"
        disabled={isCatchEnabled}
        onClick={onCatch}
        variant="primary"
      >
        Catch
        <Pokeball className="w-4 h-4" aria-hidden />
      </Button>
      <Button
        aria-label="Release selected Pokémon"
        className="px-3"
        disabled={isReleaseEnabled}
        onClick={onRelease}
        variant="error"
      >
        Release <PokeballOff className="w-4 h-4" aria-hidden />
      </Button>
      <Button
        aria-label="Clear selection"
        className="px-3"
        onClick={onClear}
        variant="secondary"
      >
        Clear
        <CircleBackslashIcon className="w-4 h-4" aria-hidden />
      </Button>
    </div>
  );
};

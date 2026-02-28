import type { Pokemon } from "#/types";
import { GridItem } from "./GridItem";

interface GridProps {
  data: Pokemon[];
  selected: Set<number>;
  onSelect: (id: number) => void;
}

export const Grid = ({ data, selected, onSelect }: GridProps) => (
  <div
    aria-label="Pokémon grid"
    className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3"
    role="list"
  >
    {data.map((pokemon, index) => (
      <GridItem
        key={`${pokemon.name}-${index}`}
        data={pokemon}
        isSelected={selected.has(pokemon.id)}
        onSelect={() => onSelect(pokemon.id)}
      />
    ))}
  </div>
);

import type { Pokemon } from "#/types";
import { ListItem } from "./Listtem";

interface ListProps {
  data: Pokemon[];
  selected: Set<number>;
  onSelect: (id: number) => void;
}

export const List = ({ data, selected, onSelect }: ListProps) => (
  <ul
    aria-label="Pokémon list"
    className="flex w-full min-w-0 flex-col divide-y divide-gray-200 rounded-lg border border-gray-200 bg-white shadow-sm"
  >
    {data.map((pokemon, index) => (
      <ListItem
        key={`${pokemon.name}-${index}`}
        data={pokemon}
        isSelected={selected.has(pokemon.id)}
        onSelect={() => onSelect(pokemon.id)}
      />
    ))}
  </ul>
);

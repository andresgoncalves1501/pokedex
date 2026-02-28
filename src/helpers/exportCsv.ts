import type { Pokemon } from "#/types";

const CSV_HEADERS =
  "id,name,types,height,weight,hp,attack,defense,specialAttack,specialDefense,speed,isCaught,caughtAt,image,note";

const stripHtml = (html: string): string => {
  return html
    .replace(/<[^>]*>/g, " ")
    .replace(/\s+/g, " ")
    .trim();
};

const escapeCsvValue = (value: string): string => {
  if (value.includes(",") || value.includes('"') || value.includes("\n")) {
    return `"${value.replace(/"/g, '""')}"`;
  }

  return value;
};

const pokemonsToCsv = (
  pokemons: Pokemon[],
  notes?: Record<string, string>
): string => {
  const rows = pokemons.map((p) => {
    const types = (p.types ?? []).join(",");
    const noteText = stripHtml(notes?.[p.name] ?? "");

    return [
      p.id,
      escapeCsvValue(p.name),
      escapeCsvValue(types),
      p.height,
      p.weight,
      p.hp,
      p.attack,
      p.defense,
      p.specialAttack,
      p.specialDefense,
      p.speed,
      p.isCaught,
      p.caughtAt ?? "",
      p.image ?? "",
      escapeCsvValue(noteText),
    ].join(",");
  });

  return [CSV_HEADERS, ...rows].join("\n");
};

const downloadCsv = (csv: string, filename: string): void => {
  const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = filename;
  link.click();
  URL.revokeObjectURL(url);
};

export const exportCsv = (
  pokemons: Pokemon[],
  notes?: Record<string, string>
): void => {
  const name = `pokemon-export-${Date.now()}.csv`;
  const csv = pokemonsToCsv(pokemons, notes);
  downloadCsv(csv, name);
};

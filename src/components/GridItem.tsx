import { useState, type MouseEvent } from "react";
import { Pencil1Icon } from "@radix-ui/react-icons";
import { POKEMON_TYPES_MAP } from "#/constants";
import {
  classNames,
  formatDate,
  getStatPercentage,
  isEnterOrSpaceKey,
} from "#/helpers";
import { useNotes, usePokedex } from "#/hooks";
import { Pokeball, PokeballOff } from "#/icons";
import type { Pokemon } from "#/types";
import { Button } from "./Button";
import { NoteEditorDialog } from "./NoteEditorDialog";
import { NotePreview } from "./NotePreview";
import { ProgressBar } from "./ProgressBar";
import { Tooltip } from "./Tooltip";

interface GridItemProps {
  data: Pokemon;
  isSelected?: boolean;
  onSelect?: (id: number) => void;
}

const MAX_STAT = 255;

export const GridItem = ({
  data,
  isSelected = false,
  onSelect,
}: GridItemProps) => {
  const [openNoteEditor, setOpenNoteEditor] = useState<boolean>(false);
  const { pokedex, catchPokemon, releasePokemon } = usePokedex();
  const { notes, setNote } = useNotes();

  const {
    id,
    height,
    weight,
    hp,
    attack,
    defense,
    specialAttack,
    specialDefense,
    speed,
    types,
    name,
    image,
  } = data;
  const isCaught = Boolean(pokedex[id]);
  const caughtAt = isCaught ? pokedex[id] : null;

  const onOpenNoteEditor = (e: MouseEvent<HTMLButtonElement>) => {
    e.stopPropagation();
    setOpenNoteEditor(true);
  };

  const renderPokedexButton = () => {
    if (isCaught) {
      return (
        <Tooltip content="Release">
          <Button
            aria-label={`Release ${name}`}
            onClick={(e) => {
              e.stopPropagation();
              releasePokemon([id]);
            }}
            variant="error"
          >
            <PokeballOff className="w-4 h-4" aria-hidden />
          </Button>
        </Tooltip>
      );
    }

    return (
      <Tooltip content="Catch">
        <Button
          aria-label={`Catch ${name}`}
          onClick={(e) => {
            e.stopPropagation();
            catchPokemon([id]);
          }}
          variant="primary"
        >
          <Pokeball className="w-4 h-4" aria-hidden />
        </Button>
      </Tooltip>
    );
  };

  return (
    <>
      <article
        aria-label={`Select ${name}`}
        aria-selected={isSelected}
        className={classNames(
          "rounded-lg border border-gray-200 bg-white p-4 shadow-sm cursor-pointer",
          { "bg-blue-50 border-blue-500": isCaught && !isSelected },
          { "bg-zinc-100 border-zinc-300": isSelected && !isCaught },
          { "bg-slate-50 border-blue-400": isCaught && isSelected }
        )}
        onClick={() => onSelect?.(id)}
        onKeyDown={(e) => {
          if (isEnterOrSpaceKey(e)) {
            e.preventDefault();
            onSelect?.(id);
          }
        }}
        role="listitem"
        tabIndex={0}
      >
        <header className="mb-3 flex items-center gap-3">
          {image && (
            <img src={image} alt={name} className="h-16 w-16 object-contain" />
          )}
          <h3 className="text-lg pb-1 font-semibold capitalize inline-flex gap-2">
            {name}
            <div className="inline-flex gap-1 text-sm self-center">
              {types.map((type) => (
                <Tooltip key={`${name}-${type}`} content={type}>
                  <span aria-label={type}>{POKEMON_TYPES_MAP[type]}</span>
                </Tooltip>
              ))}
            </div>
          </h3>
          <div className="flex gap-1 ml-auto">
            <Tooltip content={`${notes[id] ? "Edit" : "Add"} Note`}>
              <Button
                aria-label={`${notes[id] ? "Edit" : "Add"} note for ${name}`}
                onClick={onOpenNoteEditor}
                variant="secondary"
              >
                <Pencil1Icon className="w-4 h-4" aria-hidden />
              </Button>
            </Tooltip>
            {renderPokedexButton()}
          </div>
        </header>
        <dl className="flex flex-col gap-2 text-sm">
          <div className="flex flex gap-x-4 gap-y-2">
            <div>
              <dt className="text-gray-500">Height</dt>
              <dd className="font-medium">{height} m</dd>
            </div>
            <div>
              <dt className="text-gray-500">Weight</dt>
              <dd className="font-medium">{weight} kg</dd>
            </div>
          </div>
          <div className="grid grid-cols-2 gap-x-4 gap-y-2 text-sm sm:grid-cols-4">
            <div className="sm:col-span-2">
              <dt className="text-gray-500">Health (HP)</dt>
              <dd className="mt-0.5">
                <ProgressBar value={getStatPercentage(hp, MAX_STAT)} />
              </dd>
            </div>
            <div className="sm:col-span-2">
              <dt className="text-gray-500">Speed</dt>
              <dd className="mt-0.5">
                <ProgressBar value={getStatPercentage(speed, MAX_STAT)} />
              </dd>
            </div>
            <div className="sm:col-span-2">
              <dt className="text-gray-500">Attack</dt>
              <dd className="mt-0.5">
                <ProgressBar value={getStatPercentage(attack, MAX_STAT)} />
              </dd>
            </div>
            <div className="sm:col-span-2">
              <dt className="text-gray-500">Defense</dt>
              <dd className="mt-0.5">
                <ProgressBar value={getStatPercentage(defense, MAX_STAT)} />
              </dd>
            </div>
            <div className="sm:col-span-2">
              <dt className="text-gray-500">Special Attack</dt>
              <dd className="mt-0.5">
                <ProgressBar
                  value={getStatPercentage(specialAttack, MAX_STAT)}
                />
              </dd>
            </div>
            <div className="sm:col-span-2">
              <dt className="text-gray-500">Special Defense</dt>
              <dd className="mt-0.5">
                <ProgressBar
                  value={getStatPercentage(specialDefense, MAX_STAT)}
                />
              </dd>
            </div>
          </div>
        </dl>
        {isCaught && caughtAt !== null && (
          <footer className="mt-3 text-xs text-gray-800 font-medium">
            Caught on {formatDate(caughtAt)}
          </footer>
        )}
        {notes[id] && <NotePreview content={notes[id]} />}
      </article>
      <NoteEditorDialog
        content={notes[id]}
        open={openNoteEditor}
        onSave={setNote}
        pokemon={data}
        setOpen={setOpenNoteEditor}
      />
    </>
  );
};

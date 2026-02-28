import { useState, type MouseEvent } from "react";
import { Pencil1Icon } from "@radix-ui/react-icons";
import { POKEMON_TYPES_MAP } from "#/constants";
import { classNames, formatDate, isEnterOrSpaceKey } from "#/helpers";
import { useNotes, usePokedex } from "#/hooks";
import { Pokeball, PokeballOff } from "#/icons";
import type { Pokemon } from "#/types";
import { Button } from "./Button";
import { Tooltip } from "./Tooltip";
import { NoteEditorDialog } from "./NoteEditorDialog";
import { NotePreview } from "./NotePreview";

interface ListItemProps {
  data: Pokemon;
  isSelected?: boolean;
  onSelect?: (id: number) => void;
}

export const ListItem = ({
  data,
  isSelected = false,
  onSelect,
}: ListItemProps) => {
  const [openNoteEditor, setOpenNoteEditor] = useState<boolean>(false);
  const { pokedex, catchPokemon, releasePokemon } = usePokedex();
  const { notes, setNote } = useNotes();

  const {
    id,
    name,
    height,
    weight,
    hp,
    attack,
    defense,
    specialAttack,
    specialDefense,
    speed,
    types,
    image,
  } = data;
  const isCaught = Boolean(pokedex[id]);
  const caughtAt = isCaught ? pokedex[id] : null;

  const onOpenNoteEditor = (e: MouseEvent<HTMLButtonElement>) => {
    e.stopPropagation();
    setOpenNoteEditor(true);
  };

  const renderButton = () => {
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
        >
          <Pokeball className="w-4 h-4" aria-hidden />
        </Button>
      </Tooltip>
    );
  };

  return (
    <>
      <li
        aria-label={`Select ${name}`}
        aria-selected={isSelected}
        className={classNames(
          "w-full p-4 lg:px-6 lg:py-4 first:rounded-t-lg last:rounded-b-lg cursor-pointer",
          {
            "bg-blue-50 outline outline-1 outline-blue-500":
              isCaught && !isSelected,
          },
          {
            "bg-zinc-100 outline outline-1 outline-zinc-300":
              isSelected && !isCaught,
          },
          {
            "bg-slate-50 outline outline-1 outline-blue-400":
              isCaught && isSelected,
          }
        )}
        onClick={() => onSelect?.(id)}
        onKeyDown={(e) => {
          if (isEnterOrSpaceKey(e)) {
            e.preventDefault();
            onSelect?.(id);
          }
        }}
        tabIndex={0}
      >
        <div className="relative flex flex-col gap-3 w-full lg:flex-row lg:items-center lg:gap-4">
          <div className="flex flex-row flex-wrap items-center justify-between gap-2 w-full pb-2 lg:contents lg:pb-0">
            <div className="flex shrink items-center gap-2 lg:shrink-0 lg:min-w-80 lg:order-1 lg:gap-4">
              {image && (
                <img
                  src={image}
                  alt={name}
                  className="h-16 w-16 object-contain"
                />
              )}
              <div className="flex flex-col gap-1">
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
                <div className="flex flex-row gap-x-4 gap-y-1 text-sm">
                  <span className="text-gray-500">
                    Height:{" "}
                    <span className="font-medium text-gray-900">
                      {height} m
                    </span>
                  </span>
                  <span className="text-gray-500">
                    Weight:{" "}
                    <span className="font-medium text-gray-900">
                      {weight} kg
                    </span>
                  </span>
                </div>
                {isCaught && caughtAt !== null && (
                  <p className="text-xs text-gray-800 font-medium">
                    Caught on {formatDate(caughtAt)}
                  </p>
                )}
              </div>
            </div>
            <div className="order-3 shrink-0 flex gap-1 lg:ml-auto lg:w-18 lg:justify-end">
              <Tooltip content={`${notes[id] ? "Edit" : "Add"} Note`}>
                <Button
                  aria-label={`${notes[id] ? "Edit" : "Add"} note for ${name}`}
                  onClick={onOpenNoteEditor}
                  variant="secondary"
                >
                  <Pencil1Icon className="w-4 h-4" aria-hidden />
                </Button>
              </Tooltip>
              {renderButton()}
            </div>
          </div>
          <dl className="order-2 grid grid-cols-3 w-full xl:flex-1 xl:flex xl:justify-around">
            <div>
              <dt className="text-gray-500">HP</dt>
              <dd className="font-medium">{hp}</dd>
            </div>
            <div>
              <dt className="text-gray-500">Attack</dt>
              <dd className="font-medium">{attack}</dd>
            </div>
            <div>
              <dt className="text-gray-500">Defense</dt>
              <dd className="font-medium">{defense}</dd>
            </div>
            <div>
              <dt className="text-gray-500">Sp. Atk</dt>
              <dd className="font-medium">{specialAttack}</dd>
            </div>
            <div>
              <dt className="text-gray-500">Sp. Def</dt>
              <dd className="font-medium">{specialDefense}</dd>
            </div>
            <div>
              <dt className="text-gray-500">Speed</dt>
              <dd className="font-medium">{speed}</dd>
            </div>
          </dl>
        </div>
        {notes[id] && <NotePreview content={notes[id]} />}
      </li>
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

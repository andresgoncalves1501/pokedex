import { useCallback, useState } from "react";
import * as Dialog from "@radix-ui/react-dialog";
import { Button } from "./Button";
import { NoteEditor } from "./NoteEditor";
import type { Pokemon } from "#/types";

interface NoteEditorProps {
  content?: string;
  pokemon: Pokemon;
  open: boolean;
  setOpen: (open: boolean) => void;
  onSave: (pokemon: number, content: string) => void;
}

export const NoteEditorDialog = ({
  content = "",
  pokemon,
  open,
  setOpen,
  onSave,
}: NoteEditorProps) => {
  const [value, setValue] = useState<string>(content);

  const handleOnSave = useCallback(() => {
    onSave(pokemon.id, value);
    setOpen(false);
  }, [onSave, pokemon.id, setOpen, value]);

  return (
    <Dialog.Root open={open} onOpenChange={setOpen}>
      <Dialog.Portal>
        <Dialog.Overlay className="fixed inset-0 z-40 bg-black/50 data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0" />
        <Dialog.Content className="fixed left-1/2 top-1/2 z-50 w-full max-w-lg -translate-x-1/2 -translate-y-1/2 rounded-lg border border-gray-200 bg-white p-6 shadow-lg focus:outline-none data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0">
          <div className="flex justify-between">
            <Dialog.Title className="text-lg font-semibold capitalize">
              {pokemon.name}
            </Dialog.Title>
          </div>
          <Dialog.Description className="sr-only">
            Edit your note for this Pokémon. Supports rich text.
          </Dialog.Description>
          <NoteEditor content={content} onChange={setValue} />
          <div className="flex justify-end gap-2 mt-4">
            <Dialog.Close asChild>
              <Button variant="secondary">Cancel</Button>
            </Dialog.Close>
            <Button variant="primary" onClick={handleOnSave}>
              Save
            </Button>
          </div>
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
};

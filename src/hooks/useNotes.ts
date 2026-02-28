import { useCallback } from "react";
import { useLocalStorage } from "usehooks-ts";

const STORAGE_KEY = "notes";

const stripHtml = (html: string): string => {
  return html.replace(/<[^>]*>/g, "").trim();
}

export const useNotes = () => {
  const [notes, setNotes] = useLocalStorage<Record<number, string>>(
    STORAGE_KEY,
    {}
  );

  const setNote = useCallback(
    (pokemon: number, content: string) => {
      setNotes((prev) => {
        const newNotes = { ...prev };
        const strippedContent = stripHtml(content);
        if (strippedContent.trim() === "") {
          delete newNotes[pokemon];
        } else {
          newNotes[pokemon] = content;
        }
        return newNotes;
      });
    },
    [setNotes]
  );

  return { notes, setNote };
};

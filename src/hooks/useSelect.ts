import { useCallback, useState } from "react";

export const useSelect = () => {
  const [selected, setSelected] = useState<Set<number>>(new Set());

  const onSelect = useCallback((id: number) => {
    setSelected((prev) => {
      const next = new Set(prev);
      if (next.has(id)) {
        next.delete(id);
      } else {
        next.add(id);
      }
      return next;
    });
  }, []);

  const onClear = useCallback(() => {
    setSelected(new Set());
  }, []);

  return {
    onClear,
    onSelect,
    selected,
  };
};
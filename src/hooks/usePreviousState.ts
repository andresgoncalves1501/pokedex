import { useEffect, useRef } from "react";

export const usePreviousState = <T>(value: T) => {
  const previousStateRef = useRef<T | undefined>(undefined);
  useEffect(() => {
    previousStateRef.current = value;
  }, [value]);

  // eslint-disable-next-line react-hooks/refs
  return previousStateRef.current;
};

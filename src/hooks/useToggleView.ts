import { useLocalStorage } from "usehooks-ts";

const STORAGE_KEY = "view";

export const useToggleView = () => {
  return useLocalStorage<"list" | "grid">(STORAGE_KEY, "grid");
};

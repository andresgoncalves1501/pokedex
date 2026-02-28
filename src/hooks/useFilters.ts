import { useCallback, useMemo } from "react";
import { useSearchParams } from "react-router";
import { getSearchParam } from "#/helpers";
import type { PokemonFilters } from "#/types";

const DEFAULT_FILTERS: PokemonFilters = {
  name: "",
  type: "all",
  heightMin: null,
  heightMax: null,
  showCaught: true,
  showNotCaught: true,
};

const PARAM_KEYS = {
  name: "name",
  type: "type",
  heightMin: "heightMin",
  heightMax: "heightMax",
  showCaught: "showCaught",
  showNotCaught: "showNotCaught",
} as const;

const parseFilters = (searchParams: URLSearchParams): PokemonFilters => {
  const name =
    getSearchParam(searchParams, PARAM_KEYS.name) ?? DEFAULT_FILTERS.name;
  const type =
    getSearchParam(searchParams, PARAM_KEYS.type) ?? DEFAULT_FILTERS.type;
  const heightMinRaw = getSearchParam(searchParams, PARAM_KEYS.heightMin);
  const heightMaxRaw = getSearchParam(searchParams, PARAM_KEYS.heightMax);
  const showCaughtRaw = getSearchParam(searchParams, PARAM_KEYS.showCaught);
  const showNotCaughtRaw = getSearchParam(
    searchParams,
    PARAM_KEYS.showNotCaught
  );

  const showCaught =
    showCaughtRaw === "false" ? false : DEFAULT_FILTERS.showCaught;
  const showNotCaught =
    showNotCaughtRaw === "false" ? false : DEFAULT_FILTERS.showNotCaught;

  return {
    name,
    type,
    heightMin:
      heightMinRaw !== null && heightMinRaw !== ""
        ? Number(heightMinRaw)
        : DEFAULT_FILTERS.heightMin,
    heightMax:
      heightMaxRaw !== null && heightMaxRaw !== ""
        ? Number(heightMaxRaw)
        : DEFAULT_FILTERS.heightMax,
    showCaught,
    showNotCaught,
  };
};

const filtersToParams = (filters: PokemonFilters): URLSearchParams => {
  const params = new URLSearchParams();

  if (filters.name) {
    params.set(PARAM_KEYS.name, filters.name);
  }
  if (filters.type && filters.type !== "all") {
    params.set(PARAM_KEYS.type, filters.type);
  }
  if (filters.heightMin) {
    params.set(PARAM_KEYS.heightMin, String(filters.heightMin));
  }
  if (filters.heightMax) {
    params.set(PARAM_KEYS.heightMax, String(filters.heightMax));
  }
  if (!filters.showCaught) {
    params.set(PARAM_KEYS.showCaught, "false");
  }
  if (!filters.showNotCaught) {
    params.set(PARAM_KEYS.showNotCaught, "false");
  }

  return params;
};

export const useFilters = (): {
  filters: PokemonFilters;
  isFiltersApplied: boolean;
  setFilters: (filters: PokemonFilters) => void;
} => {
  const [searchParams, setSearchParams] = useSearchParams();
  const filters = useMemo(() => parseFilters(searchParams), [searchParams]);
  const isFiltersApplied = useMemo(
    () =>
      Object.values(filters).some(
        (value) => value !== DEFAULT_FILTERS[value as keyof PokemonFilters]
      ),
    [filters]
  );

  const setFilters = useCallback(
    (updatedFilters: PokemonFilters) => {
      setSearchParams(filtersToParams(updatedFilters), { replace: true });
    },
    [setSearchParams]
  );

  return {
    filters,
    isFiltersApplied,
    setFilters,
  };
};

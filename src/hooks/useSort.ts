import { useCallback, useMemo } from "react";
import { useSearchParams } from "react-router";
import { getSearchParam } from "#/helpers";
import type { PokemonSort } from "#/types";

const DEFAULT_SORT: PokemonSort = {
  sortBy: "none",
  sortOrder: "asc",
};

const PARAM_KEYS = {
  sortBy: "sortBy",
  sortOrder: "sortOrder",
} as const;

const parseSort = (searchParams: URLSearchParams) => {
  const sortBy =
    getSearchParam(searchParams, PARAM_KEYS.sortBy) || DEFAULT_SORT.sortBy;
  const sortOrder =
    getSearchParam(searchParams, PARAM_KEYS.sortOrder) ||
    DEFAULT_SORT.sortOrder;

  return {
    sortBy,
    sortOrder,
  };
};

const applySortToParams = (params: URLSearchParams, sort: PokemonSort) => {
  if (sort.sortBy === "none") {
    params.delete(PARAM_KEYS.sortBy);
  } else {
    params.set(PARAM_KEYS.sortBy, sort.sortBy);
  }

  if (sort.sortBy === "none" && sort.sortOrder === "asc") {
    params.delete(PARAM_KEYS.sortOrder);
  } else {
    params.set(PARAM_KEYS.sortOrder, sort.sortOrder);
  }
};

export const useSort = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const sort = useMemo(() => parseSort(searchParams), [searchParams]);

  const setSort = useCallback(
    (sort: PokemonSort) => {
      const next = new URLSearchParams(searchParams);
      applySortToParams(next, sort);
      setSearchParams(next, { replace: true });
    },
    [searchParams, setSearchParams]
  );

  return { sort, setSort };
};

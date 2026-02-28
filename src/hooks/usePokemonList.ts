import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { pipe } from "remeda";
import { filterPokemon, sortPokemon, transformPokemonData } from "#/helpers";
import type {
  PokeApiListDTO,
  Pokemon,
  PokemonDTO,
  SortByOption,
  SortOrder,
} from "#/types";
import { useFilters } from "./useFilters";
import { useSort } from "./useSort";
import { usePokedex } from "./usePokedex";
import { useShare } from "./useShare";

const URL_BASE = "https://pokeapi.co/api/v2/pokemon";
const BATCH_SIZE = 50;
const MAX_RETRIES = 3;
const INITIAL_RETRY_DELAY = 1000; // 1 second

const sleep = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

const fetchUrl = async <T>(
  url: string,
  options: RequestInit,
  retries = MAX_RETRIES
): Promise<T> => {
  let lastError: Error | null = null;

  for (let attempt = 0; attempt <= retries; attempt++) {
    try {
      const response = await fetch(url, options);

      if (response.status >= 400 && response.status < 500) {
        throw new Error(`${response.status}: ${response.statusText}`);
      }

      if (!response.ok) {
        throw new Error(`${response.status}: ${response.statusText}`);
      }

      return response.json() as Promise<T>;
    } catch (error) {
      lastError = error as Error;

      if (lastError.name === "AbortError") {
        throw lastError;
      }

      if (attempt === retries) {
        break;
      }

      const delay = INITIAL_RETRY_DELAY * Math.pow(2, attempt);
      await sleep(delay);
    }
  }

  throw lastError || new Error("Fetch failed after retries");
};

export const usePokemonList = () => {
  const { sharedPokemon: shared } = useShare();
  const [data, setData] = useState<Omit<Pokemon, "isCaught" | "caughtAt">[]>(
    []
  );
  const [loading, setLoading] = useState(false);
  const [progress, setProgress] = useState<{
    loaded: number;
    total: number;
  } | null>(null);
  const [error, setError] = useState<Error | null>(null);
  const abortControllerRef = useRef<AbortController | null>(null);
  const mountedRef = useRef(true);
  const { filters } = useFilters();
  const { pokedex } = usePokedex();
  const { sort } = useSort();

  const query = useCallback(async () => {
    abortControllerRef.current?.abort();
    abortControllerRef.current = new AbortController();

    setError(null);
    setLoading(true);
    setProgress(null);
    setData([]);

    try {
      const signal = abortControllerRef.current.signal;

      let offset = 0;
      let hasMore = true;

      while (hasMore) {
        const batchData = await fetchUrl<PokeApiListDTO>(
          `${URL_BASE}?limit=${BATCH_SIZE}&offset=${offset}`,
          { signal }
        );

        const batch = batchData.results || [];
        if (batch.length === 0 || !batchData.next) {
          hasMore = false;
        }

        const batchDetailsPromises = batch.map((pokemon) =>
          fetchUrl<PokemonDTO>(pokemon.url, { signal })
        );

        const batchDetails = await Promise.all(batchDetailsPromises);

        for (const pokemon of batchDetails) {
          setData((prev) => [...prev, transformPokemonData(pokemon)]);
        }

        setProgress((prev) => {
          const prevLoaded = prev?.loaded || 0;
          return {
            loaded: prevLoaded + batch.length,
            total: batchData.count,
          };
        });

        offset += BATCH_SIZE;
        hasMore = batchData.next !== null;
      }
    } catch (error) {
      if ((error as Error).name !== "AbortError") {
        setError(error as Error);
      }
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    mountedRef.current = true;
    query();

    return () => {
      mountedRef.current = false;
      abortControllerRef.current?.abort();
    };
  }, [query]);

  const pokemons = useMemo(() => {
    if (shared && shared.length > 0) {
      return pipe(
        data,
        (data) => data.filter((pokemon) => shared.includes(pokemon.id)),
        (mapped) =>
          mapped.map((pokemon) => ({
            ...pokemon,
            isCaught: Boolean(pokedex[pokemon.id]),
            caughtAt: pokedex[pokemon.id] ? pokedex[pokemon.id] : null,
          })),
        (filtered) =>
          sortPokemon(filtered, {
            sortBy: sort.sortBy as SortByOption,
            sortOrder: sort.sortOrder as SortOrder,
          })
      );
    }

    return pipe(
      data,
      (data) =>
        data.map((pokemon) => {
          const isCaught = Boolean(pokedex[pokemon.id]);
          const caughtAt = isCaught ? pokedex[pokemon.id] : null;

          return {
            ...pokemon,
            isCaught,
            caughtAt,
          };
        }),
      (mapped) => mapped.filter((pokemon) => filterPokemon(pokemon, filters)),
      (filtered) =>
        sortPokemon(filtered, {
          sortBy: sort.sortBy as SortByOption,
          sortOrder: sort.sortOrder as SortOrder,
        })
    );
  }, [data, filters, pokedex, shared, sort]);

  return {
    pokemons,
    totalCount: data.length,
    loading,
    progress,
    error,
    refresh: query,
  };
};

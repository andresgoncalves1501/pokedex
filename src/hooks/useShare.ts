import { useCallback, useMemo } from "react";
import { useSearchParams } from "react-router";

const SHARED_PARAM_KEY = "shared";

export const useShare = () => {
  const [searchParams] = useSearchParams();
  const sharedPokemon = useMemo(() => {
    return (
      searchParams
        .get(SHARED_PARAM_KEY)
        ?.split(",")
        .map((pokemon) => parseInt(pokemon, 10)) ?? []
    );
  }, [searchParams]);

  const getShareUrl = useCallback((pokemons: number[]) => {
    const params = new URLSearchParams();
    params.set(SHARED_PARAM_KEY, pokemons.join(","));
    return `${window.location.origin}${
      window.location.pathname
    }?${params.toString()}`;
  }, []);

  const onShare = useCallback(
    (list: number[]) => {
      const url = getShareUrl(list);
      navigator.clipboard.writeText(url);
    },
    [getShareUrl]
  );

  return { sharedPokemon, onShare };
};

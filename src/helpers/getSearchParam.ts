export const getSearchParam = (searchParams: URLSearchParams, key: string) =>
  searchParams.get(key);

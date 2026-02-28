import { useState, useMemo } from "react";
import { useSearchParams } from "react-router";
import { ITEMS_PER_PAGE } from "#/constants";

interface UsePaginationReturn<T> {
  currentPage: number;
  goToPage: (page: number) => void;
  hasNextPage: boolean;
  hasPreviousPage: boolean;
  itemsPerPage: number;
  nextPage: () => void;
  paginatedData: T[];
  previousPage: () => void;
  resetPage: () => void;
  setItemsPerPage: (itemsPerPage: number) => void;
  totalPages: number;
}

const parsePage = (searchParams: URLSearchParams): number => {
  const page = searchParams.get("page");
  return page ? parseInt(page, 10) : 1;
};

export const usePagination = <T>(data: T[]): UsePaginationReturn<T> => {
  const [itemsPerPage, setItemsPerPage] = useState<number>(ITEMS_PER_PAGE.md);
  const [searchParams, setSearchParams] = useSearchParams();
  const currentPage = useMemo(() => parsePage(searchParams), [searchParams]);

  const totalPages = useMemo(() => {
    return Math.ceil(data.length / itemsPerPage);
  }, [data.length, itemsPerPage]);

  const validCurrentPage = useMemo(() => {
    return Math.min(currentPage, Math.max(1, totalPages));
  }, [currentPage, totalPages]);

  const paginatedData = useMemo(() => {
    const startIndex = (validCurrentPage - 1) * itemsPerPage;
    const endIndex = startIndex + itemsPerPage;
    return data.slice(startIndex, endIndex);
  }, [data, validCurrentPage, itemsPerPage]);

  const setCurrentPage = (page: number) => {
    searchParams.set("page", page.toString());
    setSearchParams(searchParams);
  };

  const goToPage = (page: number) => {
    setCurrentPage(page);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const nextPage = () => {
    if (validCurrentPage < totalPages) {
      goToPage(validCurrentPage + 1);
    }
  };

  const previousPage = () => {
    if (validCurrentPage > 1) {
      goToPage(validCurrentPage - 1);
    }
  };

  const resetPage = () => {
    setCurrentPage(1);
  };

  return {
    currentPage: validCurrentPage,
    goToPage,
    hasNextPage: validCurrentPage < totalPages,
    hasPreviousPage: validCurrentPage > 1,
    nextPage,
    itemsPerPage,
    paginatedData,
    previousPage,
    resetPage,
    setItemsPerPage,
    totalPages,
  };
};

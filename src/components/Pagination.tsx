import { useMemo } from "react";
import {
  ChevronLeftIcon,
  ChevronRightIcon,
  DoubleArrowLeftIcon,
  DoubleArrowRightIcon,
} from "@radix-ui/react-icons";
import { Button } from "./Button";

interface PaginationProps {
  currentPage: number;
  itemsPerPage: number;
  onPageChange: (page: number) => void;
  totalItems: number;
  totalPages: number;
}

export const Pagination = ({
  currentPage,
  itemsPerPage,
  onPageChange,
  totalItems,
  totalPages,
}: PaginationProps) => {
  const startItem = (currentPage - 1) * itemsPerPage + 1;
  const endItem = Math.min(currentPage * itemsPerPage, totalItems);

  const pageNumbers = useMemo(() => {
    const pages: (number | "...")[] = [];
    const maxVisiblePages = 7;

    if (totalPages <= maxVisiblePages) {
      for (let page = 1; page <= totalPages; page++) {
        pages.push(page);
      }
    } else {
      if (currentPage <= 4) {
        for (let page = 1; page <= 5; page++) {
          pages.push(page);
        }
        pages.push("...");
        pages.push(totalPages);
      } else if (currentPage >= totalPages - 3) {
        pages.push(1);
        pages.push("...");
        for (let page = totalPages - 4; page <= totalPages; page++) {
          pages.push(page);
        }
      } else {
        pages.push(1);
        pages.push("...");
        for (let page = currentPage - 1; page <= currentPage + 1; page++) {
          pages.push(page);
        }
        pages.push("...");
        pages.push(totalPages);
      }
    }

    return pages;
  }, [currentPage, totalPages]);

  if (totalPages <= 1) {
    return null;
  }

  return (
    <nav
      aria-label="Pagination"
      className="flex flex-col items-center gap-4 mt-8"
    >
      <p className="text-sm text-gray-600" id="pagination-summary">
        Showing <span className="font-medium">{startItem}</span> to{" "}
        <span className="font-medium">{endItem}</span> of{" "}
        <span className="font-medium">{totalItems}</span> Pokémons
      </p>
      <div className="flex items-center gap-2">
        <Button
          aria-label="First page"
          className="w-8 h-8 justify-center"
          disabled={currentPage === 1}
          onClick={() => onPageChange(1)}
          title="First page"
          variant="secondary"
        >
          <DoubleArrowLeftIcon className="w-4 h-4" aria-hidden />
        </Button>
        <Button
          aria-label="Previous page"
          className="w-8 h-8 justify-center"
          disabled={currentPage === 1}
          onClick={() => onPageChange(currentPage - 1)}
          title="Previous page"
          variant="secondary"
        >
          <ChevronLeftIcon className="w-4 h-4" aria-hidden />
        </Button>
        <div className="flex gap-1">
          {pageNumbers.map((page, index) => {
            if (page === "...") {
              return <span key={`ellipsis-${index}`}>...</span>;
            }

            const isCurrentPage = currentPage === page;

            return (
              <Button
                aria-current={isCurrentPage ? "page" : undefined}
                aria-label={`Page ${page}`}
                className={"w-8 h-8 justify-center"}
                key={page}
                onClick={() => onPageChange(page)}
                variant={isCurrentPage ? "primary" : "secondary"}
              >
                {page}
              </Button>
            );
          })}
        </div>
        <Button
          aria-label="Next page"
          className="w-8 h-8 justify-center"
          disabled={currentPage === totalPages}
          onClick={() => onPageChange(currentPage + 1)}
          title="Next page"
          variant="secondary"
        >
          <ChevronRightIcon className="w-4 h-4" aria-hidden />
        </Button>
        <Button
          aria-label="Last page"
          className="w-8 h-8 justify-center"
          disabled={currentPage === totalPages}
          onClick={() => onPageChange(totalPages)}
          title="Last page"
          variant="secondary"
        >
          <DoubleArrowRightIcon className="w-4 h-4" aria-hidden />
        </Button>
      </div>
    </nav>
  );
};

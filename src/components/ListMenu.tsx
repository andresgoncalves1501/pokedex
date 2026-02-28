import { useEffect } from "react";
import { ChevronDownIcon, ChevronUpIcon } from "@radix-ui/react-icons";
import {
  HEIGHT_FILTER_MAX,
  HEIGHT_FILTER_MIN,
  ITEMS_PER_PAGE,
  POKEMON_TYPES,
  POKEMON_TYPES_MAP,
} from "#/constants";
import { useFilters, usePreviousState, useSort } from "#/hooks";
import type { PokemonFilters, PokemonSort, SortByOption } from "#/types";
import { Checkbox } from "./Checkbox";
import { Input } from "./Input";
import { Label } from "./Label";
import { Slider } from "./Slider";
import * as Select from "./Select";
import { ToggleButton } from "./ToggleButton";

const SORT_BY_OPTIONS: { value: SortByOption; label: string }[] = [
  { value: "none", label: "None" },
  { value: "name", label: "Name" },
  { value: "height", label: "Height" },
  { value: "type", label: "Type" },
];

export const ListMenu = ({
  itemsPerPage,
  setItemsPerPage,
}: {
  itemsPerPage: number;
  setItemsPerPage: (itemsPerPage: number) => void;
}) => {
  const { filters, setFilters } = useFilters();
  const { sort, setSort } = useSort();
  const prevShowCaught = usePreviousState(filters.showCaught);
  const onlyShowCaught = filters.showCaught && !filters.showNotCaught;

  useEffect(() => {
    if (prevShowCaught && !filters.showCaught && sort.sortBy === "timestamp") {
      setSort({ ...sort, sortBy: "none" } as PokemonSort);
    }
  }, [prevShowCaught, filters.showCaught, sort.sortBy, setSort, sort]);

  const updateFilters = (
    key: keyof PokemonFilters,
    value: string | number | boolean | null
  ) => {
    setFilters({ ...filters, [key]: value });
  };

  const updateSort = <K extends keyof PokemonSort>(
    key: K,
    value: PokemonSort[K]
  ) => {
    setSort({ ...sort, [key]: value } as PokemonSort);
  };

  return (
    <div
      aria-label="Filter Pokémon"
      className="flex flex-col gap-4"
      role="search"
    >
      <div className="flex flex-col gap-1">
        <Label htmlFor="items-per-page">Items per page</Label>
        <Select.Root
          id="items-per-page"
          onChange={(value) => setItemsPerPage(parseInt(value, 10))}
          value={`${itemsPerPage}`}
        >
          {Object.values(ITEMS_PER_PAGE)
            .sort((a, b) => a - b)
            .map((value) => (
              <Select.Option key={`${value}`} value={`${value}`}>
                {value}
              </Select.Option>
            ))}
        </Select.Root>
      </div>
      <fieldset className="flex flex-col gap-1 border-0 p-0 m-0 min-w-0">
        <legend className="text-sm font-medium text-gray-700 mb-1">
          Status
        </legend>
        <div className="flex flex-col gap-4 py-2">
          <div className="flex items-center gap-2">
            <Checkbox
              checked={filters.showCaught}
              id="filter-show-caught"
              onCheckedChange={(checked) =>
                updateFilters("showCaught", checked === true)
              }
            />
            <Label
              htmlFor="filter-show-caught"
              className="text-sm text-gray-700"
            >
              Caught
            </Label>
          </div>
          <div className="flex items-center gap-2">
            <Checkbox
              checked={filters.showNotCaught}
              id="filter-show-not-caught"
              onCheckedChange={(checked) =>
                updateFilters("showNotCaught", checked === true)
              }
            />
            <Label
              htmlFor="filter-show-not-caught"
              className="text-sm text-gray-700"
            >
              Not caught
            </Label>
          </div>
        </div>
      </fieldset>
      <div className="flex flex-col gap-1">
        <Label htmlFor="filter-name">Name</Label>
        <Input
          id="filter-name"
          onChange={(e) => updateFilters("name", e.target.value)}
          placeholder="Search by name..."
          type="text"
          value={filters.name}
        />
      </div>
      <div className="flex flex-col gap-1">
        <Label htmlFor="filter-type">Type</Label>
        <Select.Root
          id="filter-type"
          onChange={(value) => updateFilters("type", value)}
          value={filters.type}
        >
          <Select.Option value="all">All</Select.Option>
          {POKEMON_TYPES.map((type) => (
            <Select.Option key={type} value={type}>
              {POKEMON_TYPES_MAP[type]} {type}
            </Select.Option>
          ))}
        </Select.Root>
      </div>
      <div className="flex flex-col gap-1 min-w-[140px]">
        <Label
          className="text-sm font-medium text-gray-700"
          htmlFor="filter-height"
        >
          Height (m)
        </Label>
        <Slider
          aria-label="Height range in meters"
          max={HEIGHT_FILTER_MAX}
          min={HEIGHT_FILTER_MIN}
          minStepsBetweenThumbs={1}
          onChange={([minVal, maxVal]) => {
            setFilters({
              ...filters,
              heightMin: minVal === HEIGHT_FILTER_MIN ? null : minVal,
              heightMax: maxVal === HEIGHT_FILTER_MAX ? null : maxVal,
            });
          }}
          step={0.01}
          value={[
            filters.heightMin ?? HEIGHT_FILTER_MIN,
            filters.heightMax ?? HEIGHT_FILTER_MAX,
          ]}
        />
      </div>
      <div className="flex flex-wrap gap-4">
        <div className="flex flex-col gap-1">
          <Label htmlFor="filter-sort-by">Sort by</Label>
          <div className="flex gap-2 items-center">
            <Select.Root
              id="filter-sort-by"
              value={sort.sortBy}
              onChange={(value) => updateSort("sortBy", value as SortByOption)}
            >
              {SORT_BY_OPTIONS.map((opt) => (
                <Select.Option key={opt.value} value={opt.value}>
                  {opt.label}
                </Select.Option>
              ))}
              {onlyShowCaught && (
                <Select.Option value="timestamp">Caught at</Select.Option>
              )}
            </Select.Root>
            <ToggleButton<"asc" | "desc">
              options={[
                {
                  value: "asc",
                  label: "Ascending",
                  icon: <ChevronUpIcon className="w-4 h-4" aria-hidden />,
                  ariaLabel: "Ascending",
                },
                {
                  value: "desc",
                  label: "Descending",
                  icon: <ChevronDownIcon className="w-4 h-4" aria-hidden />,
                  ariaLabel: "Descending",
                },
              ]}
              value={sort.sortOrder as "asc" | "desc"}
              onChange={(value) =>
                updateSort("sortOrder", value as "asc" | "desc")
              }
            />
          </div>
        </div>
      </div>
    </div>
  );
};

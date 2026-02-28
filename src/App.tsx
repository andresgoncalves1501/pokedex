import {
  Cross2Icon,
  DownloadIcon,
  GridIcon,
  ListBulletIcon,
  MixerHorizontalIcon,
  ReloadIcon,
  Share1Icon,
} from "@radix-ui/react-icons";
import * as Dialog from "@radix-ui/react-dialog";
import {
  Button,
  ListMenu,
  SelectedBar,
  Grid,
  List,
  Pagination,
  ProgressBar,
  ToggleButton,
  Tooltip,
} from "#/components";
import { exportCsv } from "#/helpers";
import { useState } from "react";
import {
  useNotes,
  usePagination,
  usePokemonList,
  usePokedex,
  useSelect,
  useServiceWorker,
  useToggleView,
  useShare,
  useFilters,
} from "#/hooks";

function App() {
  const [view, setView] = useToggleView();
  const [filtersOpen, setFiltersOpen] = useState(false);

  const { pokemons, totalCount, loading, progress, error, refresh } =
    usePokemonList();
  const {
    currentPage,
    goToPage,
    itemsPerPage,
    paginatedData,
    resetPage,
    setItemsPerPage,
    totalPages,
  } = usePagination(pokemons);
  const { pokedex } = usePokedex();
  const { isFiltersApplied } = useFilters();
  const { onShare } = useShare();
  const { notes } = useNotes();
  const { selected, onClear, onSelect } = useSelect();
  const { isSupported: swSupported } = useServiceWorker();

  if (!swSupported) {
    console.warn("Service Workers not supported - caching will be limited");
  }

  const onExportCsv = () => {
    const dataToExport =
      selected.size > 0
        ? pokemons.filter(({ id }) => selected.has(id))
        : pokemons;
    exportCsv(dataToExport, notes);
  };

  const onRefresh = () => {
    resetPage();
    refresh();
  };

  const onShareList = () => {
    const list =
      selected.size > 0 ? Array.from(selected) : pokemons.map(({ id }) => id);
    onShare(list);
  };

  const hasFinishedLoading =
    !loading && (!progress || (progress && progress.loaded >= progress.total));

  const renderProgress = () => {
    if (!hasFinishedLoading || error) {
      return null;
    }

    return (
      <div
        className="flex flex-row items-center justify-center gap-2 mb-4"
        role="region"
        aria-label="Collection progress"
      >
        <ProgressBar
          ariaLabel={`Collection: ${
            Object.keys(pokedex).length
          } of ${totalCount} Pokémon caught`}
          max={totalCount}
          min={0}
          value={Object.keys(pokedex).length}
        />
        <span className="text-gray-400 text-nowrap text-sm">
          {Object.keys(pokedex).length} / {totalCount}
        </span>
      </div>
    );
  };

  const renderList = () => {
    if (loading && progress && progress.loaded < progress.total) {
      const value = Math.round((progress.loaded / progress.total) * 100);
      return (
        <div className="flex flex-1 flex-col items-center justify-center py-20">
          <img
            alt="Loading"
            className="max-w-48 mb-4"
            src="/loading-data.gif"
          />
          <ProgressBar
            ariaLabel={`Loading Pokémon: ${progress.loaded} of ${progress.total} loaded`}
            className="w-1/2 mb-4"
            value={value}
          />
          <p className="text-gray-600" id="loading-status">
            Loading Pokémon: {progress.loaded} / {progress.total}
          </p>
        </div>
      );
    }

    if (hasFinishedLoading && error) {
      return (
        <div aria-live="assertive" className="text-center py-10" role="alert">
          <p className="text-red-600 mb-4">Error: {error.message}</p>
          <Button onClick={onRefresh} variant="error">
            Try Again
          </Button>
        </div>
      );
    }

    if (hasFinishedLoading && !pokemons.length) {
      return (
        <div className="flex flex-1 flex-col items-center justify-center py-20">
          <h2 className="text-center py-10 text-gray-600 text-2xl font-bold">
            No Pokemons found
          </h2>
          <img
            alt="No data found"
            className="max-w-48 mb-4"
            src="/no-data.png"
          />
        </div>
      );
    }

    return (
      <div className="xl:w-unset w-full flex-1">
        <SelectedBar selected={selected} onClear={onClear} />
        {view === "grid" ? (
          <Grid data={paginatedData} selected={selected} onSelect={onSelect} />
        ) : (
          <List data={paginatedData} selected={selected} onSelect={onSelect} />
        )}
        <Pagination
          currentPage={currentPage}
          itemsPerPage={itemsPerPage}
          onPageChange={goToPage}
          totalItems={pokemons.length}
          totalPages={totalPages}
        />
      </div>
    );
  };

  return (
    <main className="py-10 min-h-screen bg-gray-50">
      <div className="container mx-auto px-4 xl:px-0">
        <h1 className="text-3xl font-bold mb-10">Pokédex</h1>
        <div className="flex flex-col xl:flex-row gap-6 xl:gap-8">
          <div className="flex-1 min-w-0">
            <div className="flex flex-row flex-wrap items-end gap-4 mb-6">
              <Button
                aria-label="Open Menu List"
                className="h-8 px-3 xl:hidden"
                onClick={() => setFiltersOpen(true)}
                title="Menu List"
                variant="secondary"
              >
                <MixerHorizontalIcon aria-hidden className="w-4 h-4" />
              </Button>
              <div className="flex flex-row items-end flex-grow justify-end gap-2">
                <Button
                  aria-label="Refresh data"
                  className="h-8 px-3"
                  disabled={!hasFinishedLoading}
                  onClick={onRefresh}
                  title="Refresh Pokémon data"
                >
                  <ReloadIcon aria-hidden className="w-4 h-4" />
                  <span className="text-sm hidden md:block">Refresh</span>
                </Button>
                <Tooltip content="Share List">
                  <Button
                    aria-label="Share List"
                    className="h-8 px-3"
                    disabled={!hasFinishedLoading && !isFiltersApplied}
                    onClick={onShareList}
                    title="Share List"
                  >
                    <Share1Icon aria-hidden className="w-4 h-4" />
                  </Button>
                </Tooltip>
                <Tooltip content="Export CSV">
                  <Button
                    aria-label="Export CSV"
                    className="h-8 px-3"
                    disabled={!hasFinishedLoading || pokemons.length === 0}
                    onClick={onExportCsv}
                    title={
                      selected.size > 0
                        ? "Export selected Pokémon"
                        : "Export full list"
                    }
                    variant="secondary"
                  >
                    <DownloadIcon aria-hidden className="w-4 h-4" />
                  </Button>
                </Tooltip>
                <ToggleButton
                  options={[
                    {
                      value: "grid",
                      label: "Grid view",
                      icon: <GridIcon aria-hidden className="w-5 h-5" />,
                      ariaLabel: "Grid view",
                    },
                    {
                      value: "list",
                      label: "List view",
                      icon: <ListBulletIcon aria-hidden className="w-5 h-5" />,
                      ariaLabel: "List view",
                    },
                  ]}
                  value={view}
                  onChange={setView}
                />
              </div>
            </div>
            {renderProgress()}
            <div className="flex gap-8">
              <aside
                aria-label="Filter Pokémon"
                className="hidden xl:block w-64 shrink-0 sticky top-4 self-start bg-gray-50"
              >
                <ListMenu
                  itemsPerPage={itemsPerPage}
                  setItemsPerPage={setItemsPerPage}
                />
              </aside>
              {renderList()}
            </div>
          </div>
        </div>
      </div>
      <Dialog.Root open={filtersOpen} onOpenChange={setFiltersOpen}>
        <Dialog.Portal>
          <Dialog.Overlay className="fixed inset-0 z-40 bg-black/50 data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0 xl:hidden" />
          <Dialog.Content className="fixed inset-0 z-50 flex flex-col bg-white p-6 shadow-lg focus:outline-none data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0 xl:hidden">
            <div className="pb-4">
              <Dialog.Title className="text-lg font-semibold hidden">
                Menu List
              </Dialog.Title>
              <Dialog.Close asChild>
                <Button aria-label="Close Menu List" className="ml-auto" variant="secondary">
                  <Cross2Icon aria-hidden className="w-4 h-4" />
                </Button>
              </Dialog.Close>
            </div>
            <div className="mt-4 flex-1 overflow-auto">
              <ListMenu
                itemsPerPage={itemsPerPage}
                setItemsPerPage={setItemsPerPage}
              />
            </div>
          </Dialog.Content>
        </Dialog.Portal>
      </Dialog.Root>
    </main>
  );
}

export default App;

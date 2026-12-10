import { useEffect, useMemo, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { Bookmark, SlidersHorizontal, X } from 'lucide-react';
import { formatNaira } from '../data/collection';
import type {
  CategoryFilter,
  Garment,
  GenderFilter,
  HouseColorName,
  LineName,
} from '../types';
import {
  CORE_HOUSE_COLORS,
  EDITORIAL_EASE,
  LINE_LABELS,
  MabelSortMenu,
  SAANS,
  SOHNE_BREIT,
  type SortOption,
} from './MabelChrome';

interface CollectionGridProps {
  garments: Garment[];
  genderFilter: GenderFilter;
  categoryFilter: CategoryFilter;
  lineFilter: LineName | null;
  colorFilter: string | null;
  savedIds: string[];
  showingSavedOnly: boolean;
  onBackHome: () => void;
  onGenderChange: (gender: GenderFilter) => void;
  onCategoryChange: (category: CategoryFilter) => void;
  onLineChange: (line: LineName | null) => void;
  onColorChange: (color: string | null) => void;
  onClearSavedFilter: () => void;
  onToggleSave: (id: string) => void;
  onSelectGarment: (garment: Garment, color?: HouseColorName) => void;
}

const CATEGORIES: { id: CategoryFilter; label: string }[] = [
  { id: 'all', label: 'All' },
  { id: 'sets', label: 'Scrub Sets' },
  { id: 'tops', label: 'Scrub Tops' },
  { id: 'pants', label: 'Scrub Trousers' },
  { id: 'wardcoats', label: 'Wardcoats' },
];

const LINE_DESCRIPTIONS: Record<LineName, string> = {
  'Sana™':
    'Everyday clinical minimalism — mitered V-necks, cross-front wraps, and wide-leg pintuck trousers.',
  'Vena™':
    'Built for call duty and clinical utility — collarless mandarin bands, cuffed joggers, and six-pocket cargos.',
  'Mora™':
    'Structured coat-weight clinical outerwear — longline wardcoats and cropped round jackets.',
};

export function CollectionGrid({
  garments,
  genderFilter,
  categoryFilter,
  lineFilter,
  colorFilter,
  savedIds,
  showingSavedOnly,
  onGenderChange,
  onCategoryChange,
  onLineChange,
  onColorChange,
  onClearSavedFilter,
  onToggleSave,
  onSelectGarment,
}: CollectionGridProps) {
  const [cardColors, setCardColors] = useState<Record<string, HouseColorName>>({});
  const [sortBy, setSortBy] = useState<SortOption>('featured');
  const [filterDrawerOpen, setFilterDrawerOpen] = useState(false);
  const shouldReduceMotion = useReducedMotion();

  const sortedGarments = useMemo(() => {
    const copy = [...garments];
    if (sortBy === 'price-asc') copy.sort((a, b) => a.priceNaira - b.priceNaira);
    if (sortBy === 'price-desc') copy.sort((a, b) => b.priceNaira - a.priceNaira);
    return copy;
  }, [garments, sortBy]);

  useEffect(() => {
    if (!filterDrawerOpen) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setFilterDrawerOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [filterDrawerOpen]);

  const activeFilterCount = (colorFilter ? 1 : 0) + (lineFilter ? 1 : 0);

  const categoryHeading =
    CATEGORIES.find((c) => c.id === categoryFilter)?.label ?? 'Clinical Wear';

  const genderPrefix = genderFilter === 'women' ? "Women's" : "Men's";

  const pageHeading = showingSavedOnly
    ? 'Saved'
    : lineFilter
      ? `${genderPrefix} ${lineFilter}`
      : colorFilter
        ? `${genderPrefix} · ${colorFilter}`
        : categoryFilter !== 'all'
          ? `${genderPrefix} ${categoryHeading}`
          : genderFilter === 'women'
            ? 'Shop Women'
            : 'Shop Men';

  const clearAllFilters = () => {
    onClearSavedFilter();
    onLineChange(null);
    onColorChange(null);
    onCategoryChange('all');
  };

  return (
    <section
      id="collection"
      aria-labelledby="shop-catalog-heading"
      className="min-h-screen bg-[#FFFFFF] pt-24 pb-24 text-[#141923] sm:pt-28 sm:pb-32"
      style={{ fontFamily: SAANS, fontWeight: 500 }}
    >
      <div className="mx-auto max-w-[1520px] px-5 sm:px-8">
        {/* Clean Editorial Header */}
        <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <h1
              id="shop-catalog-heading"
              className="text-[28px] sm:text-[38px] leading-[1.12] tracking-[-0.025em] text-[#141923]"
              style={{ fontFamily: SOHNE_BREIT, fontWeight: 400 }}
            >
              {pageHeading}
            </h1>
            {lineFilter && !showingSavedOnly ? (
              <p className="mt-2.5 max-w-[520px] text-[13px] leading-[1.65] text-[#5F6672]">
                {LINE_DESCRIPTIONS[lineFilter]}
              </p>
            ) : null}
          </div>

          <span className="text-[12.5px] tabular-nums text-[#5F6672]">
            {garments.length} {garments.length === 1 ? 'piece' : 'pieces'}
          </span>
        </div>

        {/* Top Gender Split (Women / Men only) + Filter Button + Category Row */}
        <div className="mt-7 mb-8 flex flex-col gap-4">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div
              role="tablist"
              aria-label="Shop by gender"
              className="inline-flex items-center gap-1 rounded-full bg-[#F5F6F8] p-1"
            >
              {(
                [
                  ['women', 'Women'],
                  ['men', 'Men'],
                ] as [GenderFilter, string][]
              ).map(([id, label]) => {
                const isActive = !showingSavedOnly && genderFilter === id;
                return (
                  <button
                    key={id}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => {
                      onClearSavedFilter();
                      onGenderChange(id);
                    }}
                    className={`inline-flex h-[32px] items-center rounded-full px-5 text-[12.5px] transition-colors duration-200 cursor-pointer whitespace-nowrap ${
                      isActive
                        ? 'bg-[#0F1D3D] text-[#FFFFFF]'
                        : 'text-[#141923] hover:bg-[#EAECEF]'
                    }`}
                  >
                    {label}
                  </button>
                );
              })}
            </div>

            <div className="flex items-center gap-2">
              <MabelSortMenu value={sortBy} onChange={setSortBy} ariaLabel="Sort products" />

              <button
                type="button"
                onClick={() => setFilterDrawerOpen(true)}
                aria-expanded={filterDrawerOpen}
                className="inline-flex h-[34px] items-center gap-1.5 rounded-full bg-[#F5F6F8] px-4 text-[12.5px] text-[#141923] transition-colors duration-200 hover:bg-[#EAECEF] cursor-pointer whitespace-nowrap"
              >
                <SlidersHorizontal className="h-3.5 w-3.5" strokeWidth={1.6} aria-hidden="true" />
                <span>{activeFilterCount > 0 ? `Filter (${activeFilterCount})` : 'Filter'}</span>
              </button>
            </div>
          </div>

          <div
            role="tablist"
            aria-label="Filter by category"
            className="flex flex-wrap items-center gap-1.5"
          >
            {CATEGORIES.map((category) => {
              const isActive = !showingSavedOnly && categoryFilter === category.id;
              return (
                <button
                  key={category.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => {
                    onClearSavedFilter();
                    onCategoryChange(category.id);
                  }}
                  className={`inline-flex h-[32px] items-center rounded-full px-4 text-[12.5px] transition-colors duration-200 cursor-pointer whitespace-nowrap ${
                    isActive
                      ? 'bg-[#141923] text-[#FFFFFF]'
                      : 'bg-transparent text-[#5F6672] hover:bg-[#F5F6F8] hover:text-[#141923]'
                  }`}
                >
                  {category.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Active filter chips */}
        {(colorFilter || lineFilter || showingSavedOnly) && (
          <div className="mb-6 flex flex-wrap items-center gap-2 text-[12px]">
            {showingSavedOnly && (
              <button
                type="button"
                onClick={onClearSavedFilter}
                className="inline-flex items-center gap-1.5 rounded-full bg-[#F5F6F8] px-3 py-1 text-[#141923] hover:bg-[#EAECEF] cursor-pointer"
              >
                <span>Saved</span>
                <X className="h-3 w-3 text-[#5F6672]" />
              </button>
            )}
            {lineFilter && (
              <button
                type="button"
                onClick={() => onLineChange(null)}
                className="inline-flex items-center gap-1.5 rounded-full bg-[#F5F6F8] px-3 py-1 text-[#141923] hover:bg-[#EAECEF] cursor-pointer"
              >
                <span>{lineFilter}</span>
                <X className="h-3 w-3 text-[#5F6672]" />
              </button>
            )}
            {colorFilter && (
              <button
                type="button"
                onClick={() => onColorChange(null)}
                className="inline-flex items-center gap-1.5 rounded-full bg-[#F5F6F8] px-3 py-1 text-[#141923] hover:bg-[#EAECEF] cursor-pointer"
              >
                <span>{colorFilter}</span>
                <X className="h-3 w-3 text-[#5F6672]" />
              </button>
            )}
            <button
              type="button"
              onClick={clearAllFilters}
              className="ml-1 text-[#5F6672] transition-colors hover:text-[#141923] cursor-pointer"
            >
              Clear all
            </button>
          </div>
        )}

        {/* Sharp 0px Editorial Product Grid */}
        {sortedGarments.length === 0 ? (
          <div className="py-24 text-center">
            <p className="text-[13.5px] text-[#5F6672]">
              {showingSavedOnly ? 'No saved pieces yet.' : 'No pieces match this filter.'}
            </p>
            <button
              type="button"
              onClick={clearAllFilters}
              className="mt-5 inline-flex h-[38px] items-center justify-center rounded-full bg-[#0F1D3D] px-6 text-[12.5px] text-[#FFFFFF] transition-colors hover:bg-[#192B54] cursor-pointer"
            >
              View All Pieces
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-2 gap-x-2 gap-y-6 sm:gap-x-2.5 lg:grid-cols-4">
            {sortedGarments.map((garment) => {
              const isSaved = savedIds.includes(garment.id);
              const filteredVariant = colorFilter
                ? garment.availableColors.find((c) => c.name === colorFilter)
                : undefined;
              const activeColorName =
                cardColors[garment.id] ?? filteredVariant?.name ?? garment.colorName;
              const activeVariant =
                garment.availableColors.find((c) => c.name === activeColorName) ??
                garment.availableColors[0];
              const primaryImage = activeVariant?.modelImage ?? garment.modelImage;
              const displaySwatches = garment.availableColors.slice(0, 4);

              return (
                <article
                  key={garment.id}
                  className="group relative flex flex-col overflow-hidden rounded-none bg-[#F5F6F8]"
                >
                  <div className="relative aspect-[3/4] w-full overflow-hidden bg-[#EAECEF]">
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        onToggleSave(garment.id);
                      }}
                      aria-label={
                        isSaved
                          ? `Remove ${garment.title} from saved`
                          : `Save ${garment.title}`
                      }
                      aria-pressed={isSaved}
                      className={`absolute top-2.5 right-2.5 z-10 flex h-8 w-8 items-center justify-center rounded-full transition-opacity duration-200 cursor-pointer ${
                        isSaved
                          ? 'opacity-100 text-[#0F1D3D]'
                          : 'opacity-0 group-hover:opacity-100 text-[#141923]'
                      }`}
                      style={{
                        backgroundColor: 'rgba(255, 255, 255, 0.72)',
                        backdropFilter: 'blur(14px)',
                        WebkitBackdropFilter: 'blur(14px)',
                      }}
                    >
                      <Bookmark
                        className="h-3.5 w-3.5"
                        strokeWidth={1.6}
                        fill={isSaved ? 'currentColor' : 'none'}
                        aria-hidden="true"
                      />
                    </button>

                    <button
                      type="button"
                      onClick={() => onSelectGarment(garment, activeColorName)}
                      aria-label={`View ${garment.title} in ${activeColorName}`}
                      className="block h-full w-full cursor-pointer"
                    >
                      <img
                        src={primaryImage}
                        alt={`${garment.title} in ${activeColorName}`}
                        loading="lazy"
                        className="h-full w-full object-cover object-top transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.03]"
                      />
                    </button>

                    {/* Flush Bottom Mist Glass Caption + Hover-Revealed Colour Picker */}
                    <div
                      className="absolute inset-x-0 bottom-0 z-10 px-3.5 py-3 transition-colors duration-300"
                      style={{
                        backgroundColor: 'rgba(255, 255, 255, 0.72)',
                        backdropFilter: 'blur(18px) saturate(1.15)',
                        WebkitBackdropFilter: 'blur(18px) saturate(1.15)',
                      }}
                    >
                      <div className="flex items-baseline justify-between gap-2">
                        <button
                          type="button"
                          onClick={() => onSelectGarment(garment, activeColorName)}
                          className="truncate text-left text-[12.5px] leading-snug text-[#141923] cursor-pointer hover:opacity-65"
                        >
                          {garment.title}
                        </button>
                        <span className="shrink-0 text-[12px] tabular-nums text-[#141923]">
                          {formatNaira(garment.priceNaira)}
                        </span>
                      </div>

                      <div className="mt-1.5 flex items-center justify-between gap-2">
                        <span className="truncate text-[11px] text-[#5F6672]">
                          {activeColorName}
                        </span>

                        <div
                          className="flex items-center gap-1.5 opacity-100 sm:opacity-0 sm:transition-opacity sm:duration-200 sm:group-hover:opacity-100"
                          role="group"
                          aria-label={`Available colours for ${garment.title}`}
                        >
                          {displaySwatches.map((variant) => {
                            const isCurrent = variant.name === activeColorName;
                            return (
                              <button
                                key={variant.name}
                                type="button"
                                title={variant.name}
                                aria-label={variant.name}
                                onClick={(e) => {
                                  e.stopPropagation();
                                  setCardColors((prev) => ({
                                    ...prev,
                                    [garment.id]: variant.name,
                                  }));
                                }}
                                className={`h-3.5 w-3.5 rounded-full transition-transform duration-150 cursor-pointer ${
                                  isCurrent
                                    ? 'ring-1 ring-[#0F1D3D] ring-offset-1 scale-110'
                                    : 'hover:scale-110'
                                }`}
                                style={{
                                  backgroundColor: variant.hex,
                                  border:
                                    variant.name === 'Chalk White'
                                      ? '1px solid rgba(20, 25, 35, 0.25)'
                                      : '1px solid rgba(20, 25, 35, 0.08)',
                                }}
                              />
                            );
                          })}
                        </div>
                      </div>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </div>

      {/* Filter Drawer */}
      <AnimatePresence>
        {filterDrawerOpen && (
          <>
            <motion.div
              key="filter-backdrop"
              initial={shouldReduceMotion ? false : { opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              onClick={() => setFilterDrawerOpen(false)}
              className="fixed inset-0 z-50 bg-[#0F1D3D]/25"
            />
            <motion.aside
              key="filter-sheet"
              initial={shouldReduceMotion ? false : { x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ duration: 0.28, ease: EDITORIAL_EASE }}
              role="dialog"
              aria-modal="true"
              aria-label="Filter collection"
              className="fixed top-0 right-0 bottom-0 z-50 flex w-full max-w-[380px] flex-col bg-[#FFFFFF] text-[#141923] shadow-2xl"
              style={{ fontFamily: SAANS, fontWeight: 500 }}
            >
              <div className="flex h-16 items-center justify-between px-6">
                <span
                  className="text-[20px] tracking-[-0.02em]"
                  style={{ fontFamily: SOHNE_BREIT, fontWeight: 400 }}
                >
                  Filter
                </span>
                <button
                  type="button"
                  onClick={() => setFilterDrawerOpen(false)}
                  aria-label="Close filter drawer"
                  className="flex h-8 w-8 items-center justify-center rounded-full text-[#5F6672] transition-colors hover:bg-[#F5F6F8] hover:text-[#141923] cursor-pointer"
                >
                  <X className="h-4 w-4" strokeWidth={1.6} />
                </button>
              </div>

              <div className="flex-1 overflow-y-auto px-6 py-6 space-y-8">
                {/* Lines */}
                <div>
                  <div className="mb-3 text-[12px] text-[#5F6672]">Line</div>
                  <div className="flex flex-wrap gap-2">
                    {LINE_LABELS.map((line) => {
                      const active = lineFilter === line;
                      return (
                        <button
                          key={line}
                          type="button"
                          onClick={() => {
                            onClearSavedFilter();
                            onLineChange(active ? null : line);
                          }}
                          className={`inline-flex h-[34px] items-center rounded-full px-4 text-[12.5px] transition-colors cursor-pointer ${
                            active
                              ? 'bg-[#0F1D3D] text-[#FFFFFF]'
                              : 'bg-[#F5F6F8] text-[#141923] hover:bg-[#EAECEF]'
                          }`}
                        >
                          {line}
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Fit / Gender */}
                <div>
                  <div className="mb-3 text-[12px] text-[#5F6672]">Fit</div>
                  <div className="flex flex-wrap gap-2">
                    {(
                      [
                        ['women', 'Women'],
                        ['men', 'Men'],
                      ] as [GenderFilter, string][]
                    ).map(([id, label]) => {
                      const active = genderFilter === id;
                      return (
                        <button
                          key={id}
                          type="button"
                          onClick={() => {
                            onClearSavedFilter();
                            onGenderChange(id);
                          }}
                          className={`inline-flex h-[34px] items-center rounded-full px-4 text-[12.5px] transition-colors cursor-pointer ${
                            active
                              ? 'bg-[#0F1D3D] text-[#FFFFFF]'
                              : 'bg-[#F5F6F8] text-[#141923] hover:bg-[#EAECEF]'
                          }`}
                        >
                          {label}
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* 5 Core House Colours */}
                <div>
                  <div className="mb-3 text-[12px] text-[#5F6672]">Colour</div>
                  <div className="flex flex-col gap-2">
                    {CORE_HOUSE_COLORS.map((color) => {
                      const active = colorFilter === color.name;
                      return (
                        <button
                          key={color.name}
                          type="button"
                          onClick={() => {
                            onClearSavedFilter();
                            onColorChange(active ? null : color.name);
                          }}
                          className={`flex items-center justify-between rounded-[8px] px-3.5 py-2.5 text-[13px] transition-colors cursor-pointer ${
                            active
                              ? 'bg-[#0F1D3D] text-[#FFFFFF]'
                              : 'bg-[#F5F6F8] text-[#141923] hover:bg-[#EAECEF]'
                          }`}
                        >
                          <span className="flex items-center gap-3">
                            <span
                              className="h-4 w-4 rounded-full"
                              style={{
                                backgroundColor: color.hex,
                                border:
                                  color.name === 'Chalk White'
                                    ? '1px solid rgba(20, 25, 35, 0.25)'
                                    : '1px solid rgba(255, 255, 255, 0.2)',
                              }}
                            />
                            <span>{color.name}</span>
                          </span>
                          {active && <span className="text-[11px] opacity-80">Selected</span>}
                        </button>
                      );
                    })}
                  </div>
                </div>
              </div>

              <div className="flex items-center gap-3 bg-[#F5F6F8] p-6">
                <button
                  type="button"
                  onClick={clearAllFilters}
                  className="inline-flex h-[40px] flex-1 items-center justify-center rounded-full bg-[#F5F6F8] text-[12.5px] text-[#141923] transition-colors hover:bg-[#EAECEF] cursor-pointer"
                >
                  Reset
                </button>
                <button
                  type="button"
                  onClick={() => setFilterDrawerOpen(false)}
                  className="inline-flex h-[40px] flex-[1.5] items-center justify-center rounded-full bg-[#0F1D3D] text-[12.5px] text-[#FFFFFF] transition-colors hover:bg-[#192B54] cursor-pointer"
                >
                  Show {garments.length} Pieces
                </button>
              </div>
            </motion.aside>
          </>
        )}
      </AnimatePresence>
    </section>
  );
}

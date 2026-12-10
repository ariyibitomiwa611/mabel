import { useEffect, useMemo, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpDown, Bookmark, Check, ChevronDown, Globe, Search, ShoppingBag, X } from 'lucide-react';
import { CATALOG, formatNaira } from '../data/collection';
import type { CategoryFilter, Garment, GenderFilter, HouseColorName, LineName } from '../types';

export const EDITORIAL_EASE = [0.22, 1, 0.36, 1] as const;

export const SOHNE_BREIT = '"SohneBreitLab", -apple-system, BlinkMacSystemFont, sans-serif';
export const SAANS = '"SaansLab", -apple-system, BlinkMacSystemFont, sans-serif';
export const NEWSREADER = '"Newsreader", Georgia, "Times New Roman", serif';

export const CORE_HOUSE_COLORS: { name: HouseColorName; hex: string }[] = [
  { name: 'Oxblood', hex: '#4A181D' },
  { name: 'Midnight Navy', hex: '#0F1D3D' },
  { name: 'Obsidian Charcoal', hex: '#1E1F22' },
  { name: 'Deep Olive', hex: '#2B3022' },
  { name: 'Chalk White', hex: '#F5F4F0' },
];

export const LINE_LABELS: LineName[] = ['Sana™', 'Vena™', 'Mora™'];

export const NAV_CATEGORIES: { label: string; category: CategoryFilter }[] = [
  { label: 'All Clinical Wear', category: 'all' },
  { label: 'Scrub Sets', category: 'sets' },
  { label: 'Scrub Tops', category: 'tops' },
  { label: 'Scrub Trousers', category: 'pants' },
  { label: 'Wardcoats', category: 'wardcoats' },
];

export function MabelMark({
  size = 17,
  ink = 'currentColor',
  className,
}: {
  size?: number;
  ink?: string;
  field?: string;
  className?: string;
}) {
  const width = Math.round(size * (23.4 / 18.8) * 100) / 100;
  return (
    <svg
      width={width}
      height={size}
      viewBox="4.5 6.6 23.4 18.8"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      className={`shrink-0 ${className ?? ''}`}
      style={{ color: ink }}
    >
      <circle cx="13.5" cy="16" r="8.6" fill="currentColor" />
      <path
        d="M 19.76 6.72 A 9.39 9.39 0 0 1 19.76 25.28 A 11.2 11.2 0 0 0 19.76 6.72 Z"
        fill="currentColor"
      />
    </svg>
  );
}

export type SortOption = 'featured' | 'price-asc' | 'price-desc';

export const SORT_MENU_OPTIONS: { id: SortOption; label: string; pillLabel: string }[] = [
  { id: 'featured', label: 'Featured', pillLabel: 'Featured' },
  { id: 'price-asc', label: 'Price: Low to High', pillLabel: 'Price: Low–High' },
  { id: 'price-desc', label: 'Price: High to Low', pillLabel: 'Price: High–Low' },
];

export function MabelSortMenu({
  value,
  onChange,
  ariaLabel = 'Sort products',
}: {
  value: SortOption;
  onChange: (next: SortOption) => void;
  ariaLabel?: string;
}) {
  const [open, setOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const active = SORT_MENU_OPTIONS.find((o) => o.id === value) ?? SORT_MENU_OPTIONS[0];

  useEffect(() => {
    if (!open) return;
    const onPointerDown = (e: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(e.target as Node)) {
        setOpen(false);
      }
    };
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setOpen(false);
        triggerRef.current?.focus();
      }
    };
    window.addEventListener('mousedown', onPointerDown);
    window.addEventListener('keydown', onKeyDown);
    return () => {
      window.removeEventListener('mousedown', onPointerDown);
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [open]);

  return (
    <div ref={containerRef} className="relative inline-flex">
      <button
        ref={triggerRef}
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-label={ariaLabel}
        aria-haspopup="listbox"
        aria-expanded={open}
        className="inline-flex h-[34px] items-center gap-1.5 rounded-full bg-[#F5F6F8] px-3.5 text-[12.5px] text-[#141923] transition-colors duration-200 hover:bg-[#EAECEF] cursor-pointer whitespace-nowrap"
      >
        <ArrowUpDown className="h-3.5 w-3.5 text-[#5F6672]" strokeWidth={1.6} aria-hidden="true" />
        <span>{active.pillLabel}</span>
        <ChevronDown
          className={`h-3.5 w-3.5 text-[#5F6672] transition-transform duration-200 ${
            open ? 'rotate-180' : ''
          }`}
          strokeWidth={1.6}
          aria-hidden="true"
        />
      </button>

      <AnimatePresence>
        {open && (
          <motion.ul
            role="listbox"
            aria-label={ariaLabel}
            initial={{ opacity: 0, y: -4, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -4, scale: 0.98 }}
            transition={{ duration: 0.16, ease: EDITORIAL_EASE }}
            className="absolute right-0 top-full z-30 mt-1.5 min-w-[186px] rounded-[10px] bg-[#FFFFFF] p-1.5 shadow-[0_14px_36px_rgba(15,29,61,0.12)] ring-1 ring-[#141923]/[0.06]"
          >
            {SORT_MENU_OPTIONS.map((opt) => {
              const selected = opt.id === value;
              return (
                <li key={opt.id} role="option" aria-selected={selected}>
                  <button
                    type="button"
                    onClick={() => {
                      onChange(opt.id);
                      setOpen(false);
                      triggerRef.current?.focus();
                    }}
                    className={`flex w-full items-center justify-between gap-3 rounded-[7px] px-3 py-2 text-left text-[12.5px] transition-colors cursor-pointer ${
                      selected
                        ? 'bg-[#F5F6F8] text-[#141923]'
                        : 'text-[#5F6672] hover:bg-[#F5F6F8]/70 hover:text-[#141923]'
                    }`}
                  >
                    <span>{opt.label}</span>
                    {selected && (
                      <Check
                        className="h-3.5 w-3.5 shrink-0 text-[#0F1D3D]"
                        strokeWidth={1.8}
                        aria-hidden="true"
                      />
                    )}
                  </button>
                </li>
              );
            })}
          </motion.ul>
        )}
      </AnimatePresence>
    </div>
  );
}

export interface MabelNavOptions {
  gender?: GenderFilter;
  category?: CategoryFilter;
  color?: string | null;
  line?: LineName | null;
  savedOnly?: boolean;
}

interface MabelNavbarProps {
  bagCount: number;
  savedCount: number;
  onGoHome: (section?: 'top' | 'about' | 'shop-by-colour') => void;
  onOpenShop: (opts?: MabelNavOptions) => void;
  onSelectGarment: (garment: Garment, color?: HouseColorName) => void;
  onOpenBag: () => void;
  onJumpToLine?: (line: LineName) => void;
}

export function MabelNavbar({
  bagCount,
  savedCount,
  onGoHome,
  onOpenShop,
  onSelectGarment,
  onOpenBag,
  onJumpToLine,
}: MabelNavbarProps) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [menuGender, setMenuGender] = useState<GenderFilter>('women');
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const searchInputRef = useRef<HTMLInputElement>(null);
  const menuBtnRef = useRef<HTMLButtonElement>(null);
  const searchBtnRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const onGlobalKey = (e: KeyboardEvent) => {
      if (e.key !== '/' || menuOpen || searchOpen) return;
      const target = e.target as HTMLElement | null;
      if (
        target &&
        (target.tagName === 'INPUT' ||
          target.tagName === 'TEXTAREA' ||
          target.tagName === 'SELECT' ||
          target.isContentEditable)
      ) {
        return;
      }
      e.preventDefault();
      setSearchOpen(true);
    };
    window.addEventListener('keydown', onGlobalKey);
    return () => window.removeEventListener('keydown', onGlobalKey);
  }, [menuOpen, searchOpen]);

  useEffect(() => {
    if (!menuOpen && !searchOpen) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        const wasMenu = menuOpen;
        const wasSearch = searchOpen;
        setMenuOpen(false);
        setSearchOpen(false);
        if (wasMenu) menuBtnRef.current?.focus();
        else if (wasSearch) searchBtnRef.current?.focus();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [menuOpen, searchOpen]);

  useEffect(() => {
    if (searchOpen) {
      window.setTimeout(() => searchInputRef.current?.focus(), 60);
    } else {
      setSearchQuery('');
    }
  }, [searchOpen]);

  const searchResults = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return CATALOG.slice(0, 6);
    return CATALOG.filter(
      (item) =>
        item.title.toLowerCase().includes(q) ||
        item.line.toLowerCase().includes(q) ||
        item.category.toLowerCase().includes(q) ||
        item.colorName.toLowerCase().includes(q) ||
        item.availableColors.some((c) => c.name.toLowerCase().includes(q)),
    ).slice(0, 8);
  }, [searchQuery]);

  const handleClinicClick = () => {
    setMenuOpen(false);
    window.open(
      'https://wa.me/2348000000000?text=Hello%20Mabel%2C%20I%20would%20like%20to%20enquire%20about%20clinical%20orders.',
      '_blank',
      'noopener,noreferrer',
    );
  };

  return (
    <>
      {/* Floating Inset Mist Glass Navigation */}
      <header className="fixed top-3 left-3 right-3 sm:top-4 sm:left-4 sm:right-4 z-40">
        <div
          className="relative flex h-[52px] w-full items-center justify-between rounded-[10px] px-4 sm:px-6 text-[#141923] shadow-[0_6px_28px_rgba(15,29,61,0.06)]"
          style={{
            fontFamily: SAANS,
            fontWeight: 500,
            backgroundColor: 'rgba(255, 255, 255, 0.60)',
            backdropFilter: 'blur(20px) saturate(1.15)',
            WebkitBackdropFilter: 'blur(20px) saturate(1.15)',
            border: '1px solid rgba(255, 255, 255, 0.45)',
          }}
        >
          {/* Left: Menu + Women + Men */}
          <nav aria-label="Primary" className="flex items-center gap-4 sm:gap-6">
            <button
              ref={menuBtnRef}
              type="button"
              onClick={() => {
                setSearchOpen(false);
                setMenuOpen((v) => !v);
              }}
              aria-expanded={menuOpen}
              aria-controls="mabel-nav-menu"
              className="text-[12.5px] tracking-[0.005em] whitespace-nowrap cursor-pointer transition-opacity duration-200 hover:opacity-55"
            >
              {menuOpen ? 'Close' : 'Menu'}
            </button>
            <button
              type="button"
              onClick={() => {
                setMenuOpen(false);
                setSearchOpen(false);
                onOpenShop({ gender: 'women', category: 'all' });
              }}
              className="text-[12.5px] tracking-[0.005em] whitespace-nowrap cursor-pointer transition-opacity duration-200 hover:opacity-55"
            >
              Women
            </button>
            <button
              type="button"
              onClick={() => {
                setMenuOpen(false);
                setSearchOpen(false);
                onOpenShop({ gender: 'men', category: 'all' });
              }}
              className="text-[12.5px] tracking-[0.005em] whitespace-nowrap cursor-pointer transition-opacity duration-200 hover:opacity-55"
            >
              Men
            </button>
          </nav>

          {/* Center: Circle & Eclipse + Söhne Breit lowercase mabel */}
          <button
            type="button"
            onClick={() => {
              setMenuOpen(false);
              setSearchOpen(false);
              onGoHome('top');
            }}
            aria-label="Mabel Home"
            className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 inline-flex items-center gap-[6px] whitespace-nowrap cursor-pointer text-[#141923] transition-opacity duration-200 hover:opacity-75"
          >
            <MabelMark size={15.5} />
            <span
              className="leading-none"
              style={{
                fontFamily: SOHNE_BREIT,
                fontWeight: 500,
                fontSize: '18.5px',
                letterSpacing: '-0.025em',
              }}
            >
              mabel
            </span>
          </button>

          {/* Right: Search + Region + Saved + Bag */}
          <div className="flex items-center gap-4 sm:gap-5">
            <button
              ref={searchBtnRef}
              type="button"
              onClick={() => {
                setMenuOpen(false);
                setSearchOpen((v) => !v);
              }}
              aria-label="Search Mabel (press /)"
              aria-expanded={searchOpen}
              aria-controls="mabel-search-dialog"
              className="inline-flex items-center gap-1.5 text-[12.5px] tracking-[0.005em] whitespace-nowrap cursor-pointer transition-opacity duration-200 hover:opacity-55"
            >
              <Search className="h-[14px] w-[14px]" strokeWidth={1.6} aria-hidden="true" />
              <span className="hidden sm:inline">Search</span>
            </button>

            <span className="hidden md:inline-flex items-center gap-1.5 text-[12px] text-[#5F6672] whitespace-nowrap">
              <Globe className="h-[13px] w-[13px]" strokeWidth={1.5} aria-hidden="true" />
              <span>NG (₦)</span>
            </span>

            <button
              type="button"
              onClick={() => {
                setMenuOpen(false);
                setSearchOpen(false);
                onOpenShop({ savedOnly: true });
              }}
              aria-label={savedCount > 0 ? `Saved pieces (${savedCount})` : 'Saved pieces'}
              className="relative inline-flex items-center cursor-pointer transition-opacity duration-200 hover:opacity-55"
            >
              <Bookmark className="h-[15px] w-[15px]" strokeWidth={1.6} aria-hidden="true" />
              {savedCount > 0 && (
                <span className="ml-1 text-[11px] tabular-nums">{savedCount}</span>
              )}
            </button>

            <button
              type="button"
              onClick={() => {
                setMenuOpen(false);
                setSearchOpen(false);
                onOpenBag();
              }}
              aria-label={bagCount > 0 ? `Shopping bag (${bagCount})` : 'Shopping bag'}
              className="relative inline-flex items-center cursor-pointer transition-opacity duration-200 hover:opacity-55"
            >
              <ShoppingBag className="h-[15px] w-[15px]" strokeWidth={1.6} aria-hidden="true" />
              {bagCount > 0 && (
                <span className="ml-1 text-[11px] tabular-nums">{bagCount}</span>
              )}
            </button>
          </div>
        </div>
      </header>

      {/* Locked Floating Left Card Navigation Overlay */}
      <AnimatePresence>
        {menuOpen && (
          <>
            <motion.div
              key="nav-backdrop"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.25, ease: EDITORIAL_EASE }}
              onClick={() => setMenuOpen(false)}
              className="fixed inset-0 z-30 bg-[#0F1D3D]/18"
            />
            <motion.aside
              id="mabel-nav-menu"
              key="nav-card"
              role="dialog"
              aria-modal="true"
              initial={{ opacity: 0, x: -16, scale: 0.985 }}
              animate={{ opacity: 1, x: 0, scale: 1 }}
              exit={{ opacity: 0, x: -12, scale: 0.985 }}
              transition={{ duration: 0.28, ease: EDITORIAL_EASE }}
              aria-label="Main Menu"
              className="fixed top-[72px] left-3 sm:top-[76px] sm:left-4 z-40 w-[calc(100vw-24px)] max-w-[320px] max-h-[calc(100svh-92px)] overflow-y-auto rounded-[12px] p-6 text-[#141923] shadow-[0_18px_50px_rgba(15,29,61,0.14)]"
              style={{
                fontFamily: SAANS,
                fontWeight: 500,
                backgroundColor: 'rgba(255, 255, 255, 0.78)',
                backdropFilter: 'blur(24px) saturate(1.15)',
                WebkitBackdropFilter: 'blur(24px) saturate(1.15)',
                border: '1px solid rgba(255, 255, 255, 0.55)',
              }}
            >
              {/* Gender Segment inside Menu Overlay — Strictly Women or Men */}
              <div
                role="tablist"
                aria-label="Shop by fit"
                className="mb-6 grid grid-cols-2 gap-1 rounded-full bg-[#141923]/6 p-1"
              >
                {(
                  [
                    ['women', 'Women'],
                    ['men', 'Men'],
                  ] as [GenderFilter, string][]
                ).map(([g, label]) => (
                  <button
                    key={g}
                    type="button"
                    role="tab"
                    aria-selected={menuGender === g}
                    onClick={() => setMenuGender(g)}
                    className={`h-[30px] rounded-full text-[12px] transition-colors cursor-pointer ${
                      menuGender === g
                        ? 'bg-[#0F1D3D] text-[#FFFFFF]'
                        : 'text-[#141923] hover:bg-[#FFFFFF]/60'
                    }`}
                  >
                    {label}
                  </button>
                ))}
              </div>

              <div className="flex flex-col items-start gap-3 text-[13.5px]">
                {NAV_CATEGORIES.map((item) => (
                  <button
                    key={item.label}
                    type="button"
                    onClick={() => {
                      setMenuOpen(false);
                      onOpenShop({ gender: menuGender, category: item.category });
                    }}
                    className="w-full text-left text-[#141923] transition-opacity duration-200 hover:opacity-55 cursor-pointer"
                  >
                    {item.label}
                  </button>
                ))}
              </div>

              <div className="mt-7 flex flex-col items-start gap-3 text-[13.5px]">
                {LINE_LABELS.map((line) => (
                  <button
                    key={line}
                    type="button"
                    onClick={() => {
                      setMenuOpen(false);
                      if (onJumpToLine) {
                        onJumpToLine(line);
                      } else {
                        onOpenShop({ gender: menuGender, line });
                      }
                    }}
                    className="w-full text-left text-[#141923] transition-opacity duration-200 hover:opacity-55 cursor-pointer"
                  >
                    {line}
                  </button>
                ))}
              </div>

              <div className="mt-7 flex items-center gap-2.5">
                {CORE_HOUSE_COLORS.map((color) => (
                  <button
                    key={color.name}
                    type="button"
                    title={color.name}
                    aria-label={`Shop ${color.name}`}
                    onClick={() => {
                      setMenuOpen(false);
                      onOpenShop({ gender: menuGender, color: color.name });
                    }}
                    className="h-5 w-5 rounded-full transition-transform duration-200 hover:scale-110 cursor-pointer"
                    style={{
                      backgroundColor: color.hex,
                      border:
                        color.name === 'Chalk White'
                          ? '1px solid rgba(20, 25, 35, 0.22)'
                          : '1px solid rgba(20, 25, 35, 0.08)',
                    }}
                  />
                ))}
              </div>

              <div className="mt-7 flex flex-col items-start gap-3 text-[13.5px]">
                <button
                  type="button"
                  onClick={() => {
                    setMenuOpen(false);
                    onGoHome('about');
                  }}
                  className="w-full text-left text-[#141923] transition-opacity duration-200 hover:opacity-55 cursor-pointer"
                >
                  About Us
                </button>
                <button
                  type="button"
                  onClick={handleClinicClick}
                  className="w-full text-left text-[#141923] transition-opacity duration-200 hover:opacity-55 cursor-pointer"
                >
                  Clinic & Group Orders
                </button>
                <button
                  type="button"
                  onClick={handleClinicClick}
                  className="w-full text-left text-[#141923] transition-opacity duration-200 hover:opacity-55 cursor-pointer"
                >
                  Contact Us
                </button>
              </div>
            </motion.aside>
          </>
        )}
      </AnimatePresence>

      {/* Clean Mist Glass Search Overlay */}
      <AnimatePresence>
        {searchOpen && (
          <>
            <motion.div
              key="search-backdrop"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2, ease: EDITORIAL_EASE }}
              onClick={() => setSearchOpen(false)}
              className="fixed inset-0 z-30 bg-[#0F1D3D]/20"
            />
            <motion.div
              id="mabel-search-dialog"
              key="search-panel"
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.24, ease: EDITORIAL_EASE }}
              role="dialog"
              aria-modal="true"
              aria-label="Search Mabel"
              className="fixed top-[72px] left-3 right-3 sm:top-[76px] sm:left-4 sm:right-4 z-40 mx-auto max-w-[760px] rounded-[12px] p-5 text-[#141923] shadow-[0_20px_56px_rgba(15,29,61,0.16)]"
              style={{
                fontFamily: SAANS,
                fontWeight: 500,
                backgroundColor: 'rgba(255, 255, 255, 0.88)',
                backdropFilter: 'blur(24px) saturate(1.15)',
                WebkitBackdropFilter: 'blur(24px) saturate(1.15)',
                border: '1px solid rgba(255, 255, 255, 0.65)',
              }}
            >
              <div className="flex items-center gap-3 rounded-full bg-[#FFFFFF]/80 px-4 py-2.5">
                <Search className="h-4 w-4 text-[#5F6672]" strokeWidth={1.6} />
                <input
                  ref={searchInputRef}
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search Sana™, Vena™, Mora™, wardcoats, or colours..."
                  className="min-w-0 flex-1 bg-transparent text-[13.5px] text-[#141923] placeholder:text-[#5F6672]/70 focus:outline-none"
                />
                <button
                  type="button"
                  onClick={() => setSearchOpen(false)}
                  aria-label="Close search"
                  className="inline-flex h-7 w-7 items-center justify-center rounded-full text-[#5F6672] transition-colors hover:bg-[#141923]/6 hover:text-[#141923] cursor-pointer"
                >
                  <X className="h-4 w-4" strokeWidth={1.6} />
                </button>
              </div>

              <div className="mt-4 max-h-[55vh] overflow-y-auto">
                {searchResults.length === 0 ? (
                  <p className="py-6 text-center text-[13px] text-[#5F6672]">
                    No pieces matching “{searchQuery}”.
                  </p>
                ) : (
                  <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
                    {searchResults.map((item) => (
                      <button
                        key={item.id}
                        type="button"
                        onClick={() => {
                          setSearchOpen(false);
                          onSelectGarment(item, item.colorName);
                        }}
                        className="flex items-center gap-3 rounded-[8px] p-2 text-left transition-colors hover:bg-[#FFFFFF]/80 cursor-pointer"
                      >
                        <div className="h-14 w-11 shrink-0 overflow-hidden bg-[#EAECEF]">
                          <img
                            src={item.modelImage}
                            alt={item.title}
                            className="h-full w-full object-cover object-top"
                          />
                        </div>
                        <div className="min-w-0 flex-1">
                          <div className="truncate text-[13px] text-[#141923]">{item.title}</div>
                          <div className="mt-0.5 text-[11.5px] text-[#5F6672]">
                            {item.line} · {item.colorName}
                          </div>
                        </div>
                        <span className="shrink-0 text-[12px] tabular-nums text-[#141923]">
                          {formatNaira(item.priceNaira)}
                        </span>
                      </button>
                    ))}
                  </div>
                )}
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
}

interface MabelFooterProps {
  onGoHome: (section?: 'top' | 'about' | 'shop-by-colour') => void;
  onOpenShop: (opts?: MabelNavOptions) => void;
  onOpenBrandBook?: () => void;
  onJumpToLine?: (line: LineName) => void;
}

export function MabelFooter({
  onGoHome,
  onOpenShop,
  onOpenBrandBook,
  onJumpToLine,
}: MabelFooterProps) {
  const handleClinicClick = () => {
    window.open(
      'https://wa.me/2348000000000?text=Hello%20Mabel%2C%20I%20would%20like%20to%20enquire%20about%20clinical%20orders.',
      '_blank',
      'noopener,noreferrer',
    );
  };

  return (
    <footer
      className="overflow-hidden bg-[#F5F6F8] text-[#141923]"
      style={{ fontFamily: SAANS, fontWeight: 500 }}
    >
      <div className="mx-auto max-w-[1520px] px-5 pt-16 pb-14 sm:px-8 sm:pt-20 sm:pb-16">
        <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-[1.6fr_1fr_1fr_1fr]">
          <div>
            <button
              type="button"
              onClick={() => onGoHome('top')}
              className="inline-flex items-center gap-[6px] text-[#141923] cursor-pointer transition-opacity hover:opacity-75"
            >
              <MabelMark size={15.5} />
              <span
                className="leading-none"
                style={{
                  fontFamily: SOHNE_BREIT,
                  fontWeight: 500,
                  fontSize: '18.5px',
                  letterSpacing: '-0.025em',
                }}
              >
                mabel
              </span>
            </button>
            <p className="mt-3 max-w-[260px] text-[12.5px] leading-[1.65] text-[#5F6672]">
              Tailored clinical wear, cut in Lagos.
            </p>
          </div>

          <div className="flex flex-col items-start gap-2.5 text-[13px]">
            <button
              type="button"
              onClick={() => onOpenShop({ gender: 'women', category: 'all' })}
              className="cursor-pointer transition-opacity hover:opacity-55"
            >
              Shop Women
            </button>
            <button
              type="button"
              onClick={() => onOpenShop({ gender: 'men', category: 'all' })}
              className="cursor-pointer transition-opacity hover:opacity-55"
            >
              Shop Men
            </button>
            {NAV_CATEGORIES.slice(1).map((item) => (
              <button
                key={item.label}
                type="button"
                onClick={() => onOpenShop({ category: item.category })}
                className="cursor-pointer transition-opacity hover:opacity-55"
              >
                {item.label}
              </button>
            ))}
          </div>

          <div className="flex flex-col items-start gap-2.5 text-[13px]">
            {LINE_LABELS.map((line) => (
              <button
                key={line}
                type="button"
                onClick={() => {
                  if (onJumpToLine) {
                    onJumpToLine(line);
                  } else {
                    onOpenShop({ line });
                  }
                }}
                className="cursor-pointer transition-opacity hover:opacity-55"
              >
                {line}
              </button>
            ))}
            <button
              type="button"
              onClick={() => onGoHome('shop-by-colour')}
              className="cursor-pointer transition-opacity hover:opacity-55"
            >
              Shop by Colour
            </button>
          </div>

          <div className="flex flex-col items-start gap-2.5 text-[13px]">
            <button
              type="button"
              onClick={() => onGoHome('about')}
              className="cursor-pointer transition-opacity hover:opacity-55"
            >
              About Us
            </button>
            <button
              type="button"
              onClick={handleClinicClick}
              className="cursor-pointer transition-opacity hover:opacity-55"
            >
              Clinic & Group Orders
            </button>
            <button
              type="button"
              onClick={handleClinicClick}
              className="cursor-pointer transition-opacity hover:opacity-55"
            >
              Contact Us
            </button>
            {onOpenBrandBook && (
              <button
                type="button"
                onClick={onOpenBrandBook}
                className="cursor-pointer transition-opacity hover:opacity-55"
              >
                Brand Book
              </button>
            )}
          </div>
        </div>

        <div className="mt-14 flex flex-col items-start justify-between gap-4 text-[12px] text-[#5F6672] sm:flex-row sm:items-center">
          <span>© {new Date().getFullYear()} Mabel · Lagos, Nigeria</span>
          <div className="flex items-center gap-6">
            <button
              type="button"
              onClick={handleClinicClick}
              className="cursor-pointer transition-colors hover:text-[#141923]"
            >
              WhatsApp
            </button>
            <a
              href="mailto:hello@mabelwear.com"
              className="transition-colors hover:text-[#141923]"
            >
              hello@mabelwear.com
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}

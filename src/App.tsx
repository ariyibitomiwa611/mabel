import { lazy, Suspense, useEffect, useMemo, useState } from 'react';
import { CATALOG } from './data/collection';
import type {
  BagItem,
  CategoryFilter,
  Garment,
  GenderFilter,
  HouseColorName,
  InseamLength,
  LineName,
  TrouserStyle,
} from './types';
import { AdanolaHeroLab } from './components/AdanolaHeroLab';
import {
  MabelFooter,
  MabelNavbar,
  type MabelNavOptions,
} from './components/MabelChrome';

const CollectionGrid = lazy(() =>
  import('./components/CollectionGrid').then((m) => ({ default: m.CollectionGrid })),
);
const ProductDetailPage = lazy(() =>
  import('./components/ProductDetailPage').then((m) => ({
    default: m.ProductDetailPage,
  })),
);
const BagDrawer = lazy(() =>
  import('./components/BagDrawer').then((m) => ({ default: m.BagDrawer })),
);
const LogoSpecSheet = lazy(() =>
  import('./components/LogoSpecSheet').then((m) => ({ default: m.LogoSpecSheet })),
);
const BrandBook = lazy(() =>
  import('./components/BrandBook').then((m) => ({ default: m.BrandBook })),
);
const LineCampaignPage = lazy(() =>
  import('./components/LineCampaignPage').then((m) => ({ default: m.LineCampaignPage })),
);
import type { LineSlug } from './components/LineCampaignPage';

function lineNameToSlug(line: LineName): LineSlug {
  if (line.startsWith('Vena')) return 'vena';
  if (line.startsWith('Mora')) return 'mora';
  return 'sana';
}

type RouteState =
  | { view: 'home' }
  | { view: 'shop' }
  | { view: 'line'; slug: LineSlug }
  | { view: 'logo-spec' }
  | { view: 'brand-book' }
  | { view: 'pdp'; garment: Garment; color?: HouseColorName };

function parseLocation(): RouteState {
  if (typeof window === 'undefined') return { view: 'home' };
  const hash = window.location.hash;
  if (hash === '#brand-book' || hash === '#brandbook') return { view: 'brand-book' };
  if (hash === '#logo-spec') return { view: 'logo-spec' };
  if (hash === '#line/sana') return { view: 'line', slug: 'sana' };
  if (hash === '#line/vena') return { view: 'line', slug: 'vena' };
  if (hash === '#line/mora') return { view: 'line', slug: 'mora' };
  if (hash.startsWith('#set/')) {
    const id = decodeURIComponent(hash.slice(5));
    const garment = CATALOG.find((item) => item.id === id);
    if (garment) return { view: 'pdp', garment };
  }
  if (hash === '#women' || hash === '#men' || hash === '#shop' || hash === '#collection') {
    return { view: 'shop' };
  }
  return { view: 'home' };
}

export default function App() {
  const [route, setRoute] = useState<RouteState>(() => parseLocation());
  const [genderFilter, setGenderFilter] = useState<GenderFilter>(() => {
    if (typeof window === 'undefined') return 'women';
    if (window.location.hash === '#men') return 'men';
    return 'women';
  });
  const [categoryFilter, setCategoryFilter] = useState<CategoryFilter>('all');
  const [lineFilter, setLineFilter] = useState<LineName | null>(null);
  const [colorFilter, setColorFilter] = useState<string | null>(null);
  const [savedIds, setSavedIds] = useState<string[]>([]);
  const [showingSavedOnly, setShowingSavedOnly] = useState(false);
  const [isBagOpen, setIsBagOpen] = useState(false);
  const [bagItems, setBagItems] = useState<BagItem[]>([]);
  const [liveStatus, setLiveStatus] = useState('');

  useEffect(() => {
    const syncFromLocation = () => {
      const next = parseLocation();
      const hash = window.location.hash;
      if (hash === '#men') setGenderFilter('men');
      else if (hash === '#women' || hash === '#shop') setGenderFilter('women');
      setRoute(next);
      window.scrollTo({ top: 0, behavior: 'auto' });
    };
    window.addEventListener('hashchange', syncFromLocation);
    window.addEventListener('popstate', syncFromLocation);
    return () => {
      window.removeEventListener('hashchange', syncFromLocation);
      window.removeEventListener('popstate', syncFromLocation);
    };
  }, []);

  const filteredGarments = useMemo(() => {
    if (showingSavedOnly) {
      return CATALOG.filter((item) => savedIds.includes(item.id));
    }
    return CATALOG.filter((item) => {
      const matchesGender = item.gender === genderFilter;
      const matchesCategory = categoryFilter === 'all' || item.category === categoryFilter;
      const matchesLine = !lineFilter || item.line === lineFilter;
      const matchesColor =
        !colorFilter ||
        item.colorName === colorFilter ||
        item.availableColors.some((c) => c.name === colorFilter);
      return matchesGender && matchesCategory && matchesLine && matchesColor;
    });
  }, [genderFilter, categoryFilter, lineFilter, colorFilter, showingSavedOnly, savedIds]);

  const totalBagCount = useMemo(
    () => bagItems.reduce((sum, item) => sum + item.quantity, 0),
    [bagItems],
  );

  const openLineCampaign = (slug: LineSlug, gender: GenderFilter = 'women') => {
    setGenderFilter(gender);
    setShowingSavedOnly(false);
    setRoute({ view: 'line', slug });
    window.history.pushState(null, '', `#line/${slug}`);
    window.scrollTo({ top: 0, behavior: 'auto' });
  };

  const openShop = ({
    gender = 'women',
    category = 'all',
    line = null,
    color = null,
    savedOnly = false,
  }: MabelNavOptions = {}) => {
    if (line && category === 'all' && !color && !savedOnly) {
      openLineCampaign(lineNameToSlug(line), gender);
      return;
    }
    setGenderFilter(gender);
    setCategoryFilter(category);
    setLineFilter(line);
    setColorFilter(color);
    setShowingSavedOnly(savedOnly);
    setRoute({ view: 'shop' });
    const nextHash =
      !savedOnly && category === 'all' && !line && !color
        ? gender === 'men'
          ? '#men'
          : '#women'
        : '#shop';
    window.history.pushState(null, '', nextHash);
    window.scrollTo({ top: 0, behavior: 'auto' });
  };

  const handleGoHome = (section: 'top' | 'about' | 'shop-by-colour' = 'top') => {
    const wasNotHome = route.view !== 'home';
    setShowingSavedOnly(false);
    if (wasNotHome) {
      setRoute({ view: 'home' });
      window.history.pushState(null, '', '/');
    }
    window.requestAnimationFrame(() => {
      if (section === 'top') {
        window.scrollTo({ top: 0, behavior: wasNotHome ? 'auto' : 'smooth' });
        return;
      }
      const targetId = section === 'about' ? 'mabel-story' : 'shop-by-colour';
      const el = document.getElementById(targetId);
      if (el) {
        el.scrollIntoView({ behavior: wasNotHome ? 'auto' : 'smooth' });
      }
    });
  };

  const handleSelectGarment = (garment: Garment, color?: HouseColorName) => {
    setRoute({ view: 'pdp', garment, color });
    window.history.pushState(null, '', `#set/${encodeURIComponent(garment.id)}`);
    window.scrollTo({ top: 0, behavior: 'auto' });
  };

  const handleToggleSave = (id: string) => {
    setSavedIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id],
    );
  };

  const handleAddToBag = ({
    garment,
    selectedColor,
    size,
    trouserStyle,
    topSize,
    trouserSize,
    inseam,
    embroideryText,
    embroideryTone,
  }: {
    garment: Garment;
    selectedColor: HouseColorName;
    size?: string;
    trouserStyle?: TrouserStyle;
    topSize?: string;
    trouserSize?: string;
    inseam?: InseamLength;
    embroideryText?: string;
    embroideryTone?: 'Tonal' | 'Contrast';
  }) => {
    const sizeKey =
      topSize && trouserSize
        ? `${trouserStyle ?? 'Set'}-${topSize}-${trouserSize}`
        : size ?? 'M';
    const embKey = embroideryText ? `-${embroideryText}-${embroideryTone ?? 'Tonal'}` : '';
    const key = `${garment.id}-${selectedColor}-${sizeKey}-${inseam ?? 'Std'}${embKey}`;

    setBagItems((prev) => {
      const existing = prev.find((item) => item.key === key);
      if (existing) {
        return prev.map((item) =>
          item.key === key ? { ...item, quantity: item.quantity + 1 } : item,
        );
      }
      return [
        ...prev,
        {
          key,
          garment,
          selectedColor,
          size,
          trouserStyle,
          topSize,
          trouserSize,
          inseam,
          embroideryText,
          embroideryTone,
          quantity: 1,
        },
      ];
    });
    setLiveStatus(`Added ${garment.title} in ${selectedColor} to bag.`);
  };

  const handleUpdateQuantity = (key: string, delta: number) => {
    setBagItems((prev) =>
      prev
        .map((item) =>
          item.key === key ? { ...item, quantity: item.quantity + delta } : item,
        )
        .filter((item) => item.quantity > 0),
    );
  };

  const handleRemoveItem = (key: string) => {
    setBagItems((prev) => prev.filter((item) => item.key !== key));
  };

  const handleOpenBrandBook = () => {
    setRoute({ view: 'brand-book' });
    window.history.pushState(null, '', '#brand-book');
    window.scrollTo({ top: 0, behavior: 'auto' });
  };

  if (route.view === 'brand-book') {
    return (
      <Suspense fallback={<div className="min-h-screen bg-[#FFFFFF]" />}>
        <BrandBook onBackHome={() => handleGoHome('top')} />
      </Suspense>
    );
  }

  return (
    <div className="min-h-screen bg-[#FFFFFF] text-[#141923]">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[60] focus:inline-flex focus:h-[38px] focus:items-center focus:rounded-full focus:bg-[#0F1D3D] focus:px-5 focus:text-[12.5px] focus:text-[#FFFFFF]"
      >
        Skip to content
      </a>

      <div role="status" aria-live="polite" className="sr-only">
        {liveStatus}
      </div>

      <MabelNavbar
        bagCount={totalBagCount}
        savedCount={savedIds.length}
        onGoHome={handleGoHome}
        onOpenShop={openShop}
        onSelectGarment={handleSelectGarment}
        onOpenBag={() => setIsBagOpen(true)}
      />

      <main id="main-content" tabIndex={-1} className="focus:outline-none">
        {route.view === 'logo-spec' ? (
          <Suspense fallback={<div className="min-h-[60vh] bg-[#FFFFFF]" />}>
            <LogoSpecSheet onBackHome={() => handleGoHome('top')} />
          </Suspense>
        ) : route.view === 'line' ? (
          <Suspense fallback={<div className="min-h-[60vh] bg-[#FFFFFF]" />}>
            <LineCampaignPage
              key={route.slug}
              slug={route.slug}
              initialGender={genderFilter}
              savedIds={savedIds}
              onSelectLine={(nextSlug) => openLineCampaign(nextSlug, genderFilter)}
              onSelectGarment={handleSelectGarment}
              onToggleSave={handleToggleSave}
            />
          </Suspense>
        ) : route.view === 'pdp' ? (
          <Suspense fallback={<div className="min-h-[60vh] bg-[#FFFFFF]" />}>
            <ProductDetailPage
              garment={route.garment}
              initialColor={route.color}
              savedIds={savedIds}
              onBack={() =>
                openShop({
                  gender: genderFilter,
                  category: categoryFilter,
                  line: lineFilter,
                  color: colorFilter,
                })
              }
              onSelectGarment={handleSelectGarment}
              onToggleSave={handleToggleSave}
              onAddToBag={handleAddToBag}
            />
          </Suspense>
        ) : route.view === 'shop' ? (
          <Suspense fallback={<div className="min-h-[60vh] bg-[#FFFFFF]" />}>
            <CollectionGrid
              garments={filteredGarments}
              genderFilter={genderFilter}
              categoryFilter={categoryFilter}
              lineFilter={lineFilter}
              colorFilter={colorFilter}
              savedIds={savedIds}
              showingSavedOnly={showingSavedOnly}
              onBackHome={() => handleGoHome('top')}
              onGenderChange={setGenderFilter}
              onCategoryChange={setCategoryFilter}
              onLineChange={setLineFilter}
              onColorChange={setColorFilter}
              onClearSavedFilter={() => setShowingSavedOnly(false)}
              onToggleSave={handleToggleSave}
              onSelectGarment={handleSelectGarment}
            />
          </Suspense>
        ) : (
          <AdanolaHeroLab
            onOpenShop={openShop}
            onSelectGarment={handleSelectGarment}
          />
        )}
      </main>

      <MabelFooter
        onGoHome={handleGoHome}
        onOpenShop={openShop}
        onOpenBrandBook={handleOpenBrandBook}
      />

      {isBagOpen || bagItems.length > 0 ? (
        <Suspense fallback={null}>
          <BagDrawer
            isOpen={isBagOpen}
            items={bagItems}
            onClose={() => setIsBagOpen(false)}
            onUpdateQuantity={handleUpdateQuantity}
            onRemoveItem={handleRemoveItem}
            onClearBag={() => setBagItems([])}
          />
        </Suspense>
      ) : null}
    </div>
  );
}

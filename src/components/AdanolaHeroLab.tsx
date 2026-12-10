import { useEffect, useRef, useState } from 'react';
import {
  AnimatePresence,
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
} from 'framer-motion';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { CATALOG, formatNaira } from '../data/collection';
import type { CategoryFilter, Garment, HouseColorName } from '../types';
import {
  EDITORIAL_EASE,
  SAANS,
  SOHNE_BREIT,
  type MabelNavOptions,
} from './MabelChrome';
import { HouseLinesExplorer } from './HouseLinesExplorer';

import heroFilmTest from '../assets/nb3/adanola/hero-film-test.jpg';
import modelSanaTopNew from '../assets/nb3/direction_f/model-sana-top-new.jpg';
import modelSanaCrossfrontNew from '../assets/nb3/direction_f/model-sana-crossfront-new.jpg';
import modelNavyPintuckNew from '../assets/nb3/direction_f/model-navy-pintuck-new.jpg';
import modelVenaMandarinNew from '../assets/nb3/direction_f/model-vena-mandarin-new.jpg';
import studioMora from '../assets/nb3/direction_f/vis-04-mora-wardcoat-studio.jpg';
import modelOliveCargoNew from '../assets/nb3/direction_f/model-olive-cargo-new.jpg';
import modelMoraWardcoatMale from '../assets/nb3/direction_f/model-mora-wardcoat-male.jpg';
import categoryScrubTrousers from '../assets/nb3/direction_f/category-scrub-trousers.jpg';

interface AdanolaHeroLabProps {
  onOpenShop: (opts?: MabelNavOptions) => void;
  onSelectGarment: (garment: Garment, color?: HouseColorName) => void;
}

interface ShowcaseProduct {
  id: string;
  garmentId: string;
  name: string;
  category: CategoryFilter;
  priceNaira: number;
  modelImage: string;
  imagePos?: string;
  defaultColor: HouseColorName;
  colors: { name: HouseColorName; hex: string }[];
}

const COLOR_EDITORIAL_TILES: {
  name: HouseColorName;
  image: string;
  imagePos: string;
  tintBg: string;
}[] = [
  {
    name: 'Oxblood',
    image: modelSanaTopNew,
    imagePos: 'object-[50%_15%]',
    tintBg: '#EDE7E8',
  },
  {
    name: 'Midnight Navy',
    image: modelNavyPintuckNew,
    imagePos: 'object-[50%_12%]',
    tintBg: '#E7EAF0',
  },
  {
    name: 'Obsidian Charcoal',
    image: modelVenaMandarinNew,
    imagePos: 'object-[50%_10%]',
    tintBg: '#EAEAEB',
  },
  {
    name: 'Deep Olive',
    image: modelOliveCargoNew,
    imagePos: 'object-[50%_10%]',
    tintBg: '#E7EAE5',
  },
  {
    name: 'Chalk White',
    image: studioMora,
    imagePos: 'object-top',
    tintBg: '#F1F0EC',
  },
];

const CATEGORY_CARDS: {
  id: Exclude<CategoryFilter, 'all'>;
  title: string;
  image: string;
  imagePos: string;
}[] = [
  {
    id: 'sets',
    title: 'Scrub Sets',
    image: modelSanaCrossfrontNew,
    imagePos: 'object-top',
  },
  {
    id: 'tops',
    title: 'Scrub Tops',
    image: modelSanaTopNew,
    imagePos: 'object-[50%_15%]',
  },
  {
    id: 'pants',
    title: 'Scrub Trousers',
    image: categoryScrubTrousers,
    imagePos: 'object-center',
  },
  {
    id: 'wardcoats',
    title: 'Wardcoats',
    image: studioMora,
    imagePos: 'object-top',
  },
];

const BEST_SELLERS: ShowcaseProduct[] = [
  {
    id: 'sana-crossfront',
    garmentId: 'paparazzi-mitered-v-top',
    name: 'Sana™ Cross-Front Top',
    category: 'tops',
    priceNaira: 75000,
    modelImage: modelSanaTopNew,
    imagePos: 'object-[50%_15%]',
    defaultColor: 'Oxblood',
    colors: [
      { name: 'Oxblood', hex: '#4A181D' },
      { name: 'Midnight Navy', hex: '#0F1D3D' },
      { name: 'Deep Olive', hex: '#2B3022' },
      { name: 'Espresso', hex: '#32231B' },
    ],
  },
  {
    id: 'mora-wardcoat',
    garmentId: 'atelier-longline-wardcoat-women',
    name: 'Mora™ Longline Wardcoat',
    category: 'wardcoats',
    priceNaira: 145000,
    modelImage: studioMora,
    defaultColor: 'Chalk White',
    colors: [
      { name: 'Chalk White', hex: '#F5F4F0' },
      { name: 'Warm Stone', hex: '#D8CFC2' },
      { name: 'Midnight Navy', hex: '#0F1D3D' },
    ],
  },
  {
    id: 'sana-pintuck',
    garmentId: 'paparazzi-classic-set',
    name: 'Sana™ Wide-Leg Pintuck Set',
    category: 'sets',
    priceNaira: 145000,
    modelImage: modelNavyPintuckNew,
    imagePos: 'object-[50%_12%]',
    defaultColor: 'Midnight Navy',
    colors: [
      { name: 'Midnight Navy', hex: '#0F1D3D' },
      { name: 'Oxblood', hex: '#4A181D' },
      { name: 'Deep Olive', hex: '#2B3022' },
      { name: 'Espresso', hex: '#32231B' },
    ],
  },
  {
    id: 'vena-mandarin',
    garmentId: 'nocturne-mandarin-set',
    name: 'Vena™ Mandarin Band Set',
    category: 'sets',
    priceNaira: 150000,
    modelImage: modelVenaMandarinNew,
    imagePos: 'object-[50%_10%]',
    defaultColor: 'Obsidian Charcoal',
    colors: [
      { name: 'Obsidian Charcoal', hex: '#1E1F22' },
      { name: 'Midnight Navy', hex: '#0F1D3D' },
      { name: 'Oxblood', hex: '#4A181D' },
    ],
  },
  {
    id: 'vena-cargo',
    garmentId: 'monolith-cargo-set',
    name: 'Vena™ Six-Pocket Cargo Set',
    category: 'sets',
    priceNaira: 160000,
    modelImage: modelOliveCargoNew,
    imagePos: 'object-[50%_10%]',
    defaultColor: 'Deep Olive',
    colors: [
      { name: 'Deep Olive', hex: '#2B3022' },
      { name: 'Obsidian Charcoal', hex: '#1E1F22' },
      { name: 'Oxblood', hex: '#4A181D' },
    ],
  },
  {
    id: 'sana-vneck',
    garmentId: 'paparazzi-crossfront-set',
    name: 'Sana™ Cross-Front Set',
    category: 'sets',
    priceNaira: 155000,
    modelImage: modelSanaCrossfrontNew,
    imagePos: 'object-top',
    defaultColor: 'Oxblood',
    colors: [
      { name: 'Oxblood', hex: '#4A181D' },
      { name: 'Midnight Navy', hex: '#0F1D3D' },
      { name: 'Deep Olive', hex: '#2B3022' },
      { name: 'Espresso', hex: '#32231B' },
    ],
  },
  {
    id: 'vena-jogger',
    garmentId: 'nocturne-cuffed-pant',
    name: 'Vena™ Cuffed Taper Jogger',
    category: 'pants',
    priceNaira: 84000,
    modelImage: modelVenaMandarinNew,
    imagePos: 'object-top',
    defaultColor: 'Obsidian Charcoal',
    colors: [
      { name: 'Obsidian Charcoal', hex: '#1E1F22' },
      { name: 'Midnight Navy', hex: '#0F1D3D' },
      { name: 'Oxblood', hex: '#4A181D' },
    ],
  },
  {
    id: 'mora-round-jacket',
    garmentId: 'atelier-longline-wardcoat-men',
    name: 'Mora™ Tailored Wardcoat',
    category: 'wardcoats',
    priceNaira: 145000,
    modelImage: modelMoraWardcoatMale,
    imagePos: 'object-top',
    defaultColor: 'Chalk White',
    colors: [
      { name: 'Chalk White', hex: '#F5F4F0' },
      { name: 'Warm Stone', hex: '#D8CFC2' },
      { name: 'Obsidian Charcoal', hex: '#1E1F22' },
    ],
  },
];

export function AdanolaHeroLab({
  onOpenShop,
  onSelectGarment,
}: AdanolaHeroLabProps) {
  const [selectedColorById, setSelectedColorById] = useState<Record<string, HouseColorName>>({});
  const [canScrollLeft, setCanScrollLeft] = useState(false);
  const [canScrollRight, setCanScrollRight] = useState(true);

  const shouldReduceMotion = useReducedMotion();
  const heroRef = useRef<HTMLElement>(null);
  const carouselRef = useRef<HTMLDivElement>(null);

  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ['start start', 'end start'],
  });
  const heroImgY = useTransform(scrollYProgress, [0, 1], ['0%', '14%']);

  const updateCarouselButtons = () => {
    const el = carouselRef.current;
    if (!el) return;
    setCanScrollLeft(el.scrollLeft > 4);
    setCanScrollRight(el.scrollLeft < el.scrollWidth - el.clientWidth - 4);
  };

  useEffect(() => {
    updateCarouselButtons();
    window.addEventListener('resize', updateCarouselButtons);
    return () => window.removeEventListener('resize', updateCarouselButtons);
  }, []);

  const scrollCarousel = (direction: 'prev' | 'next') => {
    const el = carouselRef.current;
    if (!el) return;
    const step = Math.round(el.clientWidth * 0.72);
    el.scrollBy({
      left: direction === 'next' ? step : -step,
      behavior: shouldReduceMotion ? 'auto' : 'smooth',
    });
  };

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: shouldReduceMotion ? 'auto' : 'smooth' });
  };

  const openBestSellerPdp = (product: ShowcaseProduct, activeColor: HouseColorName) => {
    const match = CATALOG.find((g) => g.id === product.garmentId);
    if (match) {
      onSelectGarment(match, activeColor);
    } else {
      onOpenShop({ category: product.category });
    }
  };

  return (
    <div
      className="min-h-screen bg-[#FFFFFF] text-[#141923] antialiased"
      style={{ fontFamily: SAANS, fontWeight: 500 }}
    >
      {/* 1. Full-Bleed Editorial Hero */}
      <section ref={heroRef} className="relative h-[100svh] min-h-[640px] w-full overflow-hidden">
        <motion.img
          src={heroFilmTest}
          alt="Mabel clinician wearing Oxblood tailored clinical scrubs"
          style={shouldReduceMotion ? undefined : { y: heroImgY }}
          className="h-[112%] w-full -translate-y-[6%] object-cover object-[50%_18%] will-change-transform"
        />

        {/* Locked Combined Charcoal Contrast Scrim */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0"
          style={{
            height: '45%',
            background:
              'linear-gradient(to top, rgba(18, 18, 18, 0.59) 0%, rgba(18, 18, 18, 0.265) 54%, rgba(18, 18, 18, 0) 100%)',
          }}
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0"
          style={{
            height: '57%',
            background:
              'radial-gradient(ellipse 58% 68% at 50% 82%, rgba(18, 18, 18, 0.324) 0%, rgba(18, 18, 18, 0) 72%)',
          }}
        />

        <motion.div
          initial={shouldReduceMotion ? false : { opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.08, ease: EDITORIAL_EASE }}
          style={{ bottom: '59px' }}
          className="absolute inset-x-0 flex flex-col items-center px-5 text-center"
        >
          <h1
            className="text-[28px] sm:text-[38px] leading-[1.1] tracking-[-0.02em] text-[#FFFFFF]"
            style={{
              fontFamily: SOHNE_BREIT,
              fontWeight: 400,
              textShadow: '0 2px 24px rgba(18, 18, 18, 0.25), 0 1px 6px rgba(18, 18, 18, 0.18)',
            }}
          >
            Made for the hours you give.
          </h1>

          <p
            className="mt-2.5 text-[13.5px] leading-[1.45] text-[#FFFFFF]/92"
            style={{
              textShadow: '0 1px 14px rgba(18, 18, 18, 0.25)',
            }}
          >
            Tailored clinical wear, cut in Lagos.
          </p>

          <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
            <button
              type="button"
              onClick={() => onOpenShop({ gender: 'women', category: 'all' })}
              className="inline-flex h-[38px] items-center justify-center rounded-full bg-[#FFFFFF] px-6 text-[12.5px] tracking-[0.005em] text-[#141923] transition-[background-color,color,transform] duration-200 ease-out hover:bg-[#0F1D3D] hover:text-[#FFFFFF] active:scale-[0.98] cursor-pointer whitespace-nowrap"
            >
              Shop Women
            </button>

            <button
              type="button"
              onClick={() => onOpenShop({ gender: 'men', category: 'all' })}
              className="inline-flex h-[38px] items-center justify-center rounded-full px-6 text-[12.5px] tracking-[0.005em] text-[#FFFFFF] transition-[background-color,border-color,transform] duration-200 ease-out hover:bg-[#FFFFFF]/32 hover:border-[#FFFFFF]/40 active:scale-[0.98] cursor-pointer whitespace-nowrap"
              style={{
                backgroundColor: 'rgba(255, 255, 255, 0.22)',
                backdropFilter: 'blur(16px) saturate(1.15)',
                WebkitBackdropFilter: 'blur(16px) saturate(1.15)',
                border: '1px solid rgba(255, 255, 255, 0.22)',
              }}
            >
              Shop Men
            </button>
          </div>
        </motion.div>
      </section>

      {/* 2. Centered About Mabel Block — Tightened Copy */}
      <section
        id="mabel-story"
        aria-label="About Mabel"
        className="mx-auto max-w-[1520px] px-5 py-20 sm:px-8 sm:py-28"
      >
        <motion.div
          initial={shouldReduceMotion ? false : { opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.7, ease: EDITORIAL_EASE }}
          className="mx-auto flex max-w-[620px] flex-col items-center text-center"
        >
          <h2
            className="text-[22px] sm:text-[27px] leading-[1.3] tracking-[-0.02em] text-[#141923]"
            style={{ fontFamily: SOHNE_BREIT, fontWeight: 400 }}
          >
            Clinical wear, considered from the first stitch to the last hour of call.
          </h2>

          <p className="mt-4 max-w-[490px] text-[13px] leading-[1.72] text-[#5F6672]">
            Small-batch scrubs, separates, and structured wardcoats cut in Lagos — with independent
            top and trouser sizing, custom hem lengths, and quiet name embroidery.
          </p>

          <button
            type="button"
            onClick={() => onOpenShop({ category: 'all' })}
            className="mt-7 inline-flex h-[38px] items-center justify-center rounded-full bg-[#0F1D3D] px-6 text-[12.5px] tracking-[0.005em] text-[#FFFFFF] transition-[background-color,transform] duration-200 ease-out hover:bg-[#192B54] active:scale-[0.98] cursor-pointer whitespace-nowrap"
          >
            Explore Collection
          </button>
        </motion.div>
      </section>

      {/* 3. Best Sellers — Sharp Architectural Single-Row Carousel */}
      <section
        aria-label="Best Sellers"
        className="mx-auto max-w-[1520px] px-5 pb-20 sm:px-8 sm:pb-24"
      >
        <div className="mb-6 flex items-center justify-between gap-4">
          <h2
            className="text-[20px] sm:text-[23px] leading-[1.15] tracking-[-0.02em] text-[#141923]"
            style={{ fontFamily: SOHNE_BREIT, fontWeight: 400 }}
          >
            Best Sellers
          </h2>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => onOpenShop({ category: 'all' })}
              className="mr-1 inline-flex h-[34px] items-center justify-center rounded-full bg-[#F5F6F8] px-4 text-[12px] text-[#141923] transition-colors duration-200 ease-out hover:bg-[#0F1D3D] hover:text-[#FFFFFF] active:scale-[0.98] cursor-pointer whitespace-nowrap"
            >
              View All
            </button>

            <button
              type="button"
              onClick={() => scrollCarousel('prev')}
              disabled={!canScrollLeft}
              aria-label="Previous best sellers"
              className="inline-flex h-[34px] w-[34px] items-center justify-center rounded-full bg-[#F5F6F8] text-[#141923] transition-[background-color,color,transform] duration-200 ease-out hover:bg-[#0F1D3D] hover:text-[#FFFFFF] active:scale-[0.95] disabled:opacity-30 disabled:pointer-events-none cursor-pointer"
            >
              <ChevronLeft className="h-[15px] w-[15px] stroke-[1.5]" aria-hidden="true" />
            </button>

            <button
              type="button"
              onClick={() => scrollCarousel('next')}
              disabled={!canScrollRight}
              aria-label="Next best sellers"
              className="inline-flex h-[34px] w-[34px] items-center justify-center rounded-full bg-[#F5F6F8] text-[#141923] transition-[background-color,color,transform] duration-200 ease-out hover:bg-[#0F1D3D] hover:text-[#FFFFFF] active:scale-[0.95] disabled:opacity-30 disabled:pointer-events-none cursor-pointer"
            >
              <ChevronRight className="h-[15px] w-[15px] stroke-[1.5]" aria-hidden="true" />
            </button>
          </div>
        </div>

        <div
          ref={carouselRef}
          onScroll={updateCarouselButtons}
          onKeyDown={(e) => {
            if (e.key === 'ArrowRight') {
              e.preventDefault();
              scrollCarousel('next');
            } else if (e.key === 'ArrowLeft') {
              e.preventDefault();
              scrollCarousel('prev');
            }
          }}
          className="flex gap-2 overflow-x-auto lg:overflow-x-hidden pb-2 touch-pan-y overscroll-x-contain [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
        >
          {BEST_SELLERS.map((product) => {
            const activeColor = selectedColorById[product.id] ?? product.defaultColor;

            return (
              <article
                key={product.id}
                className="group w-[262px] shrink-0 sm:w-[294px] lg:w-[318px]"
              >
                <div className="relative aspect-[3/4] w-full overflow-hidden rounded-none bg-[#F5F5F1]">
                  <button
                    type="button"
                    onClick={() => openBestSellerPdp(product, activeColor)}
                    className="block h-full w-full cursor-pointer"
                    aria-label={`View ${product.name} in ${activeColor}`}
                  >
                    <img
                      src={product.modelImage}
                      alt={product.name}
                      loading="lazy"
                      className={`h-full w-full object-cover transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.025] ${
                        product.imagePos ?? 'object-top'
                      }`}
                    />
                  </button>

                  <div
                    className="absolute inset-x-0 bottom-0 bg-[#FFFFFF]/[0.68] px-3.5 py-3 text-[#141923] transition-colors duration-300 ease-out group-hover:bg-[#FFFFFF]/[0.84]"
                    style={{
                      backdropFilter: 'blur(18px) saturate(1.15)',
                      WebkitBackdropFilter: 'blur(18px) saturate(1.15)',
                    }}
                  >
                    <div className="flex items-baseline justify-between gap-2">
                      <button
                        type="button"
                        onClick={() => openBestSellerPdp(product, activeColor)}
                        className="truncate text-left text-[12.5px] text-[#141923] transition-opacity duration-200 hover:opacity-55 cursor-pointer"
                      >
                        {product.name}
                      </button>
                      <span className="shrink-0 text-[12px] text-[#5F6672] tabular-nums">
                        {formatNaira(product.priceNaira)}
                      </span>
                    </div>

                    <div className="grid grid-rows-[0fr] opacity-0 transition-[grid-template-rows,opacity] duration-280 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:grid-rows-[1fr] group-hover:opacity-100 group-focus-within:grid-rows-[1fr] group-focus-within:opacity-100">
                      <div className="overflow-hidden">
                        <div className="mt-2 flex items-center justify-between pt-0.5">
                          <AnimatePresence mode="wait" initial={false}>
                            <motion.span
                              key={activeColor}
                              initial={{ opacity: 0, y: 2 }}
                              animate={{ opacity: 1, y: 0 }}
                              exit={{ opacity: 0, y: -2 }}
                              transition={{ duration: 0.14, ease: EDITORIAL_EASE }}
                              className="text-[11px] text-[#5F6672]"
                            >
                              {activeColor}
                            </motion.span>
                          </AnimatePresence>

                          <div className="flex items-center gap-1.5">
                            {product.colors.map((c) => {
                              const isSelected = activeColor === c.name;
                              return (
                                <button
                                  key={c.name}
                                  type="button"
                                  title={c.name}
                                  aria-label={`Select ${c.name}`}
                                  aria-pressed={isSelected}
                                  onClick={(e) => {
                                    e.stopPropagation();
                                    setSelectedColorById((prev) => ({
                                      ...prev,
                                      [product.id]: c.name,
                                    }));
                                  }}
                                  className={`h-2.5 w-2.5 rounded-full border border-black/15 transition-transform duration-150 ease-out cursor-pointer ${
                                    isSelected
                                      ? 'scale-110 ring-1 ring-[#141923] ring-offset-1'
                                      : 'hover:scale-115'
                                  }`}
                                  style={{ backgroundColor: c.hex }}
                                />
                              );
                            })}
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </section>

      {/* 4. Shop by Category */}
      <section
        id="shop-by-category"
        aria-label="Shop by Category"
        className="mx-auto max-w-[1520px] px-5 pb-20 sm:px-8 sm:pb-24"
      >
        <div className="mb-6 flex items-center justify-between gap-4">
          <h2
            className="text-[20px] sm:text-[23px] leading-[1.15] tracking-[-0.02em] text-[#141923]"
            style={{ fontFamily: SOHNE_BREIT, fontWeight: 400 }}
          >
            Shop by Category
          </h2>
        </div>

        <div className="grid grid-cols-2 gap-2 lg:grid-cols-4">
          {CATEGORY_CARDS.map((card) => (
            <button
              key={card.id}
              type="button"
              onClick={() => onOpenShop({ category: card.id })}
              className="group relative aspect-[3/4] w-full overflow-hidden rounded-none bg-[#F5F5F1] text-left cursor-pointer"
            >
              <img
                src={card.image}
                alt={card.title}
                loading="lazy"
                className={`h-full w-full object-cover transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.03] ${card.imagePos}`}
              />
              <div
                className="absolute inset-x-0 bottom-0 bg-[#FFFFFF]/[0.70] px-4 py-3.5 text-[#141923] transition-colors duration-300 ease-out group-hover:bg-[#FFFFFF]/[0.86]"
                style={{
                  backdropFilter: 'blur(18px) saturate(1.15)',
                  WebkitBackdropFilter: 'blur(18px) saturate(1.15)',
                }}
              >
                <span className="text-[13px] tracking-[-0.005em] text-[#141923]">
                  {card.title}
                </span>
              </div>
            </button>
          ))}
        </div>
      </section>

      {/* 5. Locked House Lines — 50/50 Editorial Chapters */}
      <HouseLinesExplorer onOpenShop={onOpenShop} />

      {/* 6. Shop by Colour — Flush 5-Colour Model Strip */}
      <section
        id="shop-by-colour"
        aria-label="Shop by Colour"
        className="mx-auto max-w-[1520px] px-5 pb-24 sm:px-8 sm:pb-28"
      >
        <div className="mb-6 flex items-center justify-between gap-4">
          <h2
            className="text-[20px] sm:text-[23px] leading-[1.15] tracking-[-0.02em] text-[#141923]"
            style={{ fontFamily: SOHNE_BREIT, fontWeight: 400 }}
          >
            Shop by Colour
          </h2>
        </div>

        <div className="grid grid-cols-2 gap-y-6 sm:grid-cols-3 lg:grid-cols-5">
          {COLOR_EDITORIAL_TILES.map((tile) => (
            <button
              key={tile.name}
              type="button"
              onClick={() => onOpenShop({ color: tile.name })}
              className="group flex flex-col items-center text-center cursor-pointer"
            >
              <div
                className="aspect-[3/4] w-full overflow-hidden rounded-none"
                style={{ backgroundColor: tile.tintBg }}
              >
                <img
                  src={tile.image}
                  alt={`Mabel in ${tile.name}`}
                  loading="lazy"
                  className={`h-full w-full object-cover transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.03] ${tile.imagePos}`}
                />
              </div>
              <span className="mt-3 text-[12.5px] text-[#141923] transition-opacity duration-200 group-hover:opacity-55">
                {tile.name}
              </span>
            </button>
          ))}
        </div>
      </section>

      {/* 7. Closing CTA — Quiet White Band Stepping into Studio Mist Footer */}
      <section
        aria-label="Shop the Collection"
        className="w-full bg-[#FFFFFF] px-5 pt-16 pb-24 sm:px-8 sm:pt-20 sm:pb-32"
      >
        <div className="mx-auto max-w-[640px] text-center">
          <h2
            className="text-[30px] sm:text-[42px] leading-[1.1] tracking-[-0.025em] text-[#141923]"
            style={{ fontFamily: SOHNE_BREIT, fontWeight: 400 }}
          >
            Built for every hour on duty.
          </h2>
          <p className="mx-auto mt-3.5 max-w-[420px] text-[13px] leading-[1.7] text-[#5F6672]">
            Scrub sets, separates, and structured wardcoats — cut to order in Lagos.
          </p>
          <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
            <button
              type="button"
              onClick={() => onOpenShop({ gender: 'women', category: 'all' })}
              className="inline-flex h-[38px] items-center justify-center rounded-full bg-[#0F1D3D] px-6 text-[12.5px] text-[#FFFFFF] transition-colors hover:bg-[#192B54] cursor-pointer"
            >
              Shop Women
            </button>
            <button
              type="button"
              onClick={() => onOpenShop({ gender: 'men', category: 'all' })}
              className="inline-flex h-[38px] items-center justify-center rounded-full bg-[#F5F6F8] px-6 text-[12.5px] text-[#141923] transition-colors hover:bg-[#EAECEF] cursor-pointer"
            >
              Shop Men
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}

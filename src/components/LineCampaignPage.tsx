import { useMemo, useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { Bookmark } from 'lucide-react';
import { CATALOG, formatNaira } from '../data/collection';
import type { Garment, GenderFilter, HouseColorName, LineName } from '../types';
import {
  EDITORIAL_EASE,
  MabelSortMenu,
  SAANS,
  SOHNE_BREIT,
  type SortOption,
} from './MabelChrome';

import sanaCampaignHero from '../assets/nb3/campaigns/sana-campaign-hero.jpg';
import sanaCampaignStudio02 from '../assets/nb3/campaigns/sana-campaign-studio-02.jpg';
import venaCampaignHero from '../assets/nb3/campaigns/vena-campaign-hero.jpg';
import moraCampaignHero from '../assets/nb3/campaigns/mora-campaign-hero.jpg';
import modelSanaTopNew from '../assets/nb3/direction_f/model-sana-top-new.jpg';
import modelSanaCrossfrontNew from '../assets/nb3/direction_f/model-sana-crossfront-new.jpg';
import modelNavyPintuckNew from '../assets/nb3/direction_f/model-navy-pintuck-new.jpg';
import modelVenaMandarinNew from '../assets/nb3/direction_f/model-vena-mandarin-new.jpg';
import modelOliveCargoNew from '../assets/nb3/direction_f/model-olive-cargo-new.jpg';
import studioMoraFemale from '../assets/nb3/direction_f/vis-04-mora-wardcoat-studio.jpg';
import modelMoraMale from '../assets/nb3/direction_f/model-mora-wardcoat-male.jpg';

export type LineSlug = 'sana' | 'vena' | 'mora';

interface LineCampaignConfig {
  slug: LineSlug;
  line: LineName;
  eyebrow: string;
  headline: string;
  subcopy: string;
  editorialParagraph: string;
  heroPrimary: string;
  heroPrimaryPos: string;
  lookbookLeft: string;
  lookbookLeftPos: string;
  lookbookRight: string;
  lookbookRightPos: string;
  pillars: { title: string; detail: string }[];
}

export const LINE_CAMPAIGNS: Record<LineSlug, LineCampaignConfig> = {
  sana: {
    slug: 'sana',
    line: 'Sana™',
    eyebrow: 'Campaign 01 · Everyday Minimalism',
    headline: 'Sana™',
    subcopy: 'Tailored to read like ready-to-wear from morning rounds into evening.',
    editorialParagraph:
      'Sana™ removes every unnecessary seam and exposed utility detail. Built from our matte four-way stretch twill, it pairs mitered V-necks and cross-front wraps with wide-leg pintuck or cigarette trousers — cut independently for top and bottom fit.',
    heroPrimary: sanaCampaignHero,
    heroPrimaryPos: 'object-[50%_20%]',
    lookbookLeft: modelSanaCrossfrontNew,
    lookbookLeftPos: 'object-top',
    lookbookRight: sanaCampaignStudio02,
    lookbookRightPos: 'object-top',
    pillars: [
      {
        title: 'Clean Neckline Architecture',
        detail: 'Mitered V-necks and cross-front wraps engineered to lie flat without gaping.',
      },
      {
        title: 'Concealed Chest Welts',
        detail: 'Hidden seam pocketing keeps the outer silhouette unbroken and refined.',
      },
      {
        title: 'Dual Trouser Cuts & Custom Hems',
        detail: 'Choose Wide-Leg Pintuck or Tapered fits, hemmed in Lagos to 28", 30", or 32".',
      },
    ],
  },
  vena: {
    slug: 'vena',
    line: 'Vena™',
    eyebrow: 'Campaign 02 · Call Duty & Utility',
    headline: 'Vena™',
    subcopy: 'Engineered for overnight shifts, theatre hours, and weight-balanced storage.',
    editorialParagraph:
      'Vena™ is built for the heaviest shifts on the rota. Collarless mandarin bands and raglan crews eliminate neck friction under surgical gowns, while bar-tacked six-pocket cargos and cuffed joggers carry phones, shears, and penlights without sagging.',
    heroPrimary: venaCampaignHero,
    heroPrimaryPos: 'object-[50%_20%]',
    lookbookLeft: modelOliveCargoNew,
    lookbookLeftPos: 'object-top',
    lookbookRight: modelVenaMandarinNew,
    lookbookRightPos: 'object-top',
    pillars: [
      {
        title: 'Collarless Call Necklines',
        detail: 'Mandarin band plackets and sculpted crews built for unrestricted movement.',
      },
      {
        title: 'Six-Pocket Load Balance',
        detail: 'Reinforced thigh cargo and hip pockets engineered to hold instruments cleanly.',
      },
      {
        title: 'Cuffed & Straight Hem Profiles',
        detail: 'Tapered joggers and flat-front cargos that sit neatly over clinical footwear.',
      },
    ],
  },
  mora: {
    slug: 'mora',
    line: 'Mora™',
    eyebrow: 'Campaign 03 · Structured Outerwear',
    headline: 'Mora™',
    subcopy: 'Coat-weight clinical outerwear cut to stand on its own.',
    editorialParagraph:
      'Mora™ reimagines the medical coat with true tailoring weight. Cut in dense, breathable matte twill with crisp notched lapels and deep slant pockets, every longline wardcoat and cropped round jacket holds its shoulder line from hour one to hour fourteen.',
    heroPrimary: moraCampaignHero,
    heroPrimaryPos: 'object-[50%_15%]',
    lookbookLeft: studioMoraFemale,
    lookbookLeftPos: 'object-top',
    lookbookRight: modelMoraMale,
    lookbookRightPos: 'object-top',
    pillars: [
      {
        title: 'Coat-Weight Matte Twill',
        detail: 'Substantial drape that resists creasing while staying breathable in Lagos heat.',
      },
      {
        title: 'Structured Notched Lapels',
        detail: 'Canvas-supported collars that stay crisp open or buttoned through rounds.',
      },
      {
        title: 'Quiet Name Embroidery',
        detail: 'Optional left-chest tonal or contrast embroidery finished in our Lagos studio.',
      },
    ],
  },
};

export function lineNameToSlug(line: LineName): LineSlug {
  if (line === 'Vena™') return 'vena';
  if (line === 'Mora™') return 'mora';
  return 'sana';
}

interface LineCampaignPageProps {
  slug: LineSlug;
  initialGender?: GenderFilter;
  savedIds: string[];
  onSelectLine: (slug: LineSlug) => void;
  onSelectGarment: (garment: Garment, color?: HouseColorName) => void;
  onToggleSave: (id: string) => void;
}

export function LineCampaignPage({
  slug,
  initialGender = 'women',
  savedIds,
  onSelectLine,
  onSelectGarment,
  onToggleSave,
}: LineCampaignPageProps) {
  const config = LINE_CAMPAIGNS[slug];
  const shouldReduceMotion = useReducedMotion();

  const [gender, setGender] = useState<GenderFilter>(initialGender);
  const [sortBy, setSortBy] = useState<SortOption>('featured');
  const [cardColors, setCardColors] = useState<Record<string, HouseColorName>>({});

  const lineGarments = useMemo(() => {
    const items = CATALOG.filter(
      (g) => g.line === config.line && g.gender === gender,
    );
    if (sortBy === 'price-asc') return [...items].sort((a, b) => a.priceNaira - b.priceNaira);
    if (sortBy === 'price-desc') return [...items].sort((a, b) => b.priceNaira - a.priceNaira);
    return items;
  }, [config.line, gender, sortBy]);

  const otherCampaigns = (['sana', 'vena', 'mora'] as LineSlug[])
    .filter((s) => s !== slug)
    .map((s) => LINE_CAMPAIGNS[s]);

  const scrollToCatalog = () => {
    document.getElementById('campaign-catalogue')?.scrollIntoView({
      behavior: shouldReduceMotion ? 'auto' : 'smooth',
    });
  };

  return (
    <div
      className="min-h-screen bg-[#FFFFFF] text-[#141923]"
      style={{ fontFamily: SAANS, fontWeight: 500 }}
    >
      {/* 1. Unified 35mm Film Campaign Hero (Clean Editorial Typography, Zero Glass Box) */}
      <section className="relative h-[86svh] min-h-[580px] w-full overflow-hidden bg-[#141923]">
        <img
          src={config.heroPrimary}
          alt={`${config.line} campaign`}
          className={`h-full w-full object-cover ${config.heroPrimaryPos}`}
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 h-[55%]"
          style={{
            background:
              'linear-gradient(to top, rgba(18,18,18,0.62) 0%, rgba(18,18,18,0.22) 55%, rgba(18,18,18,0) 100%)',
          }}
        />
        <motion.div
          initial={shouldReduceMotion ? false : { opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: EDITORIAL_EASE }}
          className="absolute inset-x-0 bottom-14 flex flex-col items-center px-5 text-center text-[#FFFFFF]"
        >
          <span className="text-[12px] text-white/80">{config.eyebrow}</span>
          <h1
            className="mt-2 text-[36px] sm:text-[52px] leading-[1.06] tracking-[-0.025em]"
            style={{
              fontFamily: SOHNE_BREIT,
              fontWeight: 400,
              textShadow: '0 2px 24px rgba(18,18,18,0.24)',
            }}
          >
            {config.headline}
          </h1>
          <p className="mt-3 max-w-[460px] text-[13.5px] leading-[1.6] text-white/90">
            {config.subcopy}
          </p>
          <button
            type="button"
            onClick={scrollToCatalog}
            className="mt-6 inline-flex h-[38px] items-center justify-center rounded-full bg-[#FFFFFF] px-6 text-[12.5px] text-[#141923] transition-colors hover:bg-[#0F1D3D] hover:text-[#FFFFFF] cursor-pointer"
          >
            Shop {config.line}
          </button>
        </motion.div>
      </section>

      {/* 2. Campaign Story & Tailoring Pillars */}
      <section className="mx-auto max-w-[1520px] px-5 py-20 sm:px-8 sm:py-24">
        <div className="mx-auto max-w-[720px] text-center">
          <div className="text-[12px] text-[#5F6672]">{config.eyebrow}</div>
          <p
            className="mt-3 text-[20px] sm:text-[26px] leading-[1.35] tracking-[-0.02em] text-[#141923]"
            style={{ fontFamily: SOHNE_BREIT, fontWeight: 400 }}
          >
            {config.editorialParagraph}
          </p>
        </div>

        <div className="mt-14 grid grid-cols-1 gap-4 md:grid-cols-3">
          {config.pillars.map((pillar) => (
            <div key={pillar.title} className="bg-[#F5F6F8] p-7">
              <h2 className="text-[14px] text-[#141923]">{pillar.title}</h2>
              <p className="mt-2 text-[12.5px] leading-[1.68] text-[#5F6672]">{pillar.detail}</p>
            </div>
          ))}
        </div>

        {/* 3. Clean Seamless Studio Lookbook Spread */}
        <div className="mt-6 grid grid-cols-1 gap-2 sm:grid-cols-2">
          <div className="aspect-[3/4] overflow-hidden bg-[#EAECEF]">
            <img
              src={config.lookbookLeft}
              alt={`${config.line} studio look left`}
              loading="lazy"
              className={`h-full w-full object-cover ${config.lookbookLeftPos}`}
            />
          </div>
          <div className="aspect-[3/4] overflow-hidden bg-[#EAECEF]">
            <img
              src={config.lookbookRight}
              alt={`${config.line} studio look right`}
              loading="lazy"
              className={`h-full w-full object-cover ${config.lookbookRightPos}`}
            />
          </div>
        </div>
      </section>

      {/* 4. Shoppable Campaign Catalogue */}
      <section
        id="campaign-catalogue"
        aria-label={`Shop ${config.line}`}
        className="mx-auto max-w-[1520px] px-5 pb-24 sm:px-8 sm:pb-28"
      >
        <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <h2
              className="text-[24px] sm:text-[30px] leading-[1.15] tracking-[-0.02em] text-[#141923]"
              style={{ fontFamily: SOHNE_BREIT, fontWeight: 400 }}
            >
              {gender === 'women' ? `Women's ${config.line}` : `Men's ${config.line}`}
            </h2>
            <p className="mt-1 text-[12.5px] tabular-nums text-[#5F6672]">
              {lineGarments.length} {lineGarments.length === 1 ? 'piece' : 'pieces'}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            {/* Strictly Women | Men */}
            <div
              role="tablist"
              aria-label="Filter campaign by gender"
              className="inline-flex items-center gap-1 rounded-full bg-[#F5F6F8] p-1"
            >
              {(
                [
                  ['women', 'Women'],
                  ['men', 'Men'],
                ] as [GenderFilter, string][]
              ).map(([id, label]) => (
                <button
                  key={id}
                  type="button"
                  role="tab"
                  aria-selected={gender === id}
                  onClick={() => setGender(id)}
                  className={`inline-flex h-[32px] items-center rounded-full px-5 text-[12.5px] transition-colors cursor-pointer ${
                    gender === id
                      ? 'bg-[#0F1D3D] text-[#FFFFFF]'
                      : 'text-[#141923] hover:bg-[#EAECEF]'
                  }`}
                >
                  {label}
                </button>
              ))}
            </div>

            {/* Sort */}
            <MabelSortMenu
              value={sortBy}
              onChange={setSortBy}
              ariaLabel="Sort campaign pieces"
            />
          </div>
        </div>

        {/* Product Grid */}
        <div className="grid grid-cols-2 gap-x-2 gap-y-6 sm:gap-x-2.5 lg:grid-cols-4">
          {lineGarments.map((garment) => {
            const isSaved = savedIds.includes(garment.id);
            const activeColorName = cardColors[garment.id] ?? garment.colorName;
            const activeVariant =
              garment.availableColors.find((c) => c.name === activeColorName) ??
              garment.availableColors[0];
            const primaryImage = activeVariant?.modelImage ?? garment.modelImage;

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
                    aria-label={isSaved ? `Remove ${garment.title} from saved` : `Save ${garment.title}`}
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
                    />
                  </button>

                  <button
                    type="button"
                    onClick={() => onSelectGarment(garment, activeColorName)}
                    className="block h-full w-full cursor-pointer"
                  >
                    <img
                      src={primaryImage}
                      alt={`${garment.title} in ${activeColorName}`}
                      loading="lazy"
                      className="h-full w-full object-cover object-top transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.03]"
                    />
                  </button>

                  <div
                    className="absolute inset-x-0 bottom-0 z-10 px-3.5 py-3"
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
                        className="truncate text-left text-[12.5px] text-[#141923] hover:opacity-65 cursor-pointer"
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
                      <div className="flex items-center gap-1.5 opacity-100 sm:opacity-0 sm:transition-opacity sm:duration-200 sm:group-hover:opacity-100">
                        {garment.availableColors.slice(0, 4).map((variant) => (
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
                            className={`h-3.5 w-3.5 rounded-full transition-transform cursor-pointer ${
                              variant.name === activeColorName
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
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              </article>
            );
          })}
        </div>

        {/* 5. Explore Other House Campaigns */}
        <div className="mt-24">
          <h3
            className="text-[20px] tracking-[-0.02em] text-[#141923]"
            style={{ fontFamily: SOHNE_BREIT, fontWeight: 400 }}
          >
            Explore Other Lines
          </h3>
          <div className="mt-6 grid grid-cols-1 gap-4 md:grid-cols-2">
            {otherCampaigns.map((other) => (
              <button
                key={other.slug}
                type="button"
                onClick={() => onSelectLine(other.slug)}
                className="group grid grid-cols-12 items-center bg-[#F5F6F8] text-left transition-colors hover:bg-[#EAECEF] cursor-pointer"
              >
                <div className="col-span-5 aspect-[4/3] overflow-hidden bg-[#EAECEF]">
                  <img
                    src={other.slug === 'sana' ? modelSanaTopNew : other.heroPrimary}
                    alt={other.line}
                    loading="lazy"
                    className="h-full w-full object-cover object-top transition-transform duration-700 group-hover:scale-[1.03]"
                  />
                </div>
                <div className="col-span-7 p-6">
                  <div className="text-[11.5px] text-[#5F6672]">{other.eyebrow}</div>
                  <div
                    className="mt-1 text-[24px] tracking-[-0.02em] text-[#141923]"
                    style={{ fontFamily: SOHNE_BREIT, fontWeight: 400 }}
                  >
                    {other.line}
                  </div>
                  <p className="mt-1.5 text-[12px] leading-[1.55] text-[#5F6672]">
                    {other.subcopy}
                  </p>
                </div>
              </button>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}

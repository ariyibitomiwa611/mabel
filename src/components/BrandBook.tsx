import { useEffect, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { ArrowLeft, ArrowRight, Menu, Printer, X } from 'lucide-react';
import { EDITORIAL_EASE, SAANS, SOHNE_BREIT } from './MabelChrome';
import {
  BRAND_CHAPTERS,
  BrandWordmark,
  ChapterSection,
  CircleEclipseMark,
  ImageWithSkeleton,
  LockedFaviconBadge,
  MIDNIGHT_SCALE,
  NEUTRAL_SCALE,
  OLIVE_SCALE,
  OXBLOOD_SCALE,
  TYPE_SCALE,
  WARM_STONE_SCALE,
} from './brandbook/BrandBookPrimitives';
import { BrandBookMockups } from './brandbook/BrandBookMockups';

import heroFilmTest from '../assets/nb3/adanola/hero-film-test.jpg';
import brandBookCover from '../assets/nb3/mockups/brand-book-cover.jpg';
import mockupLogoClearspace from '../assets/nb3/mockups/mockup-logo-clearspace.png';

interface BrandBookProps {
  onBackHome: () => void;
}

export function BrandBook({ onBackHome }: BrandBookProps) {
  const [activeChapter, setActiveChapter] = useState<string>('overview');
  const [mobileNavOpen, setMobileNavOpen] = useState(false);
  const [testerText, setTesterText] = useState('Made for the hours you give.');
  const [testerFont, setTesterFont] = useState<'sohne400' | 'sohne500' | 'saans500'>('sohne400');
  const [testerSize, setTesterSize] = useState(32);
  const [glassTier, setGlassTier] = useState<'nav' | 'bar' | 'card' | 'pill'>('card');

  const shouldReduceMotion = useReducedMotion();

  const currentIdx = Math.max(
    0,
    BRAND_CHAPTERS.findIndex((ch) => ch.id === activeChapter),
  );
  const prevChapter = currentIdx > 0 ? BRAND_CHAPTERS[currentIdx - 1] : null;
  const nextChapter =
    currentIdx < BRAND_CHAPTERS.length - 1 ? BRAND_CHAPTERS[currentIdx + 1] : null;
  const pageProgress = (currentIdx + 1) / BRAND_CHAPTERS.length;

  const goToPage = (id: string) => {
    setMobileNavOpen(false);
    setActiveChapter(id);
    window.scrollTo({ top: 0, behavior: shouldReduceMotion ? 'auto' : 'smooth' });
  };

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement | null;
      if (target && (target.tagName === 'INPUT' || target.tagName === 'TEXTAREA' || target.isContentEditable)) {
        return;
      }
      if (e.key === 'ArrowRight' && nextChapter) {
        goToPage(nextChapter.id);
      } else if (e.key === 'ArrowLeft' && prevChapter) {
        goToPage(prevChapter.id);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [prevChapter, nextChapter, shouldReduceMotion]);

  useEffect(() => {
    if (!mobileNavOpen) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMobileNavOpen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener('keydown', onKey);
    };
  }, [mobileNavOpen]);

  const glassConfigs = {
    nav: {
      label: 'Navbar · 60%',
      bg: 'rgba(255, 255, 255, 0.60)',
      blur: 'blur(20px) saturate(1.15)',
      text: '#141923',
      note: 'Constant opacity across all scroll states over hero & white canvas.',
    },
    bar: {
      label: 'Product Bar · 70%',
      bg: 'rgba(255, 255, 255, 0.70)',
      blur: 'blur(18px) saturate(1.15)',
      text: '#141923',
      note: 'Flush bottom 0px caption bar on studio cards; rises to 85% on hover.',
    },
    card: {
      label: 'Overlay Card · 78%',
      bg: 'rgba(255, 255, 255, 0.78)',
      blur: 'blur(24px) saturate(1.15)',
      text: '#141923',
      note: 'Floating left navigation card and centered 50/50 line diptych plate.',
    },
    pill: {
      label: 'Hero Pill · 22%',
      bg: 'rgba(255, 255, 255, 0.22)',
      blur: 'blur(16px) saturate(1.15)',
      text: '#FFFFFF',
      note: 'Secondary hero button over dark photography with soft 22% hairline.',
    },
  } as const;

  const activeGlass = glassConfigs[glassTier];

  return (
    <div
      className="min-h-screen bg-[#FFFFFF] text-[#141923] antialiased"
      style={{ fontFamily: SAANS, fontWeight: 500 }}
    >
      {/* Top Page Progress Indicator */}
      <motion.div
        aria-hidden="true"
        animate={{ scaleX: pageProgress }}
        transition={{ duration: shouldReduceMotion ? 0 : 0.35, ease: EDITORIAL_EASE }}
        className="fixed top-0 left-0 right-0 z-50 h-[2px] origin-left bg-[#0F1D3D] print:hidden"
      />

      {/* Mobile Floating Header */}
      <div className="fixed top-3 left-3 right-3 z-40 lg:hidden print:hidden">
        <div
          className="flex h-[50px] items-center justify-between rounded-[10px] px-4 shadow-[0_6px_28px_rgba(15,29,61,0.06)]"
          style={{
            backgroundColor: 'rgba(255, 255, 255, 0.72)',
            backdropFilter: 'blur(20px) saturate(1.15)',
            WebkitBackdropFilter: 'blur(20px) saturate(1.15)',
          }}
        >
          <button
            type="button"
            onClick={() => setMobileNavOpen(true)}
            aria-label="Open brand book chapters"
            className="inline-flex items-center gap-2 text-[12.5px] text-[#141923] cursor-pointer"
          >
            <Menu className="h-4 w-4" strokeWidth={1.6} />
            <span>Chapters</span>
          </button>

          <BrandWordmark markHeight={15} fontSize={16.5} gap={5} />

          <button
            type="button"
            onClick={onBackHome}
            className="text-[12px] text-[#5F6672] hover:text-[#141923] cursor-pointer"
          >
            Storefront
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileNavOpen && (
          <>
            <motion.div
              key="bb-backdrop"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setMobileNavOpen(false)}
              className="fixed inset-0 z-50 bg-[#0F1D3D]/25 lg:hidden"
            />
            <motion.aside
              key="bb-drawer"
              initial={shouldReduceMotion ? false : { x: '-100%' }}
              animate={{ x: 0 }}
              exit={{ x: '-100%' }}
              transition={{ duration: 0.28, ease: EDITORIAL_EASE }}
              aria-label="Brand Book Navigation"
              className="fixed top-0 bottom-0 left-0 z-50 flex w-[280px] flex-col justify-between bg-[#F5F6F8] p-6 lg:hidden"
            >
              <div>
                <div className="flex items-center justify-between">
                  <BrandWordmark markHeight={16} fontSize={17.5} gap={6} />
                  <button
                    type="button"
                    onClick={() => setMobileNavOpen(false)}
                    aria-label="Close chapters"
                    className="flex h-8 w-8 items-center justify-center rounded-full bg-[#FFFFFF] text-[#141923] cursor-pointer"
                  >
                    <X className="h-4 w-4" strokeWidth={1.6} />
                  </button>
                </div>
                <div className="mt-2 text-[11.5px] text-[#5F6672]">Brand Book · v1.0</div>

                <nav className="mt-8 flex flex-col gap-1" aria-label="Chapters">
                  {BRAND_CHAPTERS.map((ch, idx) => {
                    const isActive = activeChapter === ch.id;
                    return (
                      <button
                        key={ch.id}
                        type="button"
                        onClick={() => goToPage(ch.id)}
                        className={`flex items-center gap-3 rounded-full px-3.5 py-2 text-left text-[13px] transition-colors cursor-pointer ${
                          isActive
                            ? 'bg-[#0F1D3D] text-[#FFFFFF]'
                            : 'text-[#141923] hover:bg-[#EAECEF]'
                        }`}
                      >
                        <span className="text-[11px] tabular-nums opacity-60">
                          {String(idx + 1).padStart(2, '0')}
                        </span>
                        <span>{ch.label}</span>
                      </button>
                    );
                  })}
                </nav>
              </div>

              <button
                type="button"
                onClick={onBackHome}
                className="inline-flex h-[38px] items-center justify-center gap-2 rounded-full bg-[#FFFFFF] px-4 text-[12.5px] text-[#141923] cursor-pointer"
              >
                <ArrowLeft className="h-3.5 w-3.5" strokeWidth={1.6} />
                <span>Return to Storefront</span>
              </button>
            </motion.aside>
          </>
        )}
      </AnimatePresence>

      {/* Main Split Shell: Sticky Left Sidebar + Content */}
      <div className="mx-auto flex max-w-[1560px]">
        {/* Desktop Interactive Sidebar */}
        <aside
          aria-label="Brand Book Chapters"
          className="hidden lg:sticky lg:top-0 lg:flex lg:h-screen lg:w-[264px] lg:shrink-0 lg:flex-col lg:justify-between bg-[#F5F6F8] px-6 py-8 print:hidden"
        >
          <div>
            <button
              type="button"
              onClick={onBackHome}
              className="inline-flex items-center gap-2 text-[12px] text-[#5F6672] transition-colors hover:text-[#141923] cursor-pointer"
            >
              <ArrowLeft className="h-3.5 w-3.5" strokeWidth={1.6} />
              <span>Storefront</span>
            </button>

            <div className="mt-7">
              <BrandWordmark markHeight={17} fontSize={18.5} gap={6} />
              <div className="mt-1.5 text-[11.5px] text-[#5F6672]">
                Brand Guidelines · Edition 01
              </div>
            </div>

            <nav className="mt-9 flex flex-col gap-1" aria-label="Brand Book Sections">
              {BRAND_CHAPTERS.map((ch, idx) => {
                const isActive = activeChapter === ch.id;
                return (
                  <button
                    key={ch.id}
                    type="button"
                    onClick={() => goToPage(ch.id)}
                    aria-current={isActive ? 'location' : undefined}
                    className={`relative flex items-center gap-3 rounded-full px-3.5 py-2 text-left text-[13px] transition-colors cursor-pointer ${
                      isActive ? 'text-[#FFFFFF]' : 'text-[#5F6672] hover:text-[#141923]'
                    }`}
                  >
                    {isActive && (
                      <motion.span
                        layoutId="brandbook-active-pill"
                        transition={{ duration: 0.25, ease: EDITORIAL_EASE }}
                        className="absolute inset-0 rounded-full bg-[#0F1D3D]"
                      />
                    )}
                    <span className="relative z-10 text-[11px] tabular-nums opacity-65">
                      {String(idx + 1).padStart(2, '0')}
                    </span>
                    <span className="relative z-10">{ch.shortLabel}</span>
                  </button>
                );
              })}
            </nav>
          </div>

          <div className="space-y-2.5">
            <button
              type="button"
              onClick={() => window.print()}
              className="inline-flex h-[36px] w-full items-center justify-center gap-2 rounded-full bg-[#FFFFFF] px-4 text-[12px] text-[#141923] transition-colors hover:bg-[#EAECEF] cursor-pointer"
            >
              <Printer className="h-3.5 w-3.5" strokeWidth={1.6} />
              <span>Print / Save PDF</span>
            </button>
            <div className="text-center text-[11px] tabular-nums text-[#5F6672]">
              Page {String(currentIdx + 1).padStart(2, '0')} / {String(BRAND_CHAPTERS.length).padStart(2, '0')} · Made in Nigeria
            </div>
          </div>
        </aside>

        {/* Paginated Editorial Monograph Viewport */}
        <main className="min-w-0 flex-1 px-5 pt-20 pb-24 sm:px-10 lg:px-16 lg:pt-10">
          <div className="mx-auto flex min-h-[calc(100vh-7rem)] max-w-[1060px] flex-col justify-between">
            <div>
              {/* Quiet Page Folio Header */}
              <div className="mb-8 flex items-center justify-between text-[11.5px] text-[#5F6672] print:hidden">
                <span>
                  Page {String(currentIdx + 1).padStart(2, '0')} of{' '}
                  {String(BRAND_CHAPTERS.length).padStart(2, '0')} · {BRAND_CHAPTERS[currentIdx]?.label}
                </span>
                <span className="hidden sm:inline">Use ← / → keys to turn pages</span>
              </div>

              <AnimatePresence mode="wait">
                <motion.div
                  key={activeChapter}
                  initial={shouldReduceMotion ? false : { opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={shouldReduceMotion ? undefined : { opacity: 0, y: -8 }}
                  transition={{ duration: 0.28, ease: EDITORIAL_EASE }}
                >
                  {/* 01 · OVERVIEW */}
                  {activeChapter === 'overview' && (
                  <section id="overview" aria-labelledby="overview-heading" className="pb-6">
              {/* Printed Monograph Hero Cover */}
              <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#ECE9E4]">
                <h1 id="overview-heading" className="sr-only">
                  Mabel Brand Identity and Presentation — Made for the hours you give.
                </h1>
                <ImageWithSkeleton
                  src={brandBookCover}
                  alt="Mabel 2026 Brand Identity and Presentation — offset-printed editorial monograph cover"
                  containerClassName="h-full w-full"
                  className="object-cover object-center"
                />
              </div>

              {/* What Mabel Is — Restrained Overview */}
              <div className="mt-9 grid grid-cols-1 gap-6 lg:grid-cols-12">
                <div className="lg:col-span-5">
                  <h2
                    className="text-[22px] sm:text-[26px] leading-[1.2] tracking-[-0.02em] text-[#141923]"
                    style={{ fontFamily: SOHNE_BREIT, fontWeight: 400 }}
                  >
                    Tailored clinical wear built for calm endurance.
                  </h2>
                </div>
                <p className="text-[13px] leading-[1.7] text-[#5F6672] lg:col-span-7">
                  Small-batch scrubs, trousers, and structured wardcoats cut from breathable matte
                  stretch twill — quiet proportion, honest photography, and zero clinical clichés.
                </p>
              </div>

              {/* Three Signature Lines */}
              <div className="mt-8 grid grid-cols-1 gap-3.5 sm:grid-cols-3">
                {[
                  {
                    name: 'Sana™',
                    role: 'Everyday Minimalism',
                    desc: 'Mitered V-necks, cross-fronts, and wide-leg pintuck trousers.',
                  },
                  {
                    name: 'Vena™',
                    role: 'Call Duty & Utility',
                    desc: 'Mandarin bands, cuffed joggers, and six-pocket cargos.',
                  },
                  {
                    name: 'Mora™',
                    role: 'Structured Outerwear',
                    desc: 'Coat-weight longline wardcoats and cropped jackets.',
                  },
                ].map((line) => (
                  <div key={line.name} className="bg-[#F5F6F8] p-5">
                    <div
                      className="text-[19px] tracking-[-0.02em] text-[#141923]"
                      style={{ fontFamily: SOHNE_BREIT, fontWeight: 400 }}
                    >
                      {line.name}
                    </div>
                    <div className="mt-0.5 text-[11px] text-[#0F1D3D]">{line.role}</div>
                    <p className="mt-2.5 text-[12px] leading-[1.55] text-[#5F6672]">{line.desc}</p>
                  </div>
                ))}
              </div>
            </section>
                  )}

            {/* 02 · CIRCLE & ECLIPSE IDENTITY */}
                  {activeChapter === 'logo-origin' && (
            <ChapterSection
              id="logo-origin"
              eyebrow="02 · Identity"
              title="Circle & Eclipse"
              intro="A circle (day) nestled into an eclipse (night) — round-the-clock comfort and effortless fit."
            >
              {/* Architectural Clearspace & Construction Spec Plate */}
              <div className="mb-5 bg-[#141923]">
                <ImageWithSkeleton
                  src={mockupLogoClearspace}
                  alt="Mabel Circle and Eclipse lockup architectural clearspace and construction grid over tailored Mora wardcoat"
                  containerClassName="aspect-[2/1] w-full"
                  className="object-cover"
                />
              </div>

              <div className="grid grid-cols-1 gap-4 lg:grid-cols-12">
                <div className="flex flex-col items-center justify-center bg-[#F5F6F8] px-8 py-16 lg:col-span-8">
                  <BrandWordmark
                    markHeight={48}
                    fontSize={58}
                    gap={16}
                    className="text-[#141923]"
                  />
                  <span className="mt-6 text-[12px] text-[#5F6672]">
                    Primary Lockup · Circle &amp; Eclipse (v1c) + Söhne Breit 500 · Lowercase
                  </span>
                </div>

                <div className="flex flex-col items-center justify-center bg-[#0F1D3D] px-8 py-16 text-[#FFFFFF] lg:col-span-4">
                  <CircleEclipseMark height={64} className="text-[#FFFFFF]" />
                  <span className="mt-6 text-[12px] text-white/60">
                    Standalone Symbol · Favicon &amp; Seam Tab
                  </span>
                </div>
              </div>

              <div className="mt-5 grid grid-cols-2 gap-4 bg-[#F5F6F8] p-6 text-[12.5px] sm:grid-cols-4">
                <div>
                  <div className="text-[#5F6672]">Symbol Geometry</div>
                  <div className="mt-1 tabular-nums text-[#141923]">Circle r8.6 · Crescent R9.39/11.2</div>
                </div>
                <div>
                  <div className="text-[#5F6672]">Wordmark</div>
                  <div className="mt-1 text-[#141923]">Söhne Breit 500 · lowercase</div>
                </div>
                <div>
                  <div className="text-[#5F6672]">Clearspace</div>
                  <div className="mt-1 tabular-nums text-[#141923]">Min 1.0 × mark height</div>
                </div>
                <div>
                  <div className="text-[#5F6672]">Minimum Size</div>
                  <div className="mt-1 tabular-nums text-[#141923]">16px mark · 64px lockup</div>
                </div>
              </div>
            </ChapterSection>
                  )}

            {/* 03 · LOGO CORRECT USE & MISUSE */}
                  {activeChapter === 'logo-usage' && (
            <ChapterSection
              id="logo-usage"
              eyebrow="03 · Governance"
              title="Usage & Misuse"
              intro="Preserve exact proportions, clearspace, and contrast across every surface."
            >
              {/* Approved Lockup Contexts */}
              <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
                <div className="flex flex-col items-center justify-center bg-[#F5F6F8] px-6 py-14">
                  <BrandWordmark markHeight={24} fontSize={30} gap={9} className="text-[#141923]" />
                  <span className="mt-6 text-[11.5px] text-[#5F6672]">
                    Primary Ink #141923 on Light
                  </span>
                </div>

                <div className="flex flex-col items-center justify-center bg-[#0F1D3D] px-6 py-14">
                  <BrandWordmark
                    markHeight={24}
                    fontSize={30}
                    gap={9}
                    inverted
                    className="text-[#FFFFFF]"
                  />
                  <span className="mt-6 text-[11.5px] text-white/60">
                    Reversed #FFFFFF on Dark
                  </span>
                </div>

                <div className="flex flex-col items-center justify-center bg-[#F5F6F8] px-6 py-10">
                  <div className="flex items-end gap-4">
                    <LockedFaviconBadge size={64} />
                    <LockedFaviconBadge size={32} />
                    <LockedFaviconBadge size={16} />
                  </div>
                  <span className="mt-6 text-[11.5px] text-[#5F6672]">
                    Favicon Suite · Circle &amp; Eclipse on #0F1D3D
                  </span>
                </div>
              </div>

              {/* Incorrect Use Grid */}
              <div className="mt-8">
                <div className="mb-4 text-[12.5px] text-[#4A181D]">
                  Prohibited Misuse — Never Apply
                </div>
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
                  {/* 1. Stretching */}
                  <div className="bg-[#F5F6F8] p-6">
                    <div className="flex h-[96px] items-center justify-center bg-[#FFFFFF]">
                      <div className="scale-x-[1.45] scale-y-[0.75]">
                        <BrandWordmark markHeight={20} fontSize={24} gap={7} />
                      </div>
                    </div>
                    <div className="mt-3.5 flex items-center gap-1.5 text-[12px] text-[#4A181D]">
                      <X className="h-3.5 w-3.5" strokeWidth={2} />
                      <span>Do not stretch or distort ratio</span>
                    </div>
                  </div>

                  {/* 2. Disproportionate Mark */}
                  <div className="bg-[#F5F6F8] p-6">
                    <div className="flex h-[96px] items-center justify-center bg-[#FFFFFF]">
                      <BrandWordmark markHeight={34} fontSize={18} gap={14} />
                    </div>
                    <div className="mt-3.5 flex items-center gap-1.5 text-[12px] text-[#4A181D]">
                      <X className="h-3.5 w-3.5" strokeWidth={2} />
                      <span>Do not alter mark-to-wordmark scale</span>
                    </div>
                  </div>

                  {/* 3. Drop Shadows & Glows */}
                  <div className="bg-[#F5F6F8] p-6">
                    <div className="flex h-[96px] items-center justify-center bg-[#FFFFFF]">
                      <div className="drop-shadow-[0_6px_8px_rgba(15,29,61,0.55)]">
                        <BrandWordmark markHeight={20} fontSize={24} gap={7} />
                      </div>
                    </div>
                    <div className="mt-3.5 flex items-center gap-1.5 text-[12px] text-[#4A181D]">
                      <X className="h-3.5 w-3.5" strokeWidth={2} />
                      <span>Do not add drop shadows or glows</span>
                    </div>
                  </div>

                  {/* 4. Italic / Slanted */}
                  <div className="bg-[#F5F6F8] p-6">
                    <div className="flex h-[96px] items-center justify-center bg-[#FFFFFF]">
                      <div className="-skew-x-12">
                        <BrandWordmark markHeight={20} fontSize={24} gap={7} />
                      </div>
                    </div>
                    <div className="mt-3.5 flex items-center gap-1.5 text-[12px] text-[#4A181D]">
                      <X className="h-3.5 w-3.5" strokeWidth={2} />
                      <span>Never italicize or slant the lockup</span>
                    </div>
                  </div>

                  {/* 5. Wrong Casing */}
                  <div className="bg-[#F5F6F8] p-6">
                    <div className="flex h-[96px] items-center justify-center bg-[#FFFFFF]">
                      <span className="inline-flex items-center gap-2 text-[#141923]">
                        <CircleEclipseMark height={20} />
                        <span
                          className="text-[24px] tracking-[-0.025em]"
                          style={{ fontFamily: SOHNE_BREIT, fontWeight: 500 }}
                        >
                          MABEL
                        </span>
                      </span>
                    </div>
                    <div className="mt-3.5 flex items-center gap-1.5 text-[12px] text-[#4A181D]">
                      <X className="h-3.5 w-3.5" strokeWidth={2} />
                      <span>Always set wordmark in lowercase</span>
                    </div>
                  </div>

                  {/* 6. Low Contrast */}
                  <div className="bg-[#F5F6F8] p-6">
                    <div className="flex h-[96px] items-center justify-center bg-[#4A181D]">
                      <BrandWordmark
                        markHeight={20}
                        fontSize={24}
                        gap={7}
                        className="text-[#141923]"
                      />
                    </div>
                    <div className="mt-3.5 flex items-center gap-1.5 text-[12px] text-[#4A181D]">
                      <X className="h-3.5 w-3.5" strokeWidth={2} />
                      <span>Never place dark ink on dark fabric</span>
                    </div>
                  </div>
                </div>
              </div>
            </ChapterSection>
                  )}

            {/* 04 · TYPOGRAPHY & TYPE SCALE */}
                  {activeChapter === 'typography' && (
            <ChapterSection
              id="typography"
              eyebrow="04 · Typography"
              title="Söhne Breit & Saans"
              intro="Söhne Breit for display and wordmark; Saans for body copy and navigation."
            >
              {/* Two Foundry Cards */}
              <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                <div className="bg-[#F5F6F8] p-7">
                  <div className="text-[12px] text-[#5F6672]">Display & Wordmark</div>
                  <div
                    className="mt-3 text-[44px] leading-none tracking-[-0.025em] text-[#141923]"
                    style={{ fontFamily: SOHNE_BREIT, fontWeight: 400 }}
                  >
                    Söhne Breit
                  </div>
                  <div className="mt-4 text-[12.5px] leading-[1.7] text-[#5F6672]">
                    400 Buch for editorial display headings (-0.02em). 500 Kräftig reserved
                    exclusively for the lowercase wordmark (-0.025em).
                  </div>
                </div>

                <div className="bg-[#F5F6F8] p-7">
                  <div className="text-[12px] text-[#5F6672]">Body, UI & Navigation</div>
                  <div
                    className="mt-3 text-[44px] leading-none tracking-[-0.02em] text-[#141923]"
                    style={{ fontFamily: SAANS, fontWeight: 500 }}
                  >
                    Saans
                  </div>
                  <div className="mt-4 text-[12.5px] leading-[1.7] text-[#5F6672]">
                    500 Medium across body copy, menu overlays, buttons, and tabular pricing. No
                    all-caps mono labels, no random size jumps inside menus.
                  </div>
                </div>
              </div>

              {/* Interactive Live Type Tester */}
              <div className="mt-5 bg-[#F5F6F8] p-7">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div className="flex flex-wrap items-center gap-1.5">
                    {(
                      [
                        ['sohne400', 'Söhne Breit 400'],
                        ['sohne500', 'Söhne Breit 500'],
                        ['saans500', 'Saans 500'],
                      ] as const
                    ).map(([id, label]) => (
                      <button
                        key={id}
                        type="button"
                        onClick={() => setTesterFont(id)}
                        className={`h-[32px] rounded-full px-3.5 text-[12px] transition-colors cursor-pointer ${
                          testerFont === id
                            ? 'bg-[#0F1D3D] text-[#FFFFFF]'
                            : 'bg-[#FFFFFF] text-[#141923] hover:bg-[#EAECEF]'
                        }`}
                      >
                        {label}
                      </button>
                    ))}
                  </div>

                  <label className="inline-flex items-center gap-2.5 text-[12px] text-[#5F6672]">
                    <span className="tabular-nums">{testerSize}px</span>
                    <input
                      type="range"
                      min={13}
                      max={48}
                      value={testerSize}
                      onChange={(e) => setTesterSize(Number(e.target.value))}
                      className="w-28 accent-[#0F1D3D] cursor-pointer"
                    />
                  </label>
                </div>

                <input
                  type="text"
                  aria-label="Live typography specimen input"
                  value={testerText}
                  onChange={(e) => setTesterText(e.target.value)}
                  className="mt-6 w-full bg-transparent text-[#141923] focus:outline-none"
                  style={{
                    fontFamily: testerFont === 'saans500' ? SAANS : SOHNE_BREIT,
                    fontWeight: testerFont === 'sohne400' ? 400 : 500,
                    fontSize: `${testerSize}px`,
                    lineHeight: 1.18,
                    letterSpacing: testerFont === 'saans500' ? '0em' : '-0.02em',
                  }}
                />
              </div>

              {/* Complete Type Scale */}
              <div className="mt-5 space-y-2.5">
                {TYPE_SCALE.map((row) => (
                  <div
                    key={row.role}
                    className="grid grid-cols-1 items-baseline gap-3 bg-[#F5F6F8] px-6 py-5 lg:grid-cols-12"
                  >
                    <div className="lg:col-span-3">
                      <div className="text-[13px] text-[#141923]">{row.role}</div>
                      <div className="mt-0.5 text-[11.5px] text-[#5F6672]">{row.font}</div>
                    </div>
                    <div className="flex items-center gap-4 text-[11.5px] tabular-nums text-[#5F6672] lg:col-span-3">
                      <span>{row.size}</span>
                      <span>LH {row.leading}</span>
                      <span>{row.tracking}</span>
                    </div>
                    <div
                      className="truncate text-[#141923] lg:col-span-6"
                      style={{
                        fontFamily: row.isDisplay ? SOHNE_BREIT : SAANS,
                        fontWeight: row.weight ?? (row.isDisplay ? 400 : 500),
                        fontSize: row.size,
                        lineHeight: row.leading,
                        letterSpacing: row.tracking,
                      }}
                    >
                      {row.sample}
                    </div>
                  </div>
                ))}
              </div>
            </ChapterSection>
                  )}

            {/* 05 · COLOUR & MIST GLASS */}
                  {activeChapter === 'colour' && (
            <ChapterSection
              id="colour"
              eyebrow="05 · Colour"
              title="Primitive Scales & Mist Glass"
              intro="Five primitive 50–900 scales ready for semantic mapping across any channel. Click any swatch to copy."
            >
              {/* Primitive Tonal Scales (50 – 900) */}
              <div className="space-y-4">
                {[
                  {
                    label: 'Midnight Clinical',
                    tokenPrefix: 'midnight',
                    scale: MIDNIGHT_SCALE,
                  },
                  {
                    label: 'House Oxblood',
                    tokenPrefix: 'oxblood',
                    scale: OXBLOOD_SCALE,
                  },
                  {
                    label: 'Deep Olive',
                    tokenPrefix: 'olive',
                    scale: OLIVE_SCALE,
                  },
                  {
                    label: 'Warm Stone',
                    tokenPrefix: 'stone',
                    scale: WARM_STONE_SCALE,
                  },
                  {
                    label: 'Clinical Neutral',
                    tokenPrefix: 'neutral',
                    scale: NEUTRAL_SCALE,
                  },
                ].map((group) => (
                  <div key={group.tokenPrefix}>
                    <div className="mb-1.5 flex items-baseline justify-between gap-2">
                      <span className="text-[12px] text-[#141923]">{group.label}</span>
                      <span className="text-[10.5px] tabular-nums text-[#5F6672]">
                        {group.tokenPrefix}-50 – 900
                      </span>
                    </div>
                    <div className="grid grid-cols-5 sm:grid-cols-10">
                      {group.scale.map((s) => (
                        <button
                          key={s.step}
                          type="button"
                          onClick={() => navigator.clipboard?.writeText(s.hex)}
                          title={`Copy ${group.tokenPrefix}-${s.step} (${s.hex})`}
                          className="group flex h-[64px] cursor-pointer flex-col justify-between p-2 text-left text-[10px] tabular-nums transition-transform hover:z-10 hover:scale-[1.03] focus-visible:z-10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0F1D3D]"
                          style={{
                            backgroundColor: s.hex,
                            color: s.dark ? '#FFFFFF' : '#141923',
                          }}
                        >
                          <span>{s.step}</span>
                          <span className="opacity-75 group-hover:opacity-100">{s.hex}</span>
                        </button>
                      ))}
                    </div>
                  </div>
                ))}
              </div>

              {/* Compact Optical Mist Glass Calibration */}
              <div className="mt-7 grid grid-cols-1 gap-5 bg-[#F5F6F8] p-5 lg:grid-cols-12">
                <div className="relative aspect-[16/9] overflow-hidden bg-[#141923] lg:col-span-7">
                  <ImageWithSkeleton
                    src={heroFilmTest}
                    alt="Optical Mist Glass surface calibration"
                    containerClassName="h-full w-full"
                    className="object-[50%_20%]"
                  />
                  <div className="absolute inset-0 flex items-center justify-center p-6">
                    <div
                      className="rounded-[12px] px-7 py-4 text-center transition-all duration-300"
                      style={{
                        backgroundColor: activeGlass.bg,
                        backdropFilter: activeGlass.blur,
                        WebkitBackdropFilter: activeGlass.blur,
                        color: activeGlass.text,
                        border:
                          glassTier === 'pill'
                            ? '1px solid rgba(255,255,255,0.22)'
                            : '1px solid rgba(255,255,255,0.5)',
                      }}
                    >
                      <div
                        className="text-[17px] tracking-[-0.02em]"
                        style={{ fontFamily: SOHNE_BREIT, fontWeight: 400 }}
                      >
                        {activeGlass.label}
                      </div>
                      <div className="mt-0.5 text-[11px] opacity-80">{activeGlass.blur}</div>
                    </div>
                  </div>
                </div>

                <div className="flex flex-col justify-between lg:col-span-5">
                  <div>
                    <div className="text-[11.5px] text-[#5F6672]">Mist Glass</div>
                    <p className="mt-2 text-[12.5px] leading-[1.6] text-[#5F6672]">
                      {activeGlass.note}
                    </p>
                  </div>

                  <div className="mt-4 flex flex-wrap gap-2">
                    {(Object.keys(glassConfigs) as (keyof typeof glassConfigs)[]).map((key) => (
                      <button
                        key={key}
                        type="button"
                        onClick={() => setGlassTier(key)}
                        className={`h-[32px] rounded-full px-3.5 text-[11.5px] transition-colors cursor-pointer ${
                          glassTier === key
                            ? 'bg-[#0F1D3D] text-[#FFFFFF]'
                            : 'bg-[#FFFFFF] text-[#141923] hover:bg-[#EAECEF]'
                        }`}
                      >
                        {glassConfigs[key].label}
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            </ChapterSection>
                  )}

            {/* 06 · FLAGSHIP & PACKAGING, 07 · TRIM & PRINT, 08 · SOCIAL, 09 · IMAGERY */}
                  {(activeChapter === 'mockups-env' ||
                    activeChapter === 'mockups-trim' ||
                    activeChapter === 'social' ||
                    activeChapter === 'imagery') && (
                    <BrandBookMockups activeSection={activeChapter} />
                  )}
                </motion.div>
              </AnimatePresence>
            </div>

            {/* Paginated Previous / Next Page Bar */}
            <nav
              aria-label="Brand Book Pagination"
              className="mt-14 flex flex-col items-stretch justify-between gap-3 bg-[#F5F6F8] p-5 sm:flex-row sm:items-center sm:px-7 print:hidden"
            >
              <div>
                {prevChapter ? (
                  <button
                    type="button"
                    onClick={() => goToPage(prevChapter.id)}
                    className="inline-flex h-[40px] items-center gap-2.5 rounded-full bg-[#FFFFFF] px-5 text-[12.5px] text-[#141923] transition-colors hover:bg-[#EAECEF] cursor-pointer"
                  >
                    <ArrowLeft className="h-3.5 w-3.5" strokeWidth={1.6} />
                    <span>
                      {String(currentIdx).padStart(2, '0')} · {prevChapter.shortLabel}
                    </span>
                  </button>
                ) : (
                  <span className="text-[12px] text-[#5F6672]">
                    Edition 01 · Made in Nigeria
                  </span>
                )}
              </div>

              <div className="flex items-center gap-1.5 self-center" aria-hidden="true">
                {BRAND_CHAPTERS.map((ch, idx) => (
                  <button
                    key={ch.id}
                    type="button"
                    onClick={() => goToPage(ch.id)}
                    aria-label={`Go to page ${idx + 1}: ${ch.label}`}
                    className={`h-1.5 rounded-full transition-all cursor-pointer ${
                      idx === currentIdx
                        ? 'w-6 bg-[#0F1D3D]'
                        : 'w-1.5 bg-[#141923]/20 hover:bg-[#141923]/45'
                    }`}
                  />
                ))}
              </div>

              <div className="flex justify-end">
                {nextChapter ? (
                  <button
                    type="button"
                    onClick={() => goToPage(nextChapter.id)}
                    className="inline-flex h-[40px] items-center gap-2.5 rounded-full bg-[#0F1D3D] px-5 text-[12.5px] text-[#FFFFFF] transition-colors hover:bg-[#192B54] cursor-pointer"
                  >
                    <span>
                      {String(currentIdx + 2).padStart(2, '0')} · {nextChapter.shortLabel}
                    </span>
                    <ArrowRight className="h-3.5 w-3.5" strokeWidth={1.6} />
                  </button>
                ) : (
                  <button
                    type="button"
                    onClick={onBackHome}
                    className="inline-flex h-[40px] items-center gap-2 rounded-full bg-[#0F1D3D] px-5 text-[12.5px] text-[#FFFFFF] transition-colors hover:bg-[#192B54] cursor-pointer"
                  >
                    <span>Open Storefront</span>
                    <ArrowRight className="h-3.5 w-3.5" strokeWidth={1.6} />
                  </button>
                )}
              </div>
            </nav>
          </div>
        </main>
      </div>
    </div>
  );
}

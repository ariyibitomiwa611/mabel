import { useState, type ReactNode } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { Check, Copy } from 'lucide-react';
import { EDITORIAL_EASE, SAANS, SOHNE_BREIT } from '../MabelChrome';

export interface BrandChapter {
  id: string;
  label: string;
  shortLabel: string;
}

export const BRAND_CHAPTERS: BrandChapter[] = [
  { id: 'overview', label: 'Overview', shortLabel: 'Overview' },
  { id: 'logo-origin', label: 'Identity & Clearspace', shortLabel: 'Identity' },
  { id: 'logo-usage', label: 'Usage & Misuse', shortLabel: 'Usage' },
  { id: 'typography', label: 'Typography', shortLabel: 'Typography' },
  { id: 'colour', label: 'Colour & Mist Glass', shortLabel: 'Colour' },
  { id: 'mockups-env', label: 'Flagship & Packaging', shortLabel: 'Packaging' },
  { id: 'mockups-trim', label: 'Trim & Print', shortLabel: 'Trim & Print' },
  { id: 'social', label: 'Social Media', shortLabel: 'Social' },
  { id: 'imagery', label: 'Imagery Direction', shortLabel: 'Imagery' },
];

export const UI_COLOR_TOKENS = [
  {
    name: 'Pure Canvas',
    role: 'Primary background',
    hex: '#FFFFFF',
    textOn: '#141923',
    contrast: '17.6:1 AAA',
    surfaceNote: 'Primary reading canvas & clean studio air',
  },
  {
    name: 'Studio Mist',
    role: 'Soft surface',
    hex: '#F5F6F8',
    textOn: '#141923',
    contrast: '16.2:1 AAA',
    surfaceNote: 'Tonal elevation replacing dividing borders',
  },
  {
    name: 'Cloud Slate',
    role: 'Hover & secondary surface',
    hex: '#EAECEF',
    textOn: '#141923',
    contrast: '14.8:1 AAA',
    surfaceNote: 'Interactive soft pill hover & card frames',
  },
  {
    name: 'Muted Ink',
    role: 'Secondary copy & metadata',
    hex: '#5F6672',
    textOn: '#FFFFFF',
    contrast: '5.8:1 AA',
    surfaceNote: 'Body paragraphs, captions, labels',
  },
  {
    name: 'Primary Ink',
    role: 'Headings & navigation',
    hex: '#141923',
    textOn: '#FFFFFF',
    contrast: '17.6:1 AAA',
    surfaceNote: 'Refined clinical off-black — never harsh #000',
  },
  {
    name: 'Midnight Clinical',
    role: 'Primary action & signature accent',
    hex: '#0F1D3D',
    textOn: '#FFFFFF',
    contrast: '16.5:1 AAA',
    surfaceNote: 'Primary pills, active states, favicon badge',
  },
];

export const MIDNIGHT_SCALE = [
  { step: '50', hex: '#F2F4F8', dark: false },
  { step: '100', hex: '#E1E6F0', dark: false },
  { step: '200', hex: '#C3CDE0', dark: false },
  { step: '300', hex: '#94A6C7', dark: false },
  { step: '400', hex: '#5E78A8', dark: true },
  { step: '500', hex: '#375285', dark: true },
  { step: '600', hex: '#243A66', dark: true },
  { step: '700', hex: '#192B54', dark: true },
  { step: '800', hex: '#0F1D3D', dark: true },
  { step: '900', hex: '#091126', dark: true },
];

export const OXBLOOD_SCALE = [
  { step: '50', hex: '#F8F1F2', dark: false },
  { step: '100', hex: '#EFE0E2', dark: false },
  { step: '200', hex: '#DDBDC1', dark: false },
  { step: '300', hex: '#C19096', dark: false },
  { step: '400', hex: '#9D5F67', dark: true },
  { step: '500', hex: '#7D3B43', dark: true },
  { step: '600', hex: '#63262D', dark: true },
  { step: '700', hex: '#4A181D', dark: true },
  { step: '800', hex: '#361115', dark: true },
  { step: '900', hex: '#21090C', dark: true },
];

export const OLIVE_SCALE = [
  { step: '50', hex: '#F4F5F1', dark: false },
  { step: '100', hex: '#E5E8DF', dark: false },
  { step: '200', hex: '#CBD0C0', dark: false },
  { step: '300', hex: '#A5AE94', dark: false },
  { step: '400', hex: '#7C8769', dark: true },
  { step: '500', hex: '#5B654A', dark: true },
  { step: '600', hex: '#434B35', dark: true },
  { step: '700', hex: '#2B3022', dark: true },
  { step: '800', hex: '#1F2318', dark: true },
  { step: '900', hex: '#13160E', dark: true },
];

export const WARM_STONE_SCALE = [
  { step: '50', hex: '#FAF9F6', dark: false },
  { step: '100', hex: '#F5F4F0', dark: false },
  { step: '200', hex: '#ECE9E4', dark: false },
  { step: '300', hex: '#DDD7CE', dark: false },
  { step: '400', hex: '#C6BDB0', dark: false },
  { step: '500', hex: '#A89D8D', dark: true },
  { step: '600', hex: '#887C6B', dark: true },
  { step: '700', hex: '#695E50', dark: true },
  { step: '800', hex: '#4C4338', dark: true },
  { step: '900', hex: '#2E2821', dark: true },
];

export const NEUTRAL_SCALE = [
  { step: '50', hex: '#FFFFFF', dark: false },
  { step: '100', hex: '#F5F6F8', dark: false },
  { step: '200', hex: '#EAECEF', dark: false },
  { step: '300', hex: '#D3D7DF', dark: false },
  { step: '400', hex: '#A8AFB9', dark: false },
  { step: '500', hex: '#7D8592', dark: true },
  { step: '600', hex: '#5F6672', dark: true },
  { step: '700', hex: '#3D434F', dark: true },
  { step: '800', hex: '#232833', dark: true },
  { step: '900', hex: '#141923', dark: true },
];

export const TYPE_SCALE = [
  {
    role: 'Hero Display',
    font: 'Söhne Breit · 400',
    size: '38px',
    mobile: '28px',
    leading: '1.10',
    tracking: '-0.02em',
    sample: 'Made for the hours you give.',
    isDisplay: true,
  },
  {
    role: 'Section Heading',
    font: 'Söhne Breit · 400',
    size: '23px',
    mobile: '20px',
    leading: '1.18',
    tracking: '-0.02em',
    sample: 'Shop by Category',
    isDisplay: true,
  },
  {
    role: 'Wordmark',
    font: 'Söhne Breit · 500',
    size: '17.5px',
    mobile: '17.5px',
    leading: '1.00',
    tracking: '-0.025em',
    sample: 'mabel',
    isDisplay: true,
    weight: 500,
  },
  {
    role: 'Body & Links',
    font: 'Saans · 500',
    size: '13px',
    mobile: '13px',
    leading: '1.68',
    tracking: '0em',
    sample: 'Small-batch matte stretch twill, cut to hold its line.',
    isDisplay: false,
  },
  {
    role: 'Micro & Price',
    font: 'Saans · 500',
    size: '11.5px',
    mobile: '11.5px',
    leading: '1.40',
    tracking: '0.01em',
    sample: '₦145,000 · Regular (30") · Made in Nigeria',
    isDisplay: false,
  },
];

export function ChapterSection({
  id,
  eyebrow,
  title,
  intro,
  children,
}: {
  id: string;
  eyebrow: string;
  title: string;
  intro?: string;
  children: ReactNode;
}) {
  const shouldReduceMotion = useReducedMotion();

  return (
    <motion.section
      id={id}
      aria-labelledby={`${id}-heading`}
      initial={shouldReduceMotion ? false : { opacity: 0, y: 14 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.08 }}
      transition={{ duration: 0.55, ease: EDITORIAL_EASE }}
      className="pt-2 pb-8"
    >
      <div className="max-w-[680px]">
        <div className="text-[12px] text-[#5F6672]">{eyebrow}</div>
        <h2
          id={`${id}-heading`}
          className="mt-2 text-[26px] sm:text-[34px] leading-[1.14] tracking-[-0.025em] text-[#141923]"
          style={{ fontFamily: SOHNE_BREIT, fontWeight: 400 }}
        >
          {title}
        </h2>
        {intro ? (
          <p className="mt-3.5 text-[13.5px] leading-[1.72] text-[#5F6672]">{intro}</p>
        ) : null}
      </div>
      <div className="mt-10">{children}</div>
    </motion.section>
  );
}

export function CopyHexButton({
  hex,
  lightText = false,
}: {
  hex: string;
  lightText?: boolean;
}) {
  const [copied, setCopied] = useState(false);

  const handleCopy = () => {
    navigator.clipboard?.writeText(hex).catch(() => {});
    setCopied(true);
    window.setTimeout(() => setCopied(false), 1400);
  };

  return (
    <button
      type="button"
      onClick={handleCopy}
      aria-label={`Copy colour ${hex}`}
      className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-[11px] tabular-nums transition-colors cursor-pointer ${
        lightText
          ? 'bg-white/14 text-white hover:bg-white/24'
          : 'bg-[#141923]/6 text-[#141923] hover:bg-[#141923]/12'
      }`}
    >
      {copied ? (
        <>
          <Check className="h-3 w-3" strokeWidth={1.8} />
          <span>Copied</span>
        </>
      ) : (
        <>
          <span>{hex}</span>
          <Copy className="h-2.5 w-2.5 opacity-65" strokeWidth={1.6} />
        </>
      )}
    </button>
  );
}

export function ImageWithSkeleton({
  src,
  alt,
  className = '',
  containerClassName = '',
}: {
  src: string;
  alt: string;
  className?: string;
  containerClassName?: string;
}) {
  const [loaded, setLoaded] = useState(false);

  return (
    <div className={`relative overflow-hidden bg-[#EAECEF] ${containerClassName}`}>
      {!loaded && (
        <div
          aria-hidden="true"
          className="absolute inset-0 animate-pulse bg-gradient-to-r from-[#EAECEF] via-[#F5F6F8] to-[#EAECEF]"
        />
      )}
      <img
        src={src}
        alt={alt}
        loading="lazy"
        onLoad={() => setLoaded(true)}
        className={`h-full w-full object-cover transition-opacity duration-500 ${
          loaded ? 'opacity-100' : 'opacity-0'
        } ${className}`}
      />
    </div>
  );
}

export function CircleEclipseMark({
  height = 20,
  className = '',
}: {
  height?: number;
  className?: string;
}) {
  const width = Math.round(height * (23.4 / 18.8) * 100) / 100;
  return (
    <svg
      width={width}
      height={height}
      viewBox="4.5 6.6 23.4 18.8"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={`shrink-0 ${className}`}
      aria-hidden="true"
    >
      <circle cx="13.5" cy="16" r="8.6" fill="currentColor" />
      <path
        d="M 19.76 6.72 A 9.39 9.39 0 0 1 19.76 25.28 A 11.2 11.2 0 0 0 19.76 6.72 Z"
        fill="currentColor"
      />
    </svg>
  );
}

export function LockedFaviconBadge({ size = 64 }: { size?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 64 64"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className="shrink-0"
      aria-label={`Mabel Circle & Eclipse favicon ${size}px`}
    >
      <rect width="64" height="64" rx="14" fill="#0F1D3D" />
      <g transform="translate(13.28, 17) scale(1.6)">
        <circle cx="9" cy="9.4" r="8.6" fill="#FFFFFF" />
        <path
          d="M 15.26 0.12 A 9.39 9.39 0 0 1 15.26 18.68 A 11.2 11.2 0 0 0 15.26 0.12 Z"
          fill="#FFFFFF"
        />
      </g>
    </svg>
  );
}

export function BrandWordmark({
  markHeight = 19,
  fontSize = 22,
  gap = 7,
  className = 'text-[#141923]',
}: {
  markHeight?: number;
  fontSize?: number;
  gap?: number;
  inverted?: boolean;
  className?: string;
}) {
  return (
    <span
      className={`inline-flex items-center leading-none ${className}`}
      style={{ gap: `${gap}px` }}
    >
      <CircleEclipseMark height={markHeight} />
      <span
        style={{
          fontFamily: SOHNE_BREIT,
          fontWeight: 500,
          fontSize: `${fontSize}px`,
          letterSpacing: '-0.025em',
        }}
      >
        mabel
      </span>
    </span>
  );
}

export { SAANS, SOHNE_BREIT };

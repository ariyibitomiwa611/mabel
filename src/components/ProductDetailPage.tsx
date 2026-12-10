import { useEffect, useState } from 'react';
import { ArrowLeft, Bookmark, Check, ChevronDown } from 'lucide-react';
import { CATALOG, formatNaira } from '../data/collection';
import type {
  Garment,
  HouseColorName,
  InseamLength,
  TrouserStyle,
} from '../types';
import { SAANS, SOHNE_BREIT } from './MabelChrome';

export const EMBROIDERY_FEE_NAIRA = 5000;

interface ProductDetailPageProps {
  garment: Garment;
  initialColor?: HouseColorName;
  savedIds: string[];
  onBack: () => void;
  onSelectGarment: (garment: Garment, color?: HouseColorName) => void;
  onToggleSave: (id: string) => void;
  onAddToBag: (payload: {
    garment: Garment;
    selectedColor: HouseColorName;
    size?: string;
    trouserStyle?: TrouserStyle;
    topSize?: string;
    trouserSize?: string;
    inseam?: InseamLength;
    embroideryText?: string;
    embroideryTone?: 'Tonal' | 'Contrast';
  }) => void;
}

const TROUSER_STYLES: TrouserStyle[] = ['Wide-Leg', 'Tapered'];
const INSEAMS: InseamLength[] = ['Petite (28")', 'Regular (30")', 'Tall (32")'];

export function ProductDetailPage({
  garment,
  initialColor,
  savedIds,
  onBack,
  onSelectGarment,
  onToggleSave,
  onAddToBag,
}: ProductDetailPageProps) {
  const isSet = garment.category === 'sets';
  const supportsEmbroidery = garment.category !== 'pants';

  const resolvedInitialColor =
    initialColor && garment.availableColors.some((c) => c.name === initialColor)
      ? initialColor
      : garment.colorName;

  const [selectedColor, setSelectedColor] = useState<HouseColorName>(resolvedInitialColor);
  const [size, setSize] = useState<string>('M');
  const [trouserStyle, setTrouserStyle] = useState<TrouserStyle>('Wide-Leg');
  const [topSize, setTopSize] = useState<string>('M');
  const [trouserSize, setTrouserSize] = useState<string>('M');
  const [inseam, setInseam] = useState<InseamLength>('Regular (30")');
  const [embroideryOpen, setEmbroideryOpen] = useState(false);
  const [embroideryText, setEmbroideryText] = useState('');
  const [embroideryTone, setEmbroideryTone] = useState<'Tonal' | 'Contrast'>('Tonal');
  const [companionSize, setCompanionSize] = useState<string>('M');
  const [mobileView, setMobileView] = useState<'model' | 'detail'>('model');
  const [openAccordion, setOpenAccordion] = useState<'fabric' | 'delivery' | 'care' | null>(
    'fabric',
  );
  const [addedFeedback, setAddedFeedback] = useState(false);
  const [companionAdded, setCompanionAdded] = useState(false);

  const completeLookItem = garment.completeLookId
    ? CATALOG.find((item) => item.id === garment.completeLookId) ?? null
    : null;

  useEffect(() => {
    const defaultSize = garment.sizes.includes('M') ? 'M' : garment.sizes[0];
    setSelectedColor(
      initialColor && garment.availableColors.some((c) => c.name === initialColor)
        ? initialColor
        : garment.colorName,
    );
    setSize(defaultSize);
    setTrouserStyle(
      garment.title.toLowerCase().includes('taper') ? 'Tapered' : 'Wide-Leg',
    );
    setTopSize(defaultSize);
    setTrouserSize(defaultSize);
    setInseam('Regular (30")');
    setEmbroideryOpen(false);
    setEmbroideryText('');
    setEmbroideryTone('Tonal');
    setCompanionSize(
      completeLookItem?.sizes.includes('M')
        ? 'M'
        : completeLookItem?.sizes[0] ?? 'M',
    );
    setMobileView('model');
    setOpenAccordion('fabric');
    setAddedFeedback(false);
    setCompanionAdded(false);
  }, [garment, initialColor, completeLookItem]);

  const activeVariant = garment.availableColors.find((c) => c.name === selectedColor);

  const activeModelImage = garment.supportsTrouserStyle
    ? trouserStyle === 'Wide-Leg'
      ? activeVariant?.wideLegImage ??
        activeVariant?.modelImage ??
        garment.wideLegImage ??
        garment.modelImage
      : activeVariant?.taperedImage ??
        activeVariant?.modelImage ??
        garment.taperedImage ??
        garment.modelImage
    : activeVariant?.modelImage ?? garment.modelImage;

  const activeFlatImage = activeVariant?.flatImage ?? garment.flatImage;

  const isSaved = savedIds.includes(garment.id);
  const hasEmbroidery = supportsEmbroidery && embroideryOpen && embroideryText.trim().length > 0;
  const displayPrice = garment.priceNaira + (hasEmbroidery ? EMBROIDERY_FEE_NAIRA : 0);

  const mixMatchItems = (() => {
    const mapped = (garment.mixMatchIds ?? [])
      .map((id) => CATALOG.find((item) => item.id === id))
      .filter((item): item is Garment => item !== undefined && item.id !== garment.id);

    if (mapped.length >= 4) return mapped.slice(0, 4);

    const extras = CATALOG.filter(
      (item) =>
        item.id !== garment.id &&
        item.id !== completeLookItem?.id &&
        !mapped.some((m) => m.id === item.id),
    );
    return [...mapped, ...extras].slice(0, 4);
  })();

  const handleAdd = () => {
    const cleanEmbroidery = hasEmbroidery ? embroideryText.trim() : undefined;
    if (isSet) {
      onAddToBag({
        garment,
        selectedColor,
        trouserStyle: garment.supportsTrouserStyle ? trouserStyle : undefined,
        topSize,
        trouserSize,
        inseam: garment.supportsInseam ? inseam : undefined,
        embroideryText: cleanEmbroidery,
        embroideryTone: cleanEmbroidery ? embroideryTone : undefined,
      });
    } else {
      onAddToBag({
        garment,
        selectedColor,
        size,
        inseam: garment.supportsInseam ? inseam : undefined,
        embroideryText: cleanEmbroidery,
        embroideryTone: cleanEmbroidery ? embroideryTone : undefined,
      });
    }
    setAddedFeedback(true);
    window.setTimeout(() => setAddedFeedback(false), 1800);
  };

  const handleAddCompanion = () => {
    if (!completeLookItem) return;
    if (completeLookItem.category === 'sets') {
      onAddToBag({
        garment: completeLookItem,
        selectedColor: completeLookItem.colorName,
        trouserStyle: completeLookItem.supportsTrouserStyle ? 'Wide-Leg' : undefined,
        topSize: companionSize,
        trouserSize: companionSize,
        inseam: completeLookItem.supportsInseam ? 'Regular (30")' : undefined,
      });
    } else {
      onAddToBag({
        garment: completeLookItem,
        selectedColor: completeLookItem.colorName,
        size: companionSize,
        inseam: completeLookItem.supportsInseam ? 'Regular (30")' : undefined,
      });
    }
    setCompanionAdded(true);
    window.setTimeout(() => setCompanionAdded(false), 1800);
  };

  return (
    <section
      className="min-h-screen bg-[#FFFFFF] pt-24 pb-24 text-[#141923] sm:pt-28 sm:pb-32"
      style={{ fontFamily: SAANS, fontWeight: 500 }}
    >
      <div className="mx-auto max-w-[1520px] px-5 sm:px-8">
        <button
          type="button"
          onClick={onBack}
          className="inline-flex items-center gap-2 text-[12.5px] text-[#5F6672] transition-colors hover:text-[#141923] cursor-pointer"
        >
          <ArrowLeft className="h-3.5 w-3.5" strokeWidth={1.6} aria-hidden="true" />
          <span>Back to Shop</span>
        </button>

        <div className="mt-6 grid grid-cols-1 items-start gap-10 lg:grid-cols-12 lg:gap-14">
          {/* Left: Sharp 0px Studio Gallery */}
          <div className="lg:col-span-7">
            {/* Mobile Viewer */}
            <div className="relative aspect-[3/4] w-full overflow-hidden bg-[#F5F6F8] sm:hidden">
              <img
                src={mobileView === 'model' ? activeModelImage : activeFlatImage}
                alt={garment.alt}
                className="h-full w-full object-cover object-top"
              />
              <div
                className="absolute bottom-3 left-3 flex items-center gap-1 rounded-full p-1"
                style={{
                  backgroundColor: 'rgba(255, 255, 255, 0.78)',
                  backdropFilter: 'blur(16px)',
                  WebkitBackdropFilter: 'blur(16px)',
                }}
              >
                <button
                  type="button"
                  onClick={() => setMobileView('model')}
                  className={`rounded-full px-3.5 py-1 text-[11.5px] transition-colors cursor-pointer ${
                    mobileView === 'model'
                      ? 'bg-[#0F1D3D] text-[#FFFFFF]'
                      : 'text-[#141923]'
                  }`}
                >
                  {garment.supportsTrouserStyle ? trouserStyle : 'On Model'}
                </button>
                <button
                  type="button"
                  onClick={() => setMobileView('detail')}
                  className={`rounded-full px-3.5 py-1 text-[11.5px] transition-colors cursor-pointer ${
                    mobileView === 'detail'
                      ? 'bg-[#0F1D3D] text-[#FFFFFF]'
                      : 'text-[#141923]'
                  }`}
                >
                  Detail
                </button>
              </div>
            </div>

            {/* Desktop 2-up Sharp Studio Frames */}
            <div className="hidden grid-cols-2 gap-2.5 sm:grid">
              <div className="aspect-[3/4] w-full overflow-hidden bg-[#F5F6F8]">
                <img
                  src={activeModelImage}
                  alt={
                    garment.supportsTrouserStyle
                      ? `${garment.title}, ${trouserStyle} in ${selectedColor}`
                      : `${garment.title} in ${selectedColor}`
                  }
                  className="h-full w-full object-cover object-top"
                />
              </div>
              <div className="aspect-[3/4] w-full overflow-hidden bg-[#F5F6F8]">
                <img
                  src={activeFlatImage}
                  alt={`${garment.title} fabric and tailoring detail`}
                  className="h-full w-full object-cover object-top"
                />
              </div>
            </div>
          </div>

          {/* Right: Sticky Configuration Column */}
          <div className="lg:col-span-5 lg:sticky lg:top-24">
            <div className="max-w-[460px]">
              <div className="text-[12px] text-[#5F6672]">{garment.line}</div>
              <h1
                className="mt-1.5 text-[26px] sm:text-[32px] leading-[1.15] tracking-[-0.02em] text-[#141923]"
                style={{ fontFamily: SOHNE_BREIT, fontWeight: 400 }}
              >
                {garment.title}
              </h1>
              <div className="mt-2.5 text-[15px] tabular-nums text-[#141923]">
                {formatNaira(displayPrice)}
              </div>

              <p className="mt-4 text-[13px] leading-[1.7] text-[#5F6672]">
                {garment.fabric}. Cut in small batches at our Lagos studio for long-shift drape and
                structure.
              </p>

              {/* Colour Picker */}
              <div className="mt-7">
                <div className="flex items-center justify-between text-[12px]">
                  <span className="text-[#5F6672]">Colour</span>
                  <span className="text-[#141923]">{selectedColor}</span>
                </div>
                <div className="mt-3 flex flex-wrap items-center gap-2.5">
                  {garment.availableColors.map((variant) => {
                    const active = variant.name === selectedColor;
                    return (
                      <button
                        key={variant.name}
                        type="button"
                        onClick={() => setSelectedColor(variant.name)}
                        title={variant.name}
                        aria-label={`Select colour ${variant.name}`}
                        aria-pressed={active}
                        className={`h-7 w-7 rounded-full transition-transform duration-150 cursor-pointer ${
                          active
                            ? 'ring-2 ring-[#0F1D3D] ring-offset-2 scale-105'
                            : 'hover:scale-105'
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

              {/* Trouser Cut (if applicable) */}
              {garment.supportsTrouserStyle && (
                <div className="mt-7">
                  <div className="text-[12px] text-[#5F6672]">Trouser Silhouette</div>
                  <div className="mt-2.5 grid grid-cols-2 gap-2">
                    {TROUSER_STYLES.map((style) => {
                      const active = trouserStyle === style;
                      return (
                        <button
                          key={style}
                          type="button"
                          onClick={() => setTrouserStyle(style)}
                          className={`h-[38px] rounded-full text-[12.5px] transition-colors cursor-pointer ${
                            active
                              ? 'bg-[#0F1D3D] text-[#FFFFFF]'
                              : 'bg-[#F5F6F8] text-[#141923] hover:bg-[#EAECEF]'
                          }`}
                        >
                          {style}
                        </button>
                      );
                    })}
                  </div>
                </div>
              )}

              {/* Independent Top & Trouser Sizing (for Sets) or Single Size */}
              {isSet ? (
                <div className="mt-7 space-y-5">
                  <div>
                    <div className="flex items-center justify-between text-[12px]">
                      <span className="text-[#5F6672]">Top Size</span>
                      <span className="text-[#141923]">{topSize}</span>
                    </div>
                    <div className="mt-2.5 grid grid-cols-6 gap-1.5">
                      {garment.sizes.map((s) => (
                        <button
                          key={s}
                          type="button"
                          onClick={() => setTopSize(s)}
                          className={`h-[36px] rounded-full text-[12px] transition-colors cursor-pointer ${
                            topSize === s
                              ? 'bg-[#0F1D3D] text-[#FFFFFF]'
                              : 'bg-[#F5F6F8] text-[#141923] hover:bg-[#EAECEF]'
                          }`}
                        >
                          {s}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div>
                    <div className="flex items-center justify-between text-[12px]">
                      <span className="text-[#5F6672]">Trouser Size</span>
                      <span className="text-[#141923]">{trouserSize}</span>
                    </div>
                    <div className="mt-2.5 grid grid-cols-6 gap-1.5">
                      {garment.sizes.map((s) => (
                        <button
                          key={s}
                          type="button"
                          onClick={() => setTrouserSize(s)}
                          className={`h-[36px] rounded-full text-[12px] transition-colors cursor-pointer ${
                            trouserSize === s
                              ? 'bg-[#0F1D3D] text-[#FFFFFF]'
                              : 'bg-[#F5F6F8] text-[#141923] hover:bg-[#EAECEF]'
                          }`}
                        >
                          {s}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>
              ) : (
                <div className="mt-7">
                  <div className="flex items-center justify-between text-[12px]">
                    <span className="text-[#5F6672]">Size</span>
                    <span className="text-[#141923]">{size}</span>
                  </div>
                  <div className="mt-2.5 grid grid-cols-6 gap-1.5">
                    {garment.sizes.map((s) => (
                      <button
                        key={s}
                        type="button"
                        onClick={() => setSize(s)}
                        className={`h-[36px] rounded-full text-[12px] transition-colors cursor-pointer ${
                          size === s
                            ? 'bg-[#0F1D3D] text-[#FFFFFF]'
                            : 'bg-[#F5F6F8] text-[#141923] hover:bg-[#EAECEF]'
                        }`}
                      >
                        {s}
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {/* Custom Hem Length */}
              {garment.supportsInseam && (
                <div className="mt-7">
                  <div className="flex items-center justify-between text-[12px]">
                    <span className="text-[#5F6672]">Hem Length</span>
                    <span className="text-[#5F6672]">Tailored in Lagos</span>
                  </div>
                  <div className="mt-2.5 grid grid-cols-3 gap-2">
                    {INSEAMS.map((length) => {
                      const active = inseam === length;
                      return (
                        <button
                          key={length}
                          type="button"
                          onClick={() => setInseam(length)}
                          className={`h-[36px] rounded-full text-[12px] transition-colors cursor-pointer ${
                            active
                              ? 'bg-[#0F1D3D] text-[#FFFFFF]'
                              : 'bg-[#F5F6F8] text-[#141923] hover:bg-[#EAECEF]'
                          }`}
                        >
                          {length}
                        </button>
                      );
                    })}
                  </div>
                </div>
              )}

              {/* Optional Quiet Name Embroidery */}
              {supportsEmbroidery && (
                <div className="mt-7 rounded-[10px] bg-[#F5F6F8] p-4">
                  <button
                    type="button"
                    onClick={() => setEmbroideryOpen((v) => !v)}
                    className="flex w-full items-center justify-between text-left text-[12.5px] text-[#141923] cursor-pointer"
                  >
                    <span>Custom Name Embroidery</span>
                    <span className="text-[12px] text-[#5F6672]">
                      {embroideryOpen ? 'Remove' : `+${formatNaira(EMBROIDERY_FEE_NAIRA)}`}
                    </span>
                  </button>

                  {embroideryOpen && (
                    <div className="mt-3.5 space-y-3">
                      <input
                        type="text"
                        maxLength={28}
                        value={embroideryText}
                        onChange={(e) => setEmbroideryText(e.target.value)}
                        placeholder="e.g. Dr. A. Okafor"
                        className="h-[38px] w-full rounded-full bg-[#FFFFFF] px-4 text-[12.5px] text-[#141923] placeholder:text-[#5F6672]/65 focus:outline-none focus:ring-1 focus:ring-[#0F1D3D]/30"
                      />
                      <div className="flex items-center gap-2">
                        {(['Tonal', 'Contrast'] as const).map((tone) => (
                          <button
                            key={tone}
                            type="button"
                            onClick={() => setEmbroideryTone(tone)}
                            className={`h-[30px] rounded-full px-3.5 text-[11.5px] transition-colors cursor-pointer ${
                              embroideryTone === tone
                                ? 'bg-[#0F1D3D] text-[#FFFFFF]'
                                : 'bg-[#FFFFFF] text-[#141923] hover:bg-[#EAECEF]'
                            }`}
                          >
                            {tone} Thread
                          </button>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              )}

              {/* Primary Add to Bag + Save */}
              <div className="mt-7 flex items-center gap-2.5">
                <button
                  type="button"
                  onClick={handleAdd}
                  className="inline-flex h-[44px] flex-1 items-center justify-center gap-2 rounded-full bg-[#0F1D3D] px-6 text-[13px] text-[#FFFFFF] transition-colors duration-200 hover:bg-[#192B54] active:scale-[0.99] cursor-pointer"
                >
                  {addedFeedback ? (
                    <>
                      <Check className="h-4 w-4" strokeWidth={1.8} />
                      <span>Added to Bag</span>
                    </>
                  ) : (
                    <span>Add to Bag · {formatNaira(displayPrice)}</span>
                  )}
                </button>

                <button
                  type="button"
                  onClick={() => onToggleSave(garment.id)}
                  aria-label={isSaved ? 'Remove from saved' : 'Save piece'}
                  aria-pressed={isSaved}
                  className={`inline-flex h-[44px] w-[44px] shrink-0 items-center justify-center rounded-full transition-colors cursor-pointer ${
                    isSaved
                      ? 'bg-[#0F1D3D] text-[#FFFFFF]'
                      : 'bg-[#F5F6F8] text-[#141923] hover:bg-[#EAECEF]'
                  }`}
                >
                  <Bookmark
                    className="h-4 w-4"
                    strokeWidth={1.6}
                    fill={isSaved ? 'currentColor' : 'none'}
                  />
                </button>
              </div>

              {/* Minimal Surface Accordions */}
              <div className="mt-8 space-y-2">
                {(
                  [
                    [
                      'fabric',
                      'Fabric & Tailoring',
                      `${garment.fabric}. Engineered with breathable matte drape, concealed seam pocketing, and bar-tacked stress points built for 12+ hour shifts.`,
                    ],
                    [
                      'delivery',
                      'Lagos Studio & Delivery',
                      'Complimentary delivery within Lagos (24–48 hours). Nationwide dispatch across Nigeria in 2–4 business days. Custom hem lengths and embroidery add 1 studio day.',
                    ],
                    [
                      'care',
                      'Care',
                      'Machine wash cold with like colours. Hang dry or tumble low. Low-heat steam restores the crisp tailored press.',
                    ],
                  ] as const
                ).map(([key, label, body]) => {
                  const isOpen = openAccordion === key;
                  return (
                    <div key={key} className="rounded-[10px] bg-[#F5F6F8] px-4 py-3.5">
                      <button
                        type="button"
                        onClick={() => setOpenAccordion(isOpen ? null : key)}
                        aria-expanded={isOpen}
                        className="flex w-full items-center justify-between text-[13px] text-[#141923] cursor-pointer"
                      >
                        <span>{label}</span>
                        <ChevronDown
                          className={`h-4 w-4 text-[#5F6672] transition-transform duration-200 ${
                            isOpen ? 'rotate-180' : ''
                          }`}
                          strokeWidth={1.6}
                        />
                      </button>
                      {isOpen && (
                        <p className="mt-2.5 text-[12.5px] leading-[1.7] text-[#5F6672]">{body}</p>
                      )}
                    </div>
                  );
                })}
              </div>

              {/* Complete the Look */}
              {completeLookItem && (
                <div className="mt-8 bg-[#F5F6F8] p-4">
                  <div className="text-[12px] text-[#5F6672]">Pair With</div>
                  <div className="mt-3 flex items-center gap-3.5">
                    <button
                      type="button"
                      onClick={() => onSelectGarment(completeLookItem, completeLookItem.colorName)}
                      className="h-20 w-16 shrink-0 overflow-hidden bg-[#EAECEF] cursor-pointer"
                    >
                      <img
                        src={completeLookItem.modelImage}
                        alt={completeLookItem.title}
                        className="h-full w-full object-cover object-top"
                      />
                    </button>
                    <div className="min-w-0 flex-1">
                      <button
                        type="button"
                        onClick={() =>
                          onSelectGarment(completeLookItem, completeLookItem.colorName)
                        }
                        className="truncate text-left text-[13px] text-[#141923] hover:opacity-65 cursor-pointer"
                      >
                        {completeLookItem.title}
                      </button>
                      <div className="mt-0.5 text-[12px] tabular-nums text-[#5F6672]">
                        {formatNaira(completeLookItem.priceNaira)}
                      </div>
                      <div className="mt-2.5 flex items-center gap-2">
                        <select
                          aria-label={`Select size for ${completeLookItem.title}`}
                          value={companionSize}
                          onChange={(e) => setCompanionSize(e.target.value)}
                          className="h-[30px] rounded-full bg-[#FFFFFF] px-3 text-[11.5px] text-[#141923] focus:outline-none cursor-pointer"
                        >
                          {completeLookItem.sizes.map((s) => (
                            <option key={s} value={s}>
                              {s}
                            </option>
                          ))}
                        </select>
                        <button
                          type="button"
                          onClick={handleAddCompanion}
                          className="inline-flex h-[30px] items-center rounded-full bg-[#0F1D3D] px-4 text-[11.5px] text-[#FFFFFF] transition-colors hover:bg-[#192B54] cursor-pointer"
                        >
                          {companionAdded ? 'Added' : 'Add'}
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* You May Also Like */}
        <div className="mt-28">
          <h2
            className="text-[22px] sm:text-[26px] tracking-[-0.02em] text-[#141923]"
            style={{ fontFamily: SOHNE_BREIT, fontWeight: 400 }}
          >
            You May Also Like
          </h2>
          <div className="mt-7 grid grid-cols-2 gap-x-2 gap-y-6 sm:gap-x-2.5 lg:grid-cols-4">
            {mixMatchItems.map((item) => (
              <article
                key={item.id}
                className="group relative overflow-hidden rounded-none bg-[#F5F6F8]"
              >
                <button
                  type="button"
                  onClick={() => onSelectGarment(item, item.colorName)}
                  className="block aspect-[3/4] w-full overflow-hidden bg-[#EAECEF] cursor-pointer"
                >
                  <img
                    src={item.modelImage}
                    alt={item.title}
                    loading="lazy"
                    className="h-full w-full object-cover object-top transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.03]"
                  />
                </button>
                <div
                  className="absolute inset-x-0 bottom-0 px-3.5 py-3"
                  style={{
                    backgroundColor: 'rgba(255, 255, 255, 0.74)',
                    backdropFilter: 'blur(18px) saturate(1.15)',
                    WebkitBackdropFilter: 'blur(18px) saturate(1.15)',
                  }}
                >
                  <div className="flex items-baseline justify-between gap-2">
                    <span className="truncate text-[12.5px] text-[#141923]">{item.title}</span>
                    <span className="shrink-0 text-[12px] tabular-nums text-[#141923]">
                      {formatNaira(item.priceNaira)}
                    </span>
                  </div>
                  <div className="mt-0.5 text-[11px] text-[#5F6672]">{item.colorName}</div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

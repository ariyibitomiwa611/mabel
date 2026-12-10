import { useState } from 'react';
import { Check, X } from 'lucide-react';
import { SAANS, SOHNE_BREIT } from '../MabelChrome';
import {
  BrandWordmark,
  ChapterSection,
  ImageWithSkeleton,
} from './BrandBookPrimitives';

import heroFilmTest from '../../assets/nb3/adanola/hero-film-test.jpg';
import sanaCampaignHero from '../../assets/nb3/campaigns/sana-campaign-hero.jpg';
import modelSanaTopNew from '../../assets/nb3/direction_f/model-sana-top-new.jpg';
import modelNavyPintuckNew from '../../assets/nb3/direction_f/model-navy-pintuck-new.jpg';
import modelVenaMandarinNew from '../../assets/nb3/direction_f/model-vena-mandarin-new.jpg';
import modelOliveCargoNew from '../../assets/nb3/direction_f/model-olive-cargo-new.jpg';
import studioMoraFemale from '../../assets/nb3/direction_f/vis-04-mora-wardcoat-studio.jpg';
import modelMoraMale from '../../assets/nb3/direction_f/model-mora-wardcoat-male.jpg';

// Bespoke Editorial & Physical Brand Mockups
import mockupFlagshipFacade from '../../assets/nb3/mockups/mockup-flagship-facade.jpg';
import mockupPackagingDiptych from '../../assets/nb3/mockups/mockup-packaging-diptych.jpg';
import mockupHangtagSystem from '../../assets/nb3/mockups/mockup-hangtag-system.png';
import mockupWovenLabels from '../../assets/nb3/mockups/mockup-woven-labels.png';
import mockupColorfieldPoster from '../../assets/nb3/mockups/mockup-colorfield-poster.png';
import brandBookCover from '../../assets/nb3/mockups/brand-book-cover.jpg';

const FABRIC_SWATCHES = [
  { name: 'Oxblood', bg: '#4A181D', tonal: '#7A3A41', contrast: '#F5F4F0', light: false },
  { name: 'Midnight Navy', bg: '#0F1D3D', tonal: '#2C4273', contrast: '#F5F4F0', light: false },
  { name: 'Obsidian Charcoal', bg: '#1E1F22', tonal: '#3F4248', contrast: '#F5F4F0', light: false },
  { name: 'Deep Olive', bg: '#2B3022', tonal: '#4E5640', contrast: '#F5F4F0', light: false },
  { name: 'Chalk White', bg: '#F5F4F0', tonal: '#D1CFC8', contrast: '#0F1D3D', light: true },
] as const;

export function BrandBookMockups({
  activeSection,
}: {
  activeSection?: 'mockups-env' | 'mockups-trim' | 'social' | 'imagery';
}) {
  const [embName, setEmbName] = useState('Dr. A. Okafor');
  const [embFabricIdx, setEmbFabricIdx] = useState(0);
  const [embTone, setEmbTone] = useState<'Tonal' | 'Contrast'>('Contrast');
  const [socialFormat, setSocialFormat] = useState<'feed' | 'story'>('feed');

  const fabric = FABRIC_SWATCHES[embFabricIdx];
  const threadColor = embTone === 'Tonal' ? fabric.tonal : fabric.contrast;

  const showEnv = !activeSection || activeSection === 'mockups-env';
  const showTrim = !activeSection || activeSection === 'mockups-trim';
  const showSocial = !activeSection || activeSection === 'social';
  const showImagery = !activeSection || activeSection === 'imagery';

  return (
    <>
      {/* 06 · FLAGSHIP & PACKAGING */}
      {showEnv && (
        <ChapterSection
          id="mockups-env"
          eyebrow="06 · Environment & Packaging"
          title="Flagship & Packaging"
          intro="Architectural frontage, street poster, and 35mm direct-flash packaging."
        >
          <div className="grid grid-cols-1 gap-5">
            <div className="bg-[#F5F6F8]">
              <ImageWithSkeleton
                src={mockupFlagshipFacade}
                alt="Sunlit limestone Mabel flagship exterior with depth-layered street poster and clear glass window lettering"
                containerClassName="aspect-[16/9] w-full"
                className="object-center"
              />
              <div className="flex items-center justify-between gap-4 px-6 py-4">
                <span className="text-[13.5px] text-[#141923]">Flagship Facade &amp; Street Poster</span>
                <span className="text-[11.5px] text-[#5F6672]">Limestone · Clear glass decal</span>
              </div>
            </div>

            <div className="bg-[#F5F6F8]">
              <ImageWithSkeleton
                src={mockupPackagingDiptych}
                alt="35mm direct-flash diptych of Mabel cotton drawstring scrub pouch and matte Warm Stone retail bag"
                containerClassName="aspect-[16/9] w-full"
                className="object-center"
              />
              <div className="flex items-center justify-between gap-4 px-6 py-4">
                <span className="text-[13.5px] text-[#141923]">Dust Pouch &amp; Retail Carrier</span>
                <span className="text-[11.5px] text-[#5F6672]">Unbleached cotton · Warm Stone</span>
              </div>
            </div>
          </div>
        </ChapterSection>
      )}

      {/* 07 · GARMENT TRIM & PRINT */}
      {showTrim && (
        <ChapterSection
          id="mockups-trim"
          eyebrow="07 · Trim & Print"
          title="Garment Trim & Editorial Print"
          intro="Physical labels, hang tags, gallery print, and clinician embroidery."
        >
          <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
            <div className="bg-[#F5F6F8]">
              <ImageWithSkeleton
                src={mockupHangtagSystem}
                alt="Mabel Warm Stone hang tag system with split Oxblood and Olive strips and Made in Nigeria footer"
                containerClassName="aspect-[16/9] w-full bg-[#0A0C10]"
                className="object-cover"
              />
              <div className="flex items-center justify-between gap-3 px-5 py-3.5">
                <span className="text-[13px] text-[#141923]">Hang Tag System</span>
                <span className="text-[11.5px] text-[#5F6672]">Warm Stone · Split Oxblood / Olive</span>
              </div>
            </div>

            <div className="bg-[#F5F6F8]">
              <ImageWithSkeleton
                src={mockupWovenLabels}
                alt="Horizontal stitched raw cotton twill Mabel neck label"
                containerClassName="aspect-[16/9] w-full bg-[#000000]"
                className="object-cover"
              />
              <div className="flex items-center justify-between gap-3 px-5 py-3.5">
                <span className="text-[13px] text-[#141923]">Printed Cotton Neck Label</span>
                <span className="text-[11.5px] text-[#5F6672]">Diagonal cotton twill</span>
              </div>
            </div>

            <div className="bg-[#F5F6F8]">
              <ImageWithSkeleton
                src={mockupColorfieldPoster}
                alt="Minimal powder-clinical color-field editorial poster"
                containerClassName="aspect-[16/9] w-full"
                className="object-cover"
              />
              <div className="flex items-center justify-between gap-3 px-5 py-3.5">
                <span className="text-[13px] text-[#141923]">Color-Field Gallery Poster</span>
                <span className="text-[11.5px] text-[#5F6672]">Powder Mist · Monochrome</span>
              </div>
            </div>

            <div className="bg-[#F5F6F8]">
              <ImageWithSkeleton
                src={brandBookCover}
                alt="Offset-printed Mabel 2026 monograph cover"
                containerClassName="aspect-[16/9] w-full"
                className="object-cover object-[50%_28%]"
              />
              <div className="flex items-center justify-between gap-3 px-5 py-3.5">
                <span className="text-[13px] text-[#141923]">Monograph Cover</span>
                <span className="text-[11.5px] text-[#5F6672]">Offset matte ink</span>
              </div>
            </div>
          </div>

          {/* Compact Interactive Embroidery Preview */}
          <div className="mt-4 bg-[#F5F6F8] p-5 sm:p-6">
            <div className="grid grid-cols-1 gap-5 lg:grid-cols-12 lg:items-center">
              <div className="space-y-3 lg:col-span-5">
                <div className="text-[13px] text-[#141923]">Clinician Embroidery Preview</div>
                <div className="flex flex-wrap items-center gap-2">
                  <input
                    type="text"
                    maxLength={28}
                    aria-label="Preview clinician name embroidery"
                    value={embName}
                    onChange={(e) => setEmbName(e.target.value)}
                    placeholder="Type clinician name..."
                    className="h-[34px] min-w-[150px] flex-1 rounded-full bg-[#FFFFFF] px-4 text-[12px] text-[#141923] placeholder:text-[#5F6672]/60 focus:outline-none"
                  />
                  {(['Contrast', 'Tonal'] as const).map((tone) => (
                    <button
                      key={tone}
                      type="button"
                      onClick={() => setEmbTone(tone)}
                      className={`h-[34px] rounded-full px-3.5 text-[11.5px] transition-colors cursor-pointer ${
                        embTone === tone
                          ? 'bg-[#0F1D3D] text-[#FFFFFF]'
                          : 'bg-[#FFFFFF] text-[#141923] hover:bg-[#EAECEF]'
                      }`}
                    >
                      {tone}
                    </button>
                  ))}
                </div>
                <div className="flex items-center gap-2.5">
                  {FABRIC_SWATCHES.map((s, idx) => (
                    <button
                      key={s.name}
                      type="button"
                      title={s.name}
                      aria-label={`Preview on ${s.name}`}
                      onClick={() => setEmbFabricIdx(idx)}
                      className={`h-5 w-5 rounded-full transition-transform cursor-pointer ${
                        embFabricIdx === idx
                          ? 'ring-2 ring-[#0F1D3D] ring-offset-2 scale-105'
                          : 'hover:scale-105'
                      }`}
                      style={{
                        backgroundColor: s.bg,
                        border:
                          s.name === 'Chalk White'
                            ? '1px solid rgba(20,25,35,0.2)'
                            : '1px solid rgba(20,25,35,0.08)',
                      }}
                    />
                  ))}
                </div>
              </div>

              <div
                className="relative flex h-[156px] flex-col items-center justify-center overflow-hidden transition-colors duration-300 lg:col-span-7"
                style={{
                  backgroundColor: fabric.bg,
                  backgroundImage:
                    'repeating-linear-gradient(135deg, rgba(255,255,255,0.025) 0px, rgba(255,255,255,0.025) 1px, transparent 1px, transparent 4px)',
                }}
              >
                <div className="flex flex-col items-center gap-1.5 px-5 text-center">
                  <span
                    className="text-[16px] sm:text-[18px] tracking-[0.04em] transition-colors duration-300"
                    style={{
                      fontFamily: SAANS,
                      fontWeight: 500,
                      color: threadColor,
                    }}
                  >
                    {embName.trim() || 'Dr. A. Okafor'}
                  </span>
                  <span
                    className="text-[9.5px] tracking-[0.14em] uppercase opacity-75 transition-colors duration-300"
                    style={{ color: threadColor }}
                  >
                    Internal Medicine
                  </span>
                </div>
                <span
                  className="absolute right-3 bottom-2.5 text-[10px] opacity-55"
                  style={{ color: fabric.light ? '#141923' : '#FFFFFF' }}
                >
                  {fabric.name} · {embTone}
                </span>
              </div>
            </div>
          </div>
        </ChapterSection>
      )}

      {/* 08 · SOCIAL MEDIA */}
      {showSocial && (
      <ChapterSection
        id="social"
        eyebrow="08 · Social"
        title="Social Templates"
        intro="Full-bleed photography, Söhne Breit headlines, and Mist Glass tags."
      >
        <div className="mb-7 flex items-center gap-2">
          {(
            [
              ['feed', 'Instagram Feed (4:5)'],
              ['story', 'Stories & Reels Cover (9:16)'],
            ] as const
          ).map(([id, label]) => (
            <button
              key={id}
              type="button"
              onClick={() => setSocialFormat(id)}
              className={`h-[34px] rounded-full px-4 text-[12.5px] transition-colors cursor-pointer ${
                socialFormat === id
                  ? 'bg-[#0F1D3D] text-[#FFFFFF]'
                  : 'bg-[#F5F6F8] text-[#141923] hover:bg-[#EAECEF]'
              }`}
            >
              {label}
            </button>
          ))}
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {/* Post 1 — Campaign Hero Drop */}
          <div
            className={`relative overflow-hidden bg-[#141923] ${
              socialFormat === 'feed' ? 'aspect-[4/5]' : 'aspect-[9/16]'
            }`}
          >
            <ImageWithSkeleton
              src={heroFilmTest}
              alt="Mabel Oxblood campaign post"
              containerClassName="h-full w-full"
              className="object-[50%_18%]"
            />
            <div
              className="pointer-events-none absolute inset-x-0 bottom-0 h-[48%]"
              style={{
                background:
                  'linear-gradient(to top, rgba(18,18,18,0.62) 0%, rgba(18,18,18,0) 100%)',
              }}
            />
            <div className="absolute top-4 left-4">
              <BrandWordmark fontSize={15} className="text-[#FFFFFF]" />
            </div>
            <div className="absolute inset-x-5 bottom-5 text-[#FFFFFF]">
              <div
                className="text-[22px] leading-[1.12] tracking-[-0.02em]"
                style={{ fontFamily: SOHNE_BREIT, fontWeight: 400 }}
              >
                Made for the hours you give.
              </div>
              <div className="mt-1.5 text-[12px] text-white/80">
                Sana™ in Oxblood · Made in Nigeria
              </div>
            </div>
          </div>

          {/* Post 2 — Line Spotlight Mist Glass Card */}
          <div
            className={`relative overflow-hidden bg-[#EAECEF] ${
              socialFormat === 'feed' ? 'aspect-[4/5]' : 'aspect-[9/16]'
            }`}
          >
            <ImageWithSkeleton
              src={modelVenaMandarinNew}
              alt="Vena Mandarin Band Set spotlight"
              containerClassName="h-full w-full"
              className="object-top"
            />
            <div className="absolute top-4 left-4">
              <span
                className="inline-flex items-center rounded-full px-3 py-1 text-[11px] text-[#141923]"
                style={{
                  backgroundColor: 'rgba(255, 255, 255, 0.72)',
                  backdropFilter: 'blur(16px)',
                  WebkitBackdropFilter: 'blur(16px)',
                }}
              >
                Vena™ · Call Duty
              </span>
            </div>
            <div
              className="absolute inset-x-4 bottom-4 rounded-[10px] p-4 text-[#141923]"
              style={{
                backgroundColor: 'rgba(255, 255, 255, 0.78)',
                backdropFilter: 'blur(20px) saturate(1.15)',
                WebkitBackdropFilter: 'blur(20px) saturate(1.15)',
              }}
            >
              <div className="flex items-baseline justify-between gap-2">
                <span
                  className="text-[16px] tracking-[-0.02em]"
                  style={{ fontFamily: SOHNE_BREIT, fontWeight: 400 }}
                >
                  Mandarin Band Set
                </span>
                <span className="text-[12px] tabular-nums text-[#5F6672]">₦150,000</span>
              </div>
              <p className="mt-1 text-[11.5px] text-[#5F6672]">
                Obsidian Charcoal · Independent top & trouser sizing
              </p>
            </div>
          </div>

          {/* Post 3 — Architectural Quote / Typography Post */}
          <div
            className={`relative flex flex-col justify-between overflow-hidden bg-[#0F1D3D] p-7 text-[#FFFFFF] ${
              socialFormat === 'feed' ? 'aspect-[4/5]' : 'aspect-[9/16]'
            }`}
          >
            <div className="flex items-center justify-between">
              <BrandWordmark fontSize={16} className="text-[#FFFFFF]" />
              <span className="text-[11px] text-white/55">Made in Nigeria</span>
            </div>

            <div>
              <div
                className="text-[24px] sm:text-[26px] leading-[1.2] tracking-[-0.02em]"
                style={{ fontFamily: SOHNE_BREIT, fontWeight: 400 }}
              >
                Clinical wear, considered from the first stitch to the last hour of call.
              </div>
              <p className="mt-4 text-[12.5px] leading-[1.65] text-white/65">
                Small-batch tailoring across Sana™, Vena™, and Mora™.
              </p>
            </div>

            <div className="flex items-center justify-between text-[11.5px] text-white/60">
              <span>mabelwear.com</span>
              <span className="rounded-full bg-white/14 px-3 py-1 text-white">Shop Collection</span>
            </div>
          </div>
        </div>
      </ChapterSection>
      )}

      {/* 09 · IMAGERY DIRECTION */}
      {showImagery && (
      <ChapterSection
        id="imagery"
        eyebrow="09 · Photography"
        title="Imagery Direction"
        intro="Two registers: 35mm analog film for campaigns, seamless studio for e-commerce."
      >
        <div className="grid grid-cols-1 gap-5 lg:grid-cols-2">
          <div className="bg-[#F5F6F8] p-5">
            <div className="grid grid-cols-2 gap-2">
              <ImageWithSkeleton
                src={heroFilmTest}
                alt="35mm Film editorial portrait"
                containerClassName="aspect-[3/4]"
                className="object-[50%_18%]"
              />
              <ImageWithSkeleton
                src={sanaCampaignHero}
                alt="35mm Film seated editorial"
                containerClassName="aspect-[3/4]"
                className="object-[50%_20%]"
              />
            </div>
            <div className="mt-4 flex items-baseline justify-between gap-2">
              <span className="text-[13.5px] text-[#141923]">35mm Film Editorial</span>
              <span className="text-[11.5px] text-[#5F6672]">Campaigns &amp; covers</span>
            </div>
          </div>

          <div className="bg-[#F5F6F8] p-5">
            <div className="grid grid-cols-3 gap-2">
              <ImageWithSkeleton
                src={modelNavyPintuckNew}
                alt="Midnight Navy studio look"
                containerClassName="aspect-[3/4]"
                className="object-top"
              />
              <ImageWithSkeleton
                src={modelOliveCargoNew}
                alt="Deep Olive studio look"
                containerClassName="aspect-[3/4]"
                className="object-top"
              />
              <ImageWithSkeleton
                src={modelMoraMale}
                alt="Mora Chalk White wardcoat studio look"
                containerClassName="aspect-[3/4]"
                className="object-top"
              />
            </div>
            <div className="mt-4 flex items-baseline justify-between gap-2">
              <span className="text-[13.5px] text-[#141923]">Clean Seamless Studio</span>
              <span className="text-[11.5px] text-[#5F6672]">Shop grid &amp; PDP</span>
            </div>
          </div>
        </div>

        <div className="mt-5 grid grid-cols-2 gap-3.5 lg:grid-cols-4">
          <div className="bg-[#F5F6F8] p-3.5">
            <div className="relative aspect-[3/4] overflow-hidden bg-[#EAECEF]">
              <img
                src={modelSanaTopNew}
                alt="Correct framing with headroom"
                className="h-full w-full object-cover object-[50%_12%]"
              />
            </div>
            <div className="mt-2.5 flex items-center gap-1.5 text-[11.5px] text-[#141923]">
              <Check className="h-3.5 w-3.5 text-[#0F1D3D]" strokeWidth={2} />
              <span>Generous headroom</span>
            </div>
          </div>

          <div className="bg-[#F5F6F8] p-3.5">
            <div className="relative aspect-[3/4] overflow-hidden bg-[#EAECEF]">
              <img
                src={studioMoraFemale}
                alt="Correct full-length studio balance"
                className="h-full w-full object-cover object-top"
              />
            </div>
            <div className="mt-2.5 flex items-center gap-1.5 text-[11.5px] text-[#141923]">
              <Check className="h-3.5 w-3.5 text-[#0F1D3D]" strokeWidth={2} />
              <span>Sharp 0px silhouette</span>
            </div>
          </div>

          <div className="bg-[#F5F6F8] p-3.5">
            <div className="relative aspect-[3/4] overflow-hidden bg-[#EAECEF]">
              <img
                src={modelSanaTopNew}
                alt="Incorrect tightly cropped head"
                className="h-full w-full scale-[1.55] object-cover object-[50%_75%]"
              />
            </div>
            <div className="mt-2.5 flex items-center gap-1.5 text-[11.5px] text-[#4A181D]">
              <X className="h-3.5 w-3.5" strokeWidth={2} />
              <span>Never crop crown</span>
            </div>
          </div>

          <div className="bg-[#F5F6F8] p-3.5">
            <div className="relative aspect-[3/4] overflow-hidden bg-[#EAECEF]">
              <img
                src={modelOliveCargoNew}
                alt="Incorrect over-processed contrast filter"
                className="h-full w-full object-cover object-top saturate-[2.1] contrast-[1.45] hue-rotate-15"
              />
            </div>
            <div className="mt-2.5 flex items-center gap-1.5 text-[11.5px] text-[#4A181D]">
              <X className="h-3.5 w-3.5" strokeWidth={2} />
              <span>No heavy colour grading</span>
            </div>
          </div>
        </div>
      </ChapterSection>
      )}
    </>
  );
}

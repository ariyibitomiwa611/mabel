import { ArrowLeft } from 'lucide-react';
import { BrandWordmark, LockedFaviconBadge } from './brandbook/BrandBookPrimitives';
import { SAANS, SOHNE_BREIT } from './MabelChrome';

interface LogoSpecSheetProps {
  onBackHome: () => void;
}

export function LogoSpecSheet({ onBackHome }: LogoSpecSheetProps) {
  return (
    <div
      className="min-h-screen bg-[#FFFFFF] pt-24 pb-28 text-[#141923] sm:pt-28"
      style={{ fontFamily: SAANS, fontWeight: 500 }}
    >
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8">
        <button
          type="button"
          onClick={onBackHome}
          className="inline-flex items-center gap-2 text-[12.5px] text-[#5F6672] transition-colors hover:text-[#141923] cursor-pointer"
        >
          <ArrowLeft className="h-3.5 w-3.5" strokeWidth={1.6} aria-hidden="true" />
          <span>Back to Storefront</span>
        </button>

        <div className="mt-8 mb-12">
          <div className="text-[12px] text-[#5F6672]">
            Mabel Brand Identity · Locked Master Specification
          </div>
          <h1
            className="mt-2 text-[32px] sm:text-[42px] leading-[1.08] tracking-[-0.025em] text-[#141923]"
            style={{ fontFamily: SOHNE_BREIT, fontWeight: 400 }}
          >
            Circle &amp; Eclipse Lockup
          </h1>
          <p className="mt-3 max-w-[660px] text-[13.5px] leading-[1.7] text-[#5F6672]">
            Locked identity across storefront, favicons, woven labels, and packaging — the{' '}
            <span className="text-[#141923]">v1c Circle &amp; Eclipse</span> mark paired with
            lowercase <span className="text-[#141923]">mabel</span> in Söhne Breit 500.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-4 lg:grid-cols-3">
          <div className="flex flex-col items-center justify-center bg-[#F5F6F8] px-8 py-16">
            <BrandWordmark markHeight={32} fontSize={40} gap={11} className="text-[#141923]" />
            <span className="mt-8 text-[11.5px] text-[#5F6672]">Primary Ink #141923</span>
          </div>

          <div className="flex flex-col items-center justify-center bg-[#0F1D3D] px-8 py-16">
            <BrandWordmark markHeight={32} fontSize={40} gap={11} className="text-[#FFFFFF]" />
            <span className="mt-8 text-[11.5px] text-white/60">
              Reversed #FFFFFF on #0F1D3D
            </span>
          </div>

          <div className="flex flex-col items-center justify-center bg-[#F5F6F8] px-8 py-12">
            <div className="flex items-end gap-5">
              <div className="flex flex-col items-center gap-2">
                <LockedFaviconBadge size={88} />
                <span className="text-[11px] tabular-nums text-[#5F6672]">512px</span>
              </div>
              <div className="flex flex-col items-center gap-2">
                <LockedFaviconBadge size={44} />
                <span className="text-[11px] tabular-nums text-[#5F6672]">48px</span>
              </div>
              <div className="flex flex-col items-center gap-2">
                <LockedFaviconBadge size={32} />
                <span className="text-[11px] tabular-nums text-[#5F6672]">32px</span>
              </div>
              <div className="flex flex-col items-center gap-2">
                <LockedFaviconBadge size={16} />
                <span className="text-[11px] tabular-nums text-[#5F6672]">16px</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

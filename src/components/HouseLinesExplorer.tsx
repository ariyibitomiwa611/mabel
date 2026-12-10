import { motion } from 'framer-motion';
import type { LineName } from '../types';
import {
  EDITORIAL_EASE,
  SAANS,
  SOHNE_BREIT,
  type MabelNavOptions,
} from './MabelChrome';

import modelSanaTopNew from '../assets/nb3/direction_f/model-sana-top-new.jpg';
import modelSanaCrossfrontNew from '../assets/nb3/direction_f/model-sana-crossfront-new.jpg';
import modelVenaMandarinNew from '../assets/nb3/direction_f/model-vena-mandarin-new.jpg';
import modelOliveCargoNew from '../assets/nb3/direction_f/model-olive-cargo-new.jpg';
import studioMora from '../assets/nb3/direction_f/vis-04-mora-wardcoat-studio.jpg';
import modelMoraWardcoatMale from '../assets/nb3/direction_f/model-mora-wardcoat-male.jpg';

type LineKey = 'sana' | 'vena' | 'mora';

interface LineSpec {
  key: LineKey;
  label: LineName;
  tagline: string;
  description: string;
  cta: string;
  leftImage: string;
  leftAlt: string;
  leftPos: string;
  rightImage: string;
  rightAlt: string;
  rightPos: string;
}

const LINE_ORDER: LineKey[] = ['sana', 'vena', 'mora'];

const LINES: Record<LineKey, LineSpec> = {
  sana: {
    key: 'sana',
    label: 'Sana™',
    tagline: 'Everyday minimalism',
    description:
      'Mitered V-necks, cross-front wraps, and wide-leg pintuck trousers cut for effortless drape.',
    cta: 'Explore Sana™',
    leftImage: modelSanaTopNew,
    leftAlt: 'Sana tailored mitered V-neck scrub top in Oxblood',
    leftPos: 'object-[50%_10%]',
    rightImage: modelSanaCrossfrontNew,
    rightAlt: 'Sana cross-front wrap scrub set in Oxblood',
    rightPos: 'object-top',
  },
  vena: {
    key: 'vena',
    label: 'Vena™',
    tagline: 'Call duty & utility',
    description:
      'Collarless mandarin bands, cuffed joggers, and six-pocket cargos built for overnight shifts.',
    cta: 'Explore Vena™',
    leftImage: modelVenaMandarinNew,
    leftAlt: 'Vena collarless mandarin band scrub set in Obsidian Charcoal',
    leftPos: 'object-top',
    rightImage: modelOliveCargoNew,
    rightAlt: 'Vena six-pocket utility cargo scrub set in Deep Olive',
    rightPos: 'object-top',
  },
  mora: {
    key: 'mora',
    label: 'Mora™',
    tagline: 'Structured outerwear',
    description:
      'Coat-weight longline wardcoats and cropped round jackets tailored to stand on their own.',
    cta: 'Explore Mora™',
    leftImage: studioMora,
    leftAlt: 'Mora structured longline wardcoat in Chalk White',
    leftPos: 'object-top',
    rightImage: modelMoraWardcoatMale,
    rightAlt: 'Mora menswear structured clinical wardcoat in Chalk White',
    rightPos: 'object-top',
  },
};

interface HouseLinesExplorerProps {
  onOpenShop: (opts?: MabelNavOptions) => void;
}

export function HouseLinesExplorer({ onOpenShop }: HouseLinesExplorerProps) {
  return (
    <section
      id="the-lines"
      aria-label="The House Lines"
      className="mx-auto mb-24 max-w-[1520px] px-5 sm:mb-32 sm:px-8"
      style={{ fontFamily: SAANS, fontWeight: 500 }}
    >
      <div className="mb-8">
        <h2
          className="text-[20px] sm:text-[23px] leading-[1.15] tracking-[-0.02em] text-[#141923]"
          style={{ fontFamily: SOHNE_BREIT, fontWeight: 400 }}
        >
          The House Lines
        </h2>
      </div>

      <div className="space-y-4">
        {LINE_ORDER.map((key, idx) => {
          const line = LINES[key];
          const reverse = idx % 2 === 1;
          return (
            <motion.article
              key={key}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.52, ease: EDITORIAL_EASE }}
              className="grid grid-cols-1 gap-2 lg:grid-cols-12"
            >
              {/* Copy Panel */}
              <div
                className={`flex flex-col justify-between bg-[#F5F6F8] p-8 sm:p-12 lg:col-span-5 ${
                  reverse ? 'lg:order-2' : 'lg:order-1'
                }`}
              >
                <div>
                  <span className="text-[12px] text-[#5F6672]">{line.tagline}</span>
                  <h3
                    className="mt-2 text-[30px] sm:text-[38px] leading-[1.1] tracking-[-0.025em] text-[#141923]"
                    style={{ fontFamily: SOHNE_BREIT, fontWeight: 400 }}
                  >
                    {line.label}
                  </h3>
                  <p className="mt-4 max-w-[360px] text-[13px] leading-[1.7] text-[#5F6672]">
                    {line.description}
                  </p>
                </div>

                <div className="mt-10">
                  <button
                    type="button"
                    onClick={() => onOpenShop({ line: line.label })}
                    className="inline-flex h-[38px] items-center justify-center rounded-full bg-[#0F1D3D] px-6 text-[12.5px] text-[#FFFFFF] transition-colors hover:bg-[#192B54] cursor-pointer"
                  >
                    {line.cta}
                  </button>
                </div>
              </div>

              {/* 2-Up Studio Diptych */}
              <div
                className={`grid grid-cols-2 gap-2 lg:col-span-7 ${
                  reverse ? 'lg:order-1' : 'lg:order-2'
                }`}
              >
                <button
                  type="button"
                  onClick={() => onOpenShop({ line: line.label })}
                  aria-label={`View ${line.label} campaign`}
                  className="group aspect-[3/4] w-full overflow-hidden bg-[#EAECEF] cursor-pointer"
                >
                  <img
                    src={line.leftImage}
                    alt={line.leftAlt}
                    loading="lazy"
                    className={`h-full w-full object-cover transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.025] ${line.leftPos}`}
                  />
                </button>
                <button
                  type="button"
                  onClick={() => onOpenShop({ line: line.label })}
                  aria-label={`Explore ${line.label} collection`}
                  className="group aspect-[3/4] w-full overflow-hidden bg-[#EAECEF] cursor-pointer"
                >
                  <img
                    src={line.rightImage}
                    alt={line.rightAlt}
                    loading="lazy"
                    className={`h-full w-full object-cover transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.025] ${line.rightPos}`}
                  />
                </button>
              </div>
            </motion.article>
          );
        })}
      </div>
    </section>
  );
}

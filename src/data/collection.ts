import { MABEL_MEDIA, type GarmentMediaSlot } from './media';
import type {
  CategoryFilter,
  CollectionName,
  ColorVariant,
  Garment,
  HouseColorName,
} from '../types';

export const ANNOUNCEMENT_TEXT =
  'Complimentary delivery in Lagos · Custom hem tailoring on all sets & trousers';

export const HOUSE_COLOR_HEX: Record<HouseColorName, string> = {
  'Midnight Navy': '#0F1D3D',
  'Deep Olive': '#2B3022',
  Oxblood: '#4A181D',
  Espresso: '#32231B',
  'Warm Stone': '#D8CFC2',
  'Obsidian Charcoal': '#1E1F22',
  'Chalk White': '#F5F4F0',
};

export const HOUSE_COLORS: HouseColorName[] = [
  'Midnight Navy',
  'Deep Olive',
  'Oxblood',
  'Espresso',
  'Warm Stone',
  'Obsidian Charcoal',
  'Chalk White',
];

const CORE_SIZES = ['XS', 'S', 'M', 'L', 'XL', 'XXL'];
const CORE_FOUR: HouseColorName[] = [
  'Midnight Navy',
  'Deep Olive',
  'Oxblood',
  'Espresso',
];
const MONOLITH_COLORS: HouseColorName[] = [
  'Deep Olive',
  'Espresso',
  'Obsidian Charcoal',
  'Warm Stone',
  'Oxblood',
];
const NOCTURNE_COLORS: HouseColorName[] = [
  'Obsidian Charcoal',
  'Midnight Navy',
  'Oxblood',
  'Espresso',
];
const ATELIER_COLORS: HouseColorName[] = [
  'Chalk White',
  'Warm Stone',
  'Obsidian Charcoal',
  'Midnight Navy',
];

function buildColorVariants(
  garmentId: keyof typeof MABEL_MEDIA.garments,
  names: HouseColorName[],
): ColorVariant[] {
  const slot: GarmentMediaSlot = MABEL_MEDIA.garments[garmentId];
  return names.map((name) => {
    const colorOverride = slot.byColor?.[name];
    return {
      name,
      hex: HOUSE_COLOR_HEX[name],
      modelImage: colorOverride?.model,
      flatImage: colorOverride?.detail,
      wideLegImage: colorOverride?.wideLeg,
      taperedImage: colorOverride?.tapered,
    };
  });
}

export const HERO_CAMPAIGN = {
  leftImage: MABEL_MEDIA.hero.left,
  leftAlt: 'Mabel female model wearing Oxblood tailored cross-front clinical scrubs',
  rightImage: MABEL_MEDIA.hero.right,
  rightAlt: 'Mabel male model wearing Deep Olive Monolith double-flap utility scrubs',
  headline: 'Clinical Tailoring and Everyday Form.',
  paragraphs: [
    'Mabel is a Nigerian clinical atelier cutting small-batch scrubs, separates, and structured wardcoats from one heavy-drape, four-way stretch matte twill.',
    'Built across four distinct lines, Paparazzi minimalism, Monolith utility storage, Nocturne collarless call-wear, and the Atelier Wardcoat edit, every trouser includes tailored inseam sizing.',
  ],
  ctaLabel: 'Shop Now',
};

export const CATEGORY_TILES: {
  id: Exclude<CategoryFilter, 'all'>;
  label: string;
  image: string;
  alt: string;
}[] = [
  {
    id: 'sets',
    label: 'Scrub Sets',
    image: MABEL_MEDIA.categories.sets,
    alt: 'Mabel female model wearing a Midnight Navy tailored two-piece clinical scrub set',
  },
  {
    id: 'tops',
    label: 'Scrub Tops',
    image: MABEL_MEDIA.categories.tops,
    alt: 'Mabel female model wearing an Oxblood cross-front clinical scrub top',
  },
  {
    id: 'pants',
    label: 'Scrub Pants',
    image: MABEL_MEDIA.categories.pants,
    alt: 'Mabel male model wearing Deep Olive six-pocket cargo scrub trousers',
  },
  {
    id: 'wardcoats',
    label: 'Wardcoats',
    image: MABEL_MEDIA.categories.wardcoats,
    alt: 'Mabel female model wearing a tailored Chalk White notched-lapel wardcoat over Midnight Navy scrubs',
  },
];

export type CollectionHighlightIcon =
  | 'scissors'
  | 'eyeoff'
  | 'sliders'
  | 'ruler'
  | 'layoutgrid'
  | 'layers'
  | 'shield'
  | 'moon'
  | 'move'
  | 'wind';

export interface CollectionFeature {
  id: string;
  number: '01' | '02' | '03' | '04';
  title: CollectionName;
  subtitle: string;
  description: string;
  shortCampaignLine: string;
  campaignParagraph: string;
  highlights: {
    icon: CollectionHighlightIcon;
    title: string;
    detail: string;
  }[];
  ctaLabel: string;
  collectionFilter: CollectionName;
  image: string;
  alt: string;
}

export const COLLECTION_FEATURES: CollectionFeature[] = [
  {
    id: 'paparazzi-feature',
    number: '01',
    title: 'Paparazzi',
    subtitle: 'Concealed pockets, fluid drape',
    description:
      'Ready-to-wear minimalism with concealed welt pockets, mitered V-necks, and fluid pintuck trousers.',
    shortCampaignLine:
      'Tailored everyday scrubs with clean lines, hidden pockets, and a fluid fit.',
    campaignParagraph:
      'Cut to read like tailored ready-to-wear from consultation rooms into evening plans. Paparazzi replaces exposed utility hardware with mitered V-necks, concealed chest welt pockets, and fluid pintuck trousers cut in our matte four-way stretch twill.',
    highlights: [
      {
        icon: 'scissors',
        title: 'Mitered & Split Necklines',
        detail: 'Geometric V-neck and cross-front collars engineered to lie flat without gaping.',
      },
      {
        icon: 'eyeoff',
        title: 'Concealed Chest Welts',
        detail: 'Hidden chest and side-seam pocketing keeps the outer silhouette unbroken.',
      },
      {
        icon: 'sliders',
        title: 'Dual Trouser Architecture',
        detail: 'Choose wide-leg pintuck or cigarette taper cuts with independent top and bottom sizing.',
      },
      {
        icon: 'ruler',
        title: 'Custom Inseam Tailoring',
        detail: 'Cut to Petite 28", Regular 30", or Tall 32" lengths prior to dispatch.',
      },
    ],
    ctaLabel: 'Explore Paparazzi',
    collectionFilter: 'Paparazzi',
    image: MABEL_MEDIA.collections.paparazzi,
    alt: 'Mabel Paparazzi tailored clinical look',
  },
  {
    id: 'monolith-feature',
    number: '02',
    title: 'Monolith',
    subtitle: 'Double-flap utility pockets',
    description:
      'Architectural utility cut with double-flap chest pockets, bellows storage, and reinforced cargo trousers.',
    shortCampaignLine:
      'Built for heavy shifts. Structured cuts with deep, secure cargo pockets for everything you carry on duty.',
    campaignParagraph:
      'Engineered for high-volume ward rounds, surgical prep, and clinicians carrying daily instruments. Monolith anchors its heavy-drape matte twill with double-flap chest pockets, pleated bellows storage, and six-pocket cargo trousers built not to sag under load.',
    highlights: [
      {
        icon: 'layoutgrid',
        title: 'Six-Pocket Storage',
        detail: 'Structured hip, thigh cargo, and back welt compartments distribute device weight evenly.',
      },
      {
        icon: 'layers',
        title: 'Double-Flap Chest Entry',
        detail: 'Dual chest compartments and integrated pen slots secured with tonal lockstitching.',
      },
      {
        icon: 'shield',
        title: 'Bar-Tacked Stress Points',
        detail: 'Reinforced corners and D-ring badge tabs hold shears, penlights, and phones cleanly.',
      },
      {
        icon: 'ruler',
        title: 'Flat-Front Tailored Waist',
        detail: 'Smooth flat waistbands paired with Petite, Regular, and Tall inseam options.',
      },
    ],
    ctaLabel: 'Explore Monolith',
    collectionFilter: 'Monolith',
    image: MABEL_MEDIA.collections.monolith,
    alt: 'Mabel Monolith double-flap cargo pocket detail',
  },
  {
    id: 'nocturne-feature',
    number: '03',
    title: 'Nocturne',
    subtitle: 'Collarless call-duty form',
    description:
      'Collarless mandarin plackets and sculpted raglan crew tops engineered for overnight ward calls and theatre.',
    shortCampaignLine:
      'Collarless, breathable silhouettes made for long call nights, theatre hours, and unrestricted movement.',
    campaignParagraph:
      'Designed around uninterrupted movement on overnight ward calls and long theatre lists. Nocturne pairs collarless mandarin plackets and sculpted raglan crew tops with cuffed tapered trousers that sit cleanly above surgical clogs and trainers.',
    highlights: [
      {
        icon: 'moon',
        title: 'Collarless Call Necklines',
        detail: 'Mandarin band plackets and soft raglan crews eliminate collar friction under gowns.',
      },
      {
        icon: 'move',
        title: 'Gusseted Armholes',
        detail: 'Articulated underarm panels give full overhead reach without lifting the hemline.',
      },
      {
        icon: 'wind',
        title: 'Four-Way Stretch Twill',
        detail: 'Breathable matte poly-rayon rebounds cleanly from twelve-hour shifts and call bags.',
      },
      {
        icon: 'scissors',
        title: 'Cuffed Taper Profile',
        detail: 'Streamlined ankle cuffs keep hems off theatre floors while holding leg volume.',
      },
    ],
    ctaLabel: 'Explore Nocturne',
    collectionFilter: 'Nocturne',
    image: MABEL_MEDIA.collections.nocturne,
    alt: 'Mabel Nocturne collarless call-duty silhouette',
  },
  {
    id: 'atelier-feature',
    number: '04',
    title: 'Atelier',
    subtitle: 'Structured clinical outerwear',
    description:
      'Structured coat-weight clinical outerwear cut with notched lapels to layer over any scrub silhouette.',
    shortCampaignLine:
      'Structured lab coats and round jackets tailored to layer cleanly over any scrub set.',
    campaignParagraph:
      'Coat-weight clinical outerwear conceived to layer cleanly over scrubs, knitwear, and everyday separates. Cut from structured cotton-twill with notched lapels, concealed horn closures, and open armhole pitch so scrub sleeves never bunch underneath.',
    highlights: [
      {
        icon: 'layers',
        title: 'Coat-Weight Cotton Twill',
        detail: 'Structured heavy cloth maintains lapel roll and crisp sleeve shape all day.',
      },
      {
        icon: 'eyeoff',
        title: 'Concealed Horn Placket',
        detail: 'Covered front closures hide hardware and protect surfaces during ward exams.',
      },
      {
        icon: 'layoutgrid',
        title: 'Deep Slant Welts',
        detail: 'Angled outer pockets and internal stethoscope sleeves store tools securely.',
      },
      {
        icon: 'sliders',
        title: 'Longline & Cropped Cuts',
        detail: 'Offered in a full calf-grazing wardcoat and a hip-length round chore jacket.',
      },
    ],
    ctaLabel: 'EXPLORE ATELIER',
    collectionFilter: 'Atelier',
    image: MABEL_MEDIA.collections.atelier,
    alt: 'Mabel Atelier wardcoat layering portrait',
  },
];

export const EDITORIAL_LOOKS = [
  {
    id: 'look-paparazzi-navy',
    title: '01 · Paparazzi & Atelier Pairing',
    image: MABEL_MEDIA.looks.paparazziNavy,
    alt: 'Mabel Paparazzi midnight navy clinical look',
    itemIds: [
      'paparazzi-mitered-v-top',
      'paparazzi-wide-pintuck-pant',
      'atelier-longline-wardcoat-women',
    ],
  },
  {
    id: 'look-monolith-olive',
    title: '02 · Monolith Utility Pairing',
    image: MABEL_MEDIA.looks.monolithOlive,
    alt: 'Mabel Monolith deep olive utility look',
    itemIds: [
      'monolith-double-flap-top',
      'monolith-six-pocket-pant',
      'atelier-round-jacket-men',
    ],
  },
  {
    id: 'look-nocturne-atelier',
    title: '03 · Nocturne Call Pairing',
    image: MABEL_MEDIA.looks.nocturneAtelier,
    alt: 'Mabel Nocturne collarless set paired with Atelier outerwear',
    itemIds: [
      'nocturne-mandarin-top',
      'nocturne-cuffed-pant',
      'atelier-longline-wardcoat-men',
    ],
  },
];

// Local preview fixture quotes for pre-launch layout inspection.
export const REVIEWS: {
  id: string;
  quote: string;
  author: string;
  productId: string;
}[] = [
  {
    id: 'review-1',
    quote:
      'Wore the Paparazzi Classic Set through a twelve-hour ward call. The twill holds its pintuck drape without clinging and stays breathable all afternoon.',
    author: 'Dr. Tolu A. · Medical Officer, Lagos',
    productId: 'paparazzi-classic-set',
  },
  {
    id: 'review-2',
    quote:
      'Monolith double-flap pockets hold a phone, penlight, and shears without pulling the neckline forward on busy surgical rounds.',
    author: 'Nurse Chidinma O. · Theatre & ICU',
    productId: 'monolith-bellows-tunic-top',
  },
  {
    id: 'review-3',
    quote:
      'Finally a cuffed trouser that stays streamlined in theatre clogs and trainers instead of pooling at the ankle. Ordered a second pair to rotate.',
    author: 'Dr. Ibrahim K. · General Surgery',
    productId: 'nocturne-cuffed-pant',
  },
  {
    id: 'review-4',
    quote:
      'Choosing a Medium top with a Large Tall-inseam trouser inside one set solved the tailoring compromise I usually face on scrub orders.',
    author: 'Dr. Kemi F. · Paediatrics',
    productId: 'paparazzi-taper-set',
  },
  {
    id: 'review-5',
    quote:
      'The matte twill keeps its deep colour after repeated hospital washes and resists creasing straight out of an overnight call bag.',
    author: 'Pharm. Damilola B. · Clinical Pharmacy',
    productId: 'monolith-cargo-set',
  },
  {
    id: 'review-6',
    quote:
      'The Atelier Longline Wardcoat sits cleanly over a scrub collar without bunching at the shoulders. It wears like proper tailored outerwear.',
    author: 'Dr. Zainab M. · Internal Medicine',
    productId: 'atelier-longline-wardcoat-women',
  },
];

export const BRAND_STORY = {
  image: MABEL_MEDIA.story.portrait,
  alt: 'Mabel seated studio portrait in tailored deep olive garments',
  pullQuote:
    'Clinical uniforms should carry the discipline of fine tailoring. Mabel cuts grounded silhouettes from one matte cloth built for long shifts and life beyond the ward.',
  fullHeading: 'Our Atelier Model',
  fullBody:
    'Mabel operates as a modular Nigerian clinical atelier. Rather than scattering production across dozens of unpredictable fabrics, we dye one heavy-drape four-way stretch matte twill across disciplined house colours and differentiate each line through collar architecture, pocket engineering, and trouser cut. Every piece is cut in small batches with bespoke Petite, Regular, and Tall hem tailoring.',
};

export const CATALOG: Garment[] = [
  // =========================================================================
  // 01 · PAPARAZZI (Tailored Ready-to-Wear Minimalism)
  // =========================================================================
  {
    id: 'paparazzi-classic-set',
    title: 'Sana™ Wide-Leg Pintuck Set',
    collectionNumber: '01',
    collectionName: 'Paparazzi',
    line: 'Sana™',
    colorName: 'Midnight Navy',
    availableColors: buildColorVariants('paparazzi-classic-set', CORE_FOUR),
    gender: 'women',
    category: 'sets',
    priceNaira: 145000,
    fabric: 'Four-way stretch matte poly-rayon twill',
    flatImage: MABEL_MEDIA.garments['paparazzi-classic-set'].detail,
    modelImage: MABEL_MEDIA.garments['paparazzi-classic-set'].model,
    wideLegImage: MABEL_MEDIA.garments['paparazzi-classic-set'].wideLeg,
    taperedImage: MABEL_MEDIA.garments['paparazzi-classic-set'].tapered,
    alt: 'Mabel Paparazzi Classic Set with mitered V-neck and wide-leg pintuck trouser',
    sizes: CORE_SIZES,
    supportsInseam: true,
    supportsTrouserStyle: true,
    completeLookId: 'atelier-longline-wardcoat-women',
    mixMatchIds: [
      'paparazzi-mitered-v-top',
      'monolith-utility-pant',
      'nocturne-raglan-top',
      'atelier-longline-wardcoat-women',
    ],
  },
  {
    id: 'paparazzi-taper-set',
    title: 'Sana™ Taper Set',
    collectionNumber: '01',
    collectionName: 'Paparazzi',
    line: 'Sana™',
    colorName: 'Deep Olive',
    availableColors: buildColorVariants('paparazzi-taper-set', CORE_FOUR),
    gender: 'men',
    category: 'sets',
    priceNaira: 145000,
    fabric: 'Four-way stretch matte poly-rayon twill',
    flatImage: MABEL_MEDIA.garments['paparazzi-taper-set'].detail,
    modelImage: MABEL_MEDIA.garments['paparazzi-taper-set'].model,
    wideLegImage: MABEL_MEDIA.garments['paparazzi-taper-set'].wideLeg,
    taperedImage: MABEL_MEDIA.garments['paparazzi-taper-set'].tapered,
    alt: 'Mabel Paparazzi Taper Set with split-V collar and cigarette trouser',
    sizes: CORE_SIZES,
    supportsInseam: true,
    supportsTrouserStyle: true,
    completeLookId: 'atelier-round-jacket-men',
    mixMatchIds: [
      'paparazzi-split-v-top',
      'monolith-six-pocket-pant',
      'nocturne-mandarin-top',
      'atelier-longline-wardcoat-men',
    ],
  },
  {
    id: 'paparazzi-crossfront-set',
    title: 'Sana™ Cross-Front Set',
    collectionNumber: '01',
    collectionName: 'Paparazzi',
    line: 'Sana™',
    colorName: 'Oxblood',
    availableColors: buildColorVariants('paparazzi-crossfront-set', CORE_FOUR),
    gender: 'women',
    category: 'sets',
    priceNaira: 155000,
    fabric: 'Four-way stretch matte poly-rayon twill',
    flatImage: MABEL_MEDIA.garments['paparazzi-crossfront-set'].detail,
    modelImage: MABEL_MEDIA.garments['paparazzi-crossfront-set'].model,
    wideLegImage: MABEL_MEDIA.garments['paparazzi-crossfront-set'].wideLeg,
    taperedImage: MABEL_MEDIA.garments['paparazzi-crossfront-set'].tapered,
    alt: 'Mabel Paparazzi Cross-Front Set with asymmetric wrap V-neck and wide-band pleated trouser',
    sizes: CORE_SIZES,
    supportsInseam: true,
    supportsTrouserStyle: true,
    completeLookId: 'atelier-round-jacket-women',
    mixMatchIds: [
      'paparazzi-wide-pintuck-pant',
      'monolith-bellows-tunic-top',
      'nocturne-raglan-set',
      'atelier-longline-wardcoat-women',
    ],
  },
  {
    id: 'paparazzi-mitered-v-top',
    title: 'Sana™ Cross-Front Top',
    collectionNumber: '01',
    collectionName: 'Paparazzi',
    line: 'Sana™',
    colorName: 'Oxblood',
    availableColors: buildColorVariants('paparazzi-mitered-v-top', CORE_FOUR),
    gender: 'women',
    category: 'tops',
    priceNaira: 75000,
    fabric: 'Four-way stretch matte poly-rayon twill',
    flatImage: MABEL_MEDIA.garments['paparazzi-mitered-v-top'].detail,
    modelImage: MABEL_MEDIA.garments['paparazzi-mitered-v-top'].model,
    alt: 'Mabel Paparazzi Mitered V-Neck scrub top with concealed chest welt pocket',
    sizes: CORE_SIZES,
    completeLookId: 'paparazzi-wide-pintuck-pant',
    mixMatchIds: [
      'monolith-utility-pant',
      'nocturne-raglan-top',
      'atelier-longline-wardcoat-women',
      'paparazzi-classic-set',
    ],
  },
  {
    id: 'paparazzi-split-v-top',
    title: 'Sana™ Split-V Top',
    collectionNumber: '01',
    collectionName: 'Paparazzi',
    line: 'Sana™',
    colorName: 'Deep Olive',
    availableColors: buildColorVariants('paparazzi-split-v-top', CORE_FOUR),
    gender: 'men',
    category: 'tops',
    priceNaira: 75000,
    fabric: 'Four-way stretch matte poly-rayon twill',
    flatImage: MABEL_MEDIA.garments['paparazzi-split-v-top'].detail,
    modelImage: MABEL_MEDIA.garments['paparazzi-split-v-top'].model,
    alt: 'Mabel Paparazzi Split-V scrub top with dropped shoulder tailoring',
    sizes: CORE_SIZES,
    completeLookId: 'paparazzi-cigarette-pant',
    mixMatchIds: [
      'monolith-six-pocket-pant',
      'nocturne-cuffed-pant',
      'atelier-round-jacket-men',
      'paparazzi-taper-set',
    ],
  },
  {
    id: 'paparazzi-wide-pintuck-pant',
    title: 'Sana™ Wide-Leg Pintuck Trouser',
    collectionNumber: '01',
    collectionName: 'Paparazzi',
    line: 'Sana™',
    colorName: 'Midnight Navy',
    availableColors: buildColorVariants('paparazzi-wide-pintuck-pant', CORE_FOUR),
    gender: 'women',
    category: 'pants',
    priceNaira: 82000,
    fabric: 'Four-way stretch matte poly-rayon twill',
    flatImage: MABEL_MEDIA.garments['paparazzi-wide-pintuck-pant'].detail,
    modelImage: MABEL_MEDIA.garments['paparazzi-wide-pintuck-pant'].model,
    alt: 'Mabel Paparazzi Wide-Leg Pintuck clinical trouser',
    sizes: CORE_SIZES,
    supportsInseam: true,
    completeLookId: 'paparazzi-mitered-v-top',
    mixMatchIds: [
      'monolith-bellows-tunic-top',
      'nocturne-raglan-top',
      'atelier-longline-wardcoat-women',
      'paparazzi-classic-set',
    ],
  },
  {
    id: 'paparazzi-cigarette-pant',
    title: 'Sana™ Cigarette Taper Trouser',
    collectionNumber: '01',
    collectionName: 'Paparazzi',
    line: 'Sana™',
    colorName: 'Deep Olive',
    availableColors: buildColorVariants('paparazzi-cigarette-pant', CORE_FOUR),
    gender: 'men',
    category: 'pants',
    priceNaira: 82000,
    fabric: 'Four-way stretch matte poly-rayon twill',
    flatImage: MABEL_MEDIA.garments['paparazzi-cigarette-pant'].detail,
    modelImage: MABEL_MEDIA.garments['paparazzi-cigarette-pant'].model,
    alt: 'Mabel Paparazzi Cigarette Taper scrub pant with ankle slits',
    sizes: CORE_SIZES,
    supportsInseam: true,
    completeLookId: 'paparazzi-split-v-top',
    mixMatchIds: [
      'monolith-double-flap-top',
      'nocturne-mandarin-top',
      'atelier-longline-wardcoat-men',
      'paparazzi-taper-set',
    ],
  },

  // =========================================================================
  // 02 · MONOLITH (Architectural Utility & Heavy Storage)
  // =========================================================================
  {
    id: 'monolith-cargo-set',
    title: 'Vena™ Six-Pocket Cargo Set',
    collectionNumber: '02',
    collectionName: 'Monolith',
    line: 'Vena™',
    colorName: 'Deep Olive',
    availableColors: buildColorVariants('monolith-cargo-set', MONOLITH_COLORS),
    gender: 'men',
    category: 'sets',
    priceNaira: 160000,
    fabric: 'Heavy-drape four-way stretch matte twill',
    flatImage: MABEL_MEDIA.garments['monolith-cargo-set'].detail,
    modelImage: MABEL_MEDIA.garments['monolith-cargo-set'].model,
    alt: 'Mabel Monolith Cargo Set with double-flap chest pocket and 6-pocket cargo pant',
    sizes: CORE_SIZES,
    supportsInseam: true,
    completeLookId: 'atelier-round-jacket-men',
    mixMatchIds: [
      'monolith-double-flap-top',
      'monolith-six-pocket-pant',
      'paparazzi-split-v-top',
      'nocturne-cuffed-pant',
    ],
  },
  {
    id: 'monolith-boxcut-set',
    title: 'Vena™ Box-Cut Utility Set',
    collectionNumber: '02',
    collectionName: 'Monolith',
    line: 'Vena™',
    colorName: 'Midnight Navy',
    availableColors: buildColorVariants('monolith-boxcut-set', MONOLITH_COLORS),
    gender: 'women',
    category: 'sets',
    priceNaira: 158000,
    fabric: 'Heavy-drape four-way stretch matte twill',
    flatImage: MABEL_MEDIA.garments['monolith-boxcut-set'].detail,
    modelImage: MABEL_MEDIA.garments['monolith-boxcut-set'].model,
    alt: 'Mabel Monolith Box-Cut Set with pleated bellows pockets and utility straight trouser',
    sizes: CORE_SIZES,
    supportsInseam: true,
    completeLookId: 'atelier-longline-wardcoat-women',
    mixMatchIds: [
      'monolith-bellows-tunic-top',
      'monolith-utility-pant',
      'paparazzi-wide-pintuck-pant',
      'nocturne-raglan-top',
    ],
  },
  {
    id: 'monolith-double-flap-top',
    title: 'Vena™ Double-Flap Top',
    collectionNumber: '02',
    collectionName: 'Monolith',
    line: 'Vena™',
    colorName: 'Deep Olive',
    availableColors: buildColorVariants('monolith-double-flap-top', MONOLITH_COLORS),
    gender: 'men',
    category: 'tops',
    priceNaira: 85000,
    fabric: 'Heavy-drape four-way stretch matte twill',
    flatImage: MABEL_MEDIA.garments['monolith-double-flap-top'].detail,
    modelImage: MABEL_MEDIA.garments['monolith-double-flap-top'].model,
    alt: 'Mabel Monolith Double-Flap scrub top with pen slot and tonal topstitching',
    sizes: CORE_SIZES,
    completeLookId: 'monolith-six-pocket-pant',
    mixMatchIds: [
      'paparazzi-cigarette-pant',
      'nocturne-cuffed-pant',
      'atelier-round-jacket-men',
      'monolith-cargo-set',
    ],
  },
  {
    id: 'monolith-bellows-tunic-top',
    title: 'Vena™ Box-Cut Tunic Top',
    collectionNumber: '02',
    collectionName: 'Monolith',
    line: 'Vena™',
    colorName: 'Midnight Navy',
    availableColors: buildColorVariants('monolith-bellows-tunic-top', MONOLITH_COLORS),
    gender: 'women',
    category: 'tops',
    priceNaira: 85000,
    fabric: 'Heavy-drape four-way stretch matte twill',
    flatImage: MABEL_MEDIA.garments['monolith-bellows-tunic-top'].detail,
    modelImage: MABEL_MEDIA.garments['monolith-bellows-tunic-top'].model,
    alt: 'Mabel Monolith Box-Cut Tunic with wide cuff sleeves and lower bellows flap pockets',
    sizes: CORE_SIZES,
    completeLookId: 'monolith-utility-pant',
    mixMatchIds: [
      'paparazzi-wide-pintuck-pant',
      'nocturne-raglan-set',
      'atelier-round-jacket-women',
      'monolith-boxcut-set',
    ],
  },
  {
    id: 'monolith-six-pocket-pant',
    title: 'Vena™ Six-Pocket Cargo Trouser',
    collectionNumber: '02',
    collectionName: 'Monolith',
    line: 'Vena™',
    colorName: 'Deep Olive',
    availableColors: buildColorVariants('monolith-six-pocket-pant', MONOLITH_COLORS),
    gender: 'men',
    category: 'pants',
    priceNaira: 90000,
    fabric: 'Heavy-drape four-way stretch matte twill',
    flatImage: MABEL_MEDIA.garments['monolith-six-pocket-pant'].detail,
    modelImage: MABEL_MEDIA.garments['monolith-six-pocket-pant'].model,
    alt: 'Mabel Monolith 6-Pocket Cargo Pant with flat-front waistband',
    sizes: CORE_SIZES,
    supportsInseam: true,
    completeLookId: 'monolith-double-flap-top',
    mixMatchIds: [
      'paparazzi-split-v-top',
      'nocturne-mandarin-top',
      'atelier-longline-wardcoat-men',
      'monolith-cargo-set',
    ],
  },
  {
    id: 'monolith-utility-pant',
    title: 'Vena™ Heavy-Drape Utility Trouser',
    collectionNumber: '02',
    collectionName: 'Monolith',
    line: 'Vena™',
    colorName: 'Midnight Navy',
    availableColors: buildColorVariants('monolith-utility-pant', MONOLITH_COLORS),
    gender: 'women',
    category: 'pants',
    priceNaira: 88000,
    fabric: 'Heavy-drape four-way stretch matte twill',
    flatImage: MABEL_MEDIA.garments['monolith-utility-pant'].detail,
    modelImage: MABEL_MEDIA.garments['monolith-utility-pant'].model,
    alt: 'Mabel Monolith Heavy-Drape Utility Pant with D-ring badge tab',
    sizes: CORE_SIZES,
    supportsInseam: true,
    completeLookId: 'monolith-bellows-tunic-top',
    mixMatchIds: [
      'paparazzi-mitered-v-top',
      'nocturne-raglan-top',
      'atelier-longline-wardcoat-women',
      'monolith-boxcut-set',
    ],
  },

  // =========================================================================
  // 03 · NOCTURNE (Sculpted Collarless Performance)
  // =========================================================================
  {
    id: 'nocturne-mandarin-set',
    title: 'Vena™ Mandarin Band Set',
    collectionNumber: '03',
    collectionName: 'Nocturne',
    line: 'Vena™',
    colorName: 'Obsidian Charcoal',
    availableColors: buildColorVariants('nocturne-mandarin-set', NOCTURNE_COLORS),
    gender: 'men',
    category: 'sets',
    priceNaira: 150000,
    fabric: 'Four-way stretch matte poly-rayon twill',
    flatImage: MABEL_MEDIA.garments['nocturne-mandarin-set'].detail,
    modelImage: MABEL_MEDIA.garments['nocturne-mandarin-set'].model,
    alt: 'Mabel Nocturne Mandarin Set with concealed half-placket and tapered trouser',
    sizes: CORE_SIZES,
    supportsInseam: true,
    completeLookId: 'atelier-longline-wardcoat-men',
    mixMatchIds: [
      'nocturne-mandarin-top',
      'nocturne-cuffed-pant',
      'monolith-six-pocket-pant',
      'atelier-longline-wardcoat-men',
    ],
  },
  {
    id: 'nocturne-raglan-set',
    title: 'Vena™ Raglan Crew Set',
    collectionNumber: '03',
    collectionName: 'Nocturne',
    line: 'Vena™',
    colorName: 'Midnight Navy',
    availableColors: buildColorVariants('nocturne-raglan-set', NOCTURNE_COLORS),
    gender: 'women',
    category: 'sets',
    priceNaira: 148000,
    fabric: 'Four-way stretch matte poly-rayon twill',
    flatImage: MABEL_MEDIA.garments['nocturne-raglan-set'].detail,
    modelImage: MABEL_MEDIA.garments['nocturne-raglan-set'].model,
    alt: 'Mabel Nocturne Raglan Crew Set with sculpted underarm gussets and tapered pant',
    sizes: CORE_SIZES,
    supportsInseam: true,
    completeLookId: 'atelier-round-jacket-women',
    mixMatchIds: [
      'nocturne-raglan-top',
      'paparazzi-wide-pintuck-pant',
      'monolith-utility-pant',
      'atelier-longline-wardcoat-women',
    ],
  },
  {
    id: 'nocturne-mandarin-top',
    title: 'Vena™ Mandarin Band Top',
    collectionNumber: '03',
    collectionName: 'Nocturne',
    line: 'Vena™',
    colorName: 'Obsidian Charcoal',
    availableColors: buildColorVariants('nocturne-mandarin-top', NOCTURNE_COLORS),
    gender: 'men',
    category: 'tops',
    priceNaira: 78000,
    fabric: 'Four-way stretch matte poly-rayon twill',
    flatImage: MABEL_MEDIA.garments['nocturne-mandarin-top'].detail,
    modelImage: MABEL_MEDIA.garments['nocturne-mandarin-top'].model,
    alt: 'Mabel Nocturne collarless stand-up band collar top with concealed snap placket',
    sizes: CORE_SIZES,
    completeLookId: 'nocturne-cuffed-pant',
    mixMatchIds: [
      'paparazzi-cigarette-pant',
      'monolith-six-pocket-pant',
      'atelier-longline-wardcoat-men',
      'nocturne-mandarin-set',
    ],
  },
  {
    id: 'nocturne-raglan-top',
    title: 'Vena™ Raglan Crew Top',
    collectionNumber: '03',
    collectionName: 'Nocturne',
    line: 'Vena™',
    colorName: 'Midnight Navy',
    availableColors: buildColorVariants('nocturne-raglan-top', NOCTURNE_COLORS),
    gender: 'women',
    category: 'tops',
    priceNaira: 76000,
    fabric: 'Four-way stretch matte poly-rayon twill',
    flatImage: MABEL_MEDIA.garments['nocturne-raglan-top'].detail,
    modelImage: MABEL_MEDIA.garments['nocturne-raglan-top'].model,
    alt: 'Mabel Nocturne athletic-tailored crewneck top with hidden side zip pockets',
    sizes: CORE_SIZES,
    completeLookId: 'paparazzi-wide-pintuck-pant',
    mixMatchIds: [
      'monolith-utility-pant',
      'paparazzi-wide-pintuck-pant',
      'atelier-round-jacket-women',
      'nocturne-raglan-set',
    ],
  },
  {
    id: 'nocturne-cuffed-pant',
    title: 'Vena™ Cuffed Taper Jogger',
    collectionNumber: '03',
    collectionName: 'Nocturne',
    line: 'Vena™',
    colorName: 'Obsidian Charcoal',
    availableColors: buildColorVariants('nocturne-cuffed-pant', NOCTURNE_COLORS),
    gender: 'men',
    category: 'pants',
    priceNaira: 84000,
    fabric: 'Four-way stretch matte poly-rayon twill',
    flatImage: MABEL_MEDIA.garments['nocturne-cuffed-pant'].detail,
    modelImage: MABEL_MEDIA.garments['nocturne-cuffed-pant'].model,
    alt: 'Mabel Nocturne streamlined cuffed tapered scrub trouser',
    sizes: CORE_SIZES,
    supportsInseam: true,
    completeLookId: 'nocturne-mandarin-top',
    mixMatchIds: [
      'paparazzi-split-v-top',
      'monolith-double-flap-top',
      'atelier-round-jacket-men',
      'nocturne-mandarin-set',
    ],
  },

  // =========================================================================
  // 04 · THE ATELIER WARDCOAT EDIT (Structured Outerwear)
  // =========================================================================
  {
    id: 'atelier-longline-wardcoat-women',
    title: 'Mora™ Longline Wardcoat',
    collectionNumber: '04',
    collectionName: 'Atelier',
    line: 'Mora™',
    colorName: 'Chalk White',
    availableColors: buildColorVariants('atelier-longline-wardcoat-women', ATELIER_COLORS),
    gender: 'women',
    category: 'wardcoats',
    priceNaira: 145000,
    fabric: 'Structured coat-weight cotton-twill',
    flatImage: MABEL_MEDIA.garments['atelier-longline-wardcoat-women'].detail,
    modelImage: MABEL_MEDIA.garments['atelier-longline-wardcoat-women'].model,
    alt: 'Mabel Atelier Longline Wardcoat with notched lapels and concealed horn buttons',
    sizes: CORE_SIZES,
    completeLookId: 'paparazzi-classic-set',
    mixMatchIds: [
      'paparazzi-mitered-v-top',
      'paparazzi-wide-pintuck-pant',
      'monolith-bellows-tunic-top',
      'nocturne-raglan-set',
    ],
  },
  {
    id: 'atelier-longline-wardcoat-men',
    title: 'Mora™ Longline Wardcoat',
    collectionNumber: '04',
    collectionName: 'Atelier',
    line: 'Mora™',
    colorName: 'Chalk White',
    availableColors: buildColorVariants('atelier-longline-wardcoat-men', ATELIER_COLORS),
    gender: 'men',
    category: 'wardcoats',
    priceNaira: 145000,
    fabric: 'Structured coat-weight cotton-twill',
    flatImage: MABEL_MEDIA.garments['atelier-longline-wardcoat-men'].detail,
    modelImage: MABEL_MEDIA.garments['atelier-longline-wardcoat-men'].model,
    alt: 'Mabel Atelier Longline Wardcoat tailored for men with deep slant welt pockets',
    sizes: CORE_SIZES,
    completeLookId: 'nocturne-mandarin-set',
    mixMatchIds: [
      'paparazzi-split-v-top',
      'monolith-double-flap-top',
      'nocturne-cuffed-pant',
      'paparazzi-taper-set',
    ],
  },
  {
    id: 'atelier-round-jacket-women',
    title: 'Mora™ Cropped Round Jacket',
    collectionNumber: '04',
    collectionName: 'Atelier',
    line: 'Mora™',
    colorName: 'Warm Stone',
    availableColors: buildColorVariants('atelier-round-jacket-women', ATELIER_COLORS),
    gender: 'women',
    category: 'wardcoats',
    priceNaira: 118000,
    fabric: 'Structured coat-weight cotton-twill',
    flatImage: MABEL_MEDIA.garments['atelier-round-jacket-women'].detail,
    modelImage: MABEL_MEDIA.garments['atelier-round-jacket-women'].model,
    alt: 'Mabel Cropped Round Jacket with snap cuffs and minimal collar',
    sizes: CORE_SIZES,
    completeLookId: 'monolith-boxcut-set',
    mixMatchIds: [
      'paparazzi-crossfront-set',
      'monolith-utility-pant',
      'nocturne-raglan-top',
      'atelier-longline-wardcoat-women',
    ],
  },
  {
    id: 'atelier-round-jacket-men',
    title: 'Mora™ Cropped Round Jacket',
    collectionNumber: '04',
    collectionName: 'Atelier',
    line: 'Mora™',
    colorName: 'Midnight Navy',
    availableColors: buildColorVariants('atelier-round-jacket-men', ATELIER_COLORS),
    gender: 'men',
    category: 'wardcoats',
    priceNaira: 118000,
    fabric: 'Structured coat-weight cotton-twill',
    flatImage: MABEL_MEDIA.garments['atelier-round-jacket-men'].detail,
    modelImage: MABEL_MEDIA.garments['atelier-round-jacket-men'].model,
    alt: 'Mabel Cropped Round Jacket hip-length chore silhouette for ward rounds',
    sizes: CORE_SIZES,
    completeLookId: 'monolith-cargo-set',
    mixMatchIds: [
      'monolith-double-flap-top',
      'monolith-six-pocket-pant',
      'nocturne-mandarin-top',
      'paparazzi-taper-set',
    ],
  },
];

export function formatNaira(amount: number): string {
  return `₦${amount.toLocaleString('en-NG')}`;
}

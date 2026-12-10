export type GenderFilter = 'women' | 'men';

export type CategoryFilter = 'all' | 'sets' | 'tops' | 'pants' | 'wardcoats';

export type CollectionName = 'Paparazzi' | 'Monolith' | 'Nocturne' | 'Atelier';

export type LineName = 'Sana™' | 'Vena™' | 'Mora™';

export type HouseColorName =
  | 'Midnight Navy'
  | 'Deep Olive'
  | 'Oxblood'
  | 'Espresso'
  | 'Warm Stone'
  | 'Obsidian Charcoal'
  | 'Chalk White';

export type TrouserStyle = 'Wide-Leg' | 'Tapered';

export type InseamLength = 'Petite (28")' | 'Regular (30")' | 'Tall (32")';

export interface ColorVariant {
  name: HouseColorName;
  hex: string;
  modelImage?: string;
  flatImage?: string;
  wideLegImage?: string;
  taperedImage?: string;
}

export interface Garment {
  id: string;
  title: string;
  collectionNumber: '01' | '02' | '03' | '04';
  collectionName: CollectionName;
  line: LineName;
  colorName: HouseColorName;
  availableColors: ColorVariant[];
  gender: GenderFilter;
  category: Exclude<CategoryFilter, 'all'>;
  priceNaira: number;
  fabric: string;
  flatImage: string;
  modelImage: string;
  wideLegImage?: string;
  taperedImage?: string;
  alt: string;
  sizes: string[];
  supportsInseam?: boolean;
  supportsTrouserStyle?: boolean;
  completeLookId?: string;
  mixMatchIds?: string[];
}

export interface BagItem {
  key: string;
  garment: Garment;
  selectedColor: HouseColorName;
  size?: string;
  trouserStyle?: TrouserStyle;
  topSize?: string;
  trouserSize?: string;
  inseam?: InseamLength;
  embroideryText?: string;
  embroideryTone?: 'Tonal' | 'Contrast';
  quantity: number;
}

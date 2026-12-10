export type Currency = 'BDT' | 'USD';

export type DualMode = 'SERIOUS' | 'CANDY';

export type CategoryVerticalId =
  | 'all'
  | 'bodysuits'
  | 'sets'
  | 'essentials'
  | 'activewear'
  | 'harness'
  | 'streetwear'
  | 'leather'
  | 'hide_steel';

export type SeriousSubFilter = 'ALL' | 'BODYSUIT' | 'HARNESS' | 'ATHLETIC' | 'LEATHER';
export type CandySubFilter = 'ALL' | 'CAGE' | 'BRIGHT' | 'OFF-DUTY' | 'METALLIC' | 'ATHLETIC';

export type LookbookTab =
  | 'ALL'
  | 'RAWX CORE'
  | 'RAWX CORE II'
  | 'GK EDIT'
  | 'STREETWEAR 450 GSM'
  | 'LEATHER & HIDE'
  | 'VIDEO';

export interface ProductSwatch {
  name: string;
  hex: string;
}

export interface ProductAngle {
  label: 'ANGLE #1' | 'ANGLE #2' | 'ANGLE #3' | 'ANGLE #4';
  src: string;
  position?: string;
}

export interface Product {
  id: string;
  sku: string;
  name: string;
  subtitle: string;
  vertical: Exclude<CategoryVerticalId, 'all'>;
  verticalLabel: string;
  priceBDT: number;
  priceUSD: number;
  isBestseller?: boolean;
  isCapsule004?: boolean;
  reorderRate?: string;
  dualMode: DualMode | 'BOTH';
  seriousTag?: Exclude<SeriousSubFilter, 'ALL'>;
  candyTag?: Exclude<CandySubFilter, 'ALL'>;
  lookbookCollection: Exclude<LookbookTab, 'ALL' | 'VIDEO'>;
  sizes: string[];
  swatches: ProductSwatch[];
  angles: ProductAngle[];
  videoUrl?: string;
  specs: {
    material: string;
    weightOrThickness: string;
    hardware: string;
    stitching: string;
    origin: string;
  };
  moqWholesale: string;
  leadTime: string;
}

export interface CategoryCard {
  id: Exclude<CategoryVerticalId, 'all'>;
  index: string;
  title: string;
  specLine: string;
  countLabel: string;
  image: string;
  featured: boolean;
}

export interface HeroHardwareBadge {
  id: string;
  label: string;
  spec: string;
  xPercent: number;
  yPercent: number;
}

export interface HeroSlide {
  index: string;
  tag: string;
  headline: string;
  subcopy: string;
  ctaLabel: string;
  ctaAction: 'shop' | 'collection' | 'factory';
  image: string;
  hardwareBadges?: HeroHardwareBadge[];
}

export interface VideoCampaignItem {
  id: string;
  code: string;
  title: string;
  duration: string;
  poster: string;
  videoSrc: string;
  fallbackStreamLabel: string;
  taggedProductIds: string[];
  location: string;
}

export interface LookbookFrame {
  id: string;
  code: string;
  title: string;
  collection: Exclude<LookbookTab, 'ALL'>;
  image: string;
  videoSrc?: string;
  linkedProductId: string;
  aspect: 'portrait' | 'square';
  specsSummary: string;
}

export interface QAMetric {
  id: string;
  label: string;
  value: string;
  subtext: string;
  fillPercent: number;
  tone: 'ok' | 'warn';
}

export interface QANode {
  number: string;
  tag: string;
  title: string;
  checkpoints: string[];
}

export interface CartItem {
  key: string;
  productId: string;
  sku: string;
  name: string;
  image: string;
  size: string;
  color: string;
  priceBDT: number;
  priceUSD: number;
  quantity: number;
  verticalLabel: string;
}

export type ShippingZone = 'DHAKA' | 'NATIONWIDE' | 'INTERNATIONAL';

export interface WholesaleInquiryPayload {
  companyName: string;
  contactName: string;
  email: string;
  whatsapp: string;
  requestType: 'B2B_PORTAL' | 'SAMPLE_PACK';
  targetVertical: string;
  estimatedVolume: string;
  notes: string;
  pinnedFrameIds: string[];
}

export interface NexosFeedPayload {
  products?: Product[];
  heroSlides?: HeroSlide[];
  videoCampaigns?: VideoCampaignItem[];
  qaMetrics?: QAMetric[];
  syncedAt?: string;
}

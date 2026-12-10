import { HeroSlide, LookbookFrame, QAMetric, QANode, VideoCampaignItem } from '../types/rawx';
import heroOriginEditorial from '../assets/images/hero_origin_editorial_1796847827181.jpg';
import heroHarnessSteel from '../assets/images/hero_harness_steel_1796847827671.jpg';
import capsuleTensionLine from '../assets/images/capsule_tension_line_1796847827854.jpg';
import productBodysuitOnyx from '../assets/images/product_bodysuit_onyx_1796847827184.jpg';
import productCandyCage from '../assets/images/product_candy_cage_1796847826845.jpg';
import productLeatherHide from '../assets/images/product_leather_hide_1796847828870.jpg';

export const HERO_SLIDES: HeroSlide[] = [
  {
    index: '01',
    tag: 'FILE_01 // ORIGIN',
    headline: 'NO MARKUP FOR A NAME',
    subcopy:
      'Direct from HANDS & HEAD cutting floors in Dhaka. Zero broker dilution. Industrial-grade apparel engineered to outlast trend cycles.',
    ctaLabel: 'SHOP THE EDIT +',
    ctaAction: 'shop',
    image: heroOriginEditorial,
  },
  {
    index: '02',
    tag: 'STUDIO // ARCHIVE',
    headline: 'STRAPPED IN STEEL',
    subcopy:
      'Precision-milled solid brass O-rings, 8mm hand-cut vegetable-tanned straps, and triple bar-tack tension stitching tested under load.',
    ctaLabel: 'VIEW COLLECTION',
    ctaAction: 'collection',
    image: heroHarnessSteel,
    hardwareBadges: [
      {
        id: 'brass-ring',
        label: 'SOLID BRASS RING',
        spec: 'Cast 38mm C36000 Brass · 180kg Load Rated',
        xPercent: 48,
        yPercent: 44,
      },
      {
        id: 'strap-8mm',
        label: 'HAND-CUT STRAP // 8MM',
        spec: 'Dual-Ply Bridle Hide · Edge-Burnished',
        xPercent: 22,
        yPercent: 32,
      },
      {
        id: 'reinforced-stitch',
        label: 'REINFORCED STITCH',
        spec: 'Bonded Nylon T90 · Triple Box-X Lock',
        xPercent: 72,
        yPercent: 56,
      },
    ],
  },
  {
    index: '03',
    tag: 'ZERO-DEVIATION APPAREL',
    headline: '20+ YRS MANUFACTURING • 450 GSM HEAVY BASELINE • 3x QA NODES',
    subcopy:
      'Three physical quality intercepts before any garment leaves Dhaka. Published tolerances, traceable lot numbers, and direct factory accountability.',
    ctaLabel: 'TRACE THE FACTORY +',
    ctaAction: 'factory',
    image: capsuleTensionLine,
  },
];

export const TELEMETRY_TICKER_ITEMS = [
  'RAWx FLAGSHIP OS',
  'HANDS & HEAD DHAKA FLOOR ACTIVE',
  '450 GSM HEAVY BASELINE',
  '3x PHYSICAL QA NODES ENFORCED',
  'SOLID BRASS & 316L HARDWARE',
  'ZERO DEVIATION TOLERANCE ±1.2MM',
  'DIRECT D2C + WHOLESALE TERMINAL',
];

export const VIDEO_CAMPAIGNS: VideoCampaignItem[] = [
  {
    id: 'vid-fw26-01',
    code: 'HANDFILM // REEL-01',
    title: 'Void Compression Load Test',
    duration: '00:24',
    poster: heroOriginEditorial,
    videoSrc:
      'https://assets.mixkit.co/videos/preview/mixkit-woman-in-black-sportswear-posing-in-studio-42937-large.mp4',
    fallbackStreamLabel: 'HANDFILM // xvideos-r2 · CAM-01 DHAKA FLOOR',
    taggedProductIds: ['void-bodysuit-onyx', 'recovery-legging'],
    location: 'Dhaka Cutting Floor 02',
  },
  {
    id: 'vid-fw26-02',
    code: 'HANDFILM // REEL-02',
    title: 'Candy Cage Tension Cut',
    duration: '00:19',
    poster: productCandyCage,
    videoSrc:
      'https://assets.mixkit.co/videos/preview/mixkit-fashion-model-in-dark-studio-lighting-42941-large.mp4',
    fallbackStreamLabel: 'HANDFILM // xvideos-r2 · CAM-02 STUDIO',
    taggedProductIds: ['candy-metallic-cage-set', 'tension-bra-red-line'],
    location: 'Banani Lighting Stage',
  },
  {
    id: 'vid-fw26-03',
    code: 'HANDFILM // REEL-03',
    title: '450 GSM & Bridle Hardware',
    duration: '00:31',
    poster: heroHarnessSteel,
    videoSrc:
      'https://assets.mixkit.co/videos/preview/mixkit-hands-cutting-leather-in-workshop-43822-large.mp4',
    fallbackStreamLabel: 'HANDFILM // xvideos-r2 · CAM-03 ATELIER',
    taggedProductIds: ['steel-cage-chest-harness', '450gsm-oversized-heavy-tee'],
    location: 'HANDS & HEAD Hardware Lab',
  },
];

export const LOOKBOOK_FRAMES: LookbookFrame[] = [
  {
    id: 'lb-01',
    code: 'RWX-CORE-01',
    title: 'Void Bodysuit — Studio Profile',
    collection: 'RAWX CORE',
    image: productBodysuitOnyx,
    linkedProductId: 'void-bodysuit-onyx',
    aspect: 'portrait',
    specsSummary: '260 GSM Compression · Flatlock Onyx',
  },
  {
    id: 'lb-02',
    code: 'RWX-CORE2-02',
    title: 'Candy Cage — Hyper Pink Architecture',
    collection: 'RAWX CORE II',
    image: productCandyCage,
    linkedProductId: 'candy-metallic-cage-set',
    aspect: 'portrait',
    specsSummary: '14mm Strapping · 316L Front Buckle',
  },
  {
    id: 'lb-03',
    code: 'GK-EDIT-03',
    title: 'Strapped Steel — Brass & Bridle Macro',
    collection: 'GK EDIT',
    image: heroHarnessSteel,
    linkedProductId: 'steel-cage-chest-harness',
    aspect: 'square',
    specsSummary: '8mm Bridle Hide · Cast Brass O-Ring',
  },
  {
    id: 'lb-04',
    code: 'SW-450-04',
    title: '450 GSM Heavy Baseline — Chalk',
    collection: 'STREETWEAR 450 GSM',
    image: '/assets/legacy/rwx-01.jpg',
    linkedProductId: '450gsm-oversized-heavy-tee',
    aspect: 'portrait',
    specsSummary: '450 GSM Ring-Spun · 520 GSM Collar',
  },
  {
    id: 'lb-05',
    code: 'SW-450-05',
    title: 'Acid Orange Heavy Tee — Cut 02',
    collection: 'STREETWEAR 450 GSM',
    image: '/assets/legacy/rwx-02.jpg',
    linkedProductId: '450gsm-oversized-heavy-tee',
    aspect: 'portrait',
    specsSummary: '450 GSM Heavy Jersey · Enzyme Wash',
  },
  {
    id: 'lb-06',
    code: 'SW-450-06',
    title: 'Neon Lime — Rust Print Block',
    collection: 'STREETWEAR 450 GSM',
    image: '/assets/legacy/rwx-06.jpg',
    linkedProductId: 'neon-lime-studio-tee',
    aspect: 'portrait',
    specsSummary: '450 GSM Compact Cotton · Screen Spec',
  },
  {
    id: 'lb-07',
    code: 'LH-07',
    title: 'Full-Grain Tote, Sandals & 316L Cuff',
    collection: 'LEATHER & HIDE',
    image: productLeatherHide,
    linkedProductId: 'leather-tote-sandals',
    aspect: 'square',
    specsSummary: '2.2mm Drum-Dyed Hide · 316L Steel',
  },
  {
    id: 'lb-08',
    code: 'VID-08',
    title: 'FW26 Motion Capture — Dhaka Floor',
    collection: 'VIDEO',
    image: heroOriginEditorial,
    videoSrc:
      'https://assets.mixkit.co/videos/preview/mixkit-woman-in-black-sportswear-posing-in-studio-42937-large.mp4',
    linkedProductId: 'recovery-legging',
    aspect: 'portrait',
    specsSummary: 'HANDFILM Reel · 24fps Studio Capture',
  },
];

export const QA_METRICS: QAMetric[] = [
  {
    id: 'qa-cut',
    label: 'Cutting Accuracy',
    value: '99.2%',
    subtext: 'Automated Gerber & Die-Cut Verification',
    fillPercent: 99.2,
    tone: 'ok',
  },
  {
    id: 'qa-stitch',
    label: 'Stitch Tolerance',
    value: '±1.2mm',
    subtext: '4-Needle Flatlock & Bar-Tack Deviation',
    fillPercent: 96,
    tone: 'ok',
  },
  {
    id: 'qa-defect',
    label: 'Defect Rate',
    value: '<0.8%',
    subtext: 'AQL 1.5 Strict Floor Rejection Gate',
    fillPercent: 92,
    tone: 'warn',
  },
  {
    id: 'qa-ship',
    label: 'On-Time Ship Rate',
    value: '97.4%',
    subtext: 'Dhaka Air & Express Dispatch SLA',
    fillPercent: 97.4,
    tone: 'ok',
  },
];

export const QA_NODES: QANode[] = [
  {
    number: '01',
    tag: 'NODE 01',
    title: 'NODE 01 // CUTTING FLOOR INTERCEPT',
    checkpoints: [
      '4-Point fabric roll inspection before spreading',
      'GSM & shrinkage relaxation test (24h pre-cut)',
      'Laser marker calibration at 99.2% cutting accuracy',
    ],
  },
  {
    number: '02',
    tag: 'NODE 02',
    title: 'NODE 02 // STITCHING MONITOR',
    checkpoints: [
      'Inline tension audit at every 25 garments',
      '±1.2mm seam allowance & flatlock density check',
      'Hardware pull-force test on brass & 316L rivets',
    ],
  },
  {
    number: '03',
    tag: 'NODE 03',
    title: 'NODE 03 // ASSEMBLY & PACK VERIFICATION',
    checkpoints: [
      '50-wash colorfastness & torque retention sampling',
      'Final garment measurement against spec sheet',
      'Moisture-sealed batch serialization for NexOS',
    ],
  },
];

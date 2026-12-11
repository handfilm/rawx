import { CategoryCard } from '../types/rawx';
import productBodysuitOnyx from '../assets/images/product_bodysuit_onyx_1796847827184.jpg';
import productCandyCage from '../assets/images/product_candy_cage_1796847826845.jpg';
import productLeatherHide from '../assets/images/product_leather_hide_1796847828870.jpg';
import heroHarnessSteel from '../assets/images/hero_harness_steel_1796847827671.jpg';
import heroOriginEditorial from '../assets/images/hero_origin_editorial_1796847827181.jpg';

export const CATEGORY_CARDS: CategoryCard[] = [
  {
    id: 'bodysuits',
    index: '01',
    title: '01 BODYSUITS',
    specLine: '260 GSM Nylon-Elastane \u00B7 Flatlock',
    countLabel: '04 SKUs',
    image: productBodysuitOnyx,
    featured: true,
  },
  {
    id: 'sets',
    index: '02',
    title: '02 SETS',
    specLine: 'Second-Skin & Cage Sets \u00B7 Zero Roll',
    countLabel: '04 SKUs',
    image: productCandyCage,
    featured: true,
  },
  {
    id: 'essentials',
    index: '03',
    title: '03 ESSENTIALS',
    specLine: 'Combed Modal & Seamless Trims',
    countLabel: '03 SKUs',
    image: '/assets/legacy/rwx-09.jpg',
    featured: true,
  },
  {
    id: 'activewear',
    index: '04',
    title: '04 ACTIVEWEAR',
    specLine: '4-Way Compression \u00B7 50-Wash Lock',
    countLabel: '04 SKUs',
    image: heroOriginEditorial,
    featured: true,
  },
  {
    id: 'harness',
    index: '05',
    title: '05 HARNESS',
    specLine: '8mm Strap \u00B7 Solid Brass & 316L',
    countLabel: '03 SKUs',
    image: heroHarnessSteel,
    featured: false,
  },
  {
    id: 'streetwear',
    index: '06',
    title: '06 STREETWEAR (450 GSM)',
    specLine: 'Heavy Loopback & Jersey \u00B7 Dhaka Cut',
    countLabel: '05 SKUs',
    image: '/assets/legacy/rwx-01.jpg',
    featured: false,
  },
  {
    id: 'leather',
    index: '07',
    title: '07 LEATHER & SANDALS',
    specLine: 'Full-Grain Drum-Dyed Calf & Hide',
    countLabel: '02 SKUs',
    image: productLeatherHide,
    featured: false,
  },
  {
    id: 'hide_steel',
    index: '08',
    title: '08 HIDE & STEEL',
    specLine: '316L Surgical Steel \u00B7 Hand-Riveted',
    countLabel: '02 SKUs',
    image: heroHarnessSteel,
    featured: false,
  },
];

import { FALLBACK_PRODUCTS } from '../data/rawxCatalog';
import { HERO_SLIDES, QA_METRICS, VIDEO_CAMPAIGNS } from '../data/rawxEditorial';
import { NexosFeedPayload, Product } from '../types/rawx';

const FEED_URL = 'https://admin.handsandhead.com/feeds/rawx-retail.json';
const INGEST_URL = 'https://admin.handsandhead.com/api/ingest/event';

export interface SyncResult {
  products: Product[];
  heroSlides: typeof HERO_SLIDES;
  videoCampaigns: typeof VIDEO_CAMPAIGNS;
  qaMetrics: typeof QA_METRICS;
  source: 'NEXOS_LIVE' | 'LOCAL_SNAPSHOT';
  syncedAt: string;
}

export async function fetchRawxFeed(): Promise<SyncResult> {
  const controller = new AbortController();
  const timeout = window.setTimeout(() => controller.abort(), 3500);

  try {
    const res = await fetch(FEED_URL, {
      method: 'GET',
      headers: { Accept: 'application/json' },
      signal: controller.signal,
    });
    window.clearTimeout(timeout);

    if (!res.ok) {
      throw new Error(`Feed HTTP ${res.status}`);
    }

    const data = (await res.json()) as NexosFeedPayload;
    const products =
      Array.isArray(data.products) && data.products.length > 0
        ? data.products
        : FALLBACK_PRODUCTS;

    return {
      products,
      heroSlides:
        Array.isArray(data.heroSlides) && data.heroSlides.length > 0
          ? data.heroSlides
          : HERO_SLIDES,
      videoCampaigns:
        Array.isArray(data.videoCampaigns) && data.videoCampaigns.length > 0
          ? data.videoCampaigns
          : VIDEO_CAMPAIGNS,
      qaMetrics:
        Array.isArray(data.qaMetrics) && data.qaMetrics.length > 0
          ? data.qaMetrics
          : QA_METRICS,
      source: 'NEXOS_LIVE',
      syncedAt: data.syncedAt || new Date().toISOString(),
    };
  } catch {
    window.clearTimeout(timeout);
    return {
      products: FALLBACK_PRODUCTS,
      heroSlides: HERO_SLIDES,
      videoCampaigns: VIDEO_CAMPAIGNS,
      qaMetrics: QA_METRICS,
      source: 'LOCAL_SNAPSHOT',
      syncedAt: new Date().toISOString(),
    };
  }
}

export type NexosEventType =
  | 'ORDER_COMPLETED'
  | 'WHATSAPP_ORDER_CLICK'
  | 'WHOLESALE_INQUIRY'
  | 'SAMPLE_PACK_REQUEST'
  | 'CART_ADD'
  | 'BOARD_PIN';

export async function emitNexosEvent(
  eventType: NexosEventType,
  payload: Record<string, unknown>
): Promise<{ delivered: boolean; eventId: string }> {
  const eventId = `RWX-EVT-${Date.now().toString(36).toUpperCase()}`;

  const body = {
    eventId,
    channel: 'RAWx',
    brand: 'RAWx',
    operator: 'HANDS & HEAD',
    eventType,
    timestamp: new Date().toISOString(),
    payload,
  };

  try {
    const res = await fetch(INGEST_URL, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(body),
    });
    return { delivered: res.ok, eventId };
  } catch {
    // Store locally in session queue when offline/CORS restricted so user actions always complete cleanly
    try {
      const existing = JSON.parse(localStorage.getItem('rawx_nexos_queue') || '[]');
      existing.push(body);
      localStorage.setItem('rawx_nexos_queue', JSON.stringify(existing.slice(-25)));
    } catch {
      // ignore storage failure
    }
    return { delivered: false, eventId };
  }
}

import { useEffect, useState } from 'react';
import { CATEGORY_CARDS } from './data/rawxCategories';
import { FALLBACK_PRODUCTS } from './data/rawxCatalog';
import {
  HERO_SLIDES,
  LOOKBOOK_FRAMES,
  QA_METRICS,
  QA_NODES,
  VIDEO_CAMPAIGNS,
} from './data/rawxEditorial';
import { emitNexosEvent, fetchRawxFeed } from './services/nexosEdgeSync';
import {
  CartItem,
  CategoryVerticalId,
  Currency,
  DualMode,
  HeroSlide,
  Product,
} from './types/rawx';
import { Header } from './components/Header';
import { HeroSection } from './components/HeroSection';
import { HarnessPendulumHero } from './components/HarnessPendulumHero';
import { CategoryStrip } from './components/CategoryStrip';
import { CapsuleSplit } from './components/CapsuleSplit';
import { DualModeEngine } from './components/DualModeEngine';
import { BestsellersStrip } from './components/BestsellersStrip';
import { VideoCampaignGrid } from './components/VideoCampaignGrid';
import { LookbookRegistry } from './components/LookbookRegistry';
import { QAInterceptSection } from './components/QAInterceptSection';
import { WholesaleTerminal } from './components/WholesaleTerminal';
import { Footer } from './components/Footer';
import { ProductDrawer } from './components/ProductDrawer';
import { CapsuleDrawer } from './components/CapsuleDrawer';
import { CartDrawer } from './components/CartDrawer';

const CART_STORAGE_KEY = 'rawx_unified_bag_v1';
const PIN_STORAGE_KEY = 'rawx_pinned_frames_v1';

export function App() {
  const [currency, setCurrency] = useState<Currency>('BDT');
  const [dualMode, setDualMode] = useState<DualMode>('SERIOUS');
  const [selectedVertical, setSelectedVertical] =
    useState<CategoryVerticalId>('all');

  const [products, setProducts] = useState<Product[]>(FALLBACK_PRODUCTS);
  const [heroSlides, setHeroSlides] = useState(HERO_SLIDES);
  const [videoCampaigns, setVideoCampaigns] = useState(VIDEO_CAMPAIGNS);
  const [qaMetrics, setQaMetrics] = useState(QA_METRICS);
  const [syncSource, setSyncSource] = useState<'NEXOS_LIVE' | 'LOCAL_SNAPSHOT'>(
    'LOCAL_SNAPSHOT'
  );
  const [syncedAt, setSyncedAt] = useState<string>(new Date().toISOString());

  const [activeProduct, setActiveProduct] = useState<Product | null>(null);
  const [capsuleOpen, setCapsuleOpen] = useState(false);
  const [cartOpen, setCartOpen] = useState(false);

  const [cartItems, setCartItems] = useState<CartItem[]>(() => {
    try {
      const saved = localStorage.getItem(CART_STORAGE_KEY);
      return saved ? (JSON.parse(saved) as CartItem[]) : [];
    } catch {
      return [];
    }
  });

  const [pinnedFrameIds, setPinnedFrameIds] = useState<string[]>(() => {
    try {
      const saved = localStorage.getItem(PIN_STORAGE_KEY);
      return saved ? (JSON.parse(saved) as string[]) : ['lb-01', 'lb-03'];
    } catch {
      return ['lb-01', 'lb-03'];
    }
  });

  useEffect(() => {
    let mounted = true;
    fetchRawxFeed().then((res) => {
      if (!mounted) return;
      setProducts(res.products);
      setHeroSlides(res.heroSlides);
      setVideoCampaigns(res.videoCampaigns);
      setQaMetrics(res.qaMetrics);
      setSyncSource(res.source);
      setSyncedAt(res.syncedAt);
    });
    return () => {
      mounted = false;
    };
  }, []);

  useEffect(() => {
    try {
      localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(cartItems));
    } catch {
      // ignore storage errors
    }
  }, [cartItems]);

  useEffect(() => {
    try {
      localStorage.setItem(PIN_STORAGE_KEY, JSON.stringify(pinnedFrameIds));
    } catch {
      // ignore storage errors
    }
  }, [pinnedFrameIds]);

  const scrollToSection = (sectionId: string) => {
    const el = document.getElementById(sectionId);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const handleHeroAction = (action: HeroSlide['ctaAction']) => {
    if (action === 'shop') {
      setSelectedVertical('all');
      scrollToSection('d2c-storefront');
    } else if (action === 'collection') {
      setSelectedVertical('harness');
      scrollToSection('d2c-storefront');
    } else {
      scrollToSection('qa-protocol');
    }
  };

  const handleInspectHardwareProduct = () => {
    const harness =
      products.find((p) => p.vertical === 'harness') || products[0];
    if (harness) setActiveProduct(harness);
  };

  const handleAddToBag = (product: Product, size: string, color: string) => {
    const key = `${product.id}__${size}__${color}`;
    setCartItems((prev) => {
      const existing = prev.find((item) => item.key === key);
      if (existing) {
        return prev.map((item) =>
          item.key === key ? { ...item, quantity: item.quantity + 1 } : item
        );
      }
      return [
        ...prev,
        {
          key,
          productId: product.id,
          sku: product.sku,
          name: product.name,
          image: product.angles[0]?.src || '',
          size,
          color,
          priceBDT: product.priceBDT,
          priceUSD: product.priceUSD,
          quantity: 1,
          verticalLabel: product.verticalLabel,
        },
      ];
    });
    emitNexosEvent('CART_ADD', {
      sku: product.sku,
      name: product.name,
      size,
      color,
    });
    setCartOpen(true);
  };

  const handleQuickAdd = (product: Product) => {
    const defaultSize = product.sizes[1] || product.sizes[0] || 'M';
    const defaultColor = product.swatches[0]?.name || 'Onyx';
    handleAddToBag(product, defaultSize, defaultColor);
  };

  const handleAddMultipleToBag = (selected: Product[]) => {
    setCartItems((prev) => {
      const next = [...prev];
      selected.forEach((product) => {
        const size = product.sizes[1] || product.sizes[0] || 'M';
        const color = product.swatches[0]?.name || 'Onyx';
        const key = `${product.id}__${size}__${color}`;
        const idx = next.findIndex((item) => item.key === key);
        if (idx >= 0) {
          next[idx] = { ...next[idx], quantity: next[idx].quantity + 1 };
        } else {
          next.push({
            key,
            productId: product.id,
            sku: product.sku,
            name: product.name,
            image: product.angles[0]?.src || '',
            size,
            color,
            priceBDT: product.priceBDT,
            priceUSD: product.priceUSD,
            quantity: 1,
            verticalLabel: product.verticalLabel,
          });
        }
      });
      return next;
    });
    emitNexosEvent('CART_ADD', {
      capsule: 'CAPSULE_004_TENSION_LINE',
      count: selected.length,
    });
    setCartOpen(true);
  };

  const handleUpdateQty = (key: string, delta: number) => {
    setCartItems((prev) =>
      prev
        .map((item) =>
          item.key === key ? { ...item, quantity: item.quantity + delta } : item
        )
        .filter((item) => item.quantity > 0)
    );
  };

  const handleRemoveItem = (key: string) => {
    setCartItems((prev) => prev.filter((item) => item.key !== key));
  };

  const handleTogglePin = (frameId: string) => {
    setPinnedFrameIds((prev) => {
      const exists = prev.includes(frameId);
      const next = exists
        ? prev.filter((id) => id !== frameId)
        : [...prev, frameId];
      emitNexosEvent('BOARD_PIN', { frameId, pinned: !exists });
      return next;
    });
  };

  const bagCount = cartItems.reduce((sum, item) => sum + item.quantity, 0);
  const capsuleCount = products.filter((p) => p.isCapsule004).length;
  const pinnedFrames = LOOKBOOK_FRAMES.filter((f) =>
    pinnedFrameIds.includes(f.id)
  );

  return (
    <div className="min-h-screen bg-[#0a0a0a] text-[#f4f4f4]">
      <Header
        currency={currency}
        onToggleCurrency={() =>
          setCurrency((prev) => (prev === 'BDT' ? 'USD' : 'BDT'))
        }
        bagCount={bagCount}
        onOpenBag={() => setCartOpen(true)}
        onNavigate={scrollToSection}
        categories={CATEGORY_CARDS}
        onSelectVertical={setSelectedVertical}
        onOpenCapsule={() => setCapsuleOpen(true)}
        onSelectDualMode={setDualMode}
        onOpenPrototype={() => scrollToSection('wholesale-terminal')}
      />

      <main>
        <HeroSection
          slides={heroSlides}
          onAction={handleHeroAction}
          onInspectHardwareProduct={handleInspectHardwareProduct}
        />

        <CategoryStrip
          categories={CATEGORY_CARDS}
          products={products}
          selectedVertical={selectedVertical}
          onSelectVertical={setSelectedVertical}
          currency={currency}
          onOpenProduct={setActiveProduct}
          onQuickAdd={handleQuickAdd}
        />

        <HarnessPendulumHero
          onExploreHarness={() => {
            setSelectedVertical('harness');
            scrollToSection('d2c-storefront');
          }}
          onOpenPrototype={() => scrollToSection('wholesale-terminal')}
        />

        <CapsuleSplit
          capsuleCount={capsuleCount}
          onEnterCapsule={() => setCapsuleOpen(true)}
        />

        <DualModeEngine
          products={products}
          mode={dualMode}
          onModeChange={setDualMode}
          currency={currency}
          onOpenProduct={setActiveProduct}
          onQuickAdd={handleQuickAdd}
        />

        <BestsellersStrip
          products={products}
          currency={currency}
          onOpenProduct={setActiveProduct}
          onQuickAdd={handleQuickAdd}
        />

        <VideoCampaignGrid
          campaigns={videoCampaigns}
          products={products}
          currency={currency}
          onOpenProduct={setActiveProduct}
        />

        <LookbookRegistry
          frames={LOOKBOOK_FRAMES}
          products={products}
          pinnedFrameIds={pinnedFrameIds}
          onTogglePin={handleTogglePin}
          onOpenProduct={setActiveProduct}
        />

        <QAInterceptSection
          metrics={qaMetrics}
          nodes={QA_NODES}
          syncSource={syncSource}
          syncedAt={syncedAt}
        />

        <WholesaleTerminal
          pinnedFrames={pinnedFrames}
          onUnpinFrame={handleTogglePin}
        />
      </main>

      <Footer onNavigate={scrollToSection}
        categories={CATEGORY_CARDS}
        onSelectVertical={setSelectedVertical}
        onOpenCapsule={() => setCapsuleOpen(true)}
        onSelectDualMode={setDualMode} />

      <ProductDrawer
        product={activeProduct}
        currency={currency}
        onClose={() => setActiveProduct(null)}
        onAddToBag={handleAddToBag}
      />

      <CapsuleDrawer
        isOpen={capsuleOpen}
        products={products}
        currency={currency}
        onClose={() => setCapsuleOpen(false)}
        onOpenProduct={setActiveProduct}
        onAddMultipleToBag={handleAddMultipleToBag}
      />

      <CartDrawer
        isOpen={cartOpen}
        items={cartItems}
        currency={currency}
        onClose={() => setCartOpen(false)}
        onUpdateQty={handleUpdateQty}
        onRemoveItem={handleRemoveItem}
        onClearCart={() => setCartItems([])}
      />
    </div>
  );
}

export default App;


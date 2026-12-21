import { useState, useEffect, useCallback } from 'react';
import { Check, MessageCircle } from 'lucide-react';
import { BouquetItem } from './data/catalog';
import { CartProvider, useCart } from './hooks/useCart';
import { Navbar } from './components/Navbar';
import { IntroCurtain } from './components/IntroCurtain';
import { HeroStoryFlow } from './components/HeroStoryFlow';
import { CurvedGallery } from './components/CurvedGallery';
import { ShopShowcase } from './components/ShopShowcase';
import { BouquetBuilder } from './components/BouquetBuilder';
import { BoutiqueSection } from './components/BoutiqueSection';
import { BouquetModal } from './components/BouquetModal';
import { CartDrawer } from './components/CartDrawer';
import { Footer } from './components/Footer';
import { buildQuickConsultUrl } from './utils/whatsapp';

function GraciaAppShell() {
  const { toast } = useCart();
  const [heroIndex, setHeroIndex] = useState(0);
  const [heroReady, setHeroReady] = useState(false);
  const [activeSection, setActiveSection] = useState('hero');
  const [selectedBouquet, setSelectedBouquet] = useState<BouquetItem | null>(null);
  const [originRect, setOriginRect] = useState<DOMRect | null>(null);

  useEffect(() => {
    const ids = ['hero', 'story', 'gallery', 'shop', 'builder', 'boutique'];
    let rafId = 0;
    const measure = () => {
      rafId = 0;
      const probeY = window.innerHeight * 0.34;
      for (const id of ids) {
        const el = document.getElementById(id);
        if (!el) continue;
        const rect = el.getBoundingClientRect();
        if (rect.top <= probeY && rect.bottom > probeY) {
          setActiveSection((prev) => (prev === id ? prev : id));
          return;
        }
      }
    };
    const onScroll = () => {
      if (!rafId) rafId = window.requestAnimationFrame(measure);
    };
    measure();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });
    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, []);

  const openBouquet = useCallback((bouquet: BouquetItem, rect?: DOMRect) => {
    setOriginRect(rect ?? null);
    setSelectedBouquet(bouquet);
  }, []);

  const closeBouquet = useCallback(() => {
    setSelectedBouquet(null);
    setOriginRect(null);
  }, []);

  const isDarkNavbar = activeSection === 'gallery' || activeSection === 'builder';
  const showMobileFloatingWa =
    !selectedBouquet &&
    (activeSection === 'shop' ||
      activeSection === 'builder' ||
      activeSection === 'boutique');
  const mobileWaUrl = buildQuickConsultUrl();

  return (
    <div className="relative min-h-screen w-full overflow-x-clip">
      <div className="film-grain" aria-hidden="true" />
      <IntroCurtain onReady={() => setHeroReady(true)} />

      <Navbar activeSection={activeSection} isDarkTheme={isDarkNavbar} />

      <main>
        <HeroStoryFlow
          activeIndex={heroIndex}
          isReady={heroReady}
          onChangeIndex={setHeroIndex}
          onOpenBouquet={openBouquet}
        />

        <CurvedGallery onOpenBouquet={openBouquet} />

        <ShopShowcase onOpenBouquet={openBouquet} />

        <BouquetBuilder />

        <BoutiqueSection />
      </main>

      <Footer />

      <BouquetModal
        bouquet={selectedBouquet}
        originRect={originRect}
        onClose={closeBouquet}
        onSelectAnother={(next) => {
          setOriginRect(null);
          setSelectedBouquet(next);
        }}
      />

      <CartDrawer />

      {/* Mobile Floating Thumb-Zone WhatsApp Pill (visible only below Hero/Story/Gallery so it never overlaps stage controls) */}
      <div
        className={`sm:hidden fixed bottom-4 right-4 z-50 transition-all duration-400 ${
          showMobileFloatingWa
            ? 'opacity-100 translate-y-0 pointer-events-auto'
            : 'opacity-0 translate-y-4 pointer-events-none'
        }`}
      >
        <a
          href={mobileWaUrl}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Заказать букет в WhatsApp"
          className="inline-flex items-center gap-2 px-4 h-12 rounded-full bg-[#21171A] text-[#F7F2EC] border border-[#DFC3A3]/30 shadow-[0_14px_34px_rgba(27,19,22,0.36)] text-[12.5px] font-medium active:scale-95 transition-transform"
        >
          <MessageCircle className="w-4 h-4 text-[#DFC3A3]" />
          <span>WhatsApp</span>
        </a>
      </div>

      {/* Subtle Floating Cart Toast */}
      <div
        aria-live="polite"
        className={`fixed bottom-20 sm:bottom-6 left-1/2 -translate-x-1/2 z-[85] transition-all duration-400 ${
          toast
            ? 'opacity-100 translate-y-0 pointer-events-auto'
            : 'opacity-0 translate-y-4 pointer-events-none'
        }`}
      >
        {toast && (
          <div className="inline-flex items-center gap-2.5 px-5 py-3 rounded-full bg-[#21171A] text-[#F7F2EC] text-[13px] font-medium shadow-[0_16px_40px_rgba(27,19,22,0.34)] whitespace-nowrap">
            <span className="w-5 h-5 rounded-full bg-[#DFC3A3] text-[#1B1316] flex items-center justify-center">
              <Check className="w-3 h-3" strokeWidth={2.6} />
            </span>
            <span>{toast}</span>
          </div>
        )}
      </div>
    </div>
  );
}

export default function App() {
  return (
    <CartProvider>
      <GraciaAppShell />
    </CartProvider>
  );
}

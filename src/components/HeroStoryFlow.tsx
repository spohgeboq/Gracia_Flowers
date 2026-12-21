import { useEffect, useRef, useState, useCallback } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';
import {
  ArrowRight,
  ArrowLeft,
  Pause,
  Play,
  ArrowUpRight,
  ChevronDown,
  Camera,
  Award,
  Gift,
  Clock,
  MessageCircle,
} from 'lucide-react';
import {
  BouquetItem,
  HERO_BOUQUETS,
  STORY_BEATS,
  formatKZT,
} from '../data/catalog';
import { buildBouquetOrderUrl } from '../utils/whatsapp';

gsap.registerPlugin(ScrollTrigger, useGSAP);

interface HeroStoryFlowProps {
  activeIndex: number;
  isReady: boolean;
  onChangeIndex: (idx: number) => void;
  onOpenBouquet: (bouquet: BouquetItem, rect?: DOMRect) => void;
}

const BOTANICAL_DEPTH_LAYERS = [
  {
    src: '/images/stem-garden-rose-cutout.webp',
    x: '-3%',
    y: '60%',
    size: 215,
    rot: 20,
    dur: '6.2s',
    delay: '-1.2s',
    blur: 6,
    opacity: 0.46,
    depth: 24,
  },
  {
    src: '/images/stem-spray-rose-cutout.webp',
    x: '85%',
    y: '6%',
    size: 200,
    rot: -26,
    dur: '5.8s',
    delay: '-2.6s',
    blur: 6,
    opacity: 0.44,
    depth: -22,
  },
  {
    src: '/images/stem-ranunculus-cutout.webp',
    x: '6%',
    y: '11%',
    size: 120,
    rot: -16,
    dur: '5.0s',
    delay: '-0.8s',
    blur: 2,
    opacity: 0.38,
    depth: 15,
  },
  {
    src: '/images/stem-hydrangea-cutout.webp',
    x: '86%',
    y: '58%',
    size: 145,
    rot: 26,
    dur: '5.5s',
    delay: '-1.9s',
    blur: 3,
    opacity: 0.38,
    depth: -16,
  },
];

const ICONS = {
  camera: Camera,
  award: Award,
  gift: Gift,
  clock: Clock,
};

const clamp01 = (v: number) => Math.max(0, Math.min(1, v));
const mod = (n: number, m: number) => ((n % m) + m) % m;

export function HeroStoryFlow({
  activeIndex,
  isReady,
  onChangeIndex,
  onOpenBouquet,
}: HeroStoryFlowProps) {
  const flowRef = useRef<HTMLDivElement | null>(null);
  const heroRef = useRef<HTMLElement | null>(null);
  const storyRef = useRef<HTMLElement | null>(null);

  const sharedBouquetRef = useRef<HTMLDivElement | null>(null);
  const sharedShadowRef = useRef<HTMLDivElement | null>(null);
  const sideFanRef = useRef<HTMLDivElement | null>(null);
  const depthSprigsRef = useRef<HTMLDivElement | null>(null);

  const [trackIndex, setTrackIndex] = useState(activeIndex);
  const [autoplay, setAutoplay] = useState(true);
  const [pointer, setPointer] = useState({ x: 0, y: 0 });
  const [isMobile, setIsMobile] = useState(false);
  const [beatIndex, setBeatIndex] = useState(0);
  const [scrollEngaged, setScrollEngaged] = useState(false);

  const lastInteractRef = useRef(0);
  const swipeStartRef = useRef<{ x: number; y: number } | null>(null);

  const count = HERO_BOUQUETS.length;
  const currentModulo = mod(trackIndex, count);
  const active = HERO_BOUQUETS[currentModulo] ?? HERO_BOUQUETS[0];
  const currentBeat = STORY_BEATS[beatIndex] ?? STORY_BEATS[0];

  useEffect(() => {
    if (activeIndex !== currentModulo) {
      onChangeIndex(currentModulo);
    }
  }, [currentModulo, activeIndex, onChangeIndex]);

  useEffect(() => {
    const mq = window.matchMedia('(max-width: 767px)');
    const sync = () => setIsMobile(mq.matches);
    sync();
    mq.addEventListener('change', sync);
    return () => mq.removeEventListener('change', sync);
  }, []);

  const step = useCallback((dir: 1 | -1) => {
    lastInteractRef.current = Date.now();
    setTrackIndex((t) => t + dir);
  }, []);

  const jumpByOffset = useCallback((offset: number) => {
    if (offset === 0) return;
    lastInteractRef.current = Date.now();
    setTrackIndex((t) => t + offset);
  }, []);

  const jumpToDot = useCallback(
    (targetIdx: number) => {
      lastInteractRef.current = Date.now();
      setTrackIndex((t) => {
        const cur = mod(t, count);
        let diff = targetIdx - cur;
        if (diff > Math.floor(count / 2)) diff -= count;
        if (diff < -Math.floor(count / 2)) diff += count;
        return t + diff;
      });
    },
    [count]
  );

  useEffect(() => {
    if (!autoplay || scrollEngaged || !isReady) return;
    const id = window.setInterval(() => {
      if (document.hidden) return;
      if (Date.now() - lastInteractRef.current < 6000) return;
      setTrackIndex((t) => t + 1);
    }, 5400);
    return () => window.clearInterval(id);
  }, [autoplay, scrollEngaged, isReady]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (scrollEngaged) return;
      if (e.key === 'ArrowRight') step(1);
      if (e.key === 'ArrowLeft') step(-1);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [scrollEngaged, step]);

  // Continuous GSAP Scroll-Drop choreography (Hero -> Story 01..04)
  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add('(prefers-reduced-motion: no-preference)', () => {
        if (!flowRef.current || !sharedBouquetRef.current) return;

        const mobile = window.innerWidth < 768;
        const heroRestY = mobile ? -44 : -46;
        const storyCenterY = mobile ? -22 : 6;

        gsap.set(sharedBouquetRef.current, {
          x: 0,
          y: heroRestY,
          scale: mobile ? 0.96 : 1.0,
          rotateZ: 0,
          force3D: true,
        });
        if (sharedShadowRef.current) {
          gsap.set(sharedShadowRef.current, {
            scaleX: 0.88,
            opacity: 0.82,
            force3D: true,
          });
        }

        const tl = gsap.timeline({
          defaults: { ease: 'none' },
          scrollTrigger: {
            trigger: flowRef.current,
            start: 'top top',
            end: 'bottom bottom',
            scrub: 0.9,
            onUpdate: (self) => {
              const p = self.progress;
              const engaged = p > 0.002;
              setScrollEngaged((prev) => (prev === engaged ? prev : engaged));

              const tStory = clamp01((p - 0.24) / 0.68);
              const nextBeat = Math.min(3, Math.floor(tStory * 4));
              setBeatIndex((prev) => (prev === nextBeat ? prev : nextBeat));
            },
          },
        });

        if (sideFanRef.current) {
          tl.to(
            sideFanRef.current,
            {
              y: mobile ? -110 : -175,
              scale: 0.88,
              opacity: 0,
              duration: 1.5,
              ease: 'power2.inOut',
              force3D: true,
            },
            0
          );
        }

        if (depthSprigsRef.current) {
          tl.to(
            depthSprigsRef.current,
            {
              y: -90,
              opacity: 0.22,
              duration: 2.0,
              ease: 'power1.inOut',
              force3D: true,
            },
            0
          );
        }

        tl.to(
          sharedBouquetRef.current,
          {
            y: storyCenterY,
            scale: mobile ? 1.08 : 1.15,
            rotateZ: mobile ? 4.0 : 5.0,
            duration: 2.4,
            ease: 'power2.inOut',
            force3D: true,
          },
          0
        )
          .to(
            sharedBouquetRef.current,
            {
              y: storyCenterY - (mobile ? 6 : 10),
              scale: mobile ? 1.12 : 1.2,
              rotateZ: mobile ? -2.0 : -2.8,
              duration: 2.5,
              ease: 'sine.inOut',
              force3D: true,
            },
            2.4
          )
          .to(
            sharedBouquetRef.current,
            {
              y: storyCenterY + (mobile ? 4 : 6),
              scale: mobile ? 1.14 : 1.22,
              rotateZ: mobile ? 1.8 : 2.2,
              duration: 2.4,
              ease: 'sine.inOut',
              force3D: true,
            },
            4.9
          )
          .to(
            sharedBouquetRef.current,
            {
              y: storyCenterY,
              scale: mobile ? 1.08 : 1.15,
              rotateZ: 0,
              duration: 1.9,
              ease: 'power2.out',
              force3D: true,
            },
            7.3
          )
          .to(sharedBouquetRef.current, { duration: 0.8 }, 9.2);

        if (sharedShadowRef.current) {
          tl.to(
            sharedShadowRef.current,
            { scaleX: 1.06, opacity: 0.68, duration: 2.4, ease: 'power2.inOut' },
            0
          ).to(
            sharedShadowRef.current,
            { scaleX: 1.0, opacity: 0.72, duration: 6.8, ease: 'sine.inOut' },
            2.4
          );
        }
      });

      return () => mm.revert();
    },
    { scope: flowRef }
  );

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.pointerType !== 'mouse' || scrollEngaged) return;
    const nx = e.clientX / window.innerWidth - 0.5;
    const ny = e.clientY / window.innerHeight - 0.5;
    setPointer({ x: nx, y: ny });
  };

  const handlePointerDown = (e: React.PointerEvent<HTMLElement>) => {
    if ((e.target as HTMLElement)?.closest('button, a')) return;
    swipeStartRef.current = { x: e.clientX, y: e.clientY };
  };

  const handlePointerUp = (e: React.PointerEvent<HTMLElement>) => {
    const start = swipeStartRef.current;
    swipeStartRef.current = null;
    if (!start) return;
    const dx = e.clientX - start.x;
    const dy = e.clientY - start.y;
    if (Math.abs(dx) > 45 && Math.abs(dx) > Math.abs(dy)) {
      step(dx < 0 ? 1 : -1);
    }
  };

  const jumpToBeat = (idx: number) => {
    setBeatIndex(idx);
    if (!flowRef.current) return;
    const topAbs = window.scrollY + flowRef.current.getBoundingClientRect().top;
    const scrollable = Math.max(0, flowRef.current.offsetHeight - window.innerHeight);
    const frac = 0.28 + (idx / 3) * 0.54;
    window.scrollTo({ top: topAbs + frac * scrollable, behavior: 'smooth' });
  };

  // On mobile only render 5 slots (-2..2) to keep GPU layers ultra-light
  const slotOffsets = isMobile ? [-2, -1, 0, 1, 2] : [-3, -2, -1, 0, 1, 2, 3];
  const slidingSlots = slotOffsets.map((offset) => {
    const slotKey = trackIndex + offset;
    const bouquet = HERO_BOUQUETS[mod(slotKey, count)];
    return { slotKey, offset, bouquet };
  });

  const heroRestY = isMobile ? -44 : -46;
  const activeWaUrl = buildBouquetOrderUrl({
    name: active.name,
    price: active.price,
    wrapLabel: 'Фирменное оформление Gracia',
  });

  return (
    <div
      ref={flowRef}
      onPointerMove={handlePointerMove}
      style={{ backgroundColor: active.pastelBg }}
      className="relative w-full overflow-x-clip transition-colors duration-500 sm:duration-[850ms] ease-[cubic-bezier(0.22,1,0.36,1)]"
    >
      {/* SHARED STICKY DROP BOUQUET */}
      <div
        className={`pointer-events-none absolute inset-0 z-30 ${
          scrollEngaged ? 'opacity-100' : 'opacity-0'
        }`}
      >
        <div className="sticky top-0 h-[100dvh] flex items-center justify-center">
          <div
            ref={sharedBouquetRef}
            className="relative w-[240px] sm:w-[325px] lg:w-[390px] aspect-[3/4] will-change-transform flex items-center justify-center"
          >
            <div
              ref={sharedShadowRef}
              aria-hidden="true"
              className="absolute -bottom-3 left-1/2 -translate-x-1/2 w-[56%] h-7 rounded-full blur-md"
              style={{
                background:
                  'radial-gradient(closest-side, rgba(33,23,26,0.24), transparent)',
              }}
            />

            <img
              src={active.cutoutImage}
              alt={active.name}
              loading="eager"
              decoding="sync"
              fetchPriority="high"
              draggable={false}
              className="w-full h-full object-contain sm:drop-shadow-[0_24px_38px_rgba(33,23,26,0.18)]"
            />
          </div>
        </div>
      </div>

      {/* SECTION 1: HERO 3D INFINITE ARC CAROUSEL */}
      <section
        id="hero"
        ref={heroRef}
        aria-label="Коллекция цветочного бутика Gracia Flowers в Астане"
        onPointerDown={handlePointerDown}
        onPointerUp={handlePointerUp}
        className="relative min-h-[100svh] h-[100dvh] w-full select-none flex flex-col justify-between pt-20 sm:pt-24 pb-6 sm:pb-9"
      >
        {/* Warm studio light halo */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              'radial-gradient(ellipse 56% 52% at 50% 44%, rgba(255,255,255,0.46) 0%, rgba(255,255,255,0.12) 46%, transparent 74%)',
          }}
        />

        {/* Giant atmospheric serif watermark behind bouquets */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-[41%] -translate-y-1/2 flex items-center justify-center overflow-hidden"
        >
          <span
            className="font-serif-editorial italic font-light text-white/36 whitespace-nowrap leading-none tracking-[-0.03em] transition-transform duration-700 ease-out"
            style={{
              fontSize: 'clamp(7.5rem, 25vw, 24rem)',
              transform: `translate3d(${pointer.x * -18}px, ${pointer.y * -8}px, 0)`,
            }}
          >
            Gracia
          </span>
        </div>

        {/* Floating soft-focus botanical depth layers */}
        <div
          ref={depthSprigsRef}
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 overflow-hidden will-change-transform"
        >
          {BOTANICAL_DEPTH_LAYERS.map((p, i) => (
            <div
              key={i}
              className="hidden sm:block absolute transition-transform duration-700 ease-out"
              style={{
                left: p.x,
                top: p.y,
                width: p.size,
                height: p.size * 1.25,
                opacity: p.opacity,
                filter: `blur(${p.blur}px)`,
                transform: `translate3d(${pointer.x * p.depth}px, ${pointer.y * p.depth * 0.45}px, 0)`,
              }}
            >
              <img
                src={p.src}
                alt=""
                loading="eager"
                decoding="async"
                fetchPriority="low"
                draggable={false}
                className="w-full h-full object-contain petal-drift"
                style={
                  {
                    '--rot': `${p.rot}deg`,
                    '--dur': p.dur,
                    '--delay': p.delay,
                  } as React.CSSProperties
                }
              />
            </div>
          ))}
        </div>

        {/* Top Eyebrow: Real Astana Trust Badge + Active Tag */}
        <div className="relative z-20 flex items-center justify-center px-4">
          <div
            key={active.id}
            className="animate-exhale inline-flex flex-wrap items-center justify-center gap-x-2.5 gap-y-1 px-4 py-1.5 rounded-full bg-white/80 sm:bg-white/45 sm:backdrop-blur-md text-[10.5px] sm:text-[11px] font-mono-meta uppercase tracking-[0.17em] text-[#21171A]/82"
          >
            <span
              className="w-1.5 h-1.5 rounded-full transition-colors duration-700"
              style={{ backgroundColor: active.accent }}
            />
            <span>{active.tag}</span>
            <span className="hidden sm:inline opacity-35">·</span>
            <span className="hidden sm:inline">4.8 ★ 2ГИС · Астана 10:00–00:00</span>
          </div>
        </div>

        {/* Infinite 3D Arc Stage — pure GPU transform+opacity transitions (zero filter:blur jank!) */}
        <div
          ref={sideFanRef}
          className="pointer-events-none absolute inset-0 z-10 flex items-center justify-center will-change-transform"
          style={isMobile ? undefined : { perspective: '1350px' }}
        >
          {slidingSlots.map(({ slotKey, offset, bouquet }) => {
            const abs = Math.abs(offset);
            const isCenter = offset === 0;
            const isOffstage = isMobile ? abs >= 2 : abs >= 3;

            const xVW = isMobile
              ? offset * 52
              : abs === 0
                ? 0
                : abs === 1
                  ? offset * 24.5
                  : abs === 2
                    ? offset * 21.8
                    : offset * 20;
            const yPX =
              abs === 0
                ? heroRestY
                : abs === 1
                  ? heroRestY + (isMobile ? 24 : 34)
                  : abs === 2
                    ? heroRestY + (isMobile ? 64 : 88)
                    : heroRestY + 130;
            const zPX = isMobile
              ? 0
              : abs === 0
                ? 0
                : abs === 1
                  ? -90
                  : abs === 2
                    ? -210
                    : -320;
            const rotY = isMobile ? 0 : offset * -13;
            const rotZ = offset * (isMobile ? 4.5 : 6.2);
            const scale = isCenter
              ? isMobile
                ? 0.96
                : 1.0
              : abs === 1
                ? 0.72
                : abs === 2
                  ? 0.54
                  : 0.38;

            const opacity = isOffstage
              ? 0
              : isCenter
                ? scrollEngaged
                  ? 0
                  : 1
                : abs === 1
                  ? isMobile
                    ? 0.85
                    : 0.92
                  : 0.64;

            const zIndex = 30 - abs * 7;

            const px =
              isMobile || scrollEngaged ? 0 : isCenter ? pointer.x * 10 : pointer.x * 5;
            const py =
              isMobile || scrollEngaged ? 0 : isCenter ? pointer.y * 6 : pointer.y * 3;

            const interactive = !isOffstage && !scrollEngaged;
            const transformStr = isMobile
              ? `translate3d(${xVW}vw, ${yPX}px, 0px) rotate(${rotZ}deg) scale(${scale})`
              : `translate3d(calc(${xVW}vw + ${px}px), calc(${yPX}px + ${py}px), ${zPX}px) rotateY(${rotY}deg) rotateZ(${rotZ}deg) scale(${scale})`;

            return (
              <button
                key={slotKey}
                type="button"
                aria-hidden={isOffstage}
                tabIndex={interactive ? 0 : -1}
                aria-label={
                  isCenter
                    ? `Открыть «${bouquet.name}»`
                    : `Выбрать «${bouquet.name}»`
                }
                onClick={(e) => {
                  if (!interactive) return;
                  if (isCenter) {
                    onOpenBouquet(bouquet, e.currentTarget.getBoundingClientRect());
                  } else {
                    jumpByOffset(offset);
                  }
                }}
                style={{
                  transform: transformStr,
                  opacity,
                  zIndex,
                  pointerEvents: interactive ? 'auto' : 'none',
                  transition: scrollEngaged
                    ? 'opacity 0ms linear'
                    : isMobile
                      ? 'transform 460ms cubic-bezier(0.22, 1, 0.36, 1), opacity 380ms cubic-bezier(0.22, 1, 0.36, 1)'
                      : 'transform 820ms cubic-bezier(0.22, 1, 0.36, 1), opacity 650ms cubic-bezier(0.22, 1, 0.36, 1)',
                }}
                className="group absolute w-[240px] sm:w-[325px] lg:w-[390px] aspect-[3/4] flex items-center justify-center cursor-pointer focus:outline-none will-change-transform"
              >
                <span
                  aria-hidden="true"
                  className="absolute -bottom-3 left-1/2 -translate-x-1/2 w-[56%] h-7 rounded-full sm:blur-md transition-opacity duration-500"
                  style={{
                    background:
                      'radial-gradient(closest-side, rgba(33,23,26,0.22), transparent)',
                    opacity: isCenter ? 0.8 : 0.36,
                  }}
                />
                <img
                  src={bouquet.cutoutImage}
                  alt={bouquet.name}
                  loading="eager"
                  decoding="sync"
                  fetchPriority={abs <= 1 ? 'high' : 'auto'}
                  draggable={false}
                  className={`relative w-full h-full object-contain transition-transform duration-300 ${
                    isCenter
                      ? 'sm:drop-shadow-[0_24px_38px_rgba(33,23,26,0.18)] md:group-hover:scale-[1.03]'
                      : 'sm:drop-shadow-[0_12px_20px_rgba(33,23,26,0.12)] md:group-hover:scale-[1.05]'
                  }`}
                />

                {isCenter && !scrollEngaged && (
                  <span className="hidden md:inline-flex items-center gap-1.5 absolute bottom-8 left-1/2 -translate-x-1/2 px-4 py-2 rounded-full bg-[#21171A]/90 text-[#F7F2EC] text-[11px] font-mono-meta uppercase tracking-[0.16em] opacity-0 translate-y-2 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-300 shadow-lg whitespace-nowrap">
                    <span>Открыть состав</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </span>
                )}
              </button>
            );
          })}
        </div>

        <div className="flex-1" />

        {/* Bottom Control Dock */}
        <div className="relative z-20 max-w-[1440px] w-full mx-auto px-4 sm:px-6 lg:px-10">
          <div className="flex items-center justify-center gap-3 mb-2 sm:mb-3">
            <button
              type="button"
              onClick={() => step(-1)}
              aria-label="Предыдущий букет"
              className="w-11 h-11 rounded-full bg-white/82 sm:bg-white/58 hover:bg-white/92 text-[#21171A] sm:backdrop-blur-md flex items-center justify-center transition-transform duration-200 hover:scale-105 active:scale-95 shadow-sm cursor-pointer"
            >
              <ArrowLeft className="w-4 h-4" strokeWidth={1.85} />
            </button>

            <button
              type="button"
              onClick={() => step(1)}
              aria-label="Следующий букет"
              className="w-11 h-11 sm:w-12 sm:h-12 rounded-full bg-white text-[#21171A] hover:scale-108 active:scale-95 flex items-center justify-center transition-transform duration-200 shadow-[0_8px_24px_rgba(33,23,26,0.12)] cursor-pointer"
            >
              <ArrowRight className="w-4 h-4 sm:w-5 sm:h-5" strokeWidth={2} />
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-[1fr_auto_1fr] items-end gap-3 md:gap-6">
            {/* Left: Price, subtitle & Direct WhatsApp CTA */}
            <div className="order-2 md:order-1 flex flex-col items-center md:items-start gap-2.5">
              <div key={active.id} className="animate-exhale text-center md:text-left">
                <p className="text-[13px] sm:text-[14px] text-[#21171A]/75 font-normal">
                  {active.subtitle}
                </p>
                <p className="font-mono-meta text-[16px] sm:text-[17px] font-medium text-[#21171A] mt-0.5">
                  {formatKZT(active.price)}{' '}
                  <span className="text-[11px] text-[#21171A]/55 font-normal">
                    · фото ДО/ПОСЛЕ
                  </span>
                </p>
              </div>
              <div className="flex flex-wrap items-center justify-center md:justify-start gap-2">
                <a
                  href={activeWaUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-full bg-[#21171A] text-[#F7F2EC] text-[12px] sm:text-[13px] font-medium hover:bg-[#3A272D] transition-all active:scale-95 shrink-0"
                >
                  <MessageCircle className="w-3.5 h-3.5" />
                  <span>Заказать в WhatsApp</span>
                </a>
                <button
                  type="button"
                  onClick={() =>
                    onOpenBouquet(
                      active,
                      sharedBouquetRef.current?.getBoundingClientRect()
                    )
                  }
                  className="inline-flex items-center gap-1 px-3.5 py-2.5 rounded-full bg-white/82 sm:bg-white/55 hover:bg-white/90 sm:backdrop-blur-md text-[#21171A] text-[12px] sm:text-[13px] font-medium transition-transform active:scale-95 cursor-pointer shrink-0"
                >
                  <span>Подробнее</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>

            {/* Center: Monumental Editorial Serif Title */}
            <div className="order-1 md:order-2 text-center">
              <h1
                key={active.id}
                className="animate-exhale font-serif-editorial font-medium tracking-[-0.025em] leading-[0.94] text-[#21171A]"
                style={{ fontSize: 'clamp(2.15rem, 5.4vw, 4.9rem)' }}
              >
                {active.name}
              </h1>
              <div className="flex items-center justify-center gap-1.5 mt-2.5">
                {HERO_BOUQUETS.map((item, i) => (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => jumpToDot(i)}
                    aria-label={`Позиция ${item.name}`}
                    className={`h-1.5 rounded-full transition-all duration-500 cursor-pointer ${
                      i === currentModulo
                        ? 'w-7 bg-[#21171A]'
                        : 'w-1.5 bg-[#21171A]/25 hover:bg-[#21171A]/50'
                    }`}
                  />
                ))}
              </div>
            </div>

            {/* Right: Outline Index + Autoplay */}
            <div className="order-3 hidden md:flex flex-col items-end justify-end">
              <button
                type="button"
                onClick={() => setAutoplay((v) => !v)}
                className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/40 hover:bg-white/65 backdrop-blur-md text-[10px] font-mono-meta uppercase tracking-[0.18em] text-[#21171A]/75 transition-colors mb-1 cursor-pointer"
              >
                {autoplay ? (
                  <Pause className="w-3 h-3" />
                ) : (
                  <Play className="w-3 h-3" />
                )}
                <span>{autoplay ? 'Автопоказ' : 'Пауза'}</span>
              </button>
              <div className="flex items-end gap-3">
                <span
                  key={active.index}
                  className="animate-exhale outline-numeral font-sans-editorial font-bold leading-[0.8] tracking-[-0.05em]"
                  style={{ fontSize: 'clamp(4.2rem, 7.5vw, 6.8rem)' }}
                >
                  {active.index}
                </span>
                <a
                  href="#story"
                  aria-label="Листать к стандартам сервиса"
                  className="w-9 h-9 rounded-full border border-[#21171A]/20 flex items-center justify-center text-[#21171A]/65 hover:bg-white/45 transition-colors mb-1"
                >
                  <ChevronDown className="w-4 h-4" />
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 2: PINNED SERVICE STORY STAGE (01 -> 04) */}
      <section
        id="story"
        ref={storyRef}
        aria-label="Стандарты доставки и сервиса Gracia Flowers"
        className="relative h-[250vh] md:h-[310vh] w-full"
      >
        <div className="sticky top-0 h-[100dvh] w-full flex flex-col justify-between md:justify-center overflow-x-clip pt-20 pb-8 md:py-0">
          {/* Giant Hollow Outline Numeral BEHIND the dropped bouquet */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 flex items-center justify-center z-10"
          >
            <span
              key={currentBeat.num}
              className="animate-exhale outline-numeral font-sans-editorial font-bold leading-none tracking-[-0.06em]"
              style={{ fontSize: 'clamp(11rem, 27vw, 25rem)' }}
            >
              {currentBeat.num}
            </span>
          </div>

          {/* DESKTOP 3-COLUMN STAGE */}
          <div className="hidden md:grid relative z-20 max-w-[1440px] w-full mx-auto px-6 lg:px-10 grid-cols-[1fr_minmax(320px,460px)_1fr] items-center gap-6">
            <div key={currentBeat.num} className="animate-exhale pr-4">
              <p className="font-mono-meta text-[11px] uppercase tracking-[0.22em] text-[#21171A]/62 mb-4">
                {currentBeat.num} / 04 · {currentBeat.short}
              </p>
              <h2
                className="font-serif-editorial font-medium tracking-[-0.025em] leading-[0.98] text-[#21171A]"
                style={{ fontSize: 'clamp(2.5rem, 4.4vw, 4.3rem)' }}
              >
                {currentBeat.title}
              </h2>
              <p className="mt-5 font-serif-editorial italic text-[22px] text-[#21171A]/72 leading-snug max-w-[350px]">
                «{active.name}» — {formatKZT(active.price)}
              </p>
            </div>

            <div aria-hidden="true" className="h-[420px]" />

            <div className="flex flex-col items-end text-right pl-4">
              <div className="flex flex-col items-center gap-2.5 p-2 rounded-full bg-white/44 backdrop-blur-md border border-white/55 shadow-sm mb-7">
                {STORY_BEATS.map((beat, idx) => {
                  const Icon = ICONS[beat.icon];
                  const isActive = idx === beatIndex;
                  return (
                    <button
                      key={beat.num}
                      type="button"
                      onClick={() => jumpToBeat(idx)}
                      aria-label={beat.title}
                      className={`w-11 h-11 rounded-full flex items-center justify-center transition-all duration-300 cursor-pointer ${
                        isActive
                          ? 'bg-[#21171A] text-[#F7F2EC] scale-105 shadow-md'
                          : 'text-[#21171A]/55 hover:text-[#21171A] hover:bg-white/45'
                      }`}
                    >
                      <Icon className="w-4 h-4" strokeWidth={1.85} />
                    </button>
                  );
                })}
              </div>

              <p
                key={currentBeat.body}
                className="animate-exhale text-[15px] lg:text-[16px] leading-[1.62] text-[#21171A]/82 max-w-[330px] font-normal"
              >
                {currentBeat.body}
              </p>
              <span className="mt-4 font-mono-meta text-[11px] uppercase tracking-[0.2em] text-[#21171A]/52">
                пр. Магжана Жумабаева, 18 · Астана
              </span>
            </div>
          </div>

          {/* MOBILE PINNED DROP-THROUGH STORY */}
          <div className="md:hidden relative z-20 flex-1 flex flex-col justify-between px-4">
            <div className="flex items-center justify-between gap-2">
              <span className="font-mono-meta text-[10px] uppercase tracking-[0.2em] text-[#21171A]/68">
                {currentBeat.num} / 04 · {currentBeat.short}
              </span>
              <div className="inline-flex items-center gap-1 p-1 rounded-full bg-white/45 backdrop-blur-md border border-white/55">
                {STORY_BEATS.map((beat, idx) => {
                  const Icon = ICONS[beat.icon];
                  const isActive = idx === beatIndex;
                  return (
                    <button
                      key={beat.num}
                      type="button"
                      onClick={() => jumpToBeat(idx)}
                      aria-label={beat.title}
                      className={`w-8 h-8 rounded-full flex items-center justify-center transition-all ${
                        isActive
                          ? 'bg-[#21171A] text-[#F7F2EC]'
                          : 'text-[#21171A]/55'
                      }`}
                    >
                      <Icon className="w-3.5 h-3.5" />
                    </button>
                  );
                })}
              </div>
            </div>

            <div
              key={currentBeat.num}
              className="animate-exhale rounded-[24px] bg-white/88 border border-white/75 p-5 shadow-[0_12px_28px_rgba(33,23,26,0.08)]"
            >
              <h2 className="font-serif-editorial font-medium tracking-[-0.02em] leading-[1.02] text-[26px] text-[#21171A]">
                {currentBeat.title}
              </h2>
              <p className="mt-2 text-[13.5px] leading-[1.55] text-[#21171A]/80">
                {currentBeat.body}
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

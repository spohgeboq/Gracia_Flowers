import { useState, useRef, useEffect, useCallback } from 'react';
import { ArrowLeft, ArrowRight, ArrowUpRight, LayoutGrid, Orbit } from 'lucide-react';
import { GALLERY_BOUQUETS, BouquetItem, formatKZT } from '../data/catalog';

interface CurvedGalleryProps {
  onOpenBouquet: (bouquet: BouquetItem, rect?: DOMRect) => void;
}

export function CurvedGallery({ onOpenBouquet }: CurvedGalleryProps) {
  const [viewMode, setViewMode] = useState<'gallery' | 'list'>('gallery');
  const [focusedIdx, setFocusedIdx] = useState<number | null>(null);
  const [displayPos, setDisplayPos] = useState(0);
  const [isMobile, setIsMobile] = useState(false);

  const targetPosRef = useRef(0);
  const currentPosRef = useRef(0);
  const draggingRef = useRef<{
    active: boolean;
    startX: number;
    startPos: number;
    moved: boolean;
  }>({
    active: false,
    startX: 0,
    startPos: 0,
    moved: false,
  });
  const rafRef = useRef<number>(0);

  const count = GALLERY_BOUQUETS.length;

  useEffect(() => {
    const mq = window.matchMedia('(max-width: 767px)');
    const sync = () => setIsMobile(mq.matches);
    sync();
    mq.addEventListener('change', sync);
    return () => mq.removeEventListener('change', sync);
  }, []);

  const stopLoop = useCallback(() => {
    if (rafRef.current) {
      cancelAnimationFrame(rafRef.current);
      rafRef.current = 0;
    }
  }, []);

  // Direct single-frame position commit used in Focus mode so CSS drives ONE clean 420ms GPU glide (zero rAF vs CSS fight!)
  const commitPosImmediate = useCallback(
    (nextPos: number) => {
      stopLoop();
      targetPosRef.current = nextPos;
      currentPosRef.current = nextPos;
      setDisplayPos(nextPos);
    },
    [stopLoop]
  );

  // On-demand inertial lerp loop used ONLY in free 3D-corridor mode (where CSS transform transition is disabled)
  const kickLoop = useCallback(() => {
    if (rafRef.current) return;
    const tick = () => {
      const diff = targetPosRef.current - currentPosRef.current;
      if (Math.abs(diff) > 0.002) {
        currentPosRef.current += diff * 0.22;
        setDisplayPos(currentPosRef.current);
        rafRef.current = requestAnimationFrame(tick);
      } else {
        currentPosRef.current = targetPosRef.current;
        setDisplayPos(currentPosRef.current);
        rafRef.current = 0;
      }
    };
    rafRef.current = requestAnimationFrame(tick);
  }, []);

  useEffect(() => {
    return () => stopLoop();
  }, [viewMode, stopLoop]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && focusedIdx !== null) {
        setFocusedIdx(null);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [focusedIdx]);

  const stepHall = useCallback(
    (dir: 1 | -1) => {
      if (focusedIdx !== null) {
        const nextIdx = (focusedIdx + dir + count) % count;
        const nextPos = Math.round(targetPosRef.current) + dir;
        setFocusedIdx(nextIdx);
        commitPosImmediate(nextPos);
      } else {
        targetPosRef.current = Math.round(targetPosRef.current) + dir;
        kickLoop();
      }
    },
    [focusedIdx, count, commitPosImmediate, kickLoop]
  );

  const getRelativeOffset = (index: number, pos: number) => {
    const normPos = ((pos % count) + count) % count;
    let diff = index - normPos;
    if (diff > count / 2) diff -= count;
    if (diff < -count / 2) diff += count;
    return diff;
  };

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if (viewMode !== 'gallery') return;
    if ((e.target as HTMLElement)?.closest('button, a')) return;
    draggingRef.current = {
      active: true,
      startX: e.clientX,
      startPos: targetPosRef.current,
      moved: false,
    };
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!draggingRef.current.active) return;
    const dx = e.clientX - draggingRef.current.startX;
    if (Math.abs(dx) > 6) {
      draggingRef.current.moved = true;
      if (focusedIdx !== null) setFocusedIdx(null);
    }
    const sensitivity = isMobile ? 200 : 340;
    targetPosRef.current = draggingRef.current.startPos - dx / sensitivity;
    kickLoop();
  };

  const handlePointerUp = () => {
    if (!draggingRef.current.active) return;
    const moved = draggingRef.current.moved;
    draggingRef.current.active = false;
    if (moved && focusedIdx === null) {
      targetPosRef.current = Math.round(targetPosRef.current);
      kickLoop();
    }
  };

  const handleCardClick = (
    idx: number,
    bouquet: BouquetItem,
    e: React.MouseEvent<HTMLButtonElement>
  ) => {
    e.stopPropagation();
    if (draggingRef.current.moved) {
      draggingRef.current.moved = false;
      return;
    }

    if (focusedIdx === idx) {
      onOpenBouquet(bouquet, e.currentTarget.getBoundingClientRect());
      return;
    }

    const rel = getRelativeOffset(idx, currentPosRef.current);
    commitPosImmediate(currentPosRef.current + rel);
    setFocusedIdx(idx);
  };

  const focusedBouquet = focusedIdx !== null ? GALLERY_BOUQUETS[focusedIdx] : null;

  return (
    <section
      id="gallery"
      aria-label="3D-галерея избранных композиций Gracia Flowers"
      className="relative z-40 -mt-10 sm:-mt-14 rounded-t-[36px] sm:rounded-t-[52px] bg-[#1B1316] text-[#F7F2EC] overflow-x-clip shadow-[0_-24px_60px_rgba(27,19,22,0.32)]"
    >
      {/* Warm champagne gallery ceiling light */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-[440px]"
        style={{
          background:
            'radial-gradient(ellipse 70% 55% at 50% 0%, rgba(223, 195, 163, 0.14) 0%, rgba(194, 155, 118, 0.04) 50%, transparent 78%)',
        }}
      />

      {viewMode === 'gallery' ? (
        <div
          onClick={() => focusedIdx !== null && setFocusedIdx(null)}
          onPointerDown={handlePointerDown}
          onPointerMove={handlePointerMove}
          onPointerUp={handlePointerUp}
          onPointerLeave={handlePointerUp}
          className="relative min-h-[100svh] sm:min-h-[106dvh] w-full flex flex-col justify-between pt-20 sm:pt-24 pb-20 sm:pb-24 select-none touch-pan-y cursor-grab active:cursor-grabbing"
        >
          {/* Left Side Circular Walk Arrows */}
          <div
            onClick={(e) => e.stopPropagation()}
            className="hidden sm:flex flex-col gap-2.5 absolute left-6 lg:left-10 top-1/2 -translate-y-1/2 z-30"
          >
            <button
              type="button"
              onClick={() => stepHall(-1)}
              aria-label="Шаг влево по галерее"
              className="w-11 h-11 rounded-full border border-[#F7F2EC]/22 bg-[#1B1316]/70 backdrop-blur-md text-[#F7F2EC]/85 hover:bg-[#F7F2EC] hover:text-[#1B1316] flex items-center justify-center transition-all duration-200 active:scale-95 cursor-pointer"
            >
              <ArrowLeft className="w-4 h-4" strokeWidth={1.7} />
            </button>
            <button
              type="button"
              onClick={() => stepHall(1)}
              aria-label="Шаг вправо по галерее"
              className="w-11 h-11 rounded-full border border-[#F7F2EC]/22 bg-[#1B1316]/70 backdrop-blur-md text-[#F7F2EC]/85 hover:bg-[#F7F2EC] hover:text-[#1B1316] flex items-center justify-center transition-all duration-200 active:scale-95 cursor-pointer"
            >
              <ArrowRight className="w-4 h-4" strokeWidth={1.7} />
            </button>
          </div>

          {/* 3D Curved Exhibition Hall Stage */}
          <div
            className="relative flex-1 w-full flex items-center justify-center overflow-hidden min-h-[430px] sm:min-h-[540px]"
            style={{ perspective: isMobile ? '950px' : '1380px' }}
          >
            <div
              className="relative w-full h-full flex items-center justify-center"
              style={{ transformStyle: 'preserve-3d' }}
            >
              {GALLERY_BOUQUETS.map((bouquet, idx) => {
                const rel = getRelativeOffset(idx, displayPos);
                const abs = Math.abs(rel);
                const isFocused = focusedIdx === idx;
                const inFocusMode = focusedIdx !== null;

                if (abs > (isMobile ? 2.8 : 3.6)) return null;

                let tx = 0;
                let tz = 0;
                let rotY = 0;
                let scale = 1;
                let opacity = 1;

                if (inFocusMode) {
                  const spacing = isMobile ? 280 : 410;
                  tx = rel * spacing;
                  tz = isMobile ? 0 : isFocused ? 70 : -110 - abs * 35;
                  rotY = isMobile ? 0 : isFocused ? 0 : rel * -8;
                  scale = isFocused ? (isMobile ? 1.03 : 1.1) : 0.84;
                  opacity = isFocused ? 1 : abs <= 1.4 ? 0.52 : 0;
                } else {
                  const angleStep = isMobile ? 0.56 : 0.42;
                  const theta = rel * angleStep;
                  const radius = isMobile ? 460 : 890;
                  tx = Math.sin(theta) * radius;
                  tz =
                    (1 - Math.cos(theta)) * (isMobile ? 210 : 420) -
                    (isMobile ? 140 : 210);
                  rotY = (-theta * 180) / Math.PI;
                  scale = isMobile
                    ? 0.86 + Math.min(abs, 2) * 0.05
                    : 0.9 + Math.min(abs, 2.2) * 0.06;
                  opacity = Math.max(0.18, 1 - abs * 0.17);
                }

                const zIndex = isFocused ? 40 : Math.round(30 - abs * 5);

                return (
                  <div
                    key={bouquet.id}
                    style={{
                      transform: `translate3d(${tx}px, 0px, ${tz}px) rotateY(${rotY}deg) scale(${scale})`,
                      opacity,
                      zIndex,
                      transition: inFocusMode
                        ? isMobile
                          ? 'transform 420ms cubic-bezier(0.22,1,0.36,1), opacity 320ms ease'
                          : 'transform 540ms cubic-bezier(0.22,1,0.36,1), opacity 420ms ease'
                        : 'opacity 250ms ease',
                    }}
                    className="absolute flex flex-col items-center will-change-transform"
                  >
                    <div
                      aria-hidden="true"
                      className={`pointer-events-none absolute -top-20 left-1/2 -translate-x-1/2 w-[300px] sm:w-[340px] h-[240px] gallery-spotlight transition-opacity duration-500 ${
                        isFocused ? 'opacity-100' : 'opacity-65'
                      }`}
                    />

                    <button
                      type="button"
                      onClick={(e) => handleCardClick(idx, bouquet, e)}
                      aria-label={
                        isFocused
                          ? `Открыть карточку «${bouquet.name}»`
                          : `Приблизить «${bouquet.name}»`
                      }
                      className="group relative w-[210px] sm:w-[250px] lg:w-[274px] aspect-[3/4] p-[5px] sm:p-[6px] rounded-[4px] bg-gradient-to-b from-[#DFC3A3] via-[#B99269] to-[#876545] shadow-[0_28px_60px_rgba(0,0,0,0.68)] cursor-pointer focus:outline-none"
                    >
                      <div className="relative w-full h-full overflow-hidden bg-[#241A1E]">
                        <img
                          src={bouquet.editorialImage}
                          alt={bouquet.name}
                          loading="lazy"
                          decoding="async"
                          fetchPriority="low"
                          draggable={false}
                          className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
                        />

                        <div
                          aria-hidden="true"
                          className="pointer-events-none absolute inset-0 bg-gradient-to-tr from-black/15 via-transparent to-white/10"
                        />

                        {isFocused && (
                          <div className="absolute inset-0 flex items-center justify-center bg-black/12 group-hover:bg-black/24 transition-colors duration-300">
                            <span className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-[#F7F2EC] text-[#1B1316] text-[10px] sm:text-[11px] font-mono-meta uppercase tracking-[0.16em] shadow-[0_12px_32px_rgba(0,0,0,0.45)] transition-transform duration-300 group-hover:scale-105">
                              <span>Открыть и заказать</span>
                              <ArrowUpRight className="w-3.5 h-3.5" />
                            </span>
                          </div>
                        )}
                      </div>
                    </button>

                    <div className="mt-4 text-center max-w-[235px]">
                      <p className="font-serif-editorial text-[20px] sm:text-[22px] leading-tight text-[#F7F2EC]">
                        {bouquet.name}
                      </p>
                      <p className="font-serif-editorial italic text-[14px] text-[#DFC3A3]/78 mt-0.5 truncate">
                        {bouquet.subtitle}
                      </p>
                      <p className="font-mono-meta text-[10.5px] uppercase tracking-[0.16em] text-[#F7F2EC]/52 mt-1">
                        № {bouquet.index} · {formatKZT(bouquet.price)}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Mobile Quick Arrows */}
          <div
            onClick={(e) => e.stopPropagation()}
            className="flex sm:hidden items-center justify-center gap-3 mb-4 z-30"
          >
            <button
              type="button"
              onClick={() => stepHall(-1)}
              aria-label="Предыдущая композиция"
              className="w-11 h-11 rounded-full border border-[#F7F2EC]/25 bg-white/5 text-[#F7F2EC] flex items-center justify-center active:scale-95"
            >
              <ArrowLeft className="w-4 h-4" />
            </button>
            <span className="font-mono-meta text-[11px] uppercase tracking-[0.16em] text-[#F7F2EC]/60 px-2 truncate max-w-[200px]">
              {focusedBouquet ? focusedBouquet.name : 'Свайпайте зал'}
            </span>
            <button
              type="button"
              onClick={() => stepHall(1)}
              aria-label="Следующая композиция"
              className="w-11 h-11 rounded-full border border-[#F7F2EC]/25 bg-white/5 text-[#F7F2EC] flex items-center justify-center active:scale-95"
            >
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>

          {/* Bottom Exhibition Bar */}
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative z-30 max-w-[1440px] w-full mx-auto px-4 sm:px-6 lg:px-10 flex flex-col md:flex-row md:items-end justify-between gap-5"
          >
            <div>
              <p className="font-mono-meta text-[10px] sm:text-[11px] uppercase tracking-[0.24em] text-[#DFC3A3]/72 mb-2">
                {focusedBouquet
                  ? `В фокусе · № ${focusedBouquet.index}`
                  : `Избранное Gracia · ${count} флагманских работ`}
              </p>
              <div className="flex flex-wrap items-baseline gap-x-5 gap-y-2">
                <h2
                  className="font-serif-editorial font-light tracking-[-0.025em] leading-[0.9] text-[#F7F2EC]"
                  style={{ fontSize: 'clamp(2.6rem, 6.4vw, 5.6rem)' }}
                >
                  Зал <span className="italic text-[#DFC3A3]">избранного</span>
                </h2>
                <a
                  href="#shop"
                  className="font-mono-meta text-[11px] uppercase tracking-[0.2em] text-[#DFC3A3]/88 hover:text-[#F7F2EC] border-b border-[#DFC3A3]/45 pb-1 transition-colors"
                >
                  Весь прайс (27) →
                </a>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row md:flex-col items-start sm:items-center md:items-end justify-between gap-3">
              <p className="font-mono-meta text-[10px] uppercase tracking-[0.16em] text-[#F7F2EC]/54 md:text-right leading-relaxed max-w-[310px]">
                {focusedIdx !== null
                  ? 'Нажмите ещё раз, чтобы открыть · ESC или клик мимо — назад в зал'
                  : 'Тяните или жмите стрелки · Кликните на букет, чтобы рассмотреть ближе'}
              </p>

              <div className="inline-flex items-center p-1 rounded-full bg-white/10 border border-white/14 backdrop-blur-md">
                <button
                  type="button"
                  onClick={() => setViewMode('gallery')}
                  className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full bg-[#F7F2EC] text-[#1B1316] text-[11px] font-mono-meta uppercase tracking-[0.16em] font-medium cursor-pointer"
                >
                  <Orbit className="w-3.5 h-3.5" />
                  <span>3D-зал</span>
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setFocusedIdx(null);
                    setViewMode('list');
                  }}
                  className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full text-[#F7F2EC]/70 hover:text-[#F7F2EC] text-[11px] font-mono-meta uppercase tracking-[0.16em] transition-colors cursor-pointer"
                >
                  <LayoutGrid className="w-3.5 h-3.5" />
                  <span>Список</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      ) : (
        /* LIST MODE */
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10 py-20 sm:py-28">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 mb-12">
            <div>
              <p className="font-mono-meta text-[11px] uppercase tracking-[0.24em] text-[#DFC3A3]/72 mb-2">
                Избранное Gracia · {count} композиций
              </p>
              <h2
                className="font-serif-editorial font-light tracking-[-0.025em] leading-[0.94] text-[#F7F2EC]"
                style={{ fontSize: 'clamp(2.5rem, 5.4vw, 4.6rem)' }}
              >
                Зал <span className="italic text-[#DFC3A3]">избранного</span>
              </h2>
            </div>

            <div className="inline-flex items-center p-1 rounded-full bg-white/10 border border-white/14 self-start">
              <button
                type="button"
                onClick={() => setViewMode('gallery')}
                className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full text-[#F7F2EC]/70 hover:text-[#F7F2EC] text-[11px] font-mono-meta uppercase tracking-[0.16em] transition-colors cursor-pointer"
              >
                <Orbit className="w-3.5 h-3.5" />
                <span>3D-зал</span>
              </button>
              <button
                type="button"
                onClick={() => setViewMode('list')}
                className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full bg-[#F7F2EC] text-[#1B1316] text-[11px] font-mono-meta uppercase tracking-[0.16em] font-medium cursor-pointer"
              >
                <LayoutGrid className="w-3.5 h-3.5" />
                <span>Список</span>
              </button>
            </div>
          </div>

          <div className="grid grid-cols-2 lg:grid-cols-5 gap-4 sm:gap-6">
            {GALLERY_BOUQUETS.map((bouquet) => (
              <button
                key={bouquet.id}
                type="button"
                onClick={(e) =>
                  onOpenBouquet(bouquet, e.currentTarget.getBoundingClientRect())
                }
                className="group text-left cursor-pointer focus:outline-none"
              >
                <div className="relative aspect-[3/4] p-[4px] rounded-[4px] bg-gradient-to-b from-[#DFC3A3]/85 via-[#B99269]/70 to-[#876545]/65 overflow-hidden shadow-[0_18px_38px_rgba(0,0,0,0.45)] transition-transform duration-500 group-hover:-translate-y-1">
                  <div className="w-full h-full overflow-hidden bg-[#241A1E]">
                    <img
                      src={bouquet.editorialImage}
                      alt={bouquet.name}
                      loading="lazy"
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                  </div>
                </div>
                <div className="mt-3">
                  <p className="font-serif-editorial text-[19px] leading-tight text-[#F7F2EC]">
                    {bouquet.name}
                  </p>
                  <p className="font-mono-meta text-[11px] text-[#DFC3A3]/75 mt-1">
                    {formatKZT(bouquet.price)}
                  </p>
                </div>
              </button>
            ))}
          </div>
        </div>
      )}
    </section>
  );
}

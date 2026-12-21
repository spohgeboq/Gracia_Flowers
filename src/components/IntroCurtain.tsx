import { useEffect, useState } from 'react';
import { HERO_BOUQUETS } from '../data/catalog';

const CRITICAL_HERO_SRCS = [
  ...HERO_BOUQUETS.map((b) => b.cutoutImage),
  '/images/stem-garden-rose-cutout.webp',
  '/images/stem-ranunculus-cutout.webp',
  '/images/stem-hydrangea-cutout.webp',
  '/images/stem-spray-rose-cutout.webp',
];

function preloadAndDecode(src: string): Promise<void> {
  return new Promise((resolve) => {
    const img = new Image();
    img.decoding = 'async';
    img.onload = () => {
      if (typeof img.decode === 'function') {
        img.decode().then(resolve).catch(resolve);
      } else {
        resolve();
      }
    };
    img.onerror = () => resolve();
    img.src = src;
  });
}

interface IntroCurtainProps {
  onReady?: () => void;
}

export function IntroCurtain({ onReady }: IntroCurtainProps) {
  const [stage, setStage] = useState<'visible' | 'exiting' | 'done'>(() => {
    if (
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches
    ) {
      return 'done';
    }
    return 'visible';
  });
  const [progress, setProgress] = useState(12);

  useEffect(() => {
    if (stage === 'done') {
      onReady?.();
      return;
    }

    let cancelled = false;
    let loaded = 0;
    const total = CRITICAL_HERO_SRCS.length;

    const minReveal = new Promise<void>((resolve) =>
      window.setTimeout(resolve, 680)
    );
    const maxCap = new Promise<void>((resolve) =>
      window.setTimeout(resolve, 3600)
    );

    const allHeroImages = Promise.all(
      CRITICAL_HERO_SRCS.map((src) =>
        preloadAndDecode(src).then(() => {
          loaded += 1;
          if (!cancelled) {
            setProgress(Math.max(18, Math.round((loaded / total) * 100)));
          }
        })
      )
    );

    // Wait for ALL Hero bouquets to decode (at least 680ms, capped at 3.6s)
    // so the 3D arc never appears half-empty with lonely floor shadows.
    Promise.race([Promise.all([minReveal, allHeroImages]), maxCap]).then(() => {
      if (cancelled) return;
      setProgress(100);
      setStage('exiting');
      onReady?.();
      window.setTimeout(() => {
        if (!cancelled) setStage('done');
      }, 650);
    });

    return () => {
      cancelled = true;
    };
  }, [stage === 'done']);

  if (stage === 'done') return null;

  return (
    <div
      aria-hidden="true"
      className={`fixed inset-0 z-[80] flex items-center justify-center bg-[#F7F2EC] transition-all duration-600 ease-[cubic-bezier(0.22,1,0.36,1)] ${
        stage === 'exiting'
          ? 'opacity-0 -translate-y-3 pointer-events-none'
          : 'opacity-100 translate-y-0'
      }`}
    >
      <button
        type="button"
        onClick={() => {
          onReady?.();
          setStage('done');
        }}
        className="absolute top-5 right-5 px-4 py-1.5 rounded-full bg-[#21171A]/7 text-[#21171A]/70 text-[11px] font-mono-meta uppercase tracking-[0.16em] hover:bg-[#21171A]/14 transition-colors cursor-pointer"
      >
        Пропустить
      </button>

      <div className="flex flex-col items-center gap-3 text-[#21171A]">
        <div className="w-11 h-11 rounded-full bg-[#21171A] text-[#F7F2EC] flex items-center justify-center shadow-[0_14px_34px_rgba(33,23,26,0.18)]">
          <svg
            viewBox="0 0 28 28"
            className="w-6 h-6"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.35"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="M14 23V12" />
            <path d="M14 17.5C11.2 17.2 9.4 15.6 9 13.5C11.4 13.7 13.1 15 14 17.5Z" />
            <path d="M14 12C11.4 12 9.5 10.2 9.5 7.8C9.5 5.6 11.4 4.2 14 4.2C16.6 4.2 18.5 5.6 18.5 7.8C18.5 10.2 16.6 12 14 12Z" />
          </svg>
        </div>

        <span className="font-serif-editorial text-[48px] sm:text-[60px] tracking-[0.08em] font-normal leading-none">
          Gracia
        </span>

        <p className="font-mono-meta text-[10.5px] uppercase tracking-[0.28em] text-[#6F5F62]">
          flower shop · Астана · Жумабаева, 18
        </p>

        {/* Hairline loading progress bar so slow connections feel intentional */}
        <div className="mt-3 w-36 h-[2px] rounded-full bg-[#21171A]/10 overflow-hidden">
          <div
            className="h-full bg-[#21171A]/70 transition-all duration-300 ease-out"
            style={{ width: `${progress}%` }}
          />
        </div>
      </div>
    </div>
  );
}

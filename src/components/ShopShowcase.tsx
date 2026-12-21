import { useState, useMemo } from 'react';
import { Plus, Check, ArrowUpRight, MessageCircle, ArrowUpDown } from 'lucide-react';
import {
  BOUQUETS,
  CATEGORY_FILTERS,
  BouquetCategory,
  BouquetItem,
  formatKZT,
} from '../data/catalog';
import { useCart } from '../hooks/useCart';
import { buildBouquetOrderUrl } from '../utils/whatsapp';

interface ShopShowcaseProps {
  onOpenBouquet: (bouquet: BouquetItem, rect?: DOMRect) => void;
}

export function ShopShowcase({ onOpenBouquet }: ShopShowcaseProps) {
  const { addItem } = useCart();
  const [filter, setFilter] = useState<BouquetCategory>('all');
  const [sortOrder, setSortOrder] = useState<'curated' | 'asc' | 'desc'>('curated');
  const [addedId, setAddedId] = useState<string | null>(null);

  const visible = useMemo(() => {
    const base =
      filter === 'all' ? BOUQUETS : BOUQUETS.filter((b) => b.category === filter);
    if (sortOrder === 'asc') return [...base].sort((a, b) => a.price - b.price);
    if (sortOrder === 'desc') return [...base].sort((a, b) => b.price - a.price);
    return base;
  }, [filter, sortOrder]);

  const counts = useMemo(() => {
    const map: Record<BouquetCategory, number> = {
      all: BOUQUETS.length,
      under10: 0,
      '10to20': 0,
      '20to40': 0,
      over40: 0,
      wow: 0,
      combo: 0,
    };
    for (const item of BOUQUETS) {
      map[item.category] += 1;
    }
    return map;
  }, []);

  const handleQuickAdd = (e: React.MouseEvent, bouquet: BouquetItem) => {
    e.stopPropagation();
    addItem({
      key: `${bouquet.id}-signature-nocard`,
      id: bouquet.id,
      name: bouquet.name,
      subtitle: bouquet.subtitle,
      image: bouquet.editorialImage,
      bgColor: bouquet.cardBg,
      unitPrice: bouquet.price,
      sizeLabel: bouquet.categoryLabel,
      wrapLabel: 'Фирменное оформление Gracia',
    });
    setAddedId(bouquet.id);
    window.setTimeout(() => {
      setAddedId((prev) => (prev === bouquet.id ? null : prev));
    }, 1500);
  };

  const cycleSort = () => {
    setSortOrder((prev) =>
      prev === 'curated' ? 'asc' : prev === 'asc' ? 'desc' : 'curated'
    );
  };

  const sortLabel =
    sortOrder === 'curated'
      ? 'По подборке'
      : sortOrder === 'asc'
        ? 'Сначала дешевле'
        : 'Сначала дороже';

  return (
    <section
      id="shop"
      aria-label="Актуальный прайс-лист Gracia Flowers в Астане"
      className="relative z-40 bg-[#F7F2EC] text-[#21171A] py-20 sm:py-28 lg:py-32"
    >
      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10">
        {/* Editorial Section Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-8 sm:mb-12">
          <div>
            <p className="font-mono-meta text-[11px] uppercase tracking-[0.22em] text-[#6F5F62] mb-3">
              Актуальный прайс · 27 позиций в наличии
            </p>
            <h2
              className="font-serif-editorial font-normal tracking-[-0.025em] leading-[0.96] text-[#21171A]"
              style={{ fontSize: 'clamp(2.4rem, 5.2vw, 4.6rem)' }}
            >
              Букеты, коробки{' '}
              <span className="italic text-[#7A545E]">и комбо сегодня</span>
            </h2>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            <button
              type="button"
              onClick={cycleSort}
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-full bg-white/75 border border-[#21171A]/12 text-[12.5px] font-medium text-[#21171A]/80 hover:border-[#21171A]/35 transition-colors cursor-pointer"
            >
              <ArrowUpDown className="w-3.5 h-3.5" />
              <span>{sortLabel}</span>
            </button>
          </div>
        </div>

        {/* Category Filter Tabs (Matching Gracia Instagram Highlights & 2GIS Tiers) */}
        <div className="flex items-center gap-2 overflow-x-auto no-scrollbar pb-2 mb-8 sm:mb-10 -mx-4 px-4 sm:mx-0 sm:px-0">
          {CATEGORY_FILTERS.map((tab) => {
            const active = filter === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => setFilter(tab.id)}
                className={`shrink-0 inline-flex items-center gap-2 px-4 sm:px-5 py-2.5 rounded-full text-[13px] font-medium transition-all duration-300 cursor-pointer ${
                  active
                    ? 'bg-[#21171A] text-[#F7F2EC] shadow-[0_10px_24px_rgba(33,23,26,0.16)]'
                    : 'bg-white/70 text-[#21171A]/75 border border-[#21171A]/10 hover:bg-white hover:text-[#21171A]'
                }`}
              >
                <span>{tab.label}</span>
                <span
                  className={`font-mono-meta text-[10.5px] ${
                    active ? 'text-[#DFC3A3]' : 'text-[#6F5F62]/75'
                  }`}
                >
                  {counts[tab.id]}
                </span>
              </button>
            );
          })}
        </div>

        {/* Catalog Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5 sm:gap-6">
          {visible.map((bouquet) => {
            const isJustAdded = addedId === bouquet.id;
            const waUrl = buildBouquetOrderUrl({
              name: bouquet.name,
              price: bouquet.price,
              wrapLabel: 'Фирменное оформление Gracia',
            });

            return (
              <article
                key={bouquet.id}
                onClick={(e) =>
                  onOpenBouquet(bouquet, e.currentTarget.getBoundingClientRect())
                }
                className="catalog-card-cv group relative flex flex-col rounded-[26px] bg-white/82 border border-[#21171A]/8 overflow-hidden transition-transform duration-300 md:hover:-translate-y-1 md:hover:shadow-[0_24px_50px_rgba(33,23,26,0.09)] cursor-pointer"
              >
                {/* Framed Image Plane */}
                <div
                  style={{ backgroundColor: bouquet.cardBg }}
                  className="relative aspect-[4/5] w-full overflow-hidden"
                >
                  <img
                    src={bouquet.editorialImage}
                    alt={bouquet.name}
                    loading="lazy"
                    decoding="async"
                    className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.045]"
                  />

                  {/* Top Badges — crisp matte silk without expensive per-card backdrop-blur */}
                  <div className="absolute top-3.5 left-3.5 right-3.5 flex items-start justify-between gap-2">
                    <span className="px-3 py-1 rounded-full bg-[#F7F2EC]/94 text-[10px] font-mono-meta uppercase tracking-[0.15em] text-[#21171A]/85 shadow-xs">
                      {bouquet.badge ?? bouquet.categoryLabel}
                    </span>

                    <button
                      type="button"
                      onClick={(e) => handleQuickAdd(e, bouquet)}
                      aria-label={`Добавить «${bouquet.name}» в корзину`}
                      className={`w-10 h-10 rounded-full flex items-center justify-center transition-transform duration-200 active:scale-90 cursor-pointer shadow-sm ${
                        isJustAdded
                          ? 'bg-[#21171A] text-[#DFC3A3] scale-105'
                          : 'bg-[#F7F2EC]/95 text-[#21171A] hover:bg-[#21171A] hover:text-[#F7F2EC]'
                      }`}
                    >
                      {isJustAdded ? (
                        <Check className="w-4 h-4" strokeWidth={2.4} />
                      ) : (
                        <Plus className="w-4 h-4" strokeWidth={2.1} />
                      )}
                    </button>
                  </div>

                  {/* Subtle bottom reveal pill on desktop hover */}
                  <div className="hidden md:flex absolute inset-x-3.5 bottom-3.5 justify-end opacity-0 translate-y-2 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-300">
                    <span className="inline-flex items-center gap-1 px-3 py-1.5 rounded-full bg-[#21171A]/86 text-[#F7F2EC] text-[10.5px] font-mono-meta uppercase tracking-[0.14em]">
                      <span>В интерьере</span>
                      <ArrowUpRight className="w-3 h-3" />
                    </span>
                  </div>
                </div>

                {/* Card Copy + Direct WhatsApp Order */}
                <div className="p-4 sm:p-5 flex-1 flex flex-col justify-between gap-3.5">
                  <div>
                    <h3 className="font-serif-editorial text-[22px] sm:text-[24px] leading-[1.08] font-medium text-[#21171A]">
                      {bouquet.name}
                    </h3>
                    <p className="mt-1 text-[13px] leading-[1.45] text-[#6F5F62] line-clamp-2">
                      {bouquet.subtitle}
                    </p>
                  </div>

                  <div className="pt-3 border-t border-[#21171A]/8 flex items-center justify-between gap-2">
                    <span className="font-mono-meta text-[16px] font-medium text-[#21171A]">
                      {formatKZT(bouquet.price)}
                    </span>

                    <a
                      href={waUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={(e) => e.stopPropagation()}
                      className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full bg-[#21171A] text-[#F7F2EC] hover:bg-[#3A272D] text-[12px] font-medium transition-colors active:scale-95"
                    >
                      <MessageCircle className="w-3.5 h-3.5" />
                      <span>В WhatsApp</span>
                    </a>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}

import { useState, useMemo } from 'react';
import { Check, X, Sparkles, RotateCcw, MessageCircle, ShoppingBag } from 'lucide-react';
import { BUILDER_STEMS, GIFT_ADDONS, formatKZT } from '../data/catalog';
import { useCart } from '../hooks/useCart';
import { buildBouquetOrderUrl } from '../utils/whatsapp';

const DEFAULT_SELECTED = ['garden-rose', 'ranunculus', 'hydrangea'];

export function BouquetBuilder() {
  const { addItem } = useCart();
  const [selectedIds, setSelectedIds] = useState<string[]>(DEFAULT_SELECTED);
  const [selectedAddonIds, setSelectedAddonIds] = useState<string[]>([]);
  const [added, setAdded] = useState(false);

  const toggleStem = (id: string) => {
    setSelectedIds((prev) => {
      if (prev.includes(id)) return prev.filter((item) => item !== id);
      if (prev.length >= 4) return [...prev.slice(1), id];
      return [...prev, id];
    });
  };

  const toggleAddon = (id: string) => {
    setSelectedAddonIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const selectedStems = useMemo(
    () =>
      selectedIds
        .map((id) => BUILDER_STEMS.find((s) => s.id === id))
        .filter((s): s is NonNullable<typeof s> => Boolean(s)),
    [selectedIds]
  );

  const selectedAddons = useMemo(
    () => GIFT_ADDONS.filter((a) => selectedAddonIds.includes(a.id)),
    [selectedAddonIds]
  );

  const stemsSum = selectedStems.reduce((sum, s) => sum + s.price, 0);
  const addonsSum = selectedAddons.reduce((sum, a) => sum + a.price, 0);
  const hasDiscount = selectedStems.length >= 3;
  const discountAmount = hasDiscount ? Math.round(stemsSum * 0.1) : 0;
  const finalPrice = stemsSum - discountAmount + addonsSum;
  const totalStems = selectedStems.reduce((sum, s) => sum + s.stemsPerUnit, 0);

  const moodLabel = useMemo(() => {
    if (selectedStems.length === 0) return 'Выберите от 2 сортов';
    return selectedStems
      .slice(0, 2)
      .map((s) => s.moodWord)
      .join(' + ');
  }, [selectedStems]);

  const customTitle = useMemo(() => {
    const stemNames = selectedStems.map((s) => s.name).join(' + ');
    return stemNames ? `Авторская сборка (${stemNames})` : 'Авторская сборка Gracia';
  }, [selectedStems]);

  const waOrderUrl = buildBouquetOrderUrl({
    name: customTitle,
    price: finalPrice,
    wrapLabel: `Фирменная упаковка Gracia · ${totalStems} веток/стеблей${
      hasDiscount ? ' (скидка −10% на цветы)' : ''
    }`,
    addons: selectedAddons.map((a) => `${a.label} (+${formatKZT(a.price)})`),
  });

  const handleAddCustom = () => {
    if (selectedStems.length < 2) return;
    const names = selectedStems.map((s) => s.name).join(', ');
    const addonNote =
      selectedAddons.length > 0
        ? ` + ${selectedAddons.map((a) => a.label).join(', ')}`
        : '';
    addItem({
      key: `custom-${[...selectedIds].sort().join('-')}-${[...selectedAddonIds]
        .sort()
        .join('-')}`,
      id: 'custom-bouquet',
      name: 'Авторская сборка Gracia',
      subtitle: `${names}${addonNote}`,
      image: selectedStems[0].image,
      bgColor: selectedStems[0].swatchBg,
      unitPrice: finalPrice,
      sizeLabel: `${totalStems} стеблей · ${selectedStems.length} сорта`,
      wrapLabel:
        selectedAddons.length > 0
          ? `Упаковка Gracia + ${selectedAddons.map((a) => a.label).join(', ')}`
          : 'Матовая калька и атласная лента Gracia',
    });
    setAdded(true);
    window.setTimeout(() => setAdded(false), 1800);
  };

  return (
    <section
      id="builder"
      aria-label="Интерактивный конструктор букета и подарочных комбо Gracia Flowers"
      className="relative z-40 bg-[#F7F2EC] pt-20 sm:pt-24 pb-8 sm:pb-12 px-3 sm:px-6 lg:px-10"
    >
      <div className="max-w-[1440px] mx-auto rounded-[32px] sm:rounded-[48px] bg-[#1B1316] text-[#F7F2EC] overflow-hidden relative px-5 sm:px-10 lg:px-14 pt-16 pb-12 sm:py-16 lg:py-20 shadow-[0_32px_80px_rgba(27,19,22,0.24)]">
        {/* Soft ambient light */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-0 h-[360px]"
          style={{
            background:
              'radial-gradient(ellipse 60% 50% at 74% 42%, rgba(223, 195, 163, 0.16) 0%, rgba(194, 155, 118, 0.05) 45%, transparent 74%)',
          }}
        />

        <div className="relative z-10 grid grid-cols-1 lg:grid-cols-[1.08fr_0.92fr] gap-10 lg:gap-12 items-center">
          {/* LEFT: Flower + Gift Addons Selector */}
          <div>
            <p className="font-mono-meta text-[11px] uppercase tracking-[0.22em] text-[#DFC3A3]/75 mb-4">
              Живой конструктор · От 3 сортов −10% на цветы
            </p>

            <h2
              className="font-serif-editorial font-light tracking-[-0.025em] leading-[0.94] text-[#F7F2EC]"
              style={{ fontSize: 'clamp(2.3rem, 5vw, 4.4rem)' }}
            >
              Соберите свой букет
              <br />
              <span className="italic text-[#DFC3A3]">и добавьте комбо</span>
            </h2>

            <p className="mt-4 text-[14px] sm:text-[15px] text-[#F7F2EC]/68 max-w-[490px] leading-relaxed">
              Отметьте цветы и подарки из наличия в нашем бутике на Жумабаева, 18 —
              справа сложится визуальный силуэт, а состав в один клик уйдёт флористу в
              WhatsApp.
            </p>

            {/* 4 Floral Swatches */}
            <div className="mt-7 grid grid-cols-2 sm:grid-cols-4 gap-3">
              {BUILDER_STEMS.map((stem) => {
                const isSelected = selectedIds.includes(stem.id);
                return (
                  <button
                    key={stem.id}
                    type="button"
                    onClick={() => toggleStem(stem.id)}
                    aria-pressed={isSelected}
                    className="group flex flex-col items-center text-center cursor-pointer focus:outline-none"
                  >
                    <div
                      style={{ backgroundColor: stem.swatchBg }}
                      className={`relative w-full aspect-[3/4] rounded-[18px] p-2.5 flex items-center justify-center overflow-hidden transition-all duration-300 ${
                        isSelected
                          ? 'ring-2 ring-[#DFC3A3] ring-offset-2 ring-offset-[#1B1316] scale-[1.02]'
                          : 'opacity-74 hover:opacity-100 hover:-translate-y-0.5'
                      }`}
                    >
                      <img
                        src={stem.image}
                        alt={stem.name}
                        loading="lazy"
                        draggable={false}
                        className="w-full h-full object-contain drop-shadow-[0_8px_12px_rgba(33,23,26,0.16)] transition-transform duration-300 group-hover:scale-105"
                      />
                    </div>

                    <span className="mt-2.5 text-[12px] font-medium leading-tight text-[#F7F2EC]/90">
                      {stem.name}
                    </span>
                    <span className="font-mono-meta text-[10.5px] text-[#DFC3A3]/75 mt-0.5">
                      {formatKZT(stem.price)}
                    </span>

                    <span
                      className={`mt-2 w-6 h-6 rounded-full flex items-center justify-center border transition-all duration-300 ${
                        isSelected
                          ? 'bg-[#DFC3A3] border-[#DFC3A3] text-[#1B1316] scale-105'
                          : 'border-white/25 text-transparent'
                      }`}
                    >
                      <Check className="w-3.5 h-3.5" strokeWidth={2.6} />
                    </span>
                  </button>
                );
              })}
            </div>

            {/* Real Gracia Gift Add-ons: Soft Toy, Balloons, Bento */}
            <div className="mt-7 pt-6 border-t border-white/10">
              <p className="font-mono-meta text-[10.5px] uppercase tracking-[0.2em] text-[#F7F2EC]/55 mb-3">
                Дополнить подарок (из наличия в бутике)
              </p>
              <div className="flex flex-wrap gap-2">
                {GIFT_ADDONS.map((addon) => {
                  const active = selectedAddonIds.includes(addon.id);
                  return (
                    <button
                      key={addon.id}
                      type="button"
                      onClick={() => toggleAddon(addon.id)}
                      aria-pressed={active}
                      className={`inline-flex items-center gap-2 px-3.5 py-2 rounded-full border text-[12.5px] transition-all cursor-pointer ${
                        active
                          ? 'bg-[#DFC3A3] border-[#DFC3A3] text-[#1B1316] font-medium'
                          : 'bg-white/[0.04] border-white/16 text-[#F7F2EC]/82 hover:border-white/38'
                      }`}
                    >
                      <span>{addon.label}</span>
                      <span
                        className={`font-mono-meta text-[11px] ${
                          active ? 'text-[#1B1316]/75' : 'text-[#DFC3A3]/80'
                        }`}
                      >
                        +{formatKZT(addon.price)}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Action Bar: Direct WhatsApp + Add to Cart */}
            <div className="mt-7 flex flex-wrap items-center gap-3">
              {selectedStems.length >= 2 ? (
                <a
                  href={waOrderUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="h-13 px-6 sm:px-7 rounded-full bg-[#F7F2EC] text-[#1B1316] hover:bg-[#DFC3A3] text-[13.5px] sm:text-[14px] font-semibold inline-flex items-center gap-2 transition-all active:scale-95"
                >
                  <MessageCircle className="w-4 h-4" />
                  <span>Заказать в WhatsApp · {formatKZT(finalPrice)}</span>
                </a>
              ) : (
                <button
                  type="button"
                  disabled
                  className="h-13 px-6 rounded-full bg-white/15 text-[#F7F2EC]/60 text-[13.5px] font-medium cursor-not-allowed"
                >
                  Выберите минимум 2 сорта
                </button>
              )}

              <button
                type="button"
                disabled={selectedStems.length < 2}
                onClick={handleAddCustom}
                className={`h-13 px-5 rounded-full border text-[13px] font-medium inline-flex items-center gap-2 transition-all cursor-pointer active:scale-95 disabled:opacity-40 disabled:cursor-not-allowed ${
                  added
                    ? 'bg-[#DFC3A3] border-[#DFC3A3] text-[#1B1316]'
                    : 'border-white/22 text-[#F7F2EC] hover:border-white/50'
                }`}
              >
                {added ? (
                  <>
                    <Check className="w-4 h-4" />
                    <span>В корзине</span>
                  </>
                ) : (
                  <>
                    <ShoppingBag className="w-4 h-4" />
                    <span>В корзину</span>
                  </>
                )}
              </button>

              {hasDiscount && (
                <span className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full bg-[#DFC3A3]/12 border border-[#DFC3A3]/25 text-[11.5px] font-mono-meta text-[#DFC3A3]">
                  <Sparkles className="w-3.5 h-3.5" />
                  <span>−{formatKZT(discountAmount)}</span>
                </span>
              )}

              {(selectedStems.length > 0 || selectedAddonIds.length > 0) && (
                <button
                  type="button"
                  onClick={() => {
                    setSelectedIds([]);
                    setSelectedAddonIds([]);
                  }}
                  aria-label="Сбросить сборку"
                  className="w-11 h-11 rounded-full border border-white/15 text-[#F7F2EC]/65 hover:text-[#F7F2EC] hover:border-white/35 flex items-center justify-center transition-colors cursor-pointer"
                >
                  <RotateCcw className="w-4 h-4" />
                </button>
              )}
            </div>
          </div>

          {/* RIGHT: Live Visual Bouquet Silhouette */}
          <div className="relative flex flex-col items-center justify-center min-h-[380px] sm:min-h-[460px]">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute w-[320px] sm:w-[400px] h-[320px] sm:h-[400px] rounded-full blur-3xl opacity-40 transition-colors duration-700"
              style={{
                background:
                  selectedStems.length > 0
                    ? `radial-gradient(circle, ${selectedStems[0].swatchBg}55 0%, transparent 72%)`
                    : 'radial-gradient(circle, rgba(223,195,163,0.18) 0%, transparent 72%)',
              }}
            />

            <div className="relative w-full max-w-[400px] h-[340px] sm:h-[400px] flex items-center justify-center">
              {selectedStems.length === 0 ? (
                <div className="text-center px-6 py-10 rounded-[28px] border border-dashed border-white/16">
                  <p className="font-serif-editorial italic text-[24px] text-[#F7F2EC]/72">
                    Ваша ваза пока пуста
                  </p>
                  <p className="mt-2 text-[13px] text-[#F7F2EC]/48">
                    Отметьте цветы слева, чтобы увидеть живую сборку Gracia
                  </p>
                </div>
              ) : (
                <>
                  {selectedStems.map((stem, index) => {
                    const spread =
                      selectedStems.length === 1
                        ? 0
                        : (index / (selectedStems.length - 1) - 0.5) * 2;
                    const tx = spread * 74;
                    const ty = Math.abs(spread) * 18 - 10;
                    const rot = spread * 17;
                    const scale = 1.04 - Math.abs(spread) * 0.1;

                    return (
                      <div
                        key={stem.id}
                        style={{
                          transform: `translate3d(${tx}px, ${ty}px, 0) rotate(${rot}deg) scale(${scale})`,
                          zIndex: 20 - Math.round(Math.abs(spread) * 8),
                        }}
                        className="absolute w-[170px] sm:w-[215px] aspect-[3/4] transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] flex items-center justify-center hover:z-40"
                      >
                        <img
                          src={stem.image}
                          alt={stem.name}
                          draggable={false}
                          className="w-full h-full object-contain drop-shadow-[0_24px_34px_rgba(0,0,0,0.55)]"
                        />
                        <button
                          type="button"
                          onClick={() => toggleStem(stem.id)}
                          aria-label={`Убрать ${stem.name}`}
                          className={`absolute -top-2 ${
                            spread < 0 ? 'left-1' : 'right-1'
                          } w-7 h-7 rounded-full bg-[#1B1316]/92 border border-white/30 text-[#F7F2EC] hover:bg-[#F7F2EC] hover:text-[#1B1316] flex items-center justify-center transition-all shadow-lg cursor-pointer`}
                        >
                          <X className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    );
                  })}

                  {/* Signature Gracia Silk Ribbon Cuff */}
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute bottom-14 sm:bottom-16 left-1/2 -translate-x-1/2 z-30 w-28 h-7 rounded-full bg-gradient-to-r from-[#DFC3A3] via-[#F7F2EC] to-[#E5C9C8] opacity-95 shadow-[0_10px_24px_rgba(0,0,0,0.48)] flex items-center justify-center"
                  >
                    <span className="font-serif-editorial italic text-[13px] tracking-[0.12em] text-[#21171A]">
                      Gracia
                    </span>
                  </div>
                </>
              )}
            </div>

            <div className="mt-2 inline-flex flex-wrap items-center justify-center gap-x-3 gap-y-1 px-4 py-2 rounded-full bg-white/[0.06] border border-white/12 text-[12px]">
              <span className="font-mono-meta text-[10px] uppercase tracking-[0.18em] text-[#DFC3A3]">
                Настроение:
              </span>
              <span className="text-[#F7F2EC]/88">{moodLabel}</span>
              {totalStems > 0 && (
                <span className="font-mono-meta text-[11px] text-[#F7F2EC]/52">
                  · {totalStems} стеблей
                </span>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

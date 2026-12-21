import { useEffect, useState, useRef } from 'react';
import {
  ArrowLeft,
  Eye,
  Heart,
  Minus,
  Plus,
  ChevronDown,
  ShoppingBag,
  Check,
  MessageCircle,
  Camera,
} from 'lucide-react';
import {
  BOUQUETS,
  BouquetItem,
  GIFT_ADDONS,
  ROOM_PREVIEW_IMAGE,
  WRAP_OPTIONS,
  formatKZT,
} from '../data/catalog';
import { useCart } from '../hooks/useCart';
import { buildBouquetOrderUrl } from '../utils/whatsapp';

interface BouquetModalProps {
  bouquet: BouquetItem | null;
  originRect?: DOMRect | null;
  onClose: () => void;
  onSelectAnother: (bouquet: BouquetItem) => void;
}

export function BouquetModal({
  bouquet,
  originRect,
  onClose,
  onSelectAnother,
}: BouquetModalProps) {
  const { addItem, totalCount, openCart } = useCart();
  const [wrapId, setWrapId] = useState<'signature' | 'ribbon' | 'hatbox'>('signature');
  const [addonIds, setAddonIds] = useState<string[]>([]);
  const [withCard, setWithCard] = useState(false);
  const [cardNote, setCardNote] = useState('');
  const [qty, setQty] = useState(1);
  const [roomMode, setRoomMode] = useState(false);
  const [saved, setSaved] = useState(false);
  const [openAcc, setOpenAcc] = useState<string | null>('composition');
  const [justAdded, setJustAdded] = useState(false);
  const [entered, setEntered] = useState(false);

  const imageBoxRef = useRef<HTMLDivElement | null>(null);
  const scrollContainerRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (!bouquet) {
      setEntered(false);
      return;
    }

    setWrapId('signature');
    setAddonIds([]);
    setWithCard(false);
    setCardNote('');
    setQty(1);
    setRoomMode(false);
    setJustAdded(false);
    scrollContainerRef.current?.scrollTo({ top: 0 });

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const imgBox = imageBoxRef.current;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const isSmallTouch = window.innerWidth < 768;
    if (imgBox && originRect && !reduced && !isSmallTouch) {
      const targetRect = imgBox.getBoundingClientRect();
      if (targetRect.width > 0 && originRect.width > 0) {
        const dx =
          originRect.left +
          originRect.width / 2 -
          (targetRect.left + targetRect.width / 2);
        const dy =
          originRect.top +
          originRect.height / 2 -
          (targetRect.top + targetRect.height / 2);
        const sx = Math.max(0.45, Math.min(1.4, originRect.width / targetRect.width));
        const sy = Math.max(0.45, Math.min(1.4, originRect.height / targetRect.height));

        imgBox.animate(
          [
            {
              transform: `translate3d(${dx}px, ${dy}px, 0) scale(${sx}, ${sy})`,
              opacity: 0.92,
            },
            { transform: 'translate3d(0, 0, 0) scale(1, 1)', opacity: 1 },
          ],
          {
            duration: 620,
            easing: 'cubic-bezier(0.22, 1, 0.36, 1)',
          }
        );
      }
    }

    const frame = requestAnimationFrame(() => setEntered(true));

    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);

    return () => {
      cancelAnimationFrame(frame);
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKey);
    };
  }, [bouquet, originRect, onClose]);

  if (!bouquet) return null;

  const isVesselOrBox =
    bouquet.category === 'wow' ||
    bouquet.id.includes('box') ||
    bouquet.id.includes('estetika') ||
    bouquet.id.includes('heart') ||
    bouquet.id.includes('vase');

  const contextualWrapOptions = WRAP_OPTIONS.map((opt) =>
    opt.id === 'hatbox' && isVesselOrBox
      ? {
          ...opt,
          label: 'Подарочный пакет и лента',
          note: 'Фирменный плотный пакет Gracia для вручения',
          priceDelta: 1500,
        }
      : opt
  );

  const selectedWrap =
    contextualWrapOptions.find((w) => w.id === wrapId) ?? contextualWrapOptions[0];
  const selectedAddons = GIFT_ADDONS.filter((a) => addonIds.includes(a.id));
  const addonsTotal = selectedAddons.reduce((s, a) => s + a.price, 0);
  const unitPrice = bouquet.price + selectedWrap.priceDelta + addonsTotal;
  const hasTrueCutout = bouquet.cutoutImage.includes('-cutout.');

  const related = BOUQUETS.filter(
    (b) => b.id !== bouquet.id && (b.category === bouquet.category || b.galleryFeatured)
  ).slice(0, 4);

  const toggleAddon = (id: string) => {
    setAddonIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const directWaUrl = buildBouquetOrderUrl({
    name: bouquet.name,
    price: unitPrice,
    quantity: qty,
    wrapLabel: selectedWrap.label,
    addons: selectedAddons.map((a) => `${a.label} (+${formatKZT(a.price)})`),
    cardNote: withCard ? cardNote : undefined,
  });

  const handleAdd = () => {
    const addonSuffix =
      selectedAddons.length > 0
        ? ` + ${selectedAddons.map((a) => a.label).join(', ')}`
        : '';
    const key = `${bouquet.id}-${wrapId}-${[...addonIds].sort().join('_')}-${
      withCard ? cardNote.trim() : 'nocard'
    }`;
    addItem(
      {
        key,
        id: bouquet.id,
        name: bouquet.name,
        subtitle: bouquet.subtitle,
        image: bouquet.editorialImage,
        bgColor: bouquet.cardBg,
        unitPrice,
        sizeLabel: bouquet.categoryLabel,
        wrapLabel: `${selectedWrap.label}${addonSuffix}`,
        cardNote: withCard && cardNote.trim() ? cardNote.trim() : undefined,
      },
      qty
    );
    setJustAdded(true);
    window.setTimeout(() => setJustAdded(false), 1800);
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={`Карточка «${bouquet.name}»`}
      className={`fixed inset-0 z-[70] bg-[#1B1316] text-[#F7F2EC] transition-opacity duration-400 ${
        entered ? 'opacity-100' : 'opacity-0'
      }`}
    >
      {/* Top Modal Header */}
      <div className="sticky top-0 z-30 h-16 sm:h-18 px-4 sm:px-8 lg:px-12 border-b border-white/10 bg-[#1B1316]/96 sm:bg-[#1B1316]/92 sm:backdrop-blur-xl flex items-center justify-between">
        <button
          type="button"
          onClick={onClose}
          className="inline-flex items-center gap-2 text-[13px] font-medium text-[#F7F2EC]/80 hover:text-[#F7F2EC] transition-colors cursor-pointer py-2"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Назад к витрине</span>
        </button>

        <span className="font-serif-editorial text-[22px] tracking-[0.08em] text-[#F7F2EC] hidden sm:inline">
          Gracia
        </span>

        <button
          type="button"
          onClick={() => {
            onClose();
            openCart();
          }}
          className="inline-flex items-center gap-2 px-3.5 py-2 rounded-full bg-white/8 hover:bg-white/15 text-[12px] font-mono-meta text-[#F7F2EC] transition-colors cursor-pointer"
        >
          <ShoppingBag className="w-3.5 h-3.5" />
          <span>Корзина ({totalCount})</span>
        </button>
      </div>

      {/* Scrollable Body */}
      <div
        ref={scrollContainerRef}
        className="h-[calc(100dvh-4rem)] sm:h-[calc(100dvh-4.5rem)] overflow-y-auto"
      >
        <div className="max-w-[1320px] mx-auto px-4 sm:px-8 lg:px-12 py-8 sm:py-12">
          <div className="grid grid-cols-1 lg:grid-cols-[minmax(320px,500px)_1fr] gap-8 lg:gap-16 items-start">
            {/* LEFT COLUMN: Sticky Framed Portrait + Interior Preview */}
            <div className="lg:sticky lg:top-8">
              <div
                ref={imageBoxRef}
                className="relative aspect-[3/4] p-[6px] rounded-[4px] bg-gradient-to-b from-[#DFC3A3] via-[#B99269] to-[#876545] shadow-[0_30px_70px_rgba(0,0,0,0.68)]"
              >
                <div className="relative w-full h-full overflow-hidden bg-[#241A1E]">
                  <img
                    src={roomMode ? ROOM_PREVIEW_IMAGE : bouquet.editorialImage}
                    alt={roomMode ? `${bouquet.name} в интерьере` : bouquet.name}
                    className="w-full h-full object-cover transition-all duration-500"
                  />
                  {roomMode && hasTrueCutout && (
                    <div className="pointer-events-none absolute left-[48%] bottom-[20%] -translate-x-1/2 w-[35%] aspect-[3/4] flex items-end justify-center">
                      <span
                        aria-hidden="true"
                        className="absolute bottom-[9%] left-1/2 -translate-x-1/2 w-[58%] h-3 rounded-full blur-[5px]"
                        style={{
                          background:
                            'radial-gradient(closest-side, rgba(33,23,26,0.38), transparent)',
                        }}
                      />
                      <img
                        src={bouquet.cutoutImage}
                        alt=""
                        className="relative w-full h-full object-contain object-bottom drop-shadow-[0_10px_16px_rgba(33,23,26,0.22)]"
                      />
                    </div>
                  )}
                  {roomMode && !hasTrueCutout && (
                    <div className="pointer-events-none absolute right-4 bottom-4 w-[34%] aspect-[3/4] rounded-[8px] overflow-hidden border border-[#DFC3A3]/70 shadow-[0_18px_36px_rgba(0,0,0,0.45)]">
                      <img
                        src={bouquet.editorialImage}
                        alt=""
                        className="w-full h-full object-cover"
                      />
                    </div>
                  )}
                  {roomMode && (
                    <span className="absolute top-4 left-4 px-3 py-1 rounded-full bg-[#1B1316]/78 backdrop-blur-md text-[10px] font-mono-meta uppercase tracking-[0.18em] text-[#DFC3A3]">
                      Масштаб в светлом интерьере
                    </span>
                  )}
                </div>
              </div>

              <div className="mt-4 flex items-center justify-between text-[12px] text-[#F7F2EC]/65">
                <span className="font-mono-meta">{roomMode ? '2 / 2' : '1 / 2'}</span>

                <button
                  type="button"
                  onClick={() => setRoomMode((v) => !v)}
                  className={`inline-flex items-center gap-2 px-4 py-2 rounded-full border transition-all cursor-pointer ${
                    roomMode
                      ? 'bg-[#DFC3A3] text-[#1B1316] border-[#DFC3A3]'
                      : 'border-white/16 text-[#F7F2EC]/85 hover:bg-white/10'
                  }`}
                >
                  <Eye className="w-3.5 h-3.5" />
                  <span>
                    {roomMode ? 'Показать букет крупно' : 'Посмотреть в интерьере'}
                  </span>
                </button>

                <button
                  type="button"
                  onClick={() => setSaved((v) => !v)}
                  aria-label="Сохранить в избранное"
                  className={`w-9 h-9 rounded-full flex items-center justify-center border transition-colors cursor-pointer ${
                    saved
                      ? 'border-[#DFC3A3] text-[#DFC3A3] bg-[#DFC3A3]/14'
                      : 'border-white/16 text-[#F7F2EC]/65 hover:text-[#F7F2EC]'
                  }`}
                >
                  <Heart className="w-4 h-4" fill={saved ? 'currentColor' : 'none'} />
                </button>
              </div>
            </div>

            {/* RIGHT COLUMN: Product Configurator + Direct WhatsApp Order */}
            <div
              className={`transition-all duration-500 delay-100 ${
                entered ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-5'
              }`}
            >
              <p className="font-mono-meta text-[11px] uppercase tracking-[0.22em] text-[#DFC3A3]/75">
                Gracia Flowers · № {bouquet.index} · {bouquet.categoryLabel}
              </p>

              <h1 className="mt-2 font-serif-editorial font-normal tracking-[-0.02em] leading-[0.96] text-[38px] sm:text-[54px] text-[#F7F2EC]">
                {bouquet.name}
              </h1>

              <p className="mt-2 font-serif-editorial italic text-[22px] text-[#DFC3A3]/88">
                {bouquet.subtitle}
              </p>

              <p className="mt-4 text-[15px] leading-[1.65] text-[#F7F2EC]/76 max-w-[540px]">
                {bouquet.description}
              </p>

              <div className="mt-6 pb-6 border-b border-white/10 flex flex-wrap items-baseline justify-between gap-3">
                <p className="font-mono-meta text-[26px] sm:text-[32px] font-medium text-[#F7F2EC]">
                  {formatKZT(unitPrice * qty)}
                </p>
                <span className="inline-flex items-center gap-1.5 text-[12px] text-[#DFC3A3]/85">
                  <Camera className="w-3.5 h-3.5" />
                  <span>Фото-отчёт ДО и ПОСЛЕ доставки</span>
                </span>
              </div>

              {/* WRAP SELECTOR */}
              <div className="mt-6">
                <span className="block font-mono-meta text-[11px] uppercase tracking-[0.2em] text-[#F7F2EC]/60 mb-2.5">
                  Оформление
                </span>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                  {contextualWrapOptions.map((opt) => {
                    const active = wrapId === opt.id;
                    return (
                      <button
                        key={opt.id}
                        type="button"
                        onClick={() => setWrapId(opt.id)}
                        className={`p-3 rounded-[10px] border text-left transition-all cursor-pointer ${
                          active
                            ? 'bg-[#DFC3A3]/16 border-[#DFC3A3] text-[#F7F2EC]'
                            : 'bg-white/[0.03] border-white/14 text-[#F7F2EC]/75 hover:border-white/35'
                        }`}
                      >
                        <div className="flex items-center justify-between gap-2">
                          <span className="text-[12.5px] font-semibold leading-tight">
                            {opt.label}
                          </span>
                        </div>
                        <div className="text-[11px] text-[#F7F2EC]/55 mt-1 leading-snug">
                          {opt.note}
                        </div>
                        <div className="font-mono-meta text-[10.5px] text-[#DFC3A3] mt-2">
                          {opt.priceDelta > 0
                            ? `+${formatKZT(opt.priceDelta)}`
                            : 'Включено'}
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* ADD-ONS: SOFT TOY, BALLOONS, BENTO */}
              <div className="mt-6">
                <span className="block font-mono-meta text-[11px] uppercase tracking-[0.2em] text-[#F7F2EC]/60 mb-2.5">
                  Дополнить подарок
                </span>
                <div className="flex flex-wrap gap-2">
                  {GIFT_ADDONS.map((addon) => {
                    const active = addonIds.includes(addon.id);
                    return (
                      <button
                        key={addon.id}
                        type="button"
                        onClick={() => toggleAddon(addon.id)}
                        className={`inline-flex items-center gap-2 px-3.5 py-2 rounded-full border text-[12.5px] transition-all cursor-pointer ${
                          active
                            ? 'bg-[#DFC3A3] border-[#DFC3A3] text-[#1B1316] font-medium'
                            : 'border-white/16 text-[#F7F2EC]/80 hover:border-white/35'
                        }`}
                      >
                        <span>{addon.label}</span>
                        <span
                          className={`font-mono-meta text-[11px] ${
                            active ? 'text-[#1B1316]/75' : 'text-[#DFC3A3]'
                          }`}
                        >
                          +{formatKZT(addon.price)}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* HANDWRITTEN CARD */}
              <div className="mt-6">
                <span className="block font-mono-meta text-[11px] uppercase tracking-[0.2em] text-[#F7F2EC]/60 mb-2.5">
                  Открытка с подписью
                </span>
                <div className="flex flex-wrap gap-2">
                  <button
                    type="button"
                    onClick={() => setWithCard(false)}
                    className={`px-4 py-2 rounded-[8px] border text-[13px] transition-all cursor-pointer ${
                      !withCard
                        ? 'bg-[#DFC3A3] border-[#DFC3A3] text-[#1B1316] font-medium'
                        : 'border-white/16 text-[#F7F2EC]/75 hover:border-white/35'
                    }`}
                  >
                    Без открытки
                  </button>
                  <button
                    type="button"
                    onClick={() => setWithCard(true)}
                    className={`px-4 py-2 rounded-[8px] border text-[13px] transition-all cursor-pointer ${
                      withCard
                        ? 'bg-[#DFC3A3] border-[#DFC3A3] text-[#1B1316] font-medium'
                        : 'border-white/16 text-[#F7F2EC]/75 hover:border-white/35'
                    }`}
                  >
                    Добавить текст · Бесплатно
                  </button>
                </div>

                {withCard && (
                  <textarea
                    value={cardNote}
                    onChange={(e) => setCardNote(e.target.value)}
                    rows={2}
                    placeholder="Напишите пожелание — подпишем аккуратно от руки и приложим к букету..."
                    className="mt-3 w-full rounded-[10px] bg-white/[0.05] border border-white/16 px-3.5 py-2.5 text-[14px] text-[#F7F2EC] placeholder:text-[#F7F2EC]/40 focus:outline-none focus:border-[#DFC3A3]"
                  />
                )}
              </div>

              {/* QUANTITY + PRIMARY DIRECT WHATSAPP ORDER + CART */}
              <div className="mt-7 space-y-3">
                <div className="flex items-stretch gap-3">
                  <div className="flex items-center border border-white/18 rounded-[10px] bg-white/[0.03]">
                    <button
                      type="button"
                      onClick={() => setQty((q) => Math.max(1, q - 1))}
                      aria-label="Уменьшить количество"
                      className="w-11 h-13 flex items-center justify-center text-[#F7F2EC]/80 hover:text-[#F7F2EC] cursor-pointer"
                    >
                      <Minus className="w-4 h-4" />
                    </button>
                    <span className="w-8 text-center font-mono-meta text-[15px]">
                      {qty}
                    </span>
                    <button
                      type="button"
                      onClick={() => setQty((q) => Math.min(10, q + 1))}
                      aria-label="Увеличить количество"
                      className="w-11 h-13 flex items-center justify-center text-[#F7F2EC]/80 hover:text-[#F7F2EC] cursor-pointer"
                    >
                      <Plus className="w-4 h-4" />
                    </button>
                  </div>

                  <a
                    href={directWaUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex-1 h-13 rounded-[10px] bg-[#F7F2EC] text-[#1B1316] hover:bg-[#DFC3A3] font-medium text-[13.5px] sm:text-[14.5px] flex items-center justify-center gap-2 transition-all active:scale-[0.99]"
                  >
                    <MessageCircle className="w-4 h-4" />
                    <span>Заказать в WhatsApp · {formatKZT(unitPrice * qty)}</span>
                  </a>
                </div>

                <button
                  type="button"
                  onClick={handleAdd}
                  className={`w-full h-12 rounded-[10px] border text-[13px] font-mono-meta uppercase tracking-[0.14em] flex items-center justify-center gap-2 transition-all cursor-pointer ${
                    justAdded
                      ? 'bg-[#DFC3A3] border-[#DFC3A3] text-[#1B1316]'
                      : 'border-white/20 text-[#F7F2EC]/88 hover:border-white/45'
                  }`}
                >
                  {justAdded ? (
                    <>
                      <Check className="w-4 h-4" />
                      <span>Добавлено в корзину</span>
                    </>
                  ) : (
                    <>
                      <ShoppingBag className="w-4 h-4" />
                      <span>Добавить в корзину</span>
                    </>
                  )}
                </button>
              </div>

              {/* ACCORDIONS */}
              <div className="mt-8 border-t border-white/12 divide-y divide-white/12">
                {[
                  {
                    id: 'composition',
                    title: 'Состав и оформление',
                    content: (
                      <ul className="space-y-1.5 text-[14px] text-[#F7F2EC]/74 list-disc pl-5">
                        {bouquet.composition.map((line) => (
                          <li key={line}>{line}</li>
                        ))}
                      </ul>
                    ),
                  },
                  {
                    id: 'delivery',
                    title: 'Доставка по Астане и фото-отчёт',
                    content: (
                      <p className="text-[14px] leading-relaxed text-[#F7F2EC]/74">
                        Доставляем по всей Астане ежедневно с 10:00 до 00:00. Перед
                        выездом курьера отправляем фото готового букета в WhatsApp и
                        делаем фото-отчёт после вручения. Самовывоз — пр. Магжана
                        Жумабаева, 18 (удобный вход с пандусом).
                      </p>
                    ),
                  },
                  {
                    id: 'care',
                    title: 'Уход и стойкость',
                    content: (
                      <p className="text-[14px] leading-relaxed text-[#F7F2EC]/74">
                        {bouquet.careNote}
                      </p>
                    ),
                  },
                ].map((acc) => {
                  const open = openAcc === acc.id;
                  return (
                    <div key={acc.id}>
                      <button
                        type="button"
                        onClick={() => setOpenAcc(open ? null : acc.id)}
                        className="w-full py-4 flex items-center justify-between text-left cursor-pointer"
                      >
                        <span className="font-mono-meta text-[11px] uppercase tracking-[0.2em] text-[#F7F2EC]/88">
                          {acc.title}
                        </span>
                        <ChevronDown
                          className={`w-4 h-4 text-[#DFC3A3] transition-transform duration-300 ${
                            open ? 'rotate-180' : ''
                          }`}
                        />
                      </button>
                      {open && <div className="pb-4">{acc.content}</div>}
                    </div>
                  );
                })}
              </div>

              {/* RELATED */}
              <div className="mt-10 pt-8 border-t border-white/10">
                <p className="font-mono-meta text-[10.5px] uppercase tracking-[0.2em] text-[#DFC3A3]/72 mb-4">
                  Смотрите также в каталоге Gracia
                </p>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                  {related.map((item) => (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => onSelectAnother(item)}
                      className="group text-left cursor-pointer"
                    >
                      <div className="aspect-[3/4] rounded-[10px] overflow-hidden bg-[#241A1E] border border-white/10">
                        <img
                          src={item.editorialImage}
                          alt={item.name}
                          loading="lazy"
                          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                        />
                      </div>
                      <p className="mt-2 font-serif-editorial text-[16px] leading-tight text-[#F7F2EC] line-clamp-1">
                        {item.name}
                      </p>
                      <p className="font-mono-meta text-[11px] text-[#DFC3A3]/80 mt-0.5">
                        {formatKZT(item.price)}
                      </p>
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

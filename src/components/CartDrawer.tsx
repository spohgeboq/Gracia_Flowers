import { useState, useEffect } from 'react';
import {
  X,
  Minus,
  Plus,
  Trash2,
  ShoppingBag,
  MessageCircle,
  ArrowUpRight,
} from 'lucide-react';
import { useCart } from '../hooks/useCart';
import { formatKZT } from '../data/catalog';
import { buildCartOrderUrl } from '../utils/whatsapp';

const DELIVERY_SLOTS = [
  { id: 'nearest', label: 'Ближайшая', note: 'По Астане' },
  { id: 'evening', label: 'Сегодня до 00:00', note: 'Точное время' },
  { id: 'pickup', label: 'Самовывоз', note: 'Жумабаева, 18' },
];

export function CartDrawer() {
  const { items, isOpen, subtotal, closeCart, updateQty, removeItem } = useCart();
  const [slot, setSlot] = useState('nearest');
  const [address, setAddress] = useState('');
  const [phone, setPhone] = useState('');
  const [comment, setComment] = useState('');

  useEffect(() => {
    if (!isOpen) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') closeCart();
    };
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener('keydown', onKey);
    };
  }, [isOpen, closeCart]);

  const slotLabel =
    DELIVERY_SLOTS.find((d) => d.id === slot)?.label ?? 'Ближайшая по Астане';

  const whatsappCheckoutUrl = buildCartOrderUrl({
    items,
    total: subtotal,
    deliverySlot:
      slot === 'pickup'
        ? 'Самовывоз (пр. Магжана Жумабаева, 18)'
        : slotLabel,
    address: slot === 'pickup' ? 'Самовывоз из бутика' : address,
    recipientPhone: phone,
    comment,
  });

  return (
    <div
      aria-hidden={!isOpen}
      className={`fixed inset-0 z-[75] transition-all duration-400 ${
        isOpen ? 'pointer-events-auto opacity-100' : 'pointer-events-none opacity-0'
      }`}
    >
      {/* Backdrop */}
      <div
        onClick={closeCart}
        className="absolute inset-0 bg-[#1B1316]/70 sm:bg-[#1B1316]/65 sm:backdrop-blur-sm"
      />

      {/* Slide-over Panel */}
      <aside
        role="dialog"
        aria-modal="true"
        aria-label="Корзина Gracia Flowers"
        className={`absolute top-0 right-0 h-full w-full max-w-[460px] bg-[#F7F2EC] text-[#21171A] shadow-2xl flex flex-col transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
          isOpen ? 'translate-x-0' : 'translate-x-full'
        }`}
      >
        {/* Header */}
        <div className="px-6 py-5 border-b border-[#21171A]/10 flex items-center justify-between">
          <div>
            <h2 className="font-serif-editorial text-[28px] leading-none">
              Ваш заказ
            </h2>
            <p className="font-mono-meta text-[10px] uppercase tracking-[0.18em] text-[#6F5F62] mt-1">
              Отправка сразу в WhatsApp · Фото ДО/ПОСЛЕ
            </p>
          </div>
          <button
            type="button"
            onClick={closeCart}
            aria-label="Закрыть корзину"
            className="w-10 h-10 rounded-full bg-[#21171A]/6 hover:bg-[#21171A]/12 flex items-center justify-center transition-colors cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Body */}
        <div className="flex-1 overflow-y-auto px-6 py-5">
          {items.length === 0 ? (
            <div className="h-full flex flex-col items-center justify-center text-center py-14">
              <span className="w-14 h-14 rounded-full bg-[#21171A]/6 text-[#6F5F62] flex items-center justify-center mb-4">
                <ShoppingBag className="w-6 h-6" strokeWidth={1.6} />
              </span>
              <p className="font-serif-editorial text-[28px]">Корзина пока пуста</p>
              <p className="mt-2 text-[14px] text-[#6F5F62] max-w-[270px] leading-relaxed">
                Добавьте готовый букет из прайса, комбо с бенто или соберите свою
                композицию в конструкторе.
              </p>
              <button
                type="button"
                onClick={closeCart}
                className="mt-6 px-6 py-2.5 rounded-full bg-[#21171A] text-[#F7F2EC] text-[13px] font-medium cursor-pointer"
              >
                Перейти в прайс
              </button>
            </div>
          ) : (
            <div className="space-y-4">
              {items.map((item) => (
                <div
                  key={item.key}
                  className="flex gap-4 p-3.5 rounded-[20px] bg-white/75 border border-[#21171A]/8"
                >
                  <div
                    style={{ backgroundColor: item.bgColor }}
                    className="w-20 h-24 rounded-[14px] overflow-hidden shrink-0 flex items-center justify-center"
                  >
                    <img
                      src={item.image}
                      alt={item.name}
                      className="w-full h-full object-cover"
                    />
                  </div>

                  <div className="flex-1 min-w-0 flex flex-col justify-between">
                    <div className="flex items-start justify-between gap-2">
                      <div className="min-w-0">
                        <p className="font-semibold text-[14px] leading-snug truncate">
                          {item.name}
                        </p>
                        {item.wrapLabel && (
                          <p className="text-[11px] text-[#6F5F62] mt-0.5 line-clamp-2">
                            {item.wrapLabel}
                          </p>
                        )}
                        {item.cardNote && (
                          <p className="text-[11px] italic text-[#7A545E] mt-0.5 line-clamp-1">
                            «{item.cardNote}»
                          </p>
                        )}
                      </div>
                      <button
                        type="button"
                        onClick={() => removeItem(item.key)}
                        aria-label={`Удалить ${item.name}`}
                        className="text-[#6F5F62] hover:text-[#21171A] p-1 cursor-pointer"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>

                    <div className="mt-2.5 flex items-center justify-between">
                      <div className="inline-flex items-center rounded-full border border-[#21171A]/15 bg-[#F7F2EC]">
                        <button
                          type="button"
                          onClick={() => updateQty(item.key, -1)}
                          aria-label="Меньше"
                          className="w-7 h-7 flex items-center justify-center cursor-pointer"
                        >
                          <Minus className="w-3 h-3" />
                        </button>
                        <span className="w-6 text-center font-mono-meta text-[12px]">
                          {item.quantity}
                        </span>
                        <button
                          type="button"
                          onClick={() => updateQty(item.key, 1)}
                          aria-label="Больше"
                          className="w-7 h-7 flex items-center justify-center cursor-pointer"
                        >
                          <Plus className="w-3 h-3" />
                        </button>
                      </div>

                      <span className="font-mono-meta text-[13.5px] font-medium">
                        {formatKZT(item.unitPrice * item.quantity)}
                      </span>
                    </div>
                  </div>
                </div>
              ))}

              {/* Delivery Details (auto-appended into WhatsApp message) */}
              <div className="pt-4 space-y-4">
                <div>
                  <span className="block font-mono-meta text-[10px] uppercase tracking-[0.18em] text-[#6F5F62] mb-2">
                    Способ получения
                  </span>
                  <div className="grid grid-cols-3 gap-2">
                    {DELIVERY_SLOTS.map((d) => (
                      <button
                        key={d.id}
                        type="button"
                        onClick={() => setSlot(d.id)}
                        className={`p-2.5 rounded-[12px] border text-left transition-all cursor-pointer ${
                          slot === d.id
                            ? 'bg-[#21171A] border-[#21171A] text-[#F7F2EC]'
                            : 'bg-white/65 border-[#21171A]/12 text-[#21171A]'
                        }`}
                      >
                        <div className="text-[11px] font-semibold leading-tight">
                          {d.label}
                        </div>
                        <div
                          className={`text-[10px] mt-0.5 ${
                            slot === d.id ? 'text-[#DFC3A3]' : 'text-[#6F5F62]'
                          }`}
                        >
                          {d.note}
                        </div>
                      </button>
                    ))}
                  </div>
                </div>

                <div className="grid grid-cols-1 gap-2.5">
                  {slot !== 'pickup' && (
                    <input
                      type="text"
                      value={address}
                      onChange={(e) => setAddress(e.target.value)}
                      placeholder="Адрес доставки в Астане (необязательно — можно в чате)"
                      className="w-full h-11 px-4 rounded-[12px] bg-white/85 border border-[#21171A]/14 text-[13.5px] placeholder:text-[#6F5F62]/60 focus:outline-none focus:border-[#21171A]"
                    />
                  )}
                  <input
                    type="tel"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="Телефон получателя (по желанию)"
                    className="w-full h-11 px-4 rounded-[12px] bg-white/85 border border-[#21171A]/14 text-[13.5px] placeholder:text-[#6F5F62]/60 focus:outline-none focus:border-[#21171A]"
                  />
                  <input
                    type="text"
                    value={comment}
                    onChange={(e) => setComment(e.target.value)}
                    placeholder="Пожелания по оттенку роз, времени или открытке"
                    className="w-full h-11 px-4 rounded-[12px] bg-white/85 border border-[#21171A]/14 text-[13.5px] placeholder:text-[#6F5F62]/60 focus:outline-none focus:border-[#21171A]"
                  />
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Footer Summary -> Direct WhatsApp Checkout */}
        {items.length > 0 && (
          <div className="px-6 py-5 border-t border-[#21171A]/10 bg-white/75 space-y-3">
            <div className="flex items-baseline justify-between">
              <span className="text-[14px] text-[#6F5F62]">Сумма заказа</span>
              <span className="font-mono-meta text-[20px] font-semibold">
                {formatKZT(subtotal)}
              </span>
            </div>

            <a
              href={whatsappCheckoutUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full h-13 rounded-full bg-[#21171A] text-[#F7F2EC] hover:bg-[#3A272D] text-[14px] font-medium flex items-center justify-center gap-2 transition-all active:scale-[0.99]"
            >
              <MessageCircle className="w-4 h-4" />
              <span>Оформить заказ в WhatsApp</span>
              <ArrowUpRight className="w-4 h-4" />
            </a>

            <p className="text-center text-[11px] text-[#6F5F62]">
              Откроется WhatsApp с готовым списком заказа · Флорист ответит за пару минут
            </p>
          </div>
        )}
      </aside>
    </div>
  );
}

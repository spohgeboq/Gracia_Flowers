import type { CartItem } from '../hooks/useCart';

// Direct WhatsApp order number requested by client: 87087171518 -> E.164 77087171518
export const WHATSAPP_NUMBER = '77087171518';
export const WHATSAPP_PHONE_DISPLAY = '+7 708 717 15 18';
export const SHOP_INSTAGRAM_URL = 'https://www.instagram.com/gracia_flowers.kz/';
export const SHOP_2GIS_URL =
  'https://2gis.kz/astana/search/Gracia%20Flowers%20%D0%96%D1%83%D0%BC%D0%B0%D0%B1%D0%B0%D0%B5%D0%B2%D0%B0%2018';

export function buildWhatsAppUrl(message: string): string {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}

export function buildQuickConsultUrl(context?: string): string {
  const base = context
    ? `Здравствуйте! Пишу с сайта Gracia Flowers (Астана). ${context}`
    : 'Здравствуйте! Пишу с сайта Gracia Flowers (Астана). Помогите, пожалуйста, подобрать букет и уточнить ближайшую доставку.';
  return buildWhatsAppUrl(base);
}

export interface DirectBouquetOrderParams {
  name: string;
  price: number;
  quantity?: number;
  wrapLabel?: string;
  addons?: string[];
  cardNote?: string;
}

export function buildBouquetOrderUrl({
  name,
  price,
  quantity = 1,
  wrapLabel,
  addons = [],
  cardNote,
}: DirectBouquetOrderParams): string {
  const lines = [
    'Здравствуйте! Хочу оформить заказ в Gracia Flowers (Астана):',
    '',
    `• Позиция: ${name}`,
    quantity > 1 ? `• Количество: ${quantity} шт.` : null,
    wrapLabel ? `• Оформление: ${wrapLabel}` : null,
    addons.length > 0 ? `• Дополнительно: ${addons.join(', ')}` : null,
    cardNote?.trim() ? `• Текст открытки: «${cardNote.trim()}»` : null,
    `• Сумма: ${Math.round(price * quantity).toLocaleString('ru-RU')} ₸`,
    '',
    'Нужен фото-отчёт ДО и ПОСЛЕ доставки. Подскажите, пожалуйста, ближайшее время?',
  ].filter(Boolean);

  return buildWhatsAppUrl(lines.join('\n'));
}

export interface CartOrderParams {
  items: CartItem[];
  total: number;
  deliverySlot: string;
  address?: string;
  recipientPhone?: string;
  comment?: string;
}

export function buildCartOrderUrl({
  items,
  total,
  deliverySlot,
  address,
  recipientPhone,
  comment,
}: CartOrderParams): string {
  const itemLines = items.map((item, idx) => {
    const details = [item.sizeLabel, item.wrapLabel].filter(Boolean).join(' · ');
    const card = item.cardNote ? ` | Открытка: «${item.cardNote}»` : '';
    return `${idx + 1}. ${item.name} × ${item.quantity} — ${Math.round(
      item.unitPrice * item.quantity
    ).toLocaleString('ru-RU')} ₸${details ? ` (${details})` : ''}${card}`;
  });

  const lines = [
    'Здравствуйте! Оформляю заказ с сайта Gracia Flowers (Астана):',
    '',
    ...itemLines,
    '',
    `Итого: ${Math.round(total).toLocaleString('ru-RU')} ₸`,
    `Доставка: ${deliverySlot}`,
    address?.trim() ? `Адрес в Астане: ${address.trim()}` : 'Адрес: уточню в чате',
    recipientPhone?.trim() ? `Телефон: ${recipientPhone.trim()}` : null,
    comment?.trim() ? `Комментарий: ${comment.trim()}` : null,
    '',
    'Жду фото-отчёт ДО и ПОСЛЕ доставки.',
  ].filter(Boolean);

  return buildWhatsAppUrl(lines.join('\n'));
}

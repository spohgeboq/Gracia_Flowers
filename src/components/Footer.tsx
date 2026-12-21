import { useEffect, useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import {
  SHOP_2GIS_URL,
  SHOP_INSTAGRAM_URL,
  WHATSAPP_PHONE_DISPLAY,
  buildQuickConsultUrl,
} from '../utils/whatsapp';

export function Footer() {
  const [timeStr, setTimeStr] = useState('');
  const [isOpenNow, setIsOpenNow] = useState(true);

  useEffect(() => {
    const update = () => {
      const now = new Date();
      const formatted = new Intl.DateTimeFormat('ru-RU', {
        hour: '2-digit',
        minute: '2-digit',
        timeZone: 'Asia/Almaty',
      }).format(now);
      const hour = Number(
        new Intl.DateTimeFormat('en-GB', {
          hour: '2-digit',
          hour12: false,
          timeZone: 'Asia/Almaty',
        }).format(now)
      );
      setTimeStr(formatted);
      setIsOpenNow(hour >= 10 && hour <= 23);
    };
    update();
    const id = window.setInterval(update, 30000);
    return () => window.clearInterval(id);
  }, []);

  const waUrl = buildQuickConsultUrl();

  return (
    <footer className="relative z-40 bg-[#F7F2EC] text-[#21171A] border-t border-[#21171A]/10 pt-14 sm:pt-20 pb-24 sm:pb-10 overflow-x-clip">
      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-14 border-b border-[#21171A]/10">
          <div className="md:col-span-5">
            <p className="font-mono-meta text-[11px] uppercase tracking-[0.22em] text-[#6F5F62] mb-3">
              Gracia flower shop · Астана
            </p>
            <p className="font-serif-editorial text-[28px] sm:text-[34px] leading-[1.12] text-[#21171A] max-w-[400px]">
              Свежие розы, шляпные коробки и выгодные комбо с фото-отчётом ДО и ПОСЛЕ.
            </p>
            <div className="mt-5 inline-flex items-center gap-2 text-[12px] font-mono-meta text-[#6F5F62]">
              <span
                className={`w-2 h-2 rounded-full ${
                  isOpenNow ? 'bg-[#4E7A52]' : 'bg-[#B99269]'
                }`}
              />
              <span>
                {isOpenNow ? 'Открыты сейчас' : 'Принимаем предзаказы'} ·{' '}
                {timeStr || '12:30'} в Астане
              </span>
            </div>
          </div>

          <div className="md:col-span-3 space-y-2.5 text-[14px]">
            <p className="font-mono-meta text-[10px] uppercase tracking-[0.22em] text-[#6F5F62] mb-3">
              Навигация
            </p>
            {[
              { href: '#hero', label: 'Коллекция флагманов' },
              { href: '#story', label: 'Сервис и фото-отчёт' },
              { href: '#gallery', label: '3D-галерея' },
              { href: '#shop', label: 'Прайс (27 позиций)' },
              { href: '#builder', label: 'Конструктор и комбо' },
              { href: '#boutique', label: 'Бутик в Астане' },
            ].map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="block text-[#21171A]/78 hover:text-[#21171A] transition-colors"
              >
                {item.label}
              </a>
            ))}
          </div>

          <div className="md:col-span-4 space-y-2.5 text-[14px]">
            <p className="font-mono-meta text-[10px] uppercase tracking-[0.22em] text-[#6F5F62] mb-3">
              Контакты и заказ
            </p>
            <p className="text-[#21171A]">г. Астана, пр. Магжана Жумабаева, 18</p>
            <p className="text-[#6F5F62]">Ежедневно 10:00–00:00 · Есть пандус</p>
            <a
              href={waUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 font-mono-meta text-[14px] text-[#21171A] hover:opacity-75 pt-1"
            >
              <span>WhatsApp: {WHATSAPP_PHONE_DISPLAY}</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </a>
            <div className="flex flex-wrap items-center gap-4 pt-2 text-[13px]">
              <a
                href={SHOP_INSTAGRAM_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 text-[#6F5F62] hover:text-[#21171A] transition-colors"
              >
                <span>Instagram</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </a>
              <a
                href={SHOP_2GIS_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 text-[#6F5F62] hover:text-[#21171A] transition-colors"
              >
                <span>2ГИС (4.8 ★)</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>
        </div>

        {/* Giant Editorial Wordmark */}
        <div className="pt-8 pb-4 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <span
            className="font-serif-editorial italic font-light tracking-[-0.03em] leading-[0.82] text-[#21171A]/14 select-none"
            style={{ fontSize: 'clamp(4.2rem, 15vw, 13.5rem)' }}
          >
            Gracia
          </span>
          <p className="font-mono-meta text-[10.5px] uppercase tracking-[0.18em] text-[#6F5F62]">
            © {new Date().getFullYear()} Gracia Flowers · Астана
          </p>
        </div>
      </div>
    </footer>
  );
}

import {
  Star,
  MapPin,
  Clock,
  Camera,
  Instagram,
  MessageCircle,
  ArrowUpRight,
  Accessibility,
  Gift,
} from 'lucide-react';
import {
  SHOP_2GIS_URL,
  SHOP_INSTAGRAM_URL,
  WHATSAPP_PHONE_DISPLAY,
  buildQuickConsultUrl,
} from '../utils/whatsapp';

export function BoutiqueSection() {
  const waUrl = buildQuickConsultUrl(
    'Хочу уточнить наличие цветов в бутике на Жумабаева, 18 или оформить доставку.'
  );

  return (
    <section
      id="boutique"
      aria-label="О бутике Gracia Flowers в Астане и контакты"
      className="relative z-40 bg-[#F7F2EC] text-[#21171A] pt-24 sm:pt-28 pb-20 sm:pb-28 px-4 sm:px-6 lg:px-10"
    >
      <div className="max-w-[1440px] mx-auto">
        {/* Trust Metrics Strip (Real 2GIS + Instagram Numbers) */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-5 mb-8 sm:mb-12">
          {[
            {
              value: '4.8',
              withStar: true,
              label: 'Рейтинг в 2ГИС',
              meta: '792 оценки · ~640 отзывов',
            },
            {
              value: '470+',
              withStar: false,
              label: 'Живых фото букетов',
              meta: 'В карточке 2ГИС от клиентов',
            },
            {
              value: '12,6 тыс.',
              withStar: false,
              label: 'В Instagram',
              meta: '@gracia_flowers.kz',
            },
            {
              value: '10:00–00:00',
              withStar: false,
              label: 'Ежедневно',
              meta: 'Без выходных по Астане',
            },
          ].map((stat) => (
            <div
              key={stat.label}
              className="rounded-[24px] bg-white/78 border border-[#21171A]/8 p-4 sm:p-6 flex flex-col justify-between"
            >
              <span className="font-serif-editorial text-[26px] sm:text-[38px] lg:text-[42px] leading-none font-normal text-[#21171A] whitespace-nowrap inline-flex items-center gap-1.5">
                <span>{stat.value}</span>
                {stat.withStar && (
                  <Star className="w-5 h-5 sm:w-7 sm:h-7 fill-[#C29B76] text-[#C29B76] shrink-0" />
                )}
              </span>
              <div className="mt-4">
                <p className="text-[13px] sm:text-[13.5px] font-semibold text-[#21171A]">
                  {stat.label}
                </p>
                <p className="text-[11.5px] sm:text-[12px] text-[#6F5F62] mt-0.5">
                  {stat.meta}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* Boutique Editorial Card */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-8 items-stretch">
          <div className="lg:col-span-7 rounded-[30px] bg-white/82 border border-[#21171A]/8 p-7 sm:p-10 flex flex-col justify-between gap-8">
            <div>
              <p className="font-mono-meta text-[11px] uppercase tracking-[0.22em] text-[#6F5F62] mb-3">
                Бутик в Астане · Самовывоз и доставка
              </p>
              <h2
                className="font-serif-editorial font-normal tracking-[-0.025em] leading-[0.98] text-[#21171A]"
                style={{ fontSize: 'clamp(2.1rem, 4.2vw, 3.6rem)' }}
              >
                пр. Магжана Жумабаева, 18{' '}
                <span className="italic text-[#7A545E]">— ждём вас до полуночи</span>
              </h2>
              <p className="mt-4 text-[14.5px] leading-[1.65] text-[#6F5F62] max-w-[540px]">
                Заходите выбрать цветы лично или напишите в WhatsApp — подберём букет под
                ваш бюджет, добавим бенто-торт или мягкую игрушку и пришлём живое фото до
                отправки курьера.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 text-[13.5px]">
              <div className="flex items-start gap-3 p-3.5 rounded-[16px] bg-[#F7F2EC]">
                <Camera className="w-4 h-4 text-[#7A545E] shrink-0 mt-0.5" />
                <div>
                  <p className="font-semibold">Фото-отчёт ДО и ПОСЛЕ</p>
                  <p className="text-[12px] text-[#6F5F62] mt-0.5">
                    Видите готовый букет до выезда курьера
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3 p-3.5 rounded-[16px] bg-[#F7F2EC]">
                <Gift className="w-4 h-4 text-[#7A545E] shrink-0 mt-0.5" />
                <div>
                  <p className="font-semibold">Мягкие игрушки и комбо</p>
                  <p className="text-[12px] text-[#6F5F62] mt-0.5">
                    Бенто-торты, вазы, шары и плюшевые мишки
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3 p-3.5 rounded-[16px] bg-[#F7F2EC]">
                <Clock className="w-4 h-4 text-[#7A545E] shrink-0 mt-0.5" />
                <div>
                  <p className="font-semibold">Ежедневно 10:00–00:00</p>
                  <p className="text-[12px] text-[#6F5F62] mt-0.5">
                    Принимаем и вечерние срочные заказы
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3 p-3.5 rounded-[16px] bg-[#F7F2EC]">
                <Accessibility className="w-4 h-4 text-[#7A545E] shrink-0 mt-0.5" />
                <div>
                  <p className="font-semibold">Доступная среда</p>
                  <p className="text-[12px] text-[#6F5F62] mt-0.5">
                    Удобный вход в бутик с пандусом
                  </p>
                </div>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-3 pt-2">
              <a
                href={waUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 h-12 px-6 rounded-full bg-[#21171A] text-[#F7F2EC] hover:bg-[#3A272D] text-[13.5px] font-medium transition-colors"
              >
                <MessageCircle className="w-4 h-4" />
                <span>Написать в WhatsApp · {WHATSAPP_PHONE_DISPLAY}</span>
              </a>

              <a
                href={SHOP_2GIS_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 h-12 px-5 rounded-full border border-[#21171A]/18 text-[#21171A] hover:bg-white text-[13px] font-medium transition-colors"
              >
                <MapPin className="w-4 h-4" />
                <span>Открыть в 2ГИС</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </a>

              <a
                href={SHOP_INSTAGRAM_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 h-12 px-5 rounded-full border border-[#21171A]/18 text-[#21171A] hover:bg-white text-[13px] font-medium transition-colors"
              >
                <Instagram className="w-4 h-4" />
                <span>@gracia_flowers.kz</span>
              </a>
            </div>
          </div>

          {/* Right: Editorial Visual Still */}
          <div className="lg:col-span-5 relative rounded-[30px] overflow-hidden min-h-[320px] sm:min-h-[420px] bg-[#241A1E]">
            <img
              src="/images/cat-vase-combo.webp"
              alt="Интерьерная композиция Gracia Flowers в Астане"
              loading="lazy"
              className="w-full h-full object-cover"
            />
            <div
              aria-hidden="true"
              className="absolute inset-0 bg-gradient-to-t from-[#1B1316]/82 via-[#1B1316]/15 to-transparent"
            />
            <div className="absolute inset-x-6 bottom-6 text-[#F7F2EC]">
              <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/14 backdrop-blur-md text-[11px] font-mono-meta text-[#DFC3A3] mb-3">
                <Star className="w-3 h-3 fill-current" />
                <span>4.8 из 5 по 792 оценкам в 2ГИС</span>
              </div>
              <p className="font-serif-editorial text-[26px] sm:text-[30px] leading-[1.08]">
                «Свежие цветы, честный фото-отчёт и быстрая доставка по Астане»
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

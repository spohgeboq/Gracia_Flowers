import { useState, useEffect } from 'react';
import { ShoppingBag, Menu, X, MessageCircle, ArrowUpRight } from 'lucide-react';
import { useCart } from '../hooks/useCart';
import { GraciaLogo } from './GraciaLogo';
import { buildQuickConsultUrl, WHATSAPP_PHONE_DISPLAY } from '../utils/whatsapp';

interface NavbarProps {
  activeSection: string;
  isDarkTheme: boolean;
}

const NAV_LINKS = [
  { id: 'hero', label: 'Коллекция' },
  { id: 'story', label: 'Сервис' },
  { id: 'gallery', label: 'Галерея' },
  { id: 'shop', label: 'Прайс' },
  { id: 'builder', label: 'Конструктор' },
  { id: 'boutique', label: 'Бутик' },
];

export function Navbar({ activeSection, isDarkTheme }: NavbarProps) {
  const { totalCount, openCart } = useCart();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 36);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (!mobileOpen) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMobileOpen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener('keydown', onKey);
    };
  }, [mobileOpen]);

  const scrollToSection = (id: string) => {
    setMobileOpen(false);
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const quickWaUrl = buildQuickConsultUrl();

  return (
    <>
      <header
        className={`fixed top-0 inset-x-0 z-50 transition-all duration-500 ${
          scrolled ? 'py-3 md:py-3.5' : 'py-4 md:py-5'
        }`}
      >
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10 flex items-center justify-between gap-3">
          {/* Brand Pill */}
          <button
            type="button"
            onClick={() => scrollToSection('hero')}
            className={`group flex items-center px-3.5 sm:px-4 py-2 rounded-full transition-all duration-300 cursor-pointer ${
              isDarkTheme
                ? 'glass-pill-dark text-[#F7F2EC]'
                : 'glass-pill text-[#21171A]'
            }`}
            aria-label="Gracia Flowers — наверх"
          >
            <GraciaLogo compact={scrolled} />
          </button>

          {/* Center Floating Pill Nav (Desktop) */}
          <nav
            aria-label="Основная навигация"
            className={`hidden lg:flex items-center p-1.5 rounded-full transition-colors duration-500 ${
              isDarkTheme ? 'glass-pill-dark' : 'glass-pill'
            }`}
          >
            {NAV_LINKS.map((link) => {
              const active = activeSection === link.id;
              return (
                <button
                  key={link.id}
                  type="button"
                  onClick={() => scrollToSection(link.id)}
                  className={`relative px-4 py-1.5 rounded-full text-[13px] font-medium tracking-[-0.01em] transition-all duration-300 cursor-pointer ${
                    active
                      ? isDarkTheme
                        ? 'bg-[#F7F2EC] text-[#1B1316] shadow-sm'
                        : 'bg-[#21171A] text-[#F7F2EC] shadow-sm'
                      : isDarkTheme
                        ? 'text-[#F7F2EC]/74 hover:text-[#F7F2EC]'
                        : 'text-[#21171A]/72 hover:text-[#21171A]'
                  }`}
                >
                  {link.label}
                </button>
              );
            })}
          </nav>

          {/* Right Actions */}
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={openCart}
              aria-label={`Открыть корзину (${totalCount})`}
              className={`relative flex items-center gap-2 h-11 px-3.5 sm:px-4 rounded-full text-[13px] font-medium transition-all duration-300 cursor-pointer active:scale-95 ${
                isDarkTheme
                  ? 'glass-pill-dark text-[#F7F2EC] hover:bg-white/14'
                  : 'glass-pill text-[#21171A] hover:bg-white/75'
              }`}
            >
              <ShoppingBag className="w-4 h-4" strokeWidth={1.75} />
              <span className="hidden sm:inline">Корзина</span>
              <span
                className={`min-w-[20px] h-5 px-1.5 rounded-full text-[11px] font-mono-meta flex items-center justify-center transition-transform duration-300 ${
                  totalCount > 0
                    ? isDarkTheme
                      ? 'bg-[#DFC3A3] text-[#1B1316]'
                      : 'bg-[#21171A] text-[#F7F2EC]'
                    : isDarkTheme
                      ? 'bg-white/10 text-[#F7F2EC]/60'
                      : 'bg-[#21171A]/10 text-[#21171A]/65'
                }`}
              >
                {totalCount}
              </span>
            </button>

            <a
              href={quickWaUrl}
              target="_blank"
              rel="noopener noreferrer"
              className={`hidden sm:inline-flex items-center gap-2 h-11 px-4 md:px-5 rounded-full text-[13px] font-medium transition-all duration-300 active:scale-95 ${
                isDarkTheme
                  ? 'bg-[#F7F2EC] text-[#1B1316] hover:bg-[#DFC3A3]'
                  : 'bg-[#21171A] text-[#F7F2EC] hover:bg-[#3A272D]'
              }`}
            >
              <MessageCircle className="w-4 h-4" strokeWidth={1.9} />
              <span>Заказать</span>
              <ArrowUpRight className="w-3.5 h-3.5 opacity-80" strokeWidth={2} />
            </a>

            {/* Mobile Menu Button */}
            <button
              type="button"
              onClick={() => setMobileOpen((v) => !v)}
              aria-label={mobileOpen ? 'Закрыть меню' : 'Открыть меню'}
              className={`lg:hidden w-11 h-11 rounded-full flex items-center justify-center transition-all duration-300 cursor-pointer ${
                isDarkTheme
                  ? 'glass-pill-dark text-[#F7F2EC]'
                  : 'glass-pill text-[#21171A]'
              }`}
            >
              {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Fullscreen Editorial Velvet Drawer */}
      <div
        className={`fixed inset-0 z-40 lg:hidden transition-all duration-500 ${
          mobileOpen
            ? 'opacity-100 pointer-events-auto'
            : 'opacity-0 pointer-events-none'
        }`}
      >
        <div
          className="absolute inset-0 bg-[#1B1316]/95 backdrop-blur-2xl"
          onClick={() => setMobileOpen(false)}
        />
        <div className="relative h-full flex flex-col justify-between px-6 pt-28 pb-10 text-[#F7F2EC]">
          <div className="space-y-1.5">
            <p className="font-mono-meta text-[11px] uppercase tracking-[0.22em] text-[#DFC3A3]/75 mb-5">
              Gracia Flowers · Астана
            </p>
            {NAV_LINKS.map((link, idx) => (
              <button
                key={link.id}
                type="button"
                onClick={() => scrollToSection(link.id)}
                className="w-full flex items-baseline justify-between py-3 border-b border-white/10 text-left group cursor-pointer"
              >
                <span className="font-serif-editorial text-[32px] leading-none font-light group-hover:italic transition-all">
                  {link.label}
                </span>
                <span className="font-mono-meta text-[11px] text-white/45">
                  0{idx + 1}
                </span>
              </button>
            ))}
          </div>

          <div className="space-y-4">
            <div className="flex flex-col gap-1 text-[13px] text-white/68">
              <span>пр. Магжана Жумабаева, 18 · Ежедневно 10:00–00:00</span>
              <span className="font-mono-meta text-[12px] text-[#DFC3A3]">
                4.8 ★ 2ГИС · {WHATSAPP_PHONE_DISPLAY}
              </span>
            </div>
            <a
              href={quickWaUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setMobileOpen(false)}
              className="w-full h-13 rounded-full bg-[#F7F2EC] text-[#1B1316] text-[15px] font-medium flex items-center justify-center gap-2"
            >
              <MessageCircle className="w-4 h-4" />
              <span>Написать в WhatsApp</span>
              <ArrowUpRight className="w-4 h-4" />
            </a>
          </div>
        </div>
      </div>
    </>
  );
}

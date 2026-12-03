import {useState, useEffect} from 'react';
import {Menu, X, Phone} from 'lucide-react';
import {BRAND_INFO, NAV_LINKS} from '../data/zeybekData';
import {ZeybekLogo} from './ZeybekLogo';

export function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 24);
    };
    window.addEventListener('scroll', handleScroll, {passive: true});
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleLinkClick = () => {
    setMobileOpen(false);
  };

  return (
    <header
      className={`sticky top-0 z-40 transition-colors duration-200 ${
        scrolled
          ? 'bg-[#101113]/95 backdrop-blur-md border-b border-white/10'
          : 'bg-[#101113] border-b border-white/10'
      }`}
    >
      <div className="max-w-[1240px] mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-8">
        {/* Zone 1: Brand Mark */}
        <a
          href="#ana-sayfa"
          aria-label="Zeybek Otomotiv Ana Sayfa"
          className="focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E5B323] rounded-sm shrink-0"
        >
          <ZeybekLogo variant="dark-bg" size="sm" />
        </a>

        {/* Zone 2: Primary Nav Links */}
        <nav aria-label="Ana Menü" className="hidden lg:flex items-center gap-7">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="relative py-1 text-sm font-medium text-[#E5E7EB] hover:text-white transition-colors whitespace-nowrap shrink-0 after:content-[''] after:absolute after:left-0 after:bottom-0 after:w-0 after:h-[2px] after:bg-[#E5B323] after:transition-all after:duration-200 hover:after:w-full focus-visible:outline-none focus-visible:text-[#E5B323]"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Zone 3: Single Primary Action + Mobile Trigger */}
        <div className="flex items-center gap-3 shrink-0">
          <a
            href="#iletisim"
            className="hidden sm:inline-flex items-center justify-center px-5 py-2.5 text-sm font-semibold text-[#101113] bg-[#E5B323] hover:bg-[#d6a51b] rounded-md transition-colors duration-200 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
          >
            Servis İçin Bize Ulaşın
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-label={mobileOpen ? 'Menüyü kapat' : 'Menüyü aç'}
            className="lg:hidden inline-flex items-center justify-center w-11 h-11 rounded-md text-white hover:bg-white/10 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E5B323]"
          >
            {mobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileOpen && (
        <div className="lg:hidden bg-[#1B1D20] border-t border-white/10 px-4 pt-3 pb-6 space-y-1">
          <nav aria-label="Mobil Menü" className="flex flex-col">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={handleLinkClick}
                className="py-3 px-2 text-base font-medium text-[#F5F5F3] hover:text-[#E5B323] border-b border-white/5 transition-colors"
              >
                {link.label}
              </a>
            ))}
          </nav>
          <div className="pt-4 flex flex-col gap-3">
            <a
              href="#iletisim"
              onClick={handleLinkClick}
              className="w-full inline-flex items-center justify-center px-5 py-3 text-sm font-semibold text-[#101113] bg-[#E5B323] hover:bg-[#d6a51b] rounded-md transition-colors"
            >
              Servis İçin Bize Ulaşın
            </a>
            <a
              href={BRAND_INFO.phoneHref}
              onClick={handleLinkClick}
              className="w-full inline-flex items-center justify-center gap-2 px-5 py-3 text-sm font-semibold text-white bg-[#101113] border border-white/15 hover:border-[#E5B323]/60 rounded-md transition-colors tabular-nums"
            >
              <Phone className="w-4 h-4 text-[#E5B323]" />
              <span>Hemen Ara · {BRAND_INFO.phoneDisplay}</span>
            </a>
          </div>
        </div>
      )}
    </header>
  );
}

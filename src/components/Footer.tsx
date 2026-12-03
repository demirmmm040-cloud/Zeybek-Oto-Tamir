import {Phone, MapPin, Navigation} from 'lucide-react';
import {BRAND_INFO} from '../data/zeybekData';
import {ZeybekLogo} from './ZeybekLogo';

export function Footer() {
  return (
    <footer className="bg-[#101113] text-[#A7A9AC] border-t border-white/10">
      <div className="max-w-[1240px] mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-12 border-b border-white/10">
          {/* Brand Summary */}
          <div className="md:col-span-5 space-y-4">
            <a href="#ana-sayfa" aria-label="Zeybek Otomotiv Başa Dön" className="inline-block">
              <ZeybekLogo variant="dark-bg" size="md" />
            </a>
            <p className="text-sm sm:text-[15px] text-[#D1D5DB] leading-relaxed max-w-sm">
              {BRAND_INFO.coreMessage} Bursa Osmangazi&apos;de 2011 yılından bu yana
              güvenilir oto tamir ve bakım servisi.
            </p>
          </div>

          {/* Quick Links */}
          <div className="md:col-span-3 space-y-3">
            <h3 className="font-display font-bold text-sm text-white">Kurumsal</h3>
            <ul className="space-y-2.5 text-sm">
              <li>
                <a href="#hizmetlerimiz" className="hover:text-[#E5B323] transition-colors">
                  Hizmetlerimiz
                </a>
              </li>
              <li>
                <a href="#hakkimizda" className="hover:text-[#E5B323] transition-colors">
                  Hakkımızda
                </a>
              </li>
              <li>
                <a href="#yorumlar" className="hover:text-[#E5B323] transition-colors">
                  Müşteri Yorumları
                </a>
              </li>
              <li>
                <a href="#iletisim" className="hover:text-[#E5B323] transition-colors">
                  İletişim
                </a>
              </li>
            </ul>
          </div>

          {/* Contact Info */}
          <div className="md:col-span-4 space-y-3.5 text-sm">
            <h3 className="font-display font-bold text-sm text-white">İletişim</h3>
            <div className="space-y-3">
              <a
                href={BRAND_INFO.phoneHref}
                className="flex items-center gap-2.5 text-white hover:text-[#E5B323] transition-colors font-semibold tabular-nums"
              >
                <Phone className="w-4 h-4 text-[#E5B323] shrink-0" />
                <span>{BRAND_INFO.phoneDisplay}</span>
              </a>

              <div className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-[#E5B323] shrink-0 mt-0.5" />
                <span className="leading-relaxed">{BRAND_INFO.address}</span>
              </div>

              <a
                href={BRAND_INFO.mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-[#E5B323] hover:text-white transition-colors font-medium pt-1"
              >
                <Navigation className="w-4 h-4 shrink-0" />
                <span>Google Maps Yol Tarifi</span>
              </a>
            </div>
          </div>
        </div>

        {/* Quiet Copyright Bar */}
        <div className="pt-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-[#A7A9AC]">
          <p>© 2026 Zeybek Otomotiv. Tüm hakları saklıdır.</p>
          <p>{BRAND_INFO.legalName} · Osmangazi/Bursa</p>
        </div>
      </div>
    </footer>
  );
}

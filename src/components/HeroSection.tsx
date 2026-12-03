import {Phone, ArrowDownRight, Star, MapPin} from 'lucide-react';
import {BRAND_INFO} from '../data/zeybekData';
import {WorkshopImage} from './WorkshopImage';

export function HeroSection() {
  return (
    <section
      id="ana-sayfa"
      className="relative bg-[#101113] text-white overflow-hidden border-b border-white/10"
    >
      {/* Subtle architectural dark ambiance */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,rgba(229,179,35,0.10),transparent_55%)]"
      />

      <div className="relative max-w-[1240px] mx-auto px-4 sm:px-6 lg:px-8 pt-10 pb-12 lg:pt-14 lg:pb-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch">
          {/* Left Column: Brand Message, Headline & Primary Actions */}
          <div className="lg:col-span-7 flex flex-col justify-between py-2 lg:py-6">
            <div>
              <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs sm:text-sm font-medium text-[#A7A9AC] mb-5">
                <span className="text-[#E5B323] font-semibold">Zeybek Oto Tamir ve Bakım Servisi</span>
                <span aria-hidden="true">·</span>
                <span>Osmangazi / Bursa</span>
                <span aria-hidden="true">·</span>
                <span>2011&apos;den Beri</span>
              </div>

              <h1 className="font-display font-extrabold text-[clamp(2.25rem,4.5vw,3.85rem)] leading-[1.08] tracking-tight text-white [text-wrap:balance] max-w-2xl">
                Aracınız Emin Ellerde.
              </h1>

              <p className="mt-5 text-lg sm:text-xl font-semibold text-[#E5B323] leading-snug max-w-xl">
                {BRAND_INFO.coreMessage}
              </p>

              <p className="mt-4 text-base sm:text-lg text-[#D1D5DB] leading-relaxed max-w-[58ch]">
                Yılların tecrübesi, işini seven ustalar ve güvenilir hizmet anlayışıyla
                aracınızın bakım ve onarımında yanınızdayız.
              </p>

              {/* CTA Pair */}
              <div className="mt-8 flex flex-col sm:flex-row sm:items-center gap-3.5">
                <a
                  href={BRAND_INFO.phoneHref}
                  className="inline-flex items-center justify-center gap-2.5 px-7 py-3.5 text-base font-bold text-[#101113] bg-[#E5B323] hover:bg-[#d6a51b] rounded-md transition-colors duration-200 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
                >
                  <Phone className="w-4 h-4 shrink-0" />
                  <span>Hemen Ara</span>
                </a>

                <a
                  href="#hizmetlerimiz"
                  className="inline-flex items-center justify-center gap-2 px-6 py-3.5 text-base font-semibold text-white bg-[#1B1D20] hover:bg-[#25282c] border border-white/15 rounded-md transition-colors duration-200 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E5B323]"
                >
                  <span>Hizmetlerimizi Keşfet</span>
                  <ArrowDownRight className="w-4 h-4 text-[#E5B323] shrink-0" />
                </a>
              </div>
            </div>

            {/* Direct Workshop Quick Details */}
            <div className="mt-10 pt-6 border-t border-white/10 flex flex-wrap items-center gap-x-8 gap-y-3 text-sm text-[#A7A9AC]">
              <a
                href={BRAND_INFO.phoneHref}
                className="inline-flex items-center gap-2 text-white hover:text-[#E5B323] transition-colors font-medium tabular-nums"
              >
                <Phone className="w-4 h-4 text-[#E5B323]" />
                <span>{BRAND_INFO.phoneDisplay}</span>
              </a>
              <a
                href={BRAND_INFO.mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 hover:text-white transition-colors"
              >
                <MapPin className="w-4 h-4 text-[#E5B323] shrink-0" />
                <span>Altınova, Kebir Sk. No:7, Osmangazi/Bursa</span>
              </a>
            </div>
          </div>

          {/* Right Column: Authentic Workshop Photography */}
          <div className="lg:col-span-5">
            <div className="relative h-full min-h-[380px] sm:min-h-[460px] lg:min-h-[540px] rounded-md overflow-hidden border border-white/10 bg-[#1B1D20]">
              <WorkshopImage
                src="/assets/aistudio/unnamed__40__5488efbd.webp"
                alt="Zeybek Otomotiv servis alanında bakıma alınmış araç ve Zeybek Otomotiv tabelası"
                loading="eager"
                className="w-full h-full object-cover object-center"
              />
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-t from-[#101113]/85 via-[#101113]/15 to-transparent"
              />
              <div className="absolute inset-x-0 bottom-0 p-5 sm:p-6 flex items-end justify-between gap-4">
                <div>
                  <p className="text-xs font-semibold tracking-wide text-[#E5B323]">
                    Harun Usta ve Ekibi
                  </p>
                  <p className="mt-1 text-sm sm:text-base font-medium text-white">
                    Altınova Servis Alanı · Osmangazi
                  </p>
                </div>
                <span className="text-xs font-medium text-[#D1D5DB] tabular-nums whitespace-nowrap shrink-0">
                  Açılış: {BRAND_INFO.openingTime}
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Full-Width Minimal Trust Indicators Row Below Hero Split */}
        <div className="mt-10 pt-8 border-t border-white/10 grid grid-cols-1 sm:grid-cols-3 gap-6">
          <div className="flex items-center justify-between sm:justify-start gap-4 px-5 py-4 rounded-md bg-[#1B1D20] border border-white/10">
            <div>
              <div className="flex items-center gap-2">
                <span className="font-display text-2xl font-extrabold text-white tabular-nums">
                  {BRAND_INFO.googleRating} / 5
                </span>
                <div className="flex items-center gap-0.5 text-[#E5B323]" aria-label="5 üzerinden 4.8 yıldız">
                  <Star className="w-4 h-4 fill-[#E5B323]" />
                  <Star className="w-4 h-4 fill-[#E5B323]" />
                  <Star className="w-4 h-4 fill-[#E5B323]" />
                  <Star className="w-4 h-4 fill-[#E5B323]" />
                  <Star className="w-4 h-4 fill-[#E5B323]" />
                </div>
              </div>
              <p className="mt-1 text-sm text-[#A7A9AC]">Google Puanı</p>
            </div>
          </div>

          <div className="flex items-center justify-between sm:justify-start gap-4 px-5 py-4 rounded-md bg-[#1B1D20] border border-white/10">
            <div>
              <span className="font-display text-2xl font-extrabold text-white tabular-nums">
                {BRAND_INFO.googleReviewCount}+
              </span>
              <p className="mt-1 text-sm text-[#A7A9AC]">Google Değerlendirmesi</p>
            </div>
          </div>

          <div className="flex items-center justify-between sm:justify-start gap-4 px-5 py-4 rounded-md bg-[#1B1D20] border border-white/10">
            <div>
              <div className="flex items-center gap-2">
                <span className="font-display text-2xl font-extrabold text-white tabular-nums">
                  {BRAND_INFO.yandexRating} / 5
                </span>
                <span className="text-xs font-medium text-[#E5B323] tabular-nums">
                  · {BRAND_INFO.yandexReviewCount} yorum
                </span>
              </div>
              <p className="mt-1 text-sm text-[#A7A9AC]">Yandex Puanı</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

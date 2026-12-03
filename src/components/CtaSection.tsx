import {Phone, Navigation} from 'lucide-react';
import {BRAND_INFO} from '../data/zeybekData';
import {WorkshopImage} from './WorkshopImage';

export function CtaSection() {
  return (
    <section className="relative bg-[#1B1D20] text-white py-20 sm:py-24 overflow-hidden border-y border-white/10">
      {/* Background Workshop Lift Photography */}
      <div aria-hidden="true" className="absolute inset-0">
        <WorkshopImage
          src="/assets/aistudio/unnamed__45__e7f93543.webp"
          alt="Zeybek Otomotiv lift üzerinde araç bakım sahnesi"
          className="w-full h-full object-cover object-center opacity-35"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#101113]/95 via-[#101113]/85 to-[#101113]/75" />
      </div>

      <div className="relative max-w-[1240px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="text-sm font-semibold text-[#E5B323] tracking-wide">
            Zeybek Otomotiv · Osmangazi / Bursa
          </p>
          <h2 className="mt-2 font-display font-extrabold text-3xl sm:text-5xl tracking-tight text-white [text-wrap:balance]">
            Aracınızın İhtiyacı mı Var? Biz Buradayız.
          </h2>
          <p className="mt-5 text-base sm:text-lg text-[#D1D5DB] leading-relaxed">
            Aracınızla ilgili bakım veya onarım ihtiyacınız için bizimle iletişime
            geçin. Size yardımcı olmaktan memnuniyet duyarız.
          </p>

          <div className="mt-8 flex flex-col sm:flex-row sm:items-center gap-3.5">
            <a
              href={BRAND_INFO.phoneHref}
              className="inline-flex items-center justify-center gap-2.5 px-7 py-3.5 text-base font-bold text-[#101113] bg-[#E5B323] hover:bg-[#d6a51b] rounded-md transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
            >
              <Phone className="w-4 h-4 shrink-0" />
              <span>Hemen Ara</span>
            </a>

            <a
              href={BRAND_INFO.mapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2.5 px-6 py-3.5 text-base font-semibold text-white bg-[#1B1D20]/90 hover:bg-[#25282c] border border-white/20 rounded-md transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E5B323]"
            >
              <Navigation className="w-4 h-4 text-[#E5B323] shrink-0" />
              <span>Yol Tarifi Al</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

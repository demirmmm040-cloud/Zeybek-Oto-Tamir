import {Phone, MessageCircle} from 'lucide-react';
import {BRAND_INFO, buildWhatsAppUrl} from '../data/zeybekData';
import {WorkshopImage} from './WorkshopImage';

export function MasterCraftSection() {
  return (
    <section className="bg-white text-[#101113] py-16 sm:py-24 border-b border-black/8">
      <div className="max-w-[1240px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Left Column: Narrative & Direct Connection */}
          <div className="lg:col-span-5">
            <p className="text-sm font-semibold text-[#B3860E] tracking-wide">
              Harun Usta ve Ekibi
            </p>
            <h2 className="mt-2 font-display font-extrabold text-3xl sm:text-4xl tracking-tight text-[#101113] [text-wrap:balance]">
              Her Aracın Başında Bir Emek Var.
            </h2>

            <p className="mt-5 text-base sm:text-lg text-[#374151] leading-relaxed">
              Zeybek Otomotiv&apos;de işimizi yalnızca bir meslek olarak değil, yıllardır
              emek verdiğimiz bir ustalık olarak görüyoruz. Harun Usta ve ekibi,
              müşterilerinin araçlarına özenle yaklaşmayı ve sorunlarına çözüm
              üretmeyi önemsiyor.
            </p>

            <div className="mt-8 pt-6 border-t border-black/10 space-y-3">
              <p className="text-sm font-semibold text-[#101113]">
                {BRAND_INFO.masterName}
              </p>
              <p className="text-sm text-[#4B5563]">
                {BRAND_INFO.legalName} · Osmangazi, Bursa
              </p>
            </div>

            <div className="mt-7 flex flex-wrap items-center gap-3">
              <a
                href={BRAND_INFO.phoneHref}
                className="inline-flex items-center gap-2 px-5 py-3 text-sm font-bold text-[#101113] bg-[#E5B323] hover:bg-[#d6a51b] rounded-md transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#101113]"
              >
                <Phone className="w-4 h-4" />
                <span>Harun Usta&apos;ya Ulaşın</span>
              </a>
              <a
                href={buildWhatsAppUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-3 text-sm font-semibold text-[#101113] bg-[#F5F5F3] hover:bg-[#E5E5E0] border border-black/10 rounded-md transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E5B323]"
              >
                <MessageCircle className="w-4 h-4 text-[#101113]" />
                <span>WhatsApp&apos;tan Yazın</span>
              </a>
            </div>
          </div>

          {/* Right Column: Authentic Mechanic & Team Photography Duo */}
          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-5 items-stretch">
            <div className="relative aspect-[3/4] rounded-md overflow-hidden border border-black/10 bg-[#1B1D20]">
              <WorkshopImage
                src="/assets/aistudio/unnamed__46__4877426b.webp"
                alt="Zeybek Otomotiv ustası liftteki aracın alt mekanik kontrolünü yaparken"
                className="w-full h-full object-cover object-top"
              />
              <div
                aria-hidden="true"
                className="absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-[#101113]/85 to-transparent"
              />
              <p className="absolute inset-x-0 bottom-0 p-4 text-sm font-medium text-white">
                Titiz alt takım ve mekanik kontrol
              </p>
            </div>

            <div className="relative aspect-[3/4] rounded-md overflow-hidden border border-black/10 bg-[#1B1D20]">
              <WorkshopImage
                src="/assets/aistudio/unnamed__48__8b1607de.webp"
                alt="Zeybek Otomotiv usta ekibi atölyede motor standı başında"
                className="w-full h-full object-cover object-top"
              />
              <div
                aria-hidden="true"
                className="absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-[#101113]/85 to-transparent"
              />
              <p className="absolute inset-x-0 bottom-0 p-4 text-sm font-medium text-white">
                Tecrübeli ve güler yüzlü usta kadromuz
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

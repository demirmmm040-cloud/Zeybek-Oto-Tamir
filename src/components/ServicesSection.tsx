import {ArrowUpRight} from 'lucide-react';
import {SERVICES} from '../data/zeybekData';
import {WorkshopImage} from './WorkshopImage';

interface ServicesSectionProps {
  onSelectService: (serviceTitle: string) => void;
}

export function ServicesSection({onSelectService}: ServicesSectionProps) {
  return (
    <section id="hizmetlerimiz" className="bg-[#F5F5F3] text-[#101113] py-16 sm:py-24">
      <div className="max-w-[1240px] mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="max-w-2xl">
          <p className="text-sm font-semibold text-[#1B1D20]/70 tracking-wide">
            Hizmetlerimiz · Zeybek Otomotiv
          </p>
          <h2 className="mt-2 font-display font-extrabold text-3xl sm:text-4xl tracking-tight text-[#101113] [text-wrap:balance]">
            Aracınız İçin Doğru Adres.
          </h2>
          <p className="mt-4 text-base sm:text-lg text-[#4B5563] leading-relaxed">
            Aracınızın ihtiyaçlarını doğru tespit ediyor, bakım ve onarım süreçlerinde
            çözüm odaklı bir yaklaşım benimsiyoruz.
          </p>
        </div>

        {/* Asymmetric Editorial Bento Grid (2 featured + 3 standard) */}
        <div className="mt-12 grid grid-cols-1 md:grid-cols-6 gap-6">
          {SERVICES.map((service, index) => {
            const isTopRow = index < 2;
            const colSpanClass = isTopRow ? 'md:col-span-3' : 'md:col-span-2';
            const imageAspectClass = isTopRow ? 'aspect-[4/3]' : 'aspect-[4/4] sm:aspect-[4/3]';

            return (
              <article
                key={service.id}
                className={`${colSpanClass} group bg-white border border-black/10 rounded-md overflow-hidden flex flex-col justify-between transition-colors duration-200 hover:border-[#101113]/30`}
              >
                <div>
                  <div className={`relative ${imageAspectClass} overflow-hidden bg-[#1B1D20]`}>
                    <WorkshopImage
                      src={service.image}
                      alt={service.imageAlt}
                      fallbackTitle={service.title}
                      className={`w-full h-full object-cover ${service.imagePosition || 'object-center'} transition-transform duration-500 group-hover:scale-[1.03]`}
                    />
                  </div>

                  <div className="p-6">
                    <div className="text-xs font-bold tracking-wider text-[#B3860E] tabular-nums">
                      {service.number}. HİZMET
                    </div>
                    <h3 className="mt-2 font-display font-bold text-xl text-[#101113]">
                      {service.title}
                    </h3>
                    <p className="mt-2.5 text-[15px] text-[#4B5563] leading-relaxed">
                      {service.description}
                    </p>
                  </div>
                </div>

                <div className="px-6 pb-6 pt-2">
                  <button
                    type="button"
                    onClick={() => onSelectService(service.title)}
                    className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#101113] hover:text-[#B3860E] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E5B323] rounded-sm"
                  >
                    <span>Bu Hizmet İçin İletişime Geç</span>
                    <ArrowUpRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </button>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}

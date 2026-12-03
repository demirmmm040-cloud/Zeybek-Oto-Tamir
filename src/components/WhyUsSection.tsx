import {WHY_US_PILLARS} from '../data/zeybekData';
import {WorkshopImage} from './WorkshopImage';

export function WhyUsSection() {
  return (
    <section id="hakkimizda" className="bg-[#1B1D20] text-white py-16 sm:py-24 border-y border-white/10">
      <div className="max-w-[1240px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-stretch">
          {/* Left Column: Authentic Workshop Overview Photo */}
          <div className="lg:col-span-5">
            <div className="relative h-full min-h-[360px] lg:min-h-[520px] rounded-md overflow-hidden border border-white/10 bg-[#101113]">
              <WorkshopImage
                src="/assets/aistudio/unnamed__33__d0fadb51.webp"
                alt="Zeybek Otomotiv geniş servis alanı, liftler ve bakım yapılan araçlar"
                className="w-full h-full object-cover object-center"
              />
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-t from-[#101113]/85 via-transparent to-transparent"
              />
              <div className="absolute inset-x-0 bottom-0 p-6">
                <p className="text-xs font-semibold text-[#E5B323]">Bursa · Osmangazi</p>
                <p className="mt-1 font-display text-lg font-bold text-white">
                  2011&apos;den Bu Yana Aynı Özenle
                </p>
              </div>
            </div>
          </div>

          {/* Right Column: Narrative + 6 Trust Pillars */}
          <div className="lg:col-span-7 flex flex-col justify-center">
            <p className="text-sm font-semibold text-[#E5B323] tracking-wide">
              Neden Zeybek Otomotiv?
            </p>
            <h2 className="mt-2 font-display font-extrabold text-3xl sm:text-4xl tracking-tight text-white [text-wrap:balance]">
              İşimizin Temelinde Güven Var.
            </h2>
            <p className="mt-4 text-base sm:text-lg text-[#D1D5DB] leading-relaxed max-w-[60ch]">
              2011 yılından bu yana müşterilerimizle kurduğumuz güven ilişkisini,
              tecrübemiz ve işimize duyduğumuz saygıyla sürdürüyoruz.
            </p>

            <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-7">
              {WHY_US_PILLARS.map((pillar) => (
                <div key={pillar.number} className="pt-4 border-t border-white/12">
                  <span className="font-display text-sm font-extrabold text-[#E5B323] tabular-nums">
                    {pillar.number}.
                  </span>
                  <h3 className="mt-1.5 font-display font-bold text-lg text-white">
                    {pillar.title}
                  </h3>
                  <p className="mt-1.5 text-sm sm:text-[15px] text-[#A7A9AC] leading-relaxed">
                    {pillar.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

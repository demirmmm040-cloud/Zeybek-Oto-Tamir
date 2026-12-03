import {useRef} from 'react';
import {Star, ChevronLeft, ChevronRight, ExternalLink} from 'lucide-react';
import {BRAND_INFO, TESTIMONIALS} from '../data/zeybekData';

export function TestimonialsSection() {
  const scrollContainerRef = useRef<HTMLDivElement>(null);

  const handleScroll = (direction: 'prev' | 'next') => {
    const container = scrollContainerRef.current;
    if (!container) return;
    const step = Math.min(container.clientWidth * 0.85, 420);
    container.scrollBy({
      left: direction === 'next' ? step : -step,
      behavior: 'smooth',
    });
  };

  return (
    <section id="yorumlar" className="bg-[#F5F5F3] text-[#101113] py-16 sm:py-24">
      <div className="max-w-[1240px] mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header & Platform Ratings */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8">
          <div className="max-w-2xl">
            <p className="text-sm font-semibold text-[#B3860E] tracking-wide">
              Müşteri Yorumları
            </p>
            <h2 className="mt-2 font-display font-extrabold text-3xl sm:text-4xl tracking-tight text-[#101113] [text-wrap:balance]">
              Yıllardır Bize Güvenen Müşterilerimize Teşekkürler.
            </h2>
          </div>

          {/* Unboxed Platform Summary + Scroll Controls */}
          <div className="flex flex-wrap items-center justify-between lg:justify-end gap-6">
            <div className="flex flex-wrap items-center gap-6 text-sm">
              <div>
                <div className="flex items-center gap-1.5 font-display font-extrabold text-lg text-[#101113] tabular-nums">
                  <span>{BRAND_INFO.googleRating}/5</span>
                  <Star className="w-4 h-4 fill-[#E5B323] text-[#E5B323]" />
                </div>
                <p className="text-xs text-[#4B5563] tabular-nums">
                  Google · {BRAND_INFO.googleReviewCount} yorum
                </p>
              </div>

              <div className="w-px h-8 bg-black/15" aria-hidden="true" />

              <div>
                <div className="flex items-center gap-1.5 font-display font-extrabold text-lg text-[#101113] tabular-nums">
                  <span>{BRAND_INFO.yandexRating}/5</span>
                  <Star className="w-4 h-4 fill-[#E5B323] text-[#E5B323]" />
                </div>
                <p className="text-xs text-[#4B5563] tabular-nums">
                  Yandex · {BRAND_INFO.yandexReviewCount} yorum
                </p>
              </div>
            </div>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => handleScroll('prev')}
                aria-label="Önceki yorumlar"
                className="w-11 h-11 inline-flex items-center justify-center rounded-md bg-white border border-black/15 text-[#101113] hover:border-[#101113] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E5B323]"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>
              <button
                type="button"
                onClick={() => handleScroll('next')}
                aria-label="Sonraki yorumlar"
                className="w-11 h-11 inline-flex items-center justify-center rounded-md bg-white border border-black/15 text-[#101113] hover:border-[#101113] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E5B323]"
              >
                <ChevronRight className="w-5 h-5" />
              </button>
            </div>
          </div>
        </div>

        {/* Scrollable Testimonial Cards */}
        <div
          ref={scrollContainerRef}
          tabIndex={0}
          aria-label="Müşteri yorumları listesi"
          className="mt-10 flex gap-5 overflow-x-auto snap-x snap-mandatory pb-4 no-scrollbar focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E5B323] rounded-md"
        >
          {TESTIMONIALS.map((review) => (
            <article
              key={review.id}
              className="snap-start shrink-0 w-[86%] sm:w-[380px] bg-white border border-black/10 rounded-md p-6 sm:p-7 flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between gap-3">
                  <div
                    className="flex items-center gap-0.5 text-[#E5B323]"
                    aria-label={`${review.rating} üzerinden 5 yıldız`}
                  >
                    {Array.from({length: review.rating}).map((_, i) => (
                      <Star key={i} className="w-4 h-4 fill-[#E5B323]" />
                    ))}
                  </div>
                  <span className="text-xs font-medium text-[#6B7280] tabular-nums">
                    {review.platform} · {review.rating}/5
                  </span>
                </div>

                <blockquote className="mt-5 text-[15px] sm:text-base text-[#1F2937] leading-relaxed">
                  &ldquo;{review.text}&rdquo;
                </blockquote>
              </div>

              <footer className="mt-6 pt-4 border-t border-black/8 flex items-center justify-between">
                <span className="font-display font-bold text-sm text-[#101113]">
                  {review.author}
                </span>
                <span className="text-xs text-[#6B7280]">Doğrulanmış Müşteri</span>
              </footer>
            </article>
          ))}
        </div>

        {/* External Review Profile Links */}
        <div className="mt-8 pt-6 border-t border-black/10 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <p className="text-sm text-[#4B5563]">
            Tüm müşteri değerlendirmelerimizi incelemek için işletme profillerimizi ziyaret edebilirsiniz:
          </p>
          <div className="flex flex-wrap items-center gap-4">
            <a
              href={BRAND_INFO.googleProfileUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#101113] hover:text-[#B3860E] transition-colors whitespace-nowrap"
            >
              <span>Google İşletme Profili</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </a>
            <span className="text-black/20" aria-hidden="true">/</span>
            <a
              href={BRAND_INFO.yandexProfileUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#101113] hover:text-[#B3860E] transition-colors whitespace-nowrap"
            >
              <span>Yandex Haritalar Profili</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

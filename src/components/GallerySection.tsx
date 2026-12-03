import {useState, useEffect, useCallback} from 'react';
import {Expand, X, ChevronLeft, ChevronRight} from 'lucide-react';
import {GALLERY_ITEMS} from '../data/zeybekData';
import {WorkshopImage} from './WorkshopImage';

export function GallerySection() {
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);

  const closeLightbox = useCallback(() => {
    setSelectedIndex(null);
  }, []);

  const showPrev = useCallback(() => {
    setSelectedIndex((prev) =>
      prev === null ? null : (prev - 1 + GALLERY_ITEMS.length) % GALLERY_ITEMS.length
    );
  }, []);

  const showNext = useCallback(() => {
    setSelectedIndex((prev) =>
      prev === null ? null : (prev + 1) % GALLERY_ITEMS.length
    );
  }, []);

  useEffect(() => {
    if (selectedIndex === null) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') closeLightbox();
      if (e.key === 'ArrowLeft') showPrev();
      if (e.key === 'ArrowRight') showNext();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [selectedIndex, closeLightbox, showPrev, showNext]);

  const activeItem = selectedIndex !== null ? GALLERY_ITEMS[selectedIndex] : null;

  return (
    <section id="galeri" className="bg-[#101113] text-white py-16 sm:py-24">
      <div className="max-w-[1240px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div className="max-w-2xl">
            <p className="text-sm font-semibold text-[#E5B323] tracking-wide">
              Görsel Galeri
            </p>
            <h2 className="mt-2 font-display font-extrabold text-3xl sm:text-4xl tracking-tight text-white [text-wrap:balance]">
              Ustalığımızı Yakından Tanıyın.
            </h2>
          </div>
          <p className="text-sm sm:text-base text-[#A7A9AC] max-w-md">
            Altınova&apos;daki servis alanımızdan, çalışma anlarımızdan ve atölye ortamımızdan
            gerçek kareler. Büyütmek için fotoğraflara tıklayın.
          </p>
        </div>

        {/* Orientation-aware bento grid: 2 landscape on row 1, 4 portrait on row 2 */}
        <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-5">
          {GALLERY_ITEMS.map((item, idx) => {
            const isLandscape = item.orientation === 'landscape';
            const spanClass = isLandscape ? 'lg:col-span-6' : 'sm:col-span-1 lg:col-span-3';
            const aspectClass = isLandscape ? 'aspect-[16/10]' : 'aspect-[3/4]';

            return (
              <button
                key={item.id}
                type="button"
                onClick={() => setSelectedIndex(idx)}
                aria-label={`${item.title} fotoğrafını büyüt`}
                className={`${spanClass} group relative ${aspectClass} w-full rounded-md overflow-hidden bg-[#1B1D20] border border-white/10 text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E5B323]`}
              >
                <WorkshopImage
                  src={item.image}
                  alt={item.imageAlt}
                  fallbackTitle={item.title}
                  className={`w-full h-full object-cover ${item.objectPosition || 'object-center'} transition-transform duration-500 group-hover:scale-[1.04]`}
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-t from-[#101113]/85 via-[#101113]/15 to-transparent opacity-80 group-hover:opacity-95 transition-opacity"
                />
                <div className="absolute inset-x-0 bottom-0 p-4 sm:p-5 flex items-end justify-between gap-3">
                  <div>
                    <span className="text-xs font-medium text-[#E5B323]">
                      {item.category}
                    </span>
                    <p className="mt-0.5 font-display text-sm sm:text-base font-bold text-white">
                      {item.title}
                    </p>
                  </div>
                  <span className="w-8 h-8 rounded-md bg-black/50 border border-white/15 text-white flex items-center justify-center shrink-0 opacity-80 group-hover:opacity-100 group-hover:border-[#E5B323]/60 transition-all">
                    <Expand className="w-3.5 h-3.5" />
                  </span>
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* Lightbox Modal */}
      {activeItem && selectedIndex !== null && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={activeItem.title}
          onClick={closeLightbox}
          className="fixed inset-0 z-50 bg-black/92 backdrop-blur-sm flex items-center justify-center p-4 sm:p-8"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative max-w-4xl w-full flex flex-col items-center"
          >
            <div className="w-full flex items-center justify-between gap-4 pb-3 text-white">
              <div>
                <span className="text-xs font-semibold text-[#E5B323]">
                  {activeItem.category} · {selectedIndex + 1} / {GALLERY_ITEMS.length}
                </span>
                <h3 className="font-display font-bold text-base sm:text-lg text-white">
                  {activeItem.title}
                </h3>
              </div>

              <button
                type="button"
                onClick={closeLightbox}
                aria-label="Görseli kapat"
                className="w-11 h-11 inline-flex items-center justify-center rounded-md bg-[#1B1D20] border border-white/15 text-white hover:border-[#E5B323] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E5B323]"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="relative w-full max-h-[75vh] flex items-center justify-center bg-[#1B1D20] border border-white/10 rounded-md overflow-hidden">
              <img
                src={activeItem.image}
                alt={activeItem.imageAlt}
                referrerPolicy="no-referrer"
                className="max-h-[75vh] w-auto max-w-full object-contain"
              />

              <button
                type="button"
                onClick={showPrev}
                aria-label="Önceki fotoğraf"
                className="absolute left-3 top-1/2 -translate-y-1/2 w-11 h-11 inline-flex items-center justify-center rounded-md bg-[#101113]/85 border border-white/20 text-white hover:border-[#E5B323] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E5B323]"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>

              <button
                type="button"
                onClick={showNext}
                aria-label="Sonraki fotoğraf"
                className="absolute right-3 top-1/2 -translate-y-1/2 w-11 h-11 inline-flex items-center justify-center rounded-md bg-[#101113]/85 border border-white/20 text-white hover:border-[#E5B323] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E5B323]"
              >
                <ChevronRight className="w-5 h-5" />
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}

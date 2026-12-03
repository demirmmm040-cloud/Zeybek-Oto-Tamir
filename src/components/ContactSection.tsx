import {useState, useEffect, FormEvent} from 'react';
import {Phone, MapPin, Clock, MessageCircle, Navigation, CheckCircle2} from 'lucide-react';
import {BRAND_INFO, SERVICES, buildWhatsAppUrl} from '../data/zeybekData';

interface ContactSectionProps {
  selectedService: string;
  onClearSelectedService: () => void;
}

export function ContactSection({
  selectedService,
  onClearSelectedService,
}: ContactSectionProps) {
  const [vehicleInfo, setVehicleInfo] = useState('');
  const [serviceChoice, setServiceChoice] = useState(selectedService);
  const [customNote, setCustomNote] = useState('');
  const [errorMessage, setErrorMessage] = useState('');
  const [sentConfirmation, setSentConfirmation] = useState(false);

  useEffect(() => {
    if (selectedService) {
      setServiceChoice(selectedService);
      setSentConfirmation(false);
    }
  }, [selectedService]);

  const composeWhatsAppMessage = () => {
    const parts: string[] = [BRAND_INFO.whatsappDefaultMessage];
    if (serviceChoice) {
      parts.push(`İlgilendiğim hizmet: ${serviceChoice}.`);
    }
    if (vehicleInfo.trim()) {
      parts.push(`Araç bilgisi: ${vehicleInfo.trim()}.`);
    }
    if (customNote.trim()) {
      parts.push(`Notum: ${customNote.trim()}`);
    }
    return parts.join(' ');
  };

  const handleWhatsAppSubmit = (e: FormEvent) => {
    e.preventDefault();
    setErrorMessage('');

    if (vehicleInfo.trim().length > 80) {
      setErrorMessage('Araç bilgisi en fazla 80 karakter olabilir.');
      return;
    }

    const url = buildWhatsAppUrl(composeWhatsAppMessage());
    setSentConfirmation(true);
    const anchor = document.createElement('a');
    anchor.href = url;
    anchor.target = '_blank';
    anchor.rel = 'noopener noreferrer';
    anchor.click();
  };

  return (
    <section id="iletisim" className="bg-[#F5F5F3] text-[#101113] py-16 sm:py-24">
      <div className="max-w-[1240px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="text-sm font-semibold text-[#B3860E] tracking-wide">
            İletişim · Konum &amp; Ulaşım
          </p>
          <h2 className="mt-2 font-display font-extrabold text-3xl sm:text-4xl tracking-tight text-[#101113] [text-wrap:balance]">
            Yolunuz Zeybek Otomotiv&apos;e Düşsün.
          </h2>
          <p className="mt-4 text-base sm:text-lg text-[#4B5563] leading-relaxed">
            Servis randevusu, bakım bilgisi veya aracınızla ilgili danışmak
            istediğiniz konular için bize telefon veya WhatsApp üzerinden kolayca
            ulaşabilirsiniz.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          {/* Left Column: Direct Business Info + WhatsApp Quick Message Composer */}
          <div className="lg:col-span-6 flex flex-col gap-6">
            {/* Business Details Card */}
            <div className="bg-white border border-black/10 rounded-md p-6 sm:p-8 space-y-6">
              <div>
                <h3 className="font-display font-extrabold text-xl text-[#101113]">
                  {BRAND_INFO.brandName}
                </h3>
                <p className="mt-1 text-sm text-[#6B7280]">{BRAND_INFO.legalName}</p>
              </div>

              <div className="space-y-5 pt-4 border-t border-black/8">
                <div className="flex items-start gap-3.5">
                  <Phone className="w-5 h-5 text-[#B3860E] shrink-0 mt-0.5" />
                  <div>
                    <p className="text-xs font-semibold text-[#6B7280]">Telefon</p>
                    <a
                      href={BRAND_INFO.phoneHref}
                      className="mt-0.5 inline-block font-display text-lg font-extrabold text-[#101113] hover:text-[#B3860E] transition-colors tabular-nums"
                    >
                      {BRAND_INFO.phoneDisplay}
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <MapPin className="w-5 h-5 text-[#B3860E] shrink-0 mt-0.5" />
                  <div>
                    <p className="text-xs font-semibold text-[#6B7280]">Adres</p>
                    <p className="mt-0.5 text-[15px] font-medium text-[#101113] leading-snug">
                      {BRAND_INFO.address}
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <Clock className="w-5 h-5 text-[#B3860E] shrink-0 mt-0.5" />
                  <div>
                    <p className="text-xs font-semibold text-[#6B7280]">Çalışma Başlangıç Saati</p>
                    <p className="mt-0.5 text-[15px] font-medium text-[#101113] tabular-nums">
                      Açılış: {BRAND_INFO.openingTime}
                    </p>
                  </div>
                </div>
              </div>

              <div className="pt-4 border-t border-black/8 flex flex-wrap gap-3">
                <a
                  href={BRAND_INFO.phoneHref}
                  className="inline-flex items-center justify-center gap-2 px-5 py-3 text-sm font-bold text-[#101113] bg-[#E5B323] hover:bg-[#d6a51b] rounded-md transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#101113]"
                >
                  <Phone className="w-4 h-4" />
                  <span>Hemen Ara</span>
                </a>
                <a
                  href={BRAND_INFO.mapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 px-5 py-3 text-sm font-semibold text-white bg-[#101113] hover:bg-[#1B1D20] rounded-md transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E5B323]"
                >
                  <Navigation className="w-4 h-4 text-[#E5B323]" />
                  <span>Google Maps Yol Tarifi</span>
                </a>
              </div>
            </div>

            {/* WhatsApp Quick Inquiry Composer */}
            <form
              onSubmit={handleWhatsAppSubmit}
              className="bg-white border border-black/10 rounded-md p-6 sm:p-8 space-y-4"
            >
              <div className="flex items-center justify-between gap-2">
                <div>
                  <h3 className="font-display font-bold text-lg text-[#101113]">
                    WhatsApp ile Hızlı Bilgi Alın
                  </h3>
                  <p className="text-sm text-[#4B5563]">
                    Hazır mesajla veya aracınızın bilgisini ekleyerek doğrudan yazın.
                  </p>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
                <div>
                  <label
                    htmlFor="service-select"
                    className="block text-xs font-semibold text-[#374151] mb-1.5"
                  >
                    Hizmet Konusu (İsteğe Bağlı)
                  </label>
                  <select
                    id="service-select"
                    value={serviceChoice}
                    onChange={(e) => {
                      setServiceChoice(e.target.value);
                      if (!e.target.value) onClearSelectedService();
                      setSentConfirmation(false);
                    }}
                    className="w-full h-11 px-3 text-sm bg-[#F5F5F3] border border-black/15 rounded-md text-[#101113] focus:outline-none focus:border-[#101113]"
                  >
                    <option value="">Genel Bilgi</option>
                    {SERVICES.map((s) => (
                      <option key={s.id} value={s.title}>
                        {s.title}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label
                    htmlFor="vehicle-input"
                    className="block text-xs font-semibold text-[#374151] mb-1.5"
                  >
                    Araç Marka / Model (İsteğe Bağlı)
                  </label>
                  <input
                    id="vehicle-input"
                    type="text"
                    value={vehicleInfo}
                    onChange={(e) => {
                      setVehicleInfo(e.target.value);
                      setSentConfirmation(false);
                    }}
                    placeholder="Örn: Renault Megane 2018"
                    className="w-full h-11 px-3 text-sm bg-[#F5F5F3] border border-black/15 rounded-md text-[#101113] placeholder:text-[#9CA3AF] focus:outline-none focus:border-[#101113]"
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="note-input"
                  className="block text-xs font-semibold text-[#374151] mb-1.5"
                >
                  Kısa Notunuz (İsteğe Bağlı)
                </label>
                <textarea
                  id="note-input"
                  rows={2}
                  value={customNote}
                  onChange={(e) => {
                    setCustomNote(e.target.value);
                    setSentConfirmation(false);
                  }}
                  placeholder="Aracınızla ilgili paylaşmak istediğiniz bir detay varsa yazabilirsiniz."
                  className="w-full p-3 text-sm bg-[#F5F5F3] border border-black/15 rounded-md text-[#101113] placeholder:text-[#9CA3AF] focus:outline-none focus:border-[#101113]"
                />
              </div>

              {errorMessage && (
                <p role="alert" className="text-sm font-medium text-red-700">
                  {errorMessage}
                </p>
              )}

              {sentConfirmation && (
                <div
                  role="status"
                  className="flex items-center gap-2 text-sm font-medium text-[#101113] bg-[#F5F5F3] border border-[#E5B323]/60 rounded-md px-3.5 py-2.5"
                >
                  <CheckCircle2 className="w-4 h-4 text-[#B3860E] shrink-0" />
                  <span>WhatsApp mesaj ekranı hazırlandı ve yeni sekmede açıldı.</span>
                </div>
              )}

              <button
                type="submit"
                className="w-full inline-flex items-center justify-center gap-2.5 px-6 py-3.5 text-sm sm:text-base font-bold text-white bg-[#101113] hover:bg-[#1B1D20] rounded-md transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E5B323]"
              >
                <MessageCircle className="w-4 h-4 text-[#E5B323]" />
                <span>WhatsApp ile Mesaj Gönder</span>
              </button>
            </form>
          </div>

          {/* Right Column: Embedded Map & Direct Location Visual */}
          <div className="lg:col-span-6 flex flex-col">
            <div className="h-full min-h-[420px] bg-white border border-black/10 rounded-md overflow-hidden flex flex-col">
              <div className="px-6 py-4 border-b border-black/8 flex items-center justify-between gap-4">
                <div>
                  <p className="font-display font-bold text-base text-[#101113]">
                    Konum Haritası
                  </p>
                  <p className="text-xs text-[#6B7280]">
                    Altınova, Kebir Sk. No:7, 16250 Osmangazi/Bursa
                  </p>
                </div>
                <a
                  href={BRAND_INFO.mapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-xs font-semibold text-[#B3860E] hover:text-[#101113] transition-colors whitespace-nowrap shrink-0"
                >
                  Haritada Aç →
                </a>
              </div>
              <div className="relative flex-1 min-h-[360px] bg-[#E5E5E0]">
                <iframe
                  title="Zeybek Otomotiv Konum Haritası"
                  src={BRAND_INFO.mapsEmbedUrl}
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  className="w-full h-full min-h-[360px] border-0"
                  allowFullScreen
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

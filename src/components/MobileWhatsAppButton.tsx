import {MessageCircle} from 'lucide-react';
import {buildWhatsAppUrl} from '../data/zeybekData';

export function MobileWhatsAppButton() {
  return (
    <a
      href={buildWhatsAppUrl()}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="WhatsApp üzerinden Zeybek Otomotiv ile iletişime geç"
      className="md:hidden fixed bottom-4 right-4 z-40 inline-flex items-center gap-2 px-4 h-12 rounded-md bg-[#101113] border border-[#E5B323] text-white shadow-lg hover:bg-[#1B1D20] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E5B323]"
    >
      <MessageCircle className="w-5 h-5 text-[#E5B323] shrink-0" />
      <span className="text-sm font-bold whitespace-nowrap">WhatsApp</span>
    </a>
  );
}

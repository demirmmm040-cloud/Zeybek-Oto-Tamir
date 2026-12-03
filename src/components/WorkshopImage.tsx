import {useState} from 'react';
import {Wrench} from 'lucide-react';

interface WorkshopImageProps {
  src: string;
  alt: string;
  className?: string;
  loading?: 'lazy' | 'eager';
  fallbackTitle?: string;
}

export function WorkshopImage({
  src,
  alt,
  className = 'w-full h-full object-cover',
  loading = 'lazy',
  fallbackTitle = 'Zeybek Otomotiv',
}: WorkshopImageProps) {
  const [hasError, setHasError] = useState(false);

  if (hasError) {
    return (
      <div
        role="img"
        aria-label={alt}
        className="w-full h-full flex flex-col items-center justify-center gap-3 bg-gradient-to-br from-[#1B1D20] to-[#101113] text-[#A7A9AC] p-6 text-center"
      >
        <div className="w-12 h-12 rounded-md border border-[#E5B323]/30 bg-[#E5B323]/10 flex items-center justify-center text-[#E5B323]">
          <Wrench className="w-5 h-5" />
        </div>
        <span className="font-display text-sm font-bold tracking-wide text-white">
          {fallbackTitle}
        </span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      loading={loading}
      referrerPolicy="no-referrer"
      onError={() => setHasError(true)}
      className={className}
    />
  );
}

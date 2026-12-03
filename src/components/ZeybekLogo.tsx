interface ZeybekLogoProps {
  variant?: 'dark-bg' | 'light-bg';
  size?: 'sm' | 'md';
}

export function ZeybekLogo({variant = 'dark-bg', size = 'sm'}: ZeybekLogoProps) {
  const isDarkBg = variant === 'dark-bg';
  const heightClass = size === 'sm' ? 'h-9' : 'h-11';

  return (
    <span className={`inline-flex items-center gap-2.5 select-none whitespace-nowrap shrink-0 ${heightClass}`}>
      <svg
        viewBox="0 0 46 36"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className={size === 'sm' ? 'w-9 h-7 shrink-0' : 'w-11 h-9 shrink-0'}
        aria-hidden="true"
      >
        {/* Angular black plaque inspired by the workshop signage */}
        <path
          d="M4 3H34L42 18L34 33H2L8 24H4V3Z"
          fill={isDarkBg ? '#1B1D20' : '#101113'}
          stroke="#E5B323"
          strokeWidth="1.75"
        />
        {/* Dynamic gold Z mark */}
        <path
          d="M11 10H27L16 23H28V26.5H10L21 13.5H11V10Z"
          fill="#E5B323"
        />
        {/* Signature double chevron accent from the workshop logo */}
        <path
          d="M34 8.5L39 18L34 27.5"
          stroke="#E5B323"
          strokeWidth="2.2"
          strokeLinecap="square"
        />
      </svg>
      <span className="flex items-baseline gap-1.5 leading-none whitespace-nowrap">
        <span
          className={`font-display font-extrabold tracking-tight ${
            size === 'sm' ? 'text-lg' : 'text-xl'
          } ${isDarkBg ? 'text-white' : 'text-[#101113]'}`}
        >
          ZEYBEK
        </span>
        <span
          className={`font-display font-bold tracking-[0.14em] text-[#E5B323] ${
            size === 'sm' ? 'text-xs' : 'text-sm'
          }`}
        >
          OTOMOTİV
        </span>
      </span>
    </span>
  );
}

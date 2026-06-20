interface TrackyMarkProps {
  className?: string;
  /** Pixel size of the square mark. */
  size?: number;
}

/**
 * The Tracky logomark — a calm plant sprout, rendered in code. Mirrors the app's
 * plant-growth companion (leaf sprout, never a dragon, never childish).
 */
export function TrackyMark({ className, size = 32 }: TrackyMarkProps) {
  return (
    <svg
      className={className}
      width={size}
      height={size}
      viewBox="0 0 64 64"
      fill="none"
      role="img"
      aria-label="Tracky"
    >
      <defs>
        <linearGradient id="tm-bg" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#0F172A" />
          <stop offset="1" stopColor="#0B2018" />
        </linearGradient>
        <linearGradient id="tm-leaf" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#7CFF5E" />
          <stop offset="1" stopColor="#22C55E" />
        </linearGradient>
      </defs>
      <rect width="64" height="64" rx="15" fill="url(#tm-bg)" />
      <path d="M32 47 V30" stroke="#22C55E" strokeWidth="3.5" strokeLinecap="round" />
      <path
        d="M32 31 C32 22 25 17 17 17 C17 26 24 31 32 31 Z"
        fill="url(#tm-leaf)"
      />
      <path
        d="M32 27 C32 19 38 15 45 15 C45 23 39 27 32 27 Z"
        fill="url(#tm-leaf)"
        opacity="0.85"
      />
    </svg>
  );
}

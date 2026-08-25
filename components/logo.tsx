export function Logo({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 64 64" className={className} aria-hidden="true">
      <defs>
        <linearGradient id="logo-pulse" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="oklch(0.72 0.09 240)" />
          <stop offset="100%" stopColor="oklch(0.78 0.08 300)" />
        </linearGradient>
      </defs>
      <circle cx="32" cy="32" r="19" fill="none" stroke="currentColor" strokeOpacity="0.18" strokeWidth="3" />
      <circle cx="32" cy="32" r="12" fill="url(#logo-pulse)" />
    </svg>
  );
}

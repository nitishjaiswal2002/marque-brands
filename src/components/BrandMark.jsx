export default function BrandMark({ size = 32, rx = 10 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 32 32" fill="none" aria-hidden="true">
      <rect width="32" height="32" rx={rx} fill="var(--on-surface)" />
      <path d="M8 22V10L16 17L24 10V22" stroke="var(--background)" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
      <circle cx="16" cy="22" r="2" fill="var(--primary)" />
    </svg>
  );
}

export function BrandMark({ className = "brand-symbol" }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 64 64" fill="none" aria-hidden="true">
      <rect width="64" height="64" rx="14" fill="#3453df" />
      <path d="M46 16H26L14 28v12l12 10h24V31H32v8h10v3H29l-7-6v-5l7-7h17z" fill="white" />
    </svg>
  );
}

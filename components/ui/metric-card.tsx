export function MetricCard({ value, label }: { value: string; label: string }) {
  return (
    <div className="border-t border-(--color-border) py-5">
      <div className="font-display text-[32px] leading-tight tracking-tight text-(--color-accent)">{value}</div>
      <div className="mt-2 text-sm leading-relaxed text-(--color-muted)">{label}</div>
    </div>
  );
}

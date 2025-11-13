type SummaryCardProps = {
  label: string;
  value: string;
  accent?: "positive" | "negative" | "neutral";
  helperText?: string;
};

const accentClass: Record<NonNullable<SummaryCardProps["accent"]>, string> = {
  positive: "text-emerald-500",
  negative: "text-rose-500",
  neutral: "text-muted"
};

export default function SummaryCard({
  label,
  value,
  accent = "neutral",
  helperText
}: SummaryCardProps) {
  return (
    <article className="flex flex-col rounded-2xl bg-card p-5 shadow-soft transition hover:-translate-y-1 hover:shadow-lg">
      <span className="text-xs font-semibold uppercase tracking-wide text-muted">
        {label}
      </span>
      <span className="mt-3 text-2xl font-semibold">{value}</span>
      {helperText ? (
        <span className={`mt-2 text-sm ${accentClass[accent]}`}>{helperText}</span>
      ) : null}
    </article>
  );
}

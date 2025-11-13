import type { CategorySummary } from "@/types/expense";

type CategoryDistributionProps = {
  data: CategorySummary[];
};

const palette = [
  "bg-violet-500",
  "bg-fuchsia-500",
  "bg-sky-500",
  "bg-amber-500",
  "bg-emerald-500",
  "bg-rose-500",
  "bg-cyan-500",
  "bg-slate-500"
];

export default function CategoryDistribution({
  data
}: CategoryDistributionProps) {
  return (
    <section className="rounded-2xl bg-card p-6 shadow-soft">
      <div className="flex items-center justify-between">
        <h2 className="text-lg font-semibold">Spending by Category</h2>
        <span className="text-xs font-semibold uppercase tracking-wide text-muted">
          Last 30 days
        </span>
      </div>
      <div className="mt-6 space-y-4">
        {data.map((item, index) => (
          <div key={item.category}>
            <div className="flex items-center justify-between text-sm">
              <span className="font-medium">{item.category}</span>
              <span className="text-muted">
                ${item.amount.toFixed(2)} · {item.percentage}%
              </span>
            </div>
            <div className="mt-2 h-2 rounded-full bg-muted/20">
              <div
                className={`h-2 rounded-full transition-all duration-500 ${palette[index % palette.length]}`}
                style={{ width: `${item.percentage}%` }}
              />
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

import type { MonthlyBudget } from "@/types/expense";

type BudgetProgressProps = {
  budget: MonthlyBudget;
};

export default function BudgetProgress({ budget }: BudgetProgressProps) {
  const utilization = Math.min(100, Math.round((budget.spent / budget.budget) * 100));
  const remaining = budget.budget - budget.spent;
  const isOverBudget = remaining < 0;

  return (
    <section className="rounded-2xl bg-card p-6 shadow-soft">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-lg font-semibold">Monthly Budget</h2>
          <p className="text-sm text-muted">{budget.month}</p>
        </div>
        <div className="text-right">
          <p className="text-sm text-muted">Budgeted</p>
          <p className="text-xl font-semibold">${budget.budget.toLocaleString()}</p>
        </div>
      </div>

      <div className="mt-6">
        <div className="flex items-center justify-between text-sm">
          <span>Spent</span>
          <span className="font-medium">${budget.spent.toFixed(2)}</span>
        </div>
        <div className="mt-3 h-3 w-full overflow-hidden rounded-full bg-muted/20">
          <div
            className={`h-full rounded-full ${isOverBudget ? "bg-rose-500" : "bg-accent"}`}
            style={{ width: `${utilization}%` }}
          />
        </div>

        <div className="mt-4 flex items-center justify-between text-sm">
          <span>Remaining</span>
          <span className={isOverBudget ? "text-rose-500 font-medium" : "text-emerald-500 font-medium"}>
            {isOverBudget
              ? `-$${Math.abs(remaining).toFixed(2)}`
              : `$${remaining.toFixed(2)}`}
          </span>
        </div>
      </div>
    </section>
  );
}

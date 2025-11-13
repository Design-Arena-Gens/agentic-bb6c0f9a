import type { Expense } from "@/types/expense";

type ExpensesTableProps = {
  expenses: Expense[];
};

const formatDate = (isoDate: string) =>
  new Intl.DateTimeFormat("en-US", {
    month: "short",
    day: "numeric"
  }).format(new Date(isoDate));

export default function ExpensesTable({ expenses }: ExpensesTableProps) {
  return (
    <section className="rounded-2xl bg-card p-6 shadow-soft">
      <div className="flex items-center justify-between">
        <h2 className="text-lg font-semibold">Recent Transactions</h2>
        <button
          type="button"
          className="text-sm font-medium text-accent transition hover:opacity-80"
        >
          Export CSV
        </button>
      </div>
      <div className="mt-6 overflow-x-auto">
        <table className="min-w-full">
          <thead>
            <tr className="border-b border-muted/20 text-left text-xs uppercase tracking-wide text-muted">
              <th className="pb-3 font-semibold">Date</th>
              <th className="pb-3 font-semibold">Description</th>
              <th className="pb-3 font-semibold">Category</th>
              <th className="pb-3 font-semibold">Payment</th>
              <th className="pb-3 text-right font-semibold">Amount</th>
            </tr>
          </thead>
          <tbody className="text-sm">
            {expenses.map((expense) => (
              <tr
                key={expense.id}
                className="border-b border-muted/10 last:border-none transition hover:bg-muted/10"
              >
                <td className="py-3">{formatDate(expense.date)}</td>
                <td className="py-3 font-medium">{expense.description}</td>
                <td className="py-3">
                  <span className="rounded-full bg-muted/10 px-3 py-1 text-xs font-semibold uppercase tracking-wide text-muted">
                    {expense.category}
                  </span>
                </td>
                <td className="py-3 text-muted">{expense.paymentMethod}</td>
                <td className="py-3 text-right font-semibold">
                  ${expense.amount.toFixed(2)}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}

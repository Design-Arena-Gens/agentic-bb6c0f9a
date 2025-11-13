import DashboardHeader from "@/components/dashboard-header";
import SummaryCard from "@/components/summary-card";
import CategoryDistribution from "@/components/category-distribution";
import BudgetProgress from "@/components/budget-progress";
import ExpensesTable from "@/components/expenses-table";
import { categorySummary, expenses, monthlyBudget } from "@/data/expenses";

const totalTransactions = expenses.length;
const averageSpend = monthlyBudget.spent / totalTransactions;
const topCategory = categorySummary[0];

export default function Home() {
  return (
    <main className="mx-auto flex max-w-6xl flex-col gap-10 px-6 py-10">
      <DashboardHeader />

      <section className="grid gap-6 sm:grid-cols-2 xl:grid-cols-4">
        <SummaryCard
          label="Total spent"
          value={`$${monthlyBudget.spent.toFixed(2)}`}
          helperText={`${totalTransactions} transactions`}
        />
        <SummaryCard
          label="Available budget"
          value={`$${Math.max(monthlyBudget.budget - monthlyBudget.spent, 0).toFixed(2)}`}
          accent={monthlyBudget.spent > monthlyBudget.budget ? "negative" : "positive"}
          helperText={
            monthlyBudget.spent > monthlyBudget.budget
              ? "Over budget this month"
              : `${Math.round(
                  ((monthlyBudget.budget - monthlyBudget.spent) / monthlyBudget.budget) * 100
                )}% remaining`
          }
        />
        <SummaryCard
          label="Average per transaction"
          value={`$${averageSpend.toFixed(2)}`}
          helperText="Spending discipline"
        />
        <SummaryCard
          label="Top category"
          value={topCategory ? topCategory.category : "N/A"}
          helperText={
            topCategory ? `${topCategory.percentage}% of monthly spend` : "No expenses yet"
          }
        />
      </section>

      <section className="grid gap-6 lg:grid-cols-[1.75fr,1fr]">
        <ExpensesTable expenses={expenses} />
        <div className="grid gap-6">
          <BudgetProgress budget={monthlyBudget} />
          <CategoryDistribution data={categorySummary} />
        </div>
      </section>
    </main>
  );
}

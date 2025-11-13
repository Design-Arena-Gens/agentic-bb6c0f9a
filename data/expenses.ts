import type {
  Expense,
  CategorySummary,
  MonthlyBudget
} from "@/types/expense";

export const expenses: Expense[] = [
  {
    id: "txn-001",
    date: "2024-04-03",
    description: "Grocery run at FreshMart",
    category: "Food",
    paymentMethod: "Card",
    amount: 86.4
  },
  {
    id: "txn-002",
    date: "2024-04-05",
    description: "Monthly metro pass",
    category: "Transportation",
    paymentMethod: "Card",
    amount: 72.0
  },
  {
    id: "txn-003",
    date: "2024-04-06",
    description: "Friday dinner with friends",
    category: "Entertainment",
    paymentMethod: "Card",
    amount: 54.9
  },
  {
    id: "txn-004",
    date: "2024-04-08",
    description: "Electricity bill",
    category: "Utilities",
    paymentMethod: "Online",
    amount: 92.14
  },
  {
    id: "txn-005",
    date: "2024-04-10",
    description: "Morning coffee",
    category: "Food",
    paymentMethod: "Cash",
    amount: 4.5
  },
  {
    id: "txn-006",
    date: "2024-04-11",
    description: "Gym membership",
    category: "Health",
    paymentMethod: "Transfer",
    amount: 45.0
  },
  {
    id: "txn-007",
    date: "2024-04-13",
    description: "Streaming subscription",
    category: "Entertainment",
    paymentMethod: "Online",
    amount: 13.99
  },
  {
    id: "txn-008",
    date: "2024-04-14",
    description: "Apartment rent",
    category: "Housing",
    paymentMethod: "Transfer",
    amount: 1150
  },
  {
    id: "txn-009",
    date: "2024-04-16",
    description: "Pharmacy essentials",
    category: "Health",
    paymentMethod: "Card",
    amount: 26.75
  },
  {
    id: "txn-010",
    date: "2024-04-18",
    description: "Ride share to airport",
    category: "Transportation",
    paymentMethod: "Card",
    amount: 34.2
  },
  {
    id: "txn-011",
    date: "2024-04-19",
    description: "Workspace supplies",
    category: "Personal",
    paymentMethod: "Card",
    amount: 28.35
  },
  {
    id: "txn-012",
    date: "2024-04-21",
    description: "Weekend brunch",
    category: "Food",
    paymentMethod: "Card",
    amount: 38.5
  }
];

export const monthlyBudget: MonthlyBudget = {
  month: "April 2024",
  spent: expenses.reduce((total, expense) => total + expense.amount, 0),
  budget: 2000
};

export const categorySummary: CategorySummary[] = (() => {
  const totals = expenses.reduce<Record<string, number>>((acc, expense) => {
    acc[expense.category] = (acc[expense.category] ?? 0) + expense.amount;
    return acc;
  }, {});

  const grandTotal = Object.values(totals).reduce((sum, value) => sum + value, 0);

  return Object.entries(totals)
    .map(([category, amount]) => ({
      category: category as CategorySummary["category"],
      amount,
      percentage: grandTotal === 0 ? 0 : Math.round((amount / grandTotal) * 1000) / 10
    }))
    .sort((a, b) => b.amount - a.amount);
})();

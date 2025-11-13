export type ExpenseCategory =
  | "Housing"
  | "Transportation"
  | "Food"
  | "Utilities"
  | "Personal"
  | "Entertainment"
  | "Health"
  | "Other";

export type Expense = {
  id: string;
  date: string;
  description: string;
  category: ExpenseCategory;
  paymentMethod: "Card" | "Cash" | "Transfer" | "Online";
  amount: number;
};

export type CategorySummary = {
  category: ExpenseCategory;
  amount: number;
  percentage: number;
};

export type MonthlyBudget = {
  month: string;
  spent: number;
  budget: number;
};

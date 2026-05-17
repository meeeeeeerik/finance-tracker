export type TransactionType = 'income' | 'expense';

export type Category =
  | 'salary'
  | 'freelance'
  | 'investment'
  | 'gift'
  | 'other_income'
  | 'food'
  | 'transport'
  | 'housing'
  | 'health'
  | 'entertainment'
  | 'shopping'
  | 'education'
  | 'travel'
  | 'subscriptions'
  | 'other_expense';

export interface Transaction {
  id: string;
  type: TransactionType;
  category: Category;
  amount: number;
  description: string;
  date: string; // ISO string
  note?: string;
}

export interface Budget {
  category: Category;
  limit: number;
  spent: number;
}

export interface MonthSummary {
  month: string; // "Jan", "Feb" ...
  income: number;
  expense: number;
  savings: number;
}

export interface CategoryBreakdown {
  category: Category;
  amount: number;
  percent: number;
  color: string;
}

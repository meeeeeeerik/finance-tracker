import type { Transaction } from '../types';
import { INCOME_CATEGORIES, EXPENSE_CATEGORIES } from './categories';

const rand = (min: number, max: number) => Math.floor(Math.random() * (max - min + 1)) + min;

const incomeDescriptions: Record<string, string[]> = {
  salary: ['Monthly salary', 'Paycheck', 'Base salary'],
  freelance: ['Web project', 'Design contract', 'Consulting fee'],
  investment: ['Dividend payout', 'Stock gains', 'ETF return'],
  gift: ['Birthday gift', 'Holiday bonus', 'Family gift'],
  other_income: ['Cashback reward', 'Referral bonus', 'Side hustle'],
};

const expenseDescriptions: Record<string, string[]> = {
  food: ['Grocery store', 'Restaurant lunch', 'Coffee shop', 'Takeout dinner'],
  transport: ['Gas station', 'Uber ride', 'Monthly pass', 'Parking fee'],
  housing: ['Monthly rent', 'Electricity bill', 'Internet bill', 'Water bill'],
  health: ['Pharmacy', 'Doctor visit', 'Gym membership', 'Vitamins'],
  entertainment: ['Netflix', 'Cinema ticket', 'Concert', 'Gaming'],
  shopping: ['Clothes', 'Electronics', 'Amazon order', 'Home goods'],
  education: ['Online course', 'Books', 'Workshop', 'Language class'],
  travel: ['Flight ticket', 'Hotel stay', 'Airbnb', 'Car rental'],
  subscriptions: ['Spotify', 'Adobe CC', 'iCloud', 'VPN service'],
  other_expense: ['Miscellaneous', 'Bank fee', 'Insurance'],
};

export const generateSeedTransactions = (): Transaction[] => {
  const txs: Transaction[] = [];
  const now = new Date();

  // 6 months of data
  for (let m = 5; m >= 0; m--) {
    const year = now.getFullYear();
    const month = now.getMonth() - m;
    const daysInMonth = new Date(year, month + 1, 0).getDate();

    // 2 income transactions per month
    for (let i = 0; i < 2; i++) {
      const cat = INCOME_CATEGORIES[rand(0, INCOME_CATEGORIES.length - 1)];
      const descs = incomeDescriptions[cat] || ['Income'];
      const day = rand(1, daysInMonth);
      const date = new Date(year, month, day);
      txs.push({
        id: `inc-${m}-${i}`,
        type: 'income',
        category: cat,
        amount: cat === 'salary' ? rand(3000, 6000) : rand(100, 1500),
        description: descs[rand(0, descs.length - 1)],
        date: date.toISOString(),
      });
    }

    // 12–18 expense transactions per month
    const expCount = rand(12, 18);
    for (let i = 0; i < expCount; i++) {
      const cat = EXPENSE_CATEGORIES[rand(0, EXPENSE_CATEGORIES.length - 1)];
      const descs = expenseDescriptions[cat] || ['Expense'];
      const day = rand(1, daysInMonth);
      const date = new Date(year, month, day);
      txs.push({
        id: `exp-${m}-${i}`,
        type: 'expense',
        category: cat,
        amount: rand(10, 400),
        description: descs[rand(0, descs.length - 1)],
        date: date.toISOString(),
      });
    }
  }

  return txs.sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());
};

export const DEFAULT_BUDGETS = [
  { category: 'food' as const, limit: 600, spent: 0 },
  { category: 'transport' as const, limit: 200, spent: 0 },
  { category: 'housing' as const, limit: 1500, spent: 0 },
  { category: 'health' as const, limit: 150, spent: 0 },
  { category: 'entertainment' as const, limit: 100, spent: 0 },
  { category: 'shopping' as const, limit: 300, spent: 0 },
  { category: 'subscriptions' as const, limit: 50, spent: 0 },
];

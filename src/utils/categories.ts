import type { Category } from '../types';

export interface CategoryMeta {
  label: string;
  color: string;
  icon: string;
  type: 'income' | 'expense';
}

export const CATEGORY_META: Record<Category, CategoryMeta> = {
  // Income
  salary: { label: 'Salary', color: '#43D9A2', icon: 'WorkOutline', type: 'income' },
  freelance: { label: 'Freelance', color: '#6C63FF', icon: 'LaptopMac', type: 'income' },
  investment: { label: 'Investment', color: '#FFB547', icon: 'TrendingUp', type: 'income' },
  gift: { label: 'Gift', color: '#FF6584', icon: 'CardGiftcard', type: 'income' },
  other_income: { label: 'Other Income', color: '#69C9D0', icon: 'AttachMoney', type: 'income' },
  // Expense
  food: { label: 'Food & Dining', color: '#FF6B6B', icon: 'Restaurant', type: 'expense' },
  transport: { label: 'Transport', color: '#4ECDC4', icon: 'DirectionsCar', type: 'expense' },
  housing: { label: 'Housing', color: '#45B7D1', icon: 'Home', type: 'expense' },
  health: { label: 'Health', color: '#96CEB4', icon: 'LocalHospital', type: 'expense' },
  entertainment: { label: 'Entertainment', color: '#FFEAA7', icon: 'Movie', type: 'expense' },
  shopping: { label: 'Shopping', color: '#DDA0DD', icon: 'ShoppingBag', type: 'expense' },
  education: { label: 'Education', color: '#98D8C8', icon: 'School', type: 'expense' },
  travel: { label: 'Travel', color: '#F7DC6F', icon: 'Flight', type: 'expense' },
  subscriptions: {
    label: 'Subscriptions',
    color: '#BB8FCE',
    icon: 'Subscriptions',
    type: 'expense',
  },
  other_expense: { label: 'Other', color: '#BDC3C7', icon: 'MoreHoriz', type: 'expense' },
};

export const INCOME_CATEGORIES = Object.entries(CATEGORY_META)
  .filter(([, v]) => v.type === 'income')
  .map(([k]) => k as Category);

export const EXPENSE_CATEGORIES = Object.entries(CATEGORY_META)
  .filter(([, v]) => v.type === 'expense')
  .map(([k]) => k as Category);

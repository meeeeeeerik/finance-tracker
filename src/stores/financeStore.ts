import { makeAutoObservable } from 'mobx';
import type {
  Transaction,
  Budget,
  Category,
  TransactionType,
  MonthSummary,
  CategoryBreakdown,
} from '../types';
import { generateSeedTransactions, DEFAULT_BUDGETS } from '../utils/seedData';
import { CATEGORY_META } from '../utils/categories';

const LS_TXS = 'ft_transactions';
const LS_BUDGETS = 'ft_budgets';

class FinanceStore {
  transactions: Transaction[] = [];
  budgets: Budget[] = [];
  filterType: TransactionType | 'all' = 'all';
  filterCategory: Category | 'all' = 'all';
  filterMonth: string = ''; // "YYYY-MM" or empty = all
  searchQuery = '';

  constructor() {
    makeAutoObservable(this);
    this.load();
  }

  // ─── CRUD ──────────────────────────────────────────────
  addTransaction = (tx: Omit<Transaction, 'id'>) => {
    this.transactions.unshift({ ...tx, id: `tx-${Date.now()}` });
    this.save();
  };

  deleteTransaction = (id: string) => {
    this.transactions = this.transactions.filter((t) => t.id !== id);
    this.save();
  };

  editTransaction = (id: string, updates: Partial<Transaction>) => {
    const idx = this.transactions.findIndex((t) => t.id === id);
    if (idx >= 0) {
      this.transactions[idx] = { ...this.transactions[idx], ...updates };
      this.save();
    }
  };

  // ─── BUDGETS ───────────────────────────────────────────
  updateBudgetLimit = (category: Category, limit: number) => {
    const b = this.budgets.find((b) => b.category === category);
    if (b) {
      b.limit = limit;
      this.saveBudgets();
    }
  };

  // ─── FILTERS ───────────────────────────────────────────
  setFilterType = (v: TransactionType | 'all') => {
    this.filterType = v;
  };
  setFilterCategory = (v: Category | 'all') => {
    this.filterCategory = v;
  };
  setFilterMonth = (v: string) => {
    this.filterMonth = v;
  };
  setSearchQuery = (v: string) => {
    this.searchQuery = v;
  };
  clearFilters = () => {
    this.filterType = 'all';
    this.filterCategory = 'all';
    this.filterMonth = '';
    this.searchQuery = '';
  };

  // ─── COMPUTED ──────────────────────────────────────────
  get filteredTransactions(): Transaction[] {
    return this.transactions.filter((t) => {
      if (this.filterType !== 'all' && t.type !== this.filterType) return false;
      if (this.filterCategory !== 'all' && t.category !== this.filterCategory) return false;
      if (this.filterMonth) {
        const txMonth = t.date.slice(0, 7);
        if (txMonth !== this.filterMonth) return false;
      }
      if (this.searchQuery) {
        const q = this.searchQuery.toLowerCase();
        if (!t.description.toLowerCase().includes(q)) return false;
      }
      return true;
    });
  }

  get totalIncome(): number {
    return this.transactions
      .filter((t) => t.type === 'income')
      .reduce((sum, t) => sum + t.amount, 0);
  }

  get totalExpense(): number {
    return this.transactions
      .filter((t) => t.type === 'expense')
      .reduce((sum, t) => sum + t.amount, 0);
  }

  get balance(): number {
    return this.totalIncome - this.totalExpense;
  }

  get currentMonthIncome(): number {
    const m = new Date().toISOString().slice(0, 7);
    return this.transactions
      .filter((t) => t.type === 'income' && t.date.startsWith(m))
      .reduce((sum, t) => sum + t.amount, 0);
  }

  get currentMonthExpense(): number {
    const m = new Date().toISOString().slice(0, 7);
    return this.transactions
      .filter((t) => t.type === 'expense' && t.date.startsWith(m))
      .reduce((sum, t) => sum + t.amount, 0);
  }

  get monthlySummary(): MonthSummary[] {
    const map: Record<string, { income: number; expense: number }> = {};
    this.transactions.forEach((t) => {
      const key = t.date.slice(0, 7);
      if (!map[key]) map[key] = { income: 0, expense: 0 };
      if (t.type === 'income') map[key].income += t.amount;
      else map[key].expense += t.amount;
    });
    return Object.entries(map)
      .sort(([a], [b]) => a.localeCompare(b))
      .map(([key, v]) => ({
        month: new Date(key + '-01').toLocaleDateString('en-US', {
          month: 'short',
          year: '2-digit',
        }),
        income: v.income,
        expense: v.expense,
        savings: v.income - v.expense,
      }));
  }

  get expenseByCategory(): CategoryBreakdown[] {
    const m = new Date().toISOString().slice(0, 7);
    const map: Record<string, number> = {};
    this.transactions
      .filter((t) => t.type === 'expense' && t.date.startsWith(m))
      .forEach((t) => {
        map[t.category] = (map[t.category] || 0) + t.amount;
      });
    const total = Object.values(map).reduce((s, v) => s + v, 0) || 1;
    return Object.entries(map)
      .sort(([, a], [, b]) => b - a)
      .map(([cat, amount]) => ({
        category: cat as Category,
        amount,
        percent: Math.round((amount / total) * 100),
        color: CATEGORY_META[cat as Category]?.color ?? '#ccc',
      }));
  }

  get budgetsWithSpent(): Budget[] {
    const m = new Date().toISOString().slice(0, 7);
    return this.budgets.map((b) => ({
      ...b,
      spent: this.transactions
        .filter((t) => t.type === 'expense' && t.category === b.category && t.date.startsWith(m))
        .reduce((s, t) => s + t.amount, 0),
    }));
  }

  get savingsRate(): number {
    if (!this.currentMonthIncome) return 0;
    return Math.max(
      0,
      Math.round(
        ((this.currentMonthIncome - this.currentMonthExpense) / this.currentMonthIncome) * 100
      )
    );
  }

  // ─── PERSISTENCE ───────────────────────────────────────
  private save = () => {
    localStorage.setItem(LS_TXS, JSON.stringify(this.transactions));
  };
  private saveBudgets = () => {
    localStorage.setItem(LS_BUDGETS, JSON.stringify(this.budgets));
  };

  private load = () => {
    const txRaw = localStorage.getItem(LS_TXS);
    const bRaw = localStorage.getItem(LS_BUDGETS);
    this.transactions = txRaw ? JSON.parse(txRaw) : generateSeedTransactions();
    this.budgets = bRaw ? JSON.parse(bRaw) : DEFAULT_BUDGETS;
    if (!txRaw) this.save();
    if (!bRaw) this.saveBudgets();
  };
}

export const financeStore = new FinanceStore();

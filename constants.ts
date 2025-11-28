import { Account, Transaction, FinancialGoal } from './types';

export const MOCK_ACCOUNTS: Account[] = [
  {
    id: 'acc_1',
    type: 'Checking',
    last4: '4582',
    balance: 12450.32,
    label: 'Primary Checking'
  },
  {
    id: 'acc_2',
    type: 'Savings',
    last4: '9921',
    balance: 45000.00,
    label: 'High Yield Savings'
  }
];

export const MOCK_GOALS: FinancialGoal[] = [
  {
    id: 'g1',
    name: 'Emergency Fund',
    targetAmount: 15000,
    currentAmount: 12450,
    deadline: '2023-12-31',
    category: 'savings'
  },
  {
    id: 'g2',
    name: 'Hawaii Vacation',
    targetAmount: 5000,
    currentAmount: 1200,
    deadline: '2024-06-15',
    category: 'travel'
  },
  {
    id: 'g3',
    name: 'New MacBook Pro',
    targetAmount: 2500,
    currentAmount: 800,
    deadline: '2023-11-25',
    category: 'gadgets'
  }
];

// Generate some realistic looking transactions
export const MOCK_TRANSACTIONS: Transaction[] = [
  { id: 't1', date: '2023-10-27', merchant: 'Whole Foods Market', amount: 142.50, category: 'Groceries', type: 'debit', status: 'completed' },
  { id: 't2', date: '2023-10-26', merchant: 'Netflix', amount: 15.99, category: 'Entertainment', type: 'debit', status: 'completed' },
  { id: 't3', date: '2023-10-26', merchant: 'Shell Station', amount: 45.00, category: 'Transport', type: 'debit', status: 'completed' },
  { id: 't4', date: '2023-10-25', merchant: 'Tech Corp Salary', amount: 4200.00, category: 'Income', type: 'credit', status: 'completed' },
  { id: 't5', date: '2023-10-24', merchant: 'Starbucks', amount: 6.50, category: 'Dining', type: 'debit', status: 'completed' },
  { id: 't6', date: '2023-10-23', merchant: 'Uber', amount: 24.00, category: 'Transport', type: 'debit', status: 'completed' },
  { id: 't7', date: '2023-10-22', merchant: 'Amazon WS', amount: 89.99, category: 'Shopping', type: 'debit', status: 'completed' },
  { id: 't8', date: '2023-10-21', merchant: 'Trader Joes', amount: 65.20, category: 'Groceries', type: 'debit', status: 'completed' },
  { id: 't9', date: '2023-10-20', merchant: 'Electric Company', amount: 120.00, category: 'Utilities', type: 'debit', status: 'completed' },
  { id: 't10', date: '2023-10-19', merchant: 'Spotify', amount: 9.99, category: 'Entertainment', type: 'debit', status: 'completed' },
  { id: 't11', date: '2023-10-18', merchant: 'Local Coffee Shop', amount: 12.00, category: 'Dining', type: 'debit', status: 'completed' },
  { id: 't12', date: '2023-10-15', merchant: 'Apple Store', amount: 1299.00, category: 'Shopping', type: 'debit', status: 'completed' },
  { id: 't13', date: '2023-10-14', merchant: 'Freelance Payment', amount: 850.00, category: 'Income', type: 'credit', status: 'completed' },
  { id: 't14', date: '2023-10-12', merchant: 'Gym Membership', amount: 50.00, category: 'Health', type: 'debit', status: 'completed' },
  { id: 't15', date: '2023-10-10', merchant: 'CVS Pharmacy', amount: 32.40, category: 'Health', type: 'debit', status: 'completed' },
];

export const NAV_ITEMS = [
  { id: 'dashboard', label: 'Dashboard', icon: 'LayoutDashboard' },
  { id: 'transactions', label: 'Transactions', icon: 'List' },
  { id: 'advisor', label: 'Gemini Advisor', icon: 'Sparkles' },
];
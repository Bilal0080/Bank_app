export interface Transaction {
  id: string;
  date: string;
  merchant: string;
  amount: number;
  category: string;
  type: 'debit' | 'credit';
  status: 'completed' | 'pending';
}

export interface Account {
  id: string;
  type: string;
  last4: string;
  balance: number;
  label: string;
}

export interface FinancialGoal {
  id: string;
  name: string;
  targetAmount: number;
  currentAmount: number;
  deadline: string;
  category?: string;
}

export interface ChatMessage {
  role: 'user' | 'model';
  text: string;
  isThinking?: boolean;
}

export enum AppView {
  DASHBOARD = 'DASHBOARD',
  TRANSACTIONS = 'TRANSACTIONS',
  ADVISOR = 'ADVISOR',
  GOALS = 'GOALS',
  SETTINGS = 'SETTINGS'
}
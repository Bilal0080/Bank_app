import React from 'react';
import { Account, Transaction } from '../types';
import SpendingChart from './SpendingChart';
import TransactionList from './TransactionList';
import SpendingInsights from './SpendingInsights';
import { TrendingUp, TrendingDown, CreditCard, DollarSign } from 'lucide-react';

interface DashboardProps {
  accounts: Account[];
  transactions: Transaction[];
  isDarkMode: boolean;
}

const Dashboard: React.FC<DashboardProps> = ({ accounts, transactions, isDarkMode }) => {
  const totalBalance = accounts.reduce((acc, curr) => acc + curr.balance, 0);
  const incomeThisMonth = transactions.filter(t => t.type === 'credit').reduce((sum, t) => sum + t.amount, 0);
  const expensesThisMonth = transactions.filter(t => t.type === 'debit').reduce((sum, t) => sum + t.amount, 0);

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {/* Total Balance Card */}
        <div className="bg-gradient-to-br from-blue-600 to-blue-700 rounded-2xl p-6 text-white shadow-lg shadow-blue-500/20">
          <div className="flex justify-between items-start mb-4">
            <div>
              <p className="text-blue-100 text-sm font-medium mb-1">Total Balance</p>
              <h2 className="text-3xl font-bold tracking-tight">${totalBalance.toLocaleString()}</h2>
            </div>
            <div className="p-3 bg-white/10 rounded-xl backdrop-blur-sm">
              <DollarSign className="w-6 h-6 text-white" />
            </div>
          </div>
          <div className="flex items-center text-sm text-blue-100 bg-white/10 w-fit px-3 py-1 rounded-full">
            <TrendingUp className="w-4 h-4 mr-1" />
            <span>+2.4% from last month</span>
          </div>
        </div>

        {/* Income Card */}
        <div className="bg-white dark:bg-slate-800 rounded-2xl p-6 border border-slate-100 dark:border-slate-700 shadow-sm transition-colors">
           <div className="flex justify-between items-start mb-4">
            <div>
              <p className="text-slate-500 dark:text-slate-400 text-sm font-medium mb-1">Monthly Income</p>
              <h2 className="text-2xl font-bold text-slate-900 dark:text-white">${incomeThisMonth.toLocaleString()}</h2>
            </div>
            <div className="p-3 bg-green-50 dark:bg-green-900/20 rounded-xl">
              <TrendingUp className="w-6 h-6 text-green-500 dark:text-green-400" />
            </div>
          </div>
        </div>

        {/* Expenses Card */}
        <div className="bg-white dark:bg-slate-800 rounded-2xl p-6 border border-slate-100 dark:border-slate-700 shadow-sm transition-colors">
           <div className="flex justify-between items-start mb-4">
            <div>
              <p className="text-slate-500 dark:text-slate-400 text-sm font-medium mb-1">Monthly Expenses</p>
              <h2 className="text-2xl font-bold text-slate-900 dark:text-white">${expensesThisMonth.toLocaleString()}</h2>
            </div>
            <div className="p-3 bg-red-50 dark:bg-red-900/20 rounded-xl">
              <TrendingDown className="w-6 h-6 text-red-500 dark:text-red-400" />
            </div>
          </div>
        </div>
      </div>

      {/* AI Insights Section */}
      <SpendingInsights transactions={transactions} />

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Spending Analysis */}
        <div className="lg:col-span-1 bg-white dark:bg-slate-800 rounded-2xl p-6 border border-slate-100 dark:border-slate-700 shadow-sm transition-colors">
          <h3 className="font-bold text-slate-900 dark:text-white mb-4">Spending by Category</h3>
          <SpendingChart transactions={transactions} isDarkMode={isDarkMode} />
        </div>

        {/* Recent Transactions */}
        <div className="lg:col-span-2 bg-white dark:bg-slate-800 rounded-2xl p-6 border border-slate-100 dark:border-slate-700 shadow-sm transition-colors">
          <div className="flex justify-between items-center mb-6">
            <h3 className="font-bold text-slate-900 dark:text-white">Recent Transactions</h3>
            <button className="text-sm text-blue-600 dark:text-blue-400 font-medium hover:text-blue-700 dark:hover:text-blue-300">View All</button>
          </div>
          <TransactionList transactions={transactions} limit={5} />
        </div>
      </div>

       {/* Accounts List (Horizontal) */}
       <div className="bg-white dark:bg-slate-800 rounded-2xl p-6 border border-slate-100 dark:border-slate-700 shadow-sm transition-colors">
          <h3 className="font-bold text-slate-900 dark:text-white mb-4">My Accounts</h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {accounts.map(acc => (
                <div key={acc.id} className="p-4 border border-slate-200 dark:border-slate-600 rounded-xl hover:border-blue-300 dark:hover:border-blue-500 transition-colors flex justify-between items-center group cursor-pointer bg-slate-50 dark:bg-slate-800/50">
                    <div className="flex items-center space-x-3">
                         <div className="p-3 bg-white dark:bg-slate-700 rounded-full group-hover:bg-blue-50 dark:group-hover:bg-blue-900/20 transition-colors border border-slate-100 dark:border-slate-600">
                            <CreditCard className="w-6 h-6 text-slate-600 dark:text-slate-300 group-hover:text-blue-600 dark:group-hover:text-blue-400" />
                        </div>
                        <div>
                            <p className="font-semibold text-slate-900 dark:text-white">{acc.label}</p>
                            <p className="text-sm text-slate-500 dark:text-slate-400">•••• {acc.last4}</p>
                        </div>
                    </div>
                    <div className="text-right">
                        <p className="font-bold text-slate-900 dark:text-white">${acc.balance.toLocaleString()}</p>
                        <p className="text-xs text-slate-400 uppercase">{acc.type}</p>
                    </div>
                </div>
            ))}
          </div>
       </div>
    </div>
  );
};

export default Dashboard;
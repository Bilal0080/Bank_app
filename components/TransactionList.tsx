import React from 'react';
import { Transaction } from '../types';
import { ArrowDownLeft, ArrowUpRight, Coffee, ShoppingBag, Truck, Zap, Smartphone, Briefcase, Activity } from 'lucide-react';

interface TransactionListProps {
  transactions: Transaction[];
  limit?: number;
}

const getCategoryIcon = (category: string) => {
  switch (category.toLowerCase()) {
    case 'groceries':
    case 'dining':
      return <Coffee className="w-5 h-5 text-orange-500" />;
    case 'shopping':
      return <ShoppingBag className="w-5 h-5 text-blue-500" />;
    case 'transport':
      return <Truck className="w-5 h-5 text-indigo-500" />;
    case 'utilities':
      return <Zap className="w-5 h-5 text-yellow-500" />;
    case 'entertainment':
      return <Smartphone className="w-5 h-5 text-purple-500" />;
    case 'income':
      return <Briefcase className="w-5 h-5 text-green-500" />;
    case 'health':
      return <Activity className="w-5 h-5 text-red-500" />;
    default:
      return <ShoppingBag className="w-5 h-5 text-slate-500" />;
  }
};

const TransactionList: React.FC<TransactionListProps> = ({ transactions, limit }) => {
  const displayData = limit ? transactions.slice(0, limit) : transactions;

  return (
    <div className="space-y-4">
      {displayData.map((t) => (
        <div key={t.id} className="flex items-center justify-between p-4 bg-white dark:bg-slate-800 border border-slate-100 dark:border-slate-700 rounded-xl hover:shadow-md transition-all">
          <div className="flex items-center space-x-4">
            <div className={`p-3 rounded-full bg-slate-50 dark:bg-slate-700`}>
              {getCategoryIcon(t.category)}
            </div>
            <div>
              <p className="font-semibold text-slate-900 dark:text-white">{t.merchant}</p>
              <p className="text-sm text-slate-500 dark:text-slate-400">{t.date} • {t.category}</p>
            </div>
          </div>
          <div className="text-right">
            <div className={`font-bold flex items-center justify-end ${t.type === 'credit' ? 'text-green-600 dark:text-green-400' : 'text-slate-900 dark:text-white'}`}>
              {t.type === 'credit' ? <ArrowDownLeft className="w-4 h-4 mr-1" /> : <ArrowUpRight className="w-4 h-4 mr-1 text-slate-400" />}
              {t.type === 'credit' ? '+' : '-'}${t.amount.toFixed(2)}
            </div>
            <p className="text-xs text-slate-400 capitalize">{t.status}</p>
          </div>
        </div>
      ))}
      {displayData.length === 0 && (
        <div className="text-center py-8 text-slate-400">No transactions found.</div>
      )}
    </div>
  );
};

export default TransactionList;
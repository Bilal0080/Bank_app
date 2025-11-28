import React, { useState, useMemo } from 'react';
import { Transaction } from '../types';
import TransactionList from './TransactionList';
import { Filter, X, Calendar, Tag, CreditCard, ArrowUp, ArrowDown, ArrowUpDown } from 'lucide-react';

interface TransactionsPageProps {
  transactions: Transaction[];
}

const TransactionsPage: React.FC<TransactionsPageProps> = ({ transactions }) => {
  const [category, setCategory] = useState('All');
  const [type, setType] = useState('All');
  const [startDate, setStartDate] = useState('');
  const [endDate, setEndDate] = useState('');
  
  // Sorting state
  const [sortField, setSortField] = useState<'date' | 'amount' | 'merchant'>('date');
  const [sortDirection, setSortDirection] = useState<'asc' | 'desc'>('desc');

  const categories = useMemo(() => {
    const cats = new Set(transactions.map(t => t.category));
    return ['All', ...Array.from(cats).sort()];
  }, [transactions]);

  const filteredAndSortedTransactions = useMemo(() => {
    // 1. Filter
    const filtered = transactions.filter(t => {
      const matchCategory = category === 'All' || t.category === category;
      const matchType = type === 'All' || t.type === type.toLowerCase();
      
      let matchDate = true;
      if (startDate) matchDate = matchDate && t.date >= startDate;
      if (endDate) matchDate = matchDate && t.date <= endDate;

      return matchCategory && matchType && matchDate;
    });

    // 2. Sort
    return filtered.sort((a, b) => {
      let comparison = 0;
      switch (sortField) {
        case 'date':
          comparison = new Date(a.date).getTime() - new Date(b.date).getTime();
          break;
        case 'amount':
          comparison = a.amount - b.amount;
          break;
        case 'merchant':
          comparison = a.merchant.localeCompare(b.merchant);
          break;
      }
      return sortDirection === 'asc' ? comparison : -comparison;
    });
  }, [transactions, category, type, startDate, endDate, sortField, sortDirection]);

  const clearFilters = () => {
    setCategory('All');
    setType('All');
    setStartDate('');
    setEndDate('');
    setSortField('date');
    setSortDirection('desc');
  };

  const hasActiveFilters = category !== 'All' || type !== 'All' || startDate !== '' || endDate !== '' || sortField !== 'date' || sortDirection !== 'desc';

  return (
    <div className="bg-white dark:bg-slate-800 rounded-2xl p-6 border border-slate-100 dark:border-slate-700 shadow-sm min-h-[600px] transition-colors">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-6 gap-4">
        <div>
           <h2 className="text-2xl font-bold text-slate-900 dark:text-white">All Transactions</h2>
           <p className="text-slate-500 dark:text-slate-400 text-sm mt-1">
             Showing {filteredAndSortedTransactions.length} {filteredAndSortedTransactions.length === 1 ? 'transaction' : 'transactions'}
           </p>
        </div>
        
        {hasActiveFilters && (
            <button 
                onClick={clearFilters}
                className="text-sm text-red-500 hover:text-red-700 flex items-center gap-1 font-medium transition-colors px-3 py-1.5 bg-red-50 dark:bg-red-900/20 rounded-lg"
            >
                <X className="w-4 h-4" /> Reset Filters & Sort
            </button>
        )}
      </div>

      {/* Filters Bar */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-6 bg-slate-50 dark:bg-slate-700/50 p-5 rounded-2xl border border-slate-100 dark:border-slate-700">
         {/* Category Filter */}
         <div className="space-y-1.5">
            <label className="flex items-center text-xs font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wider">
                <Tag className="w-3 h-3 mr-1.5" /> Category
            </label>
            <div className="relative">
                <select 
                    value={category} 
                    onChange={(e) => setCategory(e.target.value)}
                    className="w-full p-2.5 pl-3 pr-8 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-600 rounded-xl text-sm text-slate-700 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 appearance-none shadow-sm transition-all cursor-pointer"
                >
                    {categories.map(c => <option key={c} value={c}>{c}</option>)}
                </select>
                <div className="absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none text-slate-400">
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7"></path></svg>
                </div>
            </div>
         </div>

         {/* Type Filter */}
         <div className="space-y-1.5">
            <label className="flex items-center text-xs font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wider">
                <CreditCard className="w-3 h-3 mr-1.5" /> Type
            </label>
             <div className="relative">
                <select 
                    value={type} 
                    onChange={(e) => setType(e.target.value)}
                    className="w-full p-2.5 pl-3 pr-8 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-600 rounded-xl text-sm text-slate-700 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 appearance-none shadow-sm transition-all cursor-pointer"
                >
                    <option value="All">All Transactions</option>
                    <option value="debit">Expenses (Debit)</option>
                    <option value="credit">Income (Credit)</option>
                </select>
                <div className="absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none text-slate-400">
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7"></path></svg>
                </div>
            </div>
         </div>

         {/* Start Date */}
         <div className="space-y-1.5">
            <label className="flex items-center text-xs font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wider">
                <Calendar className="w-3 h-3 mr-1.5" /> From Date
            </label>
            <input 
                type="date" 
                value={startDate}
                onChange={(e) => setStartDate(e.target.value)}
                className="w-full p-2.5 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-600 rounded-xl text-sm text-slate-700 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 shadow-sm transition-all"
            />
         </div>

         {/* End Date */}
         <div className="space-y-1.5">
            <label className="flex items-center text-xs font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wider">
                <Calendar className="w-3 h-3 mr-1.5" /> To Date
            </label>
            <input 
                type="date" 
                value={endDate}
                onChange={(e) => setEndDate(e.target.value)}
                className="w-full p-2.5 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-600 rounded-xl text-sm text-slate-700 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 shadow-sm transition-all"
            />
         </div>
      </div>

      {/* Sorting Toolbar */}
      <div className="flex justify-end mb-4">
        <div className="inline-flex items-center bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl px-4 py-2 shadow-sm space-x-3">
             <div className="flex items-center space-x-2">
                <ArrowUpDown className="w-4 h-4 text-slate-400" />
                <span className="text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider">Sort By</span>
             </div>
             
             <select 
                value={sortField}
                onChange={(e) => setSortField(e.target.value as 'date' | 'amount' | 'merchant')}
                className="bg-transparent text-sm font-medium text-slate-700 dark:text-white focus:outline-none cursor-pointer border-none p-0 pr-2"
             >
                 <option value="date" className="text-slate-900 bg-white">Date</option>
                 <option value="amount" className="text-slate-900 bg-white">Amount</option>
                 <option value="merchant" className="text-slate-900 bg-white">Merchant</option>
             </select>

             <div className="w-px h-5 bg-slate-200 dark:bg-slate-600"></div>

             <button 
                onClick={() => setSortDirection(prev => prev === 'asc' ? 'desc' : 'asc')}
                className="flex items-center space-x-1.5 text-sm font-medium text-slate-600 dark:text-slate-300 hover:text-blue-600 dark:hover:text-blue-400 transition-colors focus:outline-none"
             >
                 <span>{sortDirection === 'asc' ? 'Ascending' : 'Descending'}</span>
                 {sortDirection === 'asc' ? <ArrowUp className="w-4 h-4" /> : <ArrowDown className="w-4 h-4" />}
             </button>
        </div>
      </div>

      <TransactionList transactions={filteredAndSortedTransactions} />
    </div>
  );
};

export default TransactionsPage;
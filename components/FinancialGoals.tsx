import React, { useState } from 'react';
import { FinancialGoal } from '../types';
import { Target, Plus, Calendar, DollarSign, TrendingUp, X } from 'lucide-react';

interface FinancialGoalsProps {
  goals: FinancialGoal[];
  onAddGoal: (goal: FinancialGoal) => void;
}

const FinancialGoals: React.FC<FinancialGoalsProps> = ({ goals, onAddGoal }) => {
  const [showAddForm, setShowAddForm] = useState(false);
  const [newGoal, setNewGoal] = useState<Partial<FinancialGoal>>({
    name: '',
    targetAmount: 0,
    currentAmount: 0,
    deadline: ''
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (newGoal.name && newGoal.targetAmount) {
      const goal: FinancialGoal = {
        id: `g_${Date.now()}`,
        name: newGoal.name,
        targetAmount: Number(newGoal.targetAmount),
        currentAmount: Number(newGoal.currentAmount || 0),
        deadline: newGoal.deadline || new Date().toISOString().split('T')[0],
        category: 'general'
      };
      onAddGoal(goal);
      setShowAddForm(false);
      setNewGoal({ name: '', targetAmount: 0, currentAmount: 0, deadline: '' });
    }
  };

  const getProgressColor = (current: number, target: number) => {
    const percentage = (current / target) * 100;
    if (percentage >= 100) return 'bg-green-500';
    if (percentage >= 50) return 'bg-blue-500';
    return 'bg-amber-500';
  };

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
           <h2 className="text-2xl font-bold text-slate-900 dark:text-white">Financial Goals</h2>
           <p className="text-slate-500 dark:text-slate-400">Track and manage your savings targets</p>
        </div>
        <button 
          onClick={() => setShowAddForm(true)}
          className="flex items-center space-x-2 bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-xl transition-colors shadow-lg shadow-blue-500/20"
        >
          <Plus className="w-5 h-5" />
          <span>Add Goal</span>
        </button>
      </div>

      {showAddForm && (
        <div className="fixed inset-0 bg-slate-900/50 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-white dark:bg-slate-800 rounded-2xl p-6 w-full max-w-md shadow-2xl animate-[fadeIn_0.2s_ease-out] border border-slate-100 dark:border-slate-700">
            <div className="flex justify-between items-center mb-6">
              <h3 className="text-xl font-bold text-slate-900 dark:text-white">New Goal</h3>
              <button onClick={() => setShowAddForm(false)} className="text-slate-400 hover:text-slate-600 dark:hover:text-slate-300">
                <X className="w-6 h-6" />
              </button>
            </div>
            
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">Goal Name</label>
                <input 
                  type="text" 
                  required
                  placeholder="e.g. New Car, Wedding"
                  value={newGoal.name}
                  onChange={e => setNewGoal({...newGoal, name: e.target.value})}
                  className="w-full p-3 bg-slate-50 dark:bg-slate-700 border border-slate-200 dark:border-slate-600 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 dark:text-white"
                />
              </div>
              
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">Target Amount</label>
                  <div className="relative">
                    <span className="absolute left-3 top-3 text-slate-400">$</span>
                    <input 
                      type="number" 
                      required
                      min="1"
                      value={newGoal.targetAmount || ''}
                      onChange={e => setNewGoal({...newGoal, targetAmount: Number(e.target.value)})}
                      className="w-full p-3 pl-8 bg-slate-50 dark:bg-slate-700 border border-slate-200 dark:border-slate-600 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 dark:text-white"
                    />
                  </div>
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">Current Savings</label>
                  <div className="relative">
                    <span className="absolute left-3 top-3 text-slate-400">$</span>
                    <input 
                      type="number" 
                      min="0"
                      value={newGoal.currentAmount || ''}
                      onChange={e => setNewGoal({...newGoal, currentAmount: Number(e.target.value)})}
                      className="w-full p-3 pl-8 bg-slate-50 dark:bg-slate-700 border border-slate-200 dark:border-slate-600 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 dark:text-white"
                    />
                  </div>
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">Target Date</label>
                <input 
                  type="date" 
                  required
                  value={newGoal.deadline}
                  onChange={e => setNewGoal({...newGoal, deadline: e.target.value})}
                  className="w-full p-3 bg-slate-50 dark:bg-slate-700 border border-slate-200 dark:border-slate-600 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 dark:text-white"
                />
              </div>

              <button 
                type="submit"
                className="w-full py-3 bg-blue-600 text-white font-semibold rounded-xl hover:bg-blue-700 transition-colors mt-2"
              >
                Create Goal
              </button>
            </form>
          </div>
        </div>
      )}

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {goals.map((goal) => {
          const percentage = Math.min(100, Math.round((goal.currentAmount / goal.targetAmount) * 100));
          const daysLeft = Math.ceil((new Date(goal.deadline).getTime() - new Date().getTime()) / (1000 * 60 * 60 * 24));
          
          return (
            <div key={goal.id} className="bg-white dark:bg-slate-800 rounded-2xl p-6 border border-slate-100 dark:border-slate-700 shadow-sm hover:shadow-md transition-shadow group">
              <div className="flex justify-between items-start mb-4">
                <div className="p-3 bg-blue-50 dark:bg-blue-900/20 rounded-xl group-hover:bg-blue-100 dark:group-hover:bg-blue-900/40 transition-colors">
                  <Target className="w-6 h-6 text-blue-600 dark:text-blue-400" />
                </div>
                <div className="flex flex-col items-end">
                  <span className="text-xs font-semibold text-slate-400 uppercase tracking-wider mb-1">Target</span>
                  <span className="font-bold text-slate-900 dark:text-white">${goal.targetAmount.toLocaleString()}</span>
                </div>
              </div>

              <h3 className="text-lg font-bold text-slate-900 dark:text-white mb-2">{goal.name}</h3>
              
              <div className="space-y-4">
                <div>
                  <div className="flex justify-between text-sm mb-2">
                    <span className="text-slate-500 dark:text-slate-400">Progress</span>
                    <span className="font-bold text-blue-600 dark:text-blue-400">{percentage}%</span>
                  </div>
                  <div className="h-3 w-full bg-slate-100 dark:bg-slate-700 rounded-full overflow-hidden">
                    <div 
                      className={`h-full rounded-full transition-all duration-1000 ${getProgressColor(goal.currentAmount, goal.targetAmount)}`}
                      style={{ width: `${percentage}%` }}
                    />
                  </div>
                </div>

                <div className="flex justify-between items-center pt-4 border-t border-slate-50 dark:border-slate-700">
                  <div className="flex items-center text-sm text-slate-600 dark:text-slate-300">
                    <DollarSign className="w-4 h-4 mr-1 text-slate-400" />
                    <span>${goal.currentAmount.toLocaleString()} saved</span>
                  </div>
                  <div className="flex items-center text-sm text-slate-600 dark:text-slate-300">
                    <Calendar className="w-4 h-4 mr-1 text-slate-400" />
                    <span>{daysLeft > 0 ? `${daysLeft} days left` : 'Due today'}</span>
                  </div>
                </div>
              </div>
            </div>
          );
        })}
        
        {/* Empty State / Add New Card */}
        {goals.length === 0 && (
          <button 
            onClick={() => setShowAddForm(true)}
            className="flex flex-col items-center justify-center p-8 border-2 border-dashed border-slate-200 dark:border-slate-700 rounded-2xl hover:border-blue-400 hover:bg-blue-50/50 dark:hover:bg-blue-900/10 transition-all group"
          >
            <div className="p-4 bg-slate-50 dark:bg-slate-800 rounded-full mb-4 group-hover:bg-white dark:group-hover:bg-slate-700">
              <Plus className="w-8 h-8 text-slate-400 group-hover:text-blue-500" />
            </div>
            <p className="font-semibold text-slate-600 dark:text-slate-300">Create your first goal</p>
            <p className="text-sm text-slate-400 mt-1">Start saving for something special</p>
          </button>
        )}
      </div>
    </div>
  );
};

export default FinancialGoals;
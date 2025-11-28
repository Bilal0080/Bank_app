import React, { useState, useEffect } from 'react';
import Sidebar from './components/Sidebar';
import Dashboard from './components/Dashboard';
import TransactionsPage from './components/TransactionsPage';
import AIAdvisor from './components/AIAdvisor';
import FinancialGoals from './components/FinancialGoals';
import SettingsPage from './components/SettingsPage';
import { MOCK_ACCOUNTS, MOCK_TRANSACTIONS, MOCK_GOALS } from './constants';
import { AppView, FinancialGoal } from './types';
import { Menu, Wallet } from 'lucide-react';

const App: React.FC = () => {
  const [currentView, setCurrentView] = useState<AppView>(AppView.DASHBOARD);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [goals, setGoals] = useState<FinancialGoal[]>(MOCK_GOALS);
  
  // Dark Mode Logic
  const [isDarkMode, setIsDarkMode] = useState(() => {
    if (typeof window !== 'undefined') {
      const savedTheme = localStorage.getItem('theme');
      return savedTheme === 'dark' || 
        (!savedTheme && window.matchMedia('(prefers-color-scheme: dark)').matches);
    }
    return false;
  });

  useEffect(() => {
    if (isDarkMode) {
      document.documentElement.classList.add('dark');
      localStorage.setItem('theme', 'dark');
    } else {
      document.documentElement.classList.remove('dark');
      localStorage.setItem('theme', 'light');
    }
  }, [isDarkMode]);

  const toggleTheme = () => setIsDarkMode(prev => !prev);

  const handleAddGoal = (newGoal: FinancialGoal) => {
    setGoals([...goals, newGoal]);
  };

  const renderContent = () => {
    switch (currentView) {
      case AppView.DASHBOARD:
        return <Dashboard accounts={MOCK_ACCOUNTS} transactions={MOCK_TRANSACTIONS} isDarkMode={isDarkMode} />;
      case AppView.TRANSACTIONS:
        return <TransactionsPage transactions={MOCK_TRANSACTIONS} />;
      case AppView.GOALS:
        return <FinancialGoals goals={goals} onAddGoal={handleAddGoal} />;
      case AppView.ADVISOR:
        return (
          <div className="max-w-4xl mx-auto">
             <div className="mb-6">
                <h2 className="text-2xl font-bold text-slate-900 dark:text-white">AI Financial Advisor</h2>
                <p className="text-slate-500 dark:text-slate-400">Get insights into your spending habits powered by Gemini.</p>
             </div>
             <AIAdvisor transactions={MOCK_TRANSACTIONS} goals={goals} />
          </div>
        );
      case AppView.SETTINGS:
        return <SettingsPage isDarkMode={isDarkMode} toggleTheme={toggleTheme} />;
      default:
        return <Dashboard accounts={MOCK_ACCOUNTS} transactions={MOCK_TRANSACTIONS} isDarkMode={isDarkMode} />;
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950 flex font-sans transition-colors duration-200">
      {/* Sidebar for Desktop */}
      <Sidebar currentView={currentView} onChangeView={(view) => {
        setCurrentView(view);
        window.scrollTo(0, 0);
      }} />

      {/* Mobile Header */}
      <div className="md:hidden fixed top-0 w-full bg-slate-900 text-white z-40 p-4 flex justify-between items-center shadow-md border-b border-slate-800">
        <div className="flex items-center space-x-2">
            <Wallet className="w-6 h-6 text-blue-500" />
            <span className="font-bold text-lg">NovaBank</span>
        </div>
        <button onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}>
          <Menu className="w-6 h-6" />
        </button>
      </div>

      {/* Mobile Menu Dropdown */}
      {isMobileMenuOpen && (
        <div className="fixed top-16 left-0 w-full bg-slate-800 z-30 md:hidden border-b border-slate-700 shadow-xl">
          <div className="p-4 space-y-2">
            <button 
                onClick={() => { setCurrentView(AppView.DASHBOARD); setIsMobileMenuOpen(false); }} 
                className={`w-full text-left px-4 py-3 rounded-lg ${currentView === AppView.DASHBOARD ? 'bg-blue-600 text-white' : 'text-slate-300'}`}>
                Dashboard
            </button>
            <button 
                onClick={() => { setCurrentView(AppView.TRANSACTIONS); setIsMobileMenuOpen(false); }} 
                className={`w-full text-left px-4 py-3 rounded-lg ${currentView === AppView.TRANSACTIONS ? 'bg-blue-600 text-white' : 'text-slate-300'}`}>
                Transactions
            </button>
             <button 
                onClick={() => { setCurrentView(AppView.GOALS); setIsMobileMenuOpen(false); }} 
                className={`w-full text-left px-4 py-3 rounded-lg ${currentView === AppView.GOALS ? 'bg-blue-600 text-white' : 'text-slate-300'}`}>
                Financial Goals
            </button>
             <button 
                onClick={() => { setCurrentView(AppView.ADVISOR); setIsMobileMenuOpen(false); }} 
                className={`w-full text-left px-4 py-3 rounded-lg ${currentView === AppView.ADVISOR ? 'bg-blue-600 text-white' : 'text-slate-300'}`}>
                Gemini Advisor
            </button>
            <button 
                onClick={() => { setCurrentView(AppView.SETTINGS); setIsMobileMenuOpen(false); }} 
                className={`w-full text-left px-4 py-3 rounded-lg ${currentView === AppView.SETTINGS ? 'bg-blue-600 text-white' : 'text-slate-300'}`}>
                Settings
            </button>
          </div>
        </div>
      )}

      {/* Main Content Area */}
      <main className={`flex-1 transition-all duration-300 ${isMobileMenuOpen ? 'blur-sm md:blur-none' : ''}`}>
        <div className="md:ml-64 p-4 md:p-8 pt-20 md:pt-8 min-h-screen">
            {renderContent()}
        </div>
      </main>
    </div>
  );
};

export default App;
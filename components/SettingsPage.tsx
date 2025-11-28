import React from 'react';
import { Moon, Sun, Monitor, ChevronRight, Shield, Bell } from 'lucide-react';

interface SettingsPageProps {
  isDarkMode: boolean;
  toggleTheme: () => void;
}

const SettingsPage: React.FC<SettingsPageProps> = ({ isDarkMode, toggleTheme }) => {
  return (
    <div className="max-w-2xl mx-auto space-y-6">
      <div className="mb-6">
         <h2 className="text-2xl font-bold text-slate-900 dark:text-white">Settings</h2>
         <p className="text-slate-500 dark:text-slate-400">Manage your preferences and account settings</p>
      </div>

      {/* Appearance Section */}
      <div className="bg-white dark:bg-slate-800 rounded-2xl p-6 border border-slate-100 dark:border-slate-700 shadow-sm">
        <h3 className="text-lg font-bold text-slate-900 dark:text-white mb-4 flex items-center">
            <Monitor className="w-5 h-5 mr-2 text-blue-500" />
            Appearance
        </h3>
        
        <div className="flex items-center justify-between p-4 bg-slate-50 dark:bg-slate-700/50 rounded-xl">
            <div className="flex items-center space-x-3">
                <div className={`p-2 rounded-full ${isDarkMode ? 'bg-indigo-500/20 text-indigo-400' : 'bg-orange-100 text-orange-500'}`}>
                    {isDarkMode ? <Moon className="w-5 h-5" /> : <Sun className="w-5 h-5" />}
                </div>
                <div>
                    <p className="font-semibold text-slate-900 dark:text-white">Dark Mode</p>
                    <p className="text-sm text-slate-500 dark:text-slate-400">
                        {isDarkMode ? 'Dark theme enabled' : 'Light theme enabled'}
                    </p>
                </div>
            </div>
            
            <button 
                onClick={toggleTheme}
                className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 dark:focus:ring-offset-slate-900 ${isDarkMode ? 'bg-blue-600' : 'bg-slate-200'}`}
            >
                <span
                    className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${isDarkMode ? 'translate-x-6' : 'translate-x-1'}`}
                />
            </button>
        </div>
      </div>

      {/* Notifications (Mock) */}
      <div className="bg-white dark:bg-slate-800 rounded-2xl p-6 border border-slate-100 dark:border-slate-700 shadow-sm opacity-75">
         <h3 className="text-lg font-bold text-slate-900 dark:text-white mb-4 flex items-center">
            <Bell className="w-5 h-5 mr-2 text-purple-500" />
            Notifications
        </h3>
        <div className="space-y-4">
             <div className="flex items-center justify-between py-2 border-b border-slate-100 dark:border-slate-700">
                <span className="text-slate-700 dark:text-slate-300">Transaction Alerts</span>
                <span className="text-sm text-slate-400">On</span>
             </div>
             <div className="flex items-center justify-between py-2">
                <span className="text-slate-700 dark:text-slate-300">Monthly Reports</span>
                <span className="text-sm text-slate-400">Email Only</span>
             </div>
        </div>
      </div>

      {/* Security (Mock) */}
      <div className="bg-white dark:bg-slate-800 rounded-2xl p-6 border border-slate-100 dark:border-slate-700 shadow-sm opacity-75">
         <h3 className="text-lg font-bold text-slate-900 dark:text-white mb-4 flex items-center">
            <Shield className="w-5 h-5 mr-2 text-green-500" />
            Security
        </h3>
        <button className="w-full flex items-center justify-between p-3 hover:bg-slate-50 dark:hover:bg-slate-700 rounded-lg transition-colors text-left">
            <span className="text-slate-700 dark:text-slate-300">Change Password</span>
            <ChevronRight className="w-4 h-4 text-slate-400" />
        </button>
         <button className="w-full flex items-center justify-between p-3 hover:bg-slate-50 dark:hover:bg-slate-700 rounded-lg transition-colors text-left">
            <span className="text-slate-700 dark:text-slate-300">Two-Factor Authentication</span>
            <ChevronRight className="w-4 h-4 text-slate-400" />
        </button>
      </div>

    </div>
  );
};

export default SettingsPage;
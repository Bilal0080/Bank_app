import React, { useMemo } from 'react';
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip, Legend } from 'recharts';
import { Transaction } from '../types';

interface SpendingChartProps {
  transactions: Transaction[];
  isDarkMode: boolean;
}

const COLORS = ['#3b82f6', '#10b981', '#f59e0b', '#ef4444', '#8b5cf6', '#ec4899', '#6366f1'];

const SpendingChart: React.FC<SpendingChartProps> = ({ transactions, isDarkMode }) => {
  const data = useMemo(() => {
    const expenses = transactions.filter(t => t.type === 'debit');
    const categoryMap: Record<string, number> = {};

    expenses.forEach(t => {
      if (categoryMap[t.category]) {
        categoryMap[t.category] += t.amount;
      } else {
        categoryMap[t.category] = t.amount;
      }
    });

    return Object.keys(categoryMap).map(key => ({
      name: key,
      value: parseFloat(categoryMap[key].toFixed(2))
    })).sort((a, b) => b.value - a.value);
  }, [transactions]);

  if (data.length === 0) {
    return <div className="text-center text-slate-400 py-10">No expense data available</div>;
  }

  return (
    <div className="h-64 w-full">
      <ResponsiveContainer width="100%" height="100%">
        <PieChart>
          <Pie
            data={data}
            cx="50%"
            cy="50%"
            innerRadius={60}
            outerRadius={80}
            paddingAngle={5}
            dataKey="value"
            stroke={isDarkMode ? '#1e293b' : '#fff'}
            strokeWidth={2}
          >
            {data.map((entry, index) => (
              <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
            ))}
          </Pie>
          <Tooltip 
            formatter={(value: number) => [`$${value}`, 'Amount']}
            contentStyle={{ 
                borderRadius: '8px', 
                border: isDarkMode ? '1px solid #334155' : 'none',
                boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)',
                backgroundColor: isDarkMode ? '#1e293b' : '#fff',
                color: isDarkMode ? '#fff' : '#0f172a'
            }}
            itemStyle={{ color: isDarkMode ? '#e2e8f0' : '#1e293b' }}
          />
          <Legend 
            layout="vertical" 
            verticalAlign="middle" 
            align="right"
            wrapperStyle={{ fontSize: '12px' }}
          />
        </PieChart>
      </ResponsiveContainer>
    </div>
  );
};

export default SpendingChart;
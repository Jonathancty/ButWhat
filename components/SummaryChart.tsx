import React, { useState, useMemo, useEffect } from 'react';
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, Cell, PieChart, Pie, Legend } from 'recharts';
import { Expense, Category } from '../types';
import * as dateFns from 'date-fns';
import { CATEGORY_DETAILS } from '../constants';


type View = 'weekly' | 'monthly' | 'overall';

interface SummaryChartProps {
  expenses: Expense[];
}

const CustomWeeklyTooltip = ({ active, payload, label }: any) => {
  if (active && payload && payload.length) {
    return (
      <div className="bg-gray-700 p-3 rounded-lg border border-gray-600 shadow-xl">
        <p className="text-sm font-semibold text-gray-200">{label}</p>
        <p className="text-sm font-bold text-indigo-400">Spent: ${Number(payload[0].value).toFixed(2)}</p>
      </div>
    );
  }
  return null;
};

const CustomCategoricalTooltip = ({ active, payload }: any) => {
  if (active && payload && payload.length) {
    const data = payload[0].payload;
    const categoryDetail = CATEGORY_DETAILS[data.name as Category];
    return (
      <div className="bg-gray-700 p-3 rounded-lg border border-gray-600 shadow-xl">
        <div className="flex items-center space-x-2">
            <div className="w-3 h-3 rounded-full" style={{ backgroundColor: categoryDetail?.color }}></div>
            <p className="text-sm font-semibold text-gray-200">{data.name}:</p>
            <p className="text-sm font-bold text-white">${Number(data.amount).toFixed(2)}</p>
        </div>
      </div>
    );
  }
  return null;
};


const SummaryChart: React.FC<SummaryChartProps> = ({ expenses }) => {
  const [view, setView] = useState<View>('weekly');
  const [inactiveCategories, setInactiveCategories] = useState<Category[]>([]);

  useEffect(() => {
    setInactiveCategories([]);
  }, [view]);

  const handleLegendClick = (data: any) => {
    const category = data.value as Category;
    if (inactiveCategories.includes(category)) {
      setInactiveCategories(inactiveCategories.filter(c => c !== category));
    } else {
      setInactiveCategories([...inactiveCategories, category]);
    }
  };

  const chartData = useMemo(() => {
    const now = new Date();
    if (view === 'weekly') {
      const startOfWeek = dateFns.startOfWeek(now, { weekStartsOn: 1 });
      const weekData = Array.from({ length: 7 }, (_, i) => {
        const day = new Date(startOfWeek);
        day.setDate(day.getDate() + i);
        return { name: dateFns.format(day, 'EEE'), amount: 0 };
      });
      
      expenses.forEach(expense => {
        const expenseDate = dateFns.parseISO(expense.date);
        if (expenseDate >= startOfWeek && expenseDate < new Date(startOfWeek.getTime() + 7 * 24 * 60 * 60 * 1000)) {
           const dayIndex = (expenseDate.getDay() + 6) % 7; // Monday is 0
           weekData[dayIndex].amount += expense.amount;
        }
      });
      return weekData;
    } else { // monthly or overall
      const startOfPeriod = view === 'monthly' ? dateFns.startOfMonth(now) : new Date(0);
      const categoryTotals = Object.values(Category).reduce((acc, cat) => {
        acc[cat] = 0;
        return acc;
      }, {} as Record<Category, number>);

      expenses.forEach(expense => {
        if (dateFns.parseISO(expense.date) >= startOfPeriod) {
          categoryTotals[expense.category] += expense.amount;
        }
      });
      
      return Object.entries(categoryTotals)
        .filter(([, amount]) => amount > 0)
        .map(([name, amount]) => ({ name: name as Category, amount }));
    }
  }, [expenses, view]);

  const activeChartData = useMemo(() => {
    if (view === 'weekly') {
      return chartData;
    }
    return chartData.filter(item => !inactiveCategories.includes(item.name as Category));
  }, [chartData, inactiveCategories, view]);

  const totalSpending = useMemo(() => {
    return activeChartData.reduce((sum, item) => sum + item.amount, 0);
  }, [activeChartData]);
  
  const renderWeeklyChart = () => (
    <ResponsiveContainer width="100%" height={250}>
      <BarChart data={chartData} margin={{ top: 5, right: 20, left: -10, bottom: 5 }}>
        <XAxis dataKey="name" stroke="#9ca3af" fontSize={12} tickLine={false} axisLine={false} />
        <YAxis stroke="#9ca3af" fontSize={12} tickLine={false} axisLine={false} tickFormatter={(value) => `$${value}`} />
        <Tooltip
            content={<CustomWeeklyTooltip />}
            cursor={{ fill: 'rgba(129, 140, 248, 0.1)' }}
        />
        <Bar dataKey="amount" fill="#818cf8" radius={[4, 4, 0, 0]} />
      </BarChart>
    </ResponsiveContainer>
  );

  const renderCategoricalChart = () => (
    <ResponsiveContainer width="100%" height={250}>
      <PieChart>
        <Pie data={activeChartData} dataKey="amount" nameKey="name" cx="50%" cy="50%" outerRadius={80} label>
          {activeChartData.map((entry) => (
            <Cell key={`cell-${entry.name}`} fill={CATEGORY_DETAILS[entry.name as Category].color} />
          ))}
        </Pie>
        <Tooltip
            content={<CustomCategoricalTooltip />}
            cursor={{ fill: 'rgba(129, 140, 248, 0.1)' }}
        />
        <Legend 
            onClick={handleLegendClick}
            formatter={(value) => (
                <span className={inactiveCategories.includes(value as Category) ? 'text-gray-500 cursor-pointer' : 'text-gray-300 cursor-pointer'}>
                    {value}
                </span>
            )}
        />
      </PieChart>
    </ResponsiveContainer>
  );

  return (
    <div className="bg-gray-800 rounded-xl p-4 md:p-6 shadow-lg mb-6">
      <div className="flex justify-between items-center mb-4">
        <div>
          <h2 className="text-lg font-semibold text-white">Spending Summary</h2>
          <p className="text-2xl font-bold text-indigo-400">${totalSpending.toFixed(2)}</p>
        </div>
        <div className="flex space-x-1 bg-gray-700 rounded-lg p-1">
          {(['weekly', 'monthly', 'overall'] as View[]).map(v => (
            <button
              key={v}
              onClick={() => setView(v)}
              className={`px-3 py-1 text-sm font-medium rounded-md transition-colors ${view === v ? 'bg-indigo-600 text-white' : 'text-gray-300 hover:bg-gray-600'}`}
            >
              {v.charAt(0).toUpperCase() + v.slice(1)}
            </button>
          ))}
        </div>
      </div>
      {chartData.length > 0 ? (
        view === 'weekly' ? renderWeeklyChart() : renderCategoricalChart()
      ) : (
        <div className="h-[250px] flex items-center justify-center text-gray-500">
          <p>No spending data for this period.</p>
        </div>
      )}
    </div>
  );
};

export default SummaryChart;
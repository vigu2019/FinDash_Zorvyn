import React, { useMemo } from 'react';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { useDashboard } from '../../context/DashboardContext';

const TrendChart = () => {
  const { transactions, formatCurrency } = useDashboard();

  const data = useMemo(() => {
    // Group by date and calculate running balance
    const sorted = [...transactions].sort((a, b) => new Date(a.date) - new Date(b.date));
    let currentBalance = 0;
    const dateMap = {};

    sorted.forEach(t => {
      if (t.type === 'income') currentBalance += Number(t.amount);
      else currentBalance -= Number(t.amount);
      
      dateMap[t.date] = currentBalance;
    });

    return Object.keys(dateMap).map(date => ({
      date: new Date(date).toLocaleDateString(undefined, { month: 'short', day: 'numeric' }),
      balance: dateMap[date]
    }));
  }, [transactions]);

  return (
    <div className="chart-card glass">
      <h3 className="section-title">Balance Trend</h3>
      <div className="chart-container">
        {data.length > 0 ? (
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={data} margin={{ top: 10, right: 10, left: 0, bottom: 0 }}>
              <defs>
                <linearGradient id="colorBalance" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="var(--chart-balance)" stopOpacity={0.8}/>
                  <stop offset="95%" stopColor="var(--chart-balance)" stopOpacity={0}/>
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="var(--border-color)" />
              <XAxis dataKey="date" stroke="var(--text-secondary)" fontSize={12} tickLine={false} axisLine={false} />
              <YAxis stroke="var(--text-secondary)" fontSize={12} tickLine={false} axisLine={false} tickFormatter={(val) => formatCurrency(val)} />
              <Tooltip 
                formatter={(value) => formatCurrency(value)}
                contentStyle={{ backgroundColor: 'var(--bg-card)', borderColor: 'var(--border-color)', borderRadius: '8px', color: 'var(--text-primary)' }}
                itemStyle={{ color: 'var(--text-primary)' }}
              />
              <Area type="monotone" dataKey="balance" stroke="var(--chart-balance)" strokeWidth={3} fillOpacity={1} fill="url(#colorBalance)" />
            </AreaChart>
          </ResponsiveContainer>
        ) : (
          <div className="empty-state">No sufficient data for trend</div>
        )}
      </div>
    </div>
  );
};

export default TrendChart;

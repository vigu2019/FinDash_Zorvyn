import React, { useMemo } from 'react';
import { useDashboard } from '../../context/DashboardContext';
import { DollarSign, ArrowUpRight, ArrowDownRight, Wallet } from 'lucide-react';
import './Dashboard.css';

const SummaryCards = () => {
  const { transactions, formatCurrency } = useDashboard();

  const { income, expense, balance } = useMemo(() => {
    let income = 0;
    let expense = 0;
    transactions.forEach(t => {
      if (t.type === 'income') income += Number(t.amount);
      else expense += Number(t.amount);
    });
    return { income, expense, balance: income - expense };
  }, [transactions]);

  return (
    <div className="summary-cards">
      <div className="card glass">
        <div className="card-header">
          <p>Total Balance</p>
          <div className="icon-wrapper balance">
            <Wallet size={20} />
          </div>
        </div>
        <h3>{formatCurrency(balance)}</h3>
      </div>
      
      <div className="card glass">
        <div className="card-header">
          <p>Total Income</p>
          <div className="icon-wrapper income">
            <ArrowUpRight size={20} />
          </div>
        </div>
        <h3>{formatCurrency(income)}</h3>
      </div>

      <div className="card glass">
        <div className="card-header">
          <p>Total Expenses</p>
          <div className="icon-wrapper expense">
            <ArrowDownRight size={20} />
          </div>
        </div>
        <h3>{formatCurrency(expense)}</h3>
      </div>
    </div>
  );
};

export default SummaryCards;

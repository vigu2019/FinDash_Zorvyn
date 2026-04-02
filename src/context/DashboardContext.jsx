import React, { createContext, useContext, useState, useEffect } from 'react';
import { initialTransactions } from '../data/mockData';

const DashboardContext = createContext();

export const useDashboard = () => useContext(DashboardContext);

// Mock API delay simulator
const delay = (ms) => new Promise(resolve => setTimeout(resolve, ms));

export const DashboardProvider = ({ children }) => {
  const [transactions, setTransactions] = useState([]);
  
  // Advanced State Management: Differentiating initial load vs action loading
  const [isInitialLoading, setIsInitialLoading] = useState(true);
  const [isActionLoading, setIsActionLoading] = useState(false);
  
  const [role, setRole] = useState(() => localStorage.getItem('finance_role') || 'viewer');
  const [theme, setTheme] = useState(() => localStorage.getItem('finance_theme') || 'dark');
  const [currency, setCurrency] = useState(() => localStorage.getItem('finance_currency') || 'USD');
  const [filters, setFilters] = useState({ search: '', type: 'all', category: 'all' });

  // 1. Mock API Integration: Initial Fetch
  useEffect(() => {
    const fetchTransactions = async () => {
      setIsInitialLoading(true);
      await delay(1200); // Simulate network latency on app load
      
      const saved = localStorage.getItem('finance_transactions');
      if (saved) {
        setTransactions(JSON.parse(saved));
      } else {
        setTransactions(initialTransactions);
        localStorage.setItem('finance_transactions', JSON.stringify(initialTransactions));
      }
      setIsInitialLoading(false);
    };
    
    fetchTransactions();
  }, []);

  // Sync theme and role to local storage continuously
  useEffect(() => { localStorage.setItem('finance_role', role); }, [role]);
  useEffect(() => {
    localStorage.setItem('finance_theme', theme);
    if (theme === 'dark') document.documentElement.classList.add('dark');
    else document.documentElement.classList.remove('dark');
  }, [theme]);

  useEffect(() => { localStorage.setItem('finance_currency', currency); }, [currency]);

  const formatCurrency = (amount) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: currency,
      minimumFractionDigits: 2
    }).format(amount);
  };

  // 2. Mock API Endpoints with explicit data persistence
  const addTransaction = async (transaction) => {
    setIsActionLoading(true);
    await delay(600); // Simulate POST request
    const newTx = { ...transaction, id: Date.now() };
    const updated = [newTx, ...transactions];
    setTransactions(updated);
    localStorage.setItem('finance_transactions', JSON.stringify(updated));
    setIsActionLoading(false);
  };

  const deleteTransaction = async (id) => {
    setIsActionLoading(true);
    await delay(600); // Simulate DELETE request
    const updated = transactions.filter(t => t.id !== id);
    setTransactions(updated);
    localStorage.setItem('finance_transactions', JSON.stringify(updated));
    setIsActionLoading(false);
  };

  const editTransaction = async (updatedTx) => {
    setIsActionLoading(true);
    await delay(600); // Simulate PUT request
    const updated = transactions.map(t => t.id === updatedTx.id ? updatedTx : t);
    setTransactions(updated);
    localStorage.setItem('finance_transactions', JSON.stringify(updated));
    setIsActionLoading(false);
  };

  const toggleTheme = () => setTheme(prev => prev === 'dark' ? 'light' : 'dark');

  const value = {
    transactions,
    isInitialLoading,
    isActionLoading,
    role,
    setRole,
    theme,
    toggleTheme,
    currency,
    setCurrency,
    formatCurrency,
    filters,
    setFilters,
    addTransaction,
    deleteTransaction,
    editTransaction,
  };

  return (
    <DashboardContext.Provider value={value}>
      {children}
    </DashboardContext.Provider>
  );
};

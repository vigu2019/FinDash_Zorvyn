import React, { useState, useMemo } from 'react';
import { useDashboard } from '../../context/DashboardContext';
import { Search, Plus, Filter, Edit2, Trash2, Download, ArrowUpDown, FileJson } from 'lucide-react';
import TransactionModal from './TransactionModal';
import './Transactions.css';

const TransactionList = () => {
  const { transactions, role, filters, setFilters, deleteTransaction, isActionLoading, formatCurrency } = useDashboard();
  const [modalOpen, setModalOpen] = useState(false);
  const [editData, setEditData] = useState(null);
  const [sortConfig, setSortConfig] = useState({ key: 'date', direction: 'desc' });

  // Export to CSV Functionality
  const exportToCSV = () => {
    if (transactions.length === 0) return;
    const headers = ['Date', 'Description', 'Category', 'Amount', 'Type'];
    const csvContent = [
      headers.join(','),
      ...transactions.map(t => `${t.date},"${t.description}",${t.category},${t.amount},${t.type}`)
    ].join('\n');
    
    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const link = document.createElement('a');
    link.href = URL.createObjectURL(blob);
    link.download = 'transactions_export.csv';
    link.click();
  };

  // Export to JSON Functionality
  const exportToJSON = () => {
    if (transactions.length === 0) return;
    const jsonString = JSON.stringify(transactions, null, 2);
    const blob = new Blob([jsonString], { type: "application/json" });
    const link = document.createElement('a');
    link.href = URL.createObjectURL(blob);
    link.download = "transactions_export.json";
    link.click();
  };

  const filteredTransactions = useMemo(() => {
    let result = transactions.filter(t => {
      const matchesSearch = t.description.toLowerCase().includes(filters.search.toLowerCase()) || 
                            t.category.toLowerCase().includes(filters.search.toLowerCase());
      const matchesType = filters.type === 'all' || t.type === filters.type;
      return matchesSearch && matchesType;
    });

    if (sortConfig !== null) {
      result.sort((a, b) => {
        let aVal = a[sortConfig.key];
        let bVal = b[sortConfig.key];
        
        if (sortConfig.key === 'amount') {
          aVal = Number(aVal);
          bVal = Number(bVal);
        }

        if (aVal < bVal) return sortConfig.direction === 'asc' ? -1 : 1;
        if (aVal > bVal) return sortConfig.direction === 'asc' ? 1 : -1;
        return 0;
      });
    }
    return result;
  }, [transactions, filters, sortConfig]);

  const requestSort = (key) => {
    let direction = 'asc';
    if (sortConfig.key === key && sortConfig.direction === 'asc') {
      direction = 'desc';
    }
    setSortConfig({ key, direction });
  };

  const handleEdit = (tx) => {
    setEditData(tx);
    setModalOpen(true);
  };

  const handleAddNew = () => {
    setEditData(null);
    setModalOpen(true);
  };

  return (
    <div className="transactions-section glass">
      <div className="section-header">
        <h3 className="section-title">Recent Transactions</h3>
        <div className="header-actions" style={{ display: 'flex', gap: '12px' }}>
          <button className="btn-secondary" onClick={exportToCSV}>
            <Download size={18} />
            <span>CSV</span>
          </button>
          <button className="btn-secondary" onClick={exportToJSON}>
            <FileJson size={18} />
            <span>JSON</span>
          </button>
          {role === 'admin' && (
            <button className="btn-primary" onClick={handleAddNew} disabled={isActionLoading}>
              <Plus size={18} />
              <span>Add New</span>
            </button>
          )}
        </div>
      </div>

      <div className="filters-bar">
        <div className="search-box">
          <Search size={18} />
          <input 
            type="text" 
            placeholder="Search transactions..." 
            value={filters.search}
            onChange={(e) => setFilters({...filters, search: e.target.value})}
          />
        </div>
        <div className="filter-select">
          <Filter size={18} />
          <select 
            value={filters.type} 
            onChange={(e) => setFilters({...filters, type: e.target.value})}
          >
            <option value="all">All Types</option>
            <option value="income">Income</option>
            <option value="expense">Expense</option>
          </select>
        </div>
      </div>

      <div className="table-responsive">
        <table className="transactions-table">
          <thead>
            <tr>
              <th onClick={() => requestSort('date')} style={{cursor: 'pointer'}}>Date <ArrowUpDown size={12}/></th>
              <th onClick={() => requestSort('description')} style={{cursor: 'pointer'}}>Description <ArrowUpDown size={12}/></th>
              <th onClick={() => requestSort('category')} style={{cursor: 'pointer'}}>Category <ArrowUpDown size={12}/></th>
              <th onClick={() => requestSort('amount')} style={{cursor: 'pointer'}}>Amount <ArrowUpDown size={12}/></th>
              <th onClick={() => requestSort('type')} style={{cursor: 'pointer'}}>Type <ArrowUpDown size={12}/></th>
              {role === 'admin' && <th>Actions</th>}
            </tr>
          </thead>
          <tbody>
            {filteredTransactions.length > 0 ? (
              filteredTransactions.map(tx => (
                <tr key={tx.id} style={{ opacity: isActionLoading ? 0.6 : 1 }}>
                  <td>{tx.date}</td>
                  <td className="tx-desc">{tx.description}</td>
                  <td><span className="badge">{tx.category}</span></td>
                  <td className={tx.type === 'income' ? 'text-success' : 'text-danger'}>
                    {tx.type === 'income' ? '+' : ''}{formatCurrency(tx.type === 'income' ? Number(tx.amount) : -Number(tx.amount))}
                  </td>
                  <td>
                     <span className={`type-badge ${tx.type}`}>{tx.type}</span>
                  </td>
                  {role === 'admin' && (
                    <td className="actions-cell">
                      <button className="action-btn edit" disabled={isActionLoading} onClick={() => handleEdit(tx)}><Edit2 size={16}/></button>
                      <button className="action-btn delete" disabled={isActionLoading} onClick={() => deleteTransaction(tx.id)}><Trash2 size={16}/></button>
                    </td>
                  )}
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan={role === 'admin' ? 6 : 5} className="empty-state-row">
                  No transactions found.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      {modalOpen && (
        <TransactionModal 
          isOpen={modalOpen} 
          onClose={() => setModalOpen(false)} 
          initialData={editData} 
        />
      )}
    </div>
  );
};

export default TransactionList;

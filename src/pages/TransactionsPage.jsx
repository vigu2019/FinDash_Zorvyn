import React from 'react';
import TransactionList from '../components/transactions/TransactionList';

const TransactionsPage = () => {
  return (
    <div className="page-fade-in">
      <h1 className="page-title">Manage Transactions</h1>
      <TransactionList />
    </div>
  );
};

export default TransactionsPage;

import React from 'react';
import SummaryCards from '../components/dashboard/SummaryCards';
import Insights from '../components/dashboard/Insights';

const DashboardPage = () => {
  return (
    <div className="page-fade-in">
      <h1 className="page-title">Dashboard Overview</h1>
      <SummaryCards />
      <Insights />
    </div>
  );
};

export default DashboardPage;

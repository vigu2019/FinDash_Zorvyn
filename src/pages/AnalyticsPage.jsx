import React from 'react';
import TrendChart from '../components/dashboard/TrendChart';
import CategoryChart from '../components/dashboard/CategoryChart';

const AnalyticsPage = () => {
  return (
    <div className="page-fade-in">
      <h1 className="page-title">Financial Analytics</h1>
      <div className="charts-row">
        <TrendChart />
        <CategoryChart />
      </div>
    </div>
  );
};

export default AnalyticsPage;

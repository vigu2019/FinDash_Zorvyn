import React from 'react';
import { useDashboard } from '../context/DashboardContext';
import { initialTransactions } from '../data/mockData';
import { Trash2, Shield, Moon, Sun, DollarSign } from 'lucide-react';

const SettingsPage = () => {
  const { theme, toggleTheme, role, setRole, currency, setCurrency } = useDashboard();
  
  const handleClearData = () => {
    if (window.confirm('Are you sure you want to reset all transactions to default mock data?')) {
      localStorage.setItem('finance_transactions', JSON.stringify(initialTransactions));
      window.location.reload();
    }
  };

  return (
    <div className="page-fade-in settings-container">
      <h1 className="page-title">Settings</h1>
      
      <div className="settings-grid">
        <div className="settings-card glass">
          <div className="settings-header">
            <Moon className="settings-icon" />
            <h3>Appearance</h3>
          </div>
          <p className="settings-desc">Customize how FinDash looks on your device.</p>
          <div className="settings-action">
            <span>Theme Mode</span>
            <button className="btn-secondary" onClick={toggleTheme}>
              {theme === 'dark' ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
            </button>
          </div>
        </div>

        <div className="settings-card glass">
          <div className="settings-header">
            <Shield className="settings-icon" />
            <h3>Role & Permissions</h3>
          </div>
          <p className="settings-desc">Manage your access level for testing.</p>
          <div className="settings-action">
            <span>Current Role</span>
            <select 
               className="btn-secondary"
               value={role} 
               onChange={(e) => setRole(e.target.value)}
            >
               <option value="viewer">Viewer Mode</option>
               <option value="admin">Admin Mode</option>
            </select>
          </div>
        </div>

        <div className="settings-card glass">
          <div className="settings-header">
            <DollarSign className="settings-icon" />
            <h3>Preferences</h3>
          </div>
          <p className="settings-desc">Set your default currency for all dashboard metrics.</p>
          <div className="settings-action">
            <span>Currency</span>
            <select 
               className="btn-secondary" 
               value={currency}
               onChange={(e) => setCurrency(e.target.value)}
            >
               <option value="USD">USD ($)</option>
               <option value="EUR">EUR (€)</option>
               <option value="GBP">GBP (£)</option>
               <option value="INR">INR (₹)</option>
            </select>
          </div>
        </div>

        <div className="settings-card glass danger-zone">
          <div className="settings-header">
            <Trash2 className="settings-icon text-danger" />
            <h3 className="text-danger">Danger Zone</h3>
          </div>
          <p className="settings-desc">Reset your dashboard to factory settings. This restores the initial mock data.</p>
          <div className="settings-action">
            <button className="btn-primary" style={{ backgroundColor: 'var(--danger)' }} onClick={handleClearData}>
              Reset Application Data
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SettingsPage;

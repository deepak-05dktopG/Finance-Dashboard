import { useState, useEffect } from 'react';
import './App.css';
import { useTransactions } from './hooks/useTransactions';
import { useRole } from './hooks/useRole';
import { useDarkMode } from './hooks/useDarkMode';
import Header from './components/Header/Header';
import Dashboard from './components/Dashboard/Dashboard';
import Transactions from './components/Transactions/Transactions';
import Insights from './components/Insights/Insights';

function App() {
  const transactionsHook = useTransactions();
  const roleHook = useRole();
  const darkModeHook = useDarkMode();
  const [activeTab, setActiveTab] = useState('dashboard');

  return (
    <div className="app">
      <Header role={roleHook} transactions={transactionsHook} darkMode={darkModeHook} />
      
      <div className="container-fluid main-content">
        <div className="row">
          {/* Sidebar Navigation */}
          <div className="col-12 col-md-2 mb-3">
            <div className="nav-tabs-vertical">
              <button
                className={`nav-button ${activeTab === 'dashboard' ? 'active' : ''}`}
                onClick={() => setActiveTab('dashboard')}
                style={{
                  display: 'block',
                  width: '100%',
                  padding: '12px 16px',
                  marginBottom: '8px',
                  border: 'none',
                  borderRadius: '6px',
                  backgroundColor: activeTab === 'dashboard' ? '#3b82f6' : '#f3f4f6',
                  color: activeTab === 'dashboard' ? 'white' : '#374151',
                  fontWeight: '500',
                  cursor: 'pointer',
                  transition: 'all 0.3s ease'
                }}
              >
                📊 Dashboard
              </button>
              <button
                className={`nav-button ${activeTab === 'transactions' ? 'active' : ''}`}
                onClick={() => setActiveTab('transactions')}
                style={{
                  display: 'block',
                  width: '100%',
                  padding: '12px 16px',
                  marginBottom: '8px',
                  border: 'none',
                  borderRadius: '6px',
                  backgroundColor: activeTab === 'transactions' ? '#3b82f6' : '#f3f4f6',
                  color: activeTab === 'transactions' ? 'white' : '#374151',
                  fontWeight: '500',
                  cursor: 'pointer',
                  transition: 'all 0.3s ease'
                }}
              >
                📝 Transactions
              </button>
              <button
                className={`nav-button ${activeTab === 'insights' ? 'active' : ''}`}
                onClick={() => setActiveTab('insights')}
                style={{
                  display: 'block',
                  width: '100%',
                  padding: '12px 16px',
                  marginBottom: '8px',
                  border: 'none',
                  borderRadius: '6px',
                  backgroundColor: activeTab === 'insights' ? '#3b82f6' : '#f3f4f6',
                  color: activeTab === 'insights' ? 'white' : '#374151',
                  fontWeight: '500',
                  cursor: 'pointer',
                  transition: 'all 0.3s ease'
                }}
              >
                💡 Insights
              </button>
            </div>
          </div>

          {/* Main Content Area */}
          <div className="col-12 col-md-10">
            {activeTab === 'dashboard' && (
              <div className="fade-in">
                <Dashboard transactions={transactionsHook} role={roleHook} />
              </div>
            )}
            {activeTab === 'transactions' && (
              <div className="fade-in">
                <Transactions transactions={transactionsHook} role={roleHook} />
              </div>
            )}
            {activeTab === 'insights' && (
              <div className="fade-in">
                <Insights transactions={transactionsHook} />
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

export default App;

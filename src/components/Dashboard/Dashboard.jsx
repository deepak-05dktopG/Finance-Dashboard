import './Dashboard.css';
import SummaryCards from './SummaryCards';
import BalanceTrend from './BalanceTrend';
import SpendingBreakdown from './SpendingBreakdown';

function Dashboard({ transactions }) {
  return (
    <div className="dashboard">
      <h2 className="section-title">Dashboard Overview</h2>
      
      {/* Summary Cards */}
      <SummaryCards transactions={transactions} />

      {/* Charts Section */}
      <div className="row" style={{ marginTop: '24px', marginBottom: '24px' }}>
        <div className="col-12 col-lg-6">
          <div className="chart-card">
            <h3 className="chart-title">Balance Trend</h3>
            <p className="chart-subtitle">Your balance over the last 90 days</p>
            <BalanceTrend transactions={transactions} />
          </div>
        </div>

        <div className="col-12 col-lg-6">
          <div className="chart-card">
            <h3 className="chart-title">Spending Breakdown</h3>
            <p className="chart-subtitle">Expenses by category</p>
            <SpendingBreakdown transactions={transactions} />
          </div>
        </div>
      </div>
    </div>
  );
}

export default Dashboard;

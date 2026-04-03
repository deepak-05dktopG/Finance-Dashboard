import './Insights.css';
import { formatCurrency, formatPercentage, calculatePercentChange } from '../../utils/numberUtils';
import { getMonthName } from '../../utils/dateUtils';

function Insights({ transactions }) {
  const summary = transactions.getSummary();
  const spendingData = transactions.getSpendingByCategory();
  const monthlyComparison = transactions.getMonthlyComparison();

  // Calculate highest spending category
  const highestCategory = spendingData.length > 0 ? spendingData[0] : null;
  const highestCategoryPercentage = highestCategory && summary.totalExpenses > 0
    ? (highestCategory.value / summary.totalExpenses) * 100
    : 0;

  // Calculate income to expense ratio
  const incomeToExpenseRatio = summary.totalIncome > 0
    ? (summary.totalExpenses / summary.totalIncome) * 100
    : 0;

  // Calculate average transaction
  const avgTransaction = summary.transactionCount > 0
    ? summary.balance / summary.transactionCount
    : 0;

  // Calculate total remaining budget (if we assume 0 is target)
  const savingsRate = summary.totalIncome > 0
    ? (summary.balance / summary.totalIncome) * 100
    : 0;

  const insights = [
    {
      title: 'Highest Spending Category',
      icon: '🏆',
      data: highestCategory
        ? `${highestCategory.name} - ${formatCurrency(highestCategory.value)} (${highestCategoryPercentage.toFixed(1)}%)`
        : 'No expense data',
      color: 'primary'
    },
    {
      title: 'Monthly Spending Trend',
      icon: '📊',
      data:
        monthlyComparison.lastMonth > 0
          ? `You spent ${monthlyComparison.percentChange > 0 ? 'more' : 'less'} this month (${Math.abs(monthlyComparison.percentChange).toFixed(1)}%)`
          : 'Compare with last month',
      color: monthlyComparison.percentChange > 0 ? 'warning' : 'success'
    },
    {
      title: 'Income to Expense Ratio',
      icon: '⚖️',
      data: `${incomeToExpenseRatio.toFixed(1)}% of income is spent`,
      color: incomeToExpenseRatio > 80 ? 'danger' : incomeToExpenseRatio > 60 ? 'warning' : 'success'
    },
    {
      title: 'Savings Rate',
      icon: '💰',
      data: `You're saving ${savingsRate.toFixed(1)}% of your income`,
      color: savingsRate > 0 ? 'success' : 'danger'
    },
    {
      title: 'Total Categories',
      icon: '🏷️',
      data: `Spending across ${spendingData.length} categories`,
      color: 'info'
    },
    {
      title: 'Total Transactions',
      icon: '📝',
      data: `${summary.transactionCount} transactions recorded`,
      color: 'secondary'
    }
  ];

  // Expense categories breakdown
  const topExpenseCategories = spendingData.slice(0, 5);

  return (
    <div className="insights-container">
      <h2 className="section-title">💡 Financial Insights</h2>

      {/* Key Insights Cards */}
      <div className="insights-grid">
        {insights.map((insight, idx) => (
          <div key={idx} className={`insight-card insight-${insight.color}`}>
            <div className="insight-icon">{insight.icon}</div>
            <div className="insight-content">
              <h3 className="insight-title">{insight.title}</h3>
              <p className="insight-data">{insight.data}</p>
            </div>
          </div>
        ))}
      </div>

      {/* Top Expense Categories */}
      {topExpenseCategories.length > 0 && (
        <div className="detailed-insights">
          <div className="row">
            <div className="col-12 col-lg-6">
              <div className="insight-detail-card">
                <h3 className="detail-title">📌 Top Spending Categories</h3>
                <div className="category-list">
                  {topExpenseCategories.map((category, idx) => (
                    <div key={idx} className="category-item">
                      <div className="category-rank">{idx + 1}</div>
                      <div className="category-info">
                        <div className="category-name">{category.name}</div>
                        <div className="category-percentage">
                          {((category.value / summary.totalExpenses) * 100).toFixed(1)}% of expenses
                        </div>
                      </div>
                      <div className="category-amount">
                        {formatCurrency(category.value)}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <div className="col-12 col-lg-6">
              <div className="insight-detail-card">
                <h3 className="detail-title">💵 Financial Summary</h3>
                <div className="summary-items">
                  <div className="summary-item">
                    <span className="summary-label">Total Income:</span>
                    <span className="summary-value income">
                      {formatCurrency(summary.totalIncome)}
                    </span>
                  </div>
                  <div className="summary-item">
                    <span className="summary-label">Total Expenses:</span>
                    <span className="summary-value expense">
                      {formatCurrency(summary.totalExpenses)}
                    </span>
                  </div>
                  <div className="summary-item total">
                    <span className="summary-label">Net Balance:</span>
                    <span className="summary-value balance">
                      {formatCurrency(summary.balance)}
                    </span>
                  </div>
                  <div className="summary-item">
                    <span className="summary-label">Avg Transaction:</span>
                    <span className="summary-value">
                      {formatCurrency(avgTransaction)}
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Tips & Recommendations */}
      <div className="tips-card">
        <h3 className="detail-title">💡 Tips for Better Financial Health</h3>
        <ul className="tips-list">
          {savingsRate < 10 && (
            <li>🎯 Consider setting a goal to increase your savings rate. Aim for at least 20% of your income.</li>
          )}
          {incomeToExpenseRatio > 80 && (
            <li>⚠️ Your expenses are high relative to income. Look for areas to cut back.</li>
          )}
          {highestCategory && highestCategoryPercentage > 40 && (
            <li>📊 {highestCategory.name} is your biggest expense. Consider if you can reduce spending in this category.</li>
          )}
          {spendingData.length < 5 && (
            <li>📝 Track different categories to better understand your spending patterns.</li>
          )}
          <li>✅ Review your transactions regularly to stay on top of your finances.</li>
        </ul>
      </div>
    </div>
  );
}

export default Insights;

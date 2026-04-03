import './SummaryCards.css';
import { formatCurrency } from '../../utils/numberUtils';

function SummaryCards({ transactions }) {
  const summary = transactions.getSummary();

  const cards = [
    {
      title: 'Total Balance',
      amount: summary.balance,
      icon: '💵',
      color: 'primary',
      description: 'Income - Expenses'
    },
    {
      title: 'Total Income',
      amount: summary.totalIncome,
      icon: '📈',
      color: 'success',
      description: 'All income sources'
    },
    {
      title: 'Total Expenses',
      amount: summary.totalExpenses,
      icon: '📉',
      color: 'danger',
      description: 'All expenses'
    }
  ];

  return (
    <div className="summary-cards-container">
      <div className="row">
        {cards.map((card) => (
          <div key={card.title} className="col-12 col-md-6 col-lg-4 mb-3">
            <div className={`summary-card summary-card-${card.color}`}>
              <div className="card-icon">{card.icon}</div>
              <div className="card-content">
                <p className="card-title">{card.title}</p>
                <p className="card-amount">{formatCurrency(card.amount)}</p>
                <p className="card-description">{card.description}</p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default SummaryCards;

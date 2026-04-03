import './TransactionsList.css';
import { formatCurrency, getStatusBadgeStyle } from '../../utils/numberUtils';
import { formatDateShort } from '../../utils/dateUtils';

function TransactionsList({ transactions, role, onEdit, onDelete }) {
  if (transactions.length === 0) {
    return (
      <div className="empty-state">
        <div className="empty-state-icon">📭</div>
        <h3 className="empty-state-title">No Transactions Found</h3>
        <p className="empty-state-text">
          Try adjusting your filters or add a new transaction to get started
        </p>
      </div>
    );
  }

  return (
    <div className="transactions-list-wrapper">
      <div className="transactions-list">
        {transactions.map((transaction) => (
          <div key={transaction.id} className="transaction-row">
            <div className="row-main">
              <div className="col-left">
                <div className="date-category">
                  <div className="transaction-date">
                    {formatDateShort(transaction.date)}
                  </div>
                  <div className="transaction-category">
                    {transaction.category}
                  </div>
                </div>
                <div className="transaction-description">
                  {transaction.description}
                </div>
              </div>

              <div className="col-middle">
                <div
                  style={getStatusBadgeStyle(transaction.type)}
                >
                  {transaction.type === 'income' ? '📈' : '📉'} {transaction.type}
                </div>
              </div>

              <div className="col-right">
                <div
                  className="transaction-amount"
                  style={{
                    color: transaction.type === 'income' ? '#10b981' : '#ef4444'
                  }}
                >
                  {transaction.type === 'income' ? '+' : '-'}
                  {formatCurrency(transaction.amount)}
                </div>

                {role.isAdmin && (
                  <div className="transaction-actions">
                    <button
                      className="btn-icon btn-edit"
                      onClick={() => onEdit(transaction.id)}
                      title="Edit"
                    >
                      ✏️
                    </button>
                    <button
                      className="btn-icon btn-delete"
                      onClick={() => {
                        if (confirm('Are you sure? This cannot be undone.')) {
                          onDelete(transaction.id);
                        }
                      }}
                      title="Delete"
                    >
                      🗑️
                    </button>
                  </div>
                )}
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="transactions-summary">
        <p className="summary-text">
          Showing {transactions.length} transaction{transactions.length !== 1 ? 's' : ''}
        </p>
      </div>
    </div>
  );
}

export default TransactionsList;

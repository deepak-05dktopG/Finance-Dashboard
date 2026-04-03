import { useState } from 'react';
import './Transactions.css';
import TransactionFilters from './TransactionFilters';
import AdvancedFilters from './AdvancedFilters';
import TransactionsList from './TransactionsList';
import TransactionForm from './TransactionForm';

function Transactions({ transactions, role }) {
  const [showForm, setShowForm] = useState(false);
  const [editingId, setEditingId] = useState(null);

  const filteredTransactions = transactions.getFilteredTransactions();

  const handleAddNew = () => {
    setEditingId(null);
    setShowForm(true);
  };

  const handleEdit = (id) => {
    setEditingId(id);
    setShowForm(true);
  };

  const handleFormClose = () => {
    setShowForm(false);
    setEditingId(null);
  };

  return (
    <div className="transactions-container">
      <div className="transactions-header">
        <h2 className="section-title">Transactions</h2>
        {role.isAdmin && (
          <button
            className="btn btn-primary"
            onClick={handleAddNew}
            style={{ marginBottom: '0' }}
          >
            ➕ Add Transaction
          </button>
        )}
      </div>

      {/* Filters */}
      <TransactionFilters
        transactions={transactions}
        allCategories={transactions.getAllCategories()}
      />

      {/* Advanced Filters */}
      <AdvancedFilters
        filters={transactions.filters}
        setFilters={transactions.setFilters}
      />

      {/* Transaction List */}
      <TransactionsList
        transactions={filteredTransactions}
        role={role}
        onEdit={handleEdit}
        onDelete={transactions.deleteTransaction}
      />

      {/* Add/Edit Modal */}
      {showForm && (
        <TransactionForm
          transactions={transactions}
          editingId={editingId}
          onClose={handleFormClose}
          isAdmin={role.isAdmin}
        />
      )}
    </div>
  );
}

export default Transactions;

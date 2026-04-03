import './AdvancedFilters.css';

function AdvancedFilters({ filters, setFilters }) {
  const handleClearAdvanced = () => {
    setFilters({
      ...filters,
      dateFrom: '',
      dateTo: '',
      amountFrom: '',
      amountTo: ''
    });
  };

  return (
    <div className="advanced-filters-section">
      <details className="advanced-details">
        <summary className="advanced-summary">
          🔧 Advanced Filters
        </summary>

        <div className="advanced-filters-grid">
          {/* Date From */}
          <div className="filter-group">
            <label htmlFor="dateFrom">📅 From Date</label>
            <input
              id="dateFrom"
              type="date"
              value={filters.dateFrom || ''}
              onChange={(e) =>
                setFilters({ ...filters, dateFrom: e.target.value || '' })
              }
              className="form-control"
            />
          </div>

          {/* Date To */}
          <div className="filter-group">
            <label htmlFor="dateTo">📅 To Date</label>
            <input
              id="dateTo"
              type="date"
              value={filters.dateTo || ''}
              onChange={(e) =>
                setFilters({ ...filters, dateTo: e.target.value || '' })
              }
              className="form-control"
            />
          </div>

          {/* Amount From */}
          <div className="filter-group">
            <label htmlFor="amountFrom">₹ Min Amount</label>
            <input
              id="amountFrom"
              type="number"
              value={filters.amountFrom || ''}
              onChange={(e) =>
                setFilters({
                  ...filters,
                  amountFrom: e.target.value ? parseFloat(e.target.value) : ''
                })
              }
              className="form-control"
              placeholder="0"
            />
          </div>

          {/* Amount To */}
          <div className="filter-group">
            <label htmlFor="amountTo">₹ Max Amount</label>
            <input
              id="amountTo"
              type="number"
              value={filters.amountTo || ''}
              onChange={(e) =>
                setFilters({
                  ...filters,
                  amountTo: e.target.value ? parseFloat(e.target.value) : ''
                })
              }
              className="form-control"
              placeholder="Unlimited"
            />
          </div>

          {/* Clear Button */}
          <button
            onClick={handleClearAdvanced}
            className="btn btn-secondary"
            style={{ gridColumn: 'span 1' }}
          >
            Clear Filters
          </button>
        </div>
      </details>
    </div>
  );
}

export default AdvancedFilters;

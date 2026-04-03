import './TransactionFilters.css';

function TransactionFilters({ transactions, allCategories }) {
  return (
    <div className="filters-card">
      <h3 className="filters-title">🔍 Filters & Search</h3>
      
      <div className="filter-row">
        {/* Search */}
        <div className="filter-group">
          <label htmlFor="searchInput">Search Description</label>
          <input
            id="searchInput"
            type="text"
            placeholder="Search by description or category..."
            value={transactions.filters.searchText}
            onChange={(e) =>
              transactions.setFilters({
                ...transactions.filters,
                searchText: e.target.value
              })
            }
            className="form-control filter-input"
          />
        </div>

        {/* Category Filter */}
        <div className="filter-group">
          <label htmlFor="categoryFilter">Category</label>
          <select
            id="categoryFilter"
            value={transactions.filters.selectedCategory}
            onChange={(e) =>
              transactions.setFilters({
                ...transactions.filters,
                selectedCategory: e.target.value
              })
            }
            className="form-control filter-select"
          >
            <option value="all">All Categories</option>
            {allCategories.map((cat) => (
              <option key={cat} value={cat}>
                {cat}
              </option>
            ))}
          </select>
        </div>

        {/* Type Filter */}
        <div className="filter-group">
          <label htmlFor="typeFilter">Type</label>
          <select
            id="typeFilter"
            value={transactions.filters.selectedType}
            onChange={(e) =>
              transactions.setFilters({
                ...transactions.filters,
                selectedType: e.target.value
              })
            }
            className="form-control filter-select"
          >
            <option value="all">All Types</option>
            <option value="income">Income</option>
            <option value="expense">Expense</option>
          </select>
        </div>

        {/* Sort */}
        <div className="filter-group">
          <label htmlFor="sortSelect">Sort By</label>
          <select
            id="sortSelect"
            value={transactions.sortBy}
            onChange={(e) => transactions.setSortBy(e.target.value)}
            className="form-control filter-select"
          >
            <option value="date-desc">Newest First</option>
            <option value="date-asc">Oldest First</option>
            <option value="amount-desc">Highest Amount</option>
            <option value="amount-asc">Lowest Amount</option>
          </select>
        </div>
      </div>
    </div>
  );
}

export default TransactionFilters;

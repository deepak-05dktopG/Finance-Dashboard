/**
 * Utility functions for working with localStorage
 * Handles persistence of transactions and user preferences
 */

const STORAGE_KEYS = {
  TRANSACTIONS: 'finance_dashboard_transactions',
  ROLE: 'finance_dashboard_role',
  FILTERS: 'finance_dashboard_filters'
};

/**
 * Save transactions to localStorage
 */
export function saveTransactions(transactions) {
  try {
    localStorage.setItem(
      STORAGE_KEYS.TRANSACTIONS,
      JSON.stringify(
        transactions.map(t => ({
          ...t,
          date: t.date instanceof Date ? t.date.toISOString() : t.date
        }))
      )
    );
  } catch (error) {
    console.error('Failed to save transactions:', error);
  }
}

/**
 * Load transactions from localStorage
 */
export function loadTransactions() {
  try {
    const data = localStorage.getItem(STORAGE_KEYS.TRANSACTIONS);
    if (data) {
      return JSON.parse(data).map(t => ({
        ...t,
        date: new Date(t.date)
      }));
    }
  } catch (error) {
    console.error('Failed to load transactions:', error);
  }
  return null;
}

/**
 * Save current role preference
 */
export function saveRole(role) {
  try {
    localStorage.setItem(STORAGE_KEYS.ROLE, role);
  } catch (error) {
    console.error('Failed to save role:', error);
  }
}

/**
 * Load role preference
 */
export function loadRole() {
  try {
    return localStorage.getItem(STORAGE_KEYS.ROLE) || 'viewer';
  } catch (error) {
    console.error('Failed to load role:', error);
    return 'viewer';
  }
}

/**
 * Save filter preferences
 */
export function saveFilters(filters) {
  try {
    localStorage.setItem(STORAGE_KEYS.FILTERS, JSON.stringify(filters));
  } catch (error) {
    console.error('Failed to save filters:', error);
  }
}

/**
 * Load filter preferences
 */
export function loadFilters() {
  try {
    const data = localStorage.getItem(STORAGE_KEYS.FILTERS);
    if (data) {
      return JSON.parse(data);
    }
  } catch (error) {
    console.error('Failed to load filters:', error);
  }
  return {
    searchText: '',
    selectedCategory: 'all',
    selectedType: 'all'
  };
}

/**
 * Clear all stored data (useful for reset)
 */
export function clearAllData() {
  try {
    Object.values(STORAGE_KEYS).forEach(key => {
      localStorage.removeItem(key);
    });
  } catch (error) {
    console.error('Failed to clear data:', error);
  }
}

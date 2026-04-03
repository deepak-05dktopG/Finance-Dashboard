/**
 * Utility functions for number and currency formatting
 */

/**
 * Format a number as INR currency (e.g., ₹1,234.56)
 */
export function formatCurrency(amount) {
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    minimumFractionDigits: 0,
    maximumFractionDigits: 0
  }).format(amount);
}

/**
 * Format a number as a percentage (e.g., "45.2%")
 */
export function formatPercentage(value, decimals = 1) {
  return `${(value * 100).toFixed(decimals)}%`;
}

/**
 * Format large numbers with abbreviations (e.g., 1200 -> "1.2K")
 */
export function formatShortNumber(num) {
  if (num >= 1000000) {
    return (num / 1000000).toFixed(1) + 'M';
  }
  if (num >= 1000) {
    return (num / 1000).toFixed(1) + 'K';
  }
  return num.toFixed(0);
}

/**
 * Calculate percentage change between two values
 */
export function calculatePercentChange(newValue, oldValue) {
  if (oldValue === 0) return 0;
  return ((newValue - oldValue) / oldValue) * 100;
}

/**
 * Get a color based on value (positive = green, negative = red)
 */
export function getValueColor(value) {
  return value >= 0 ? '#22c55e' : '#ef4444';
}

/**
 * Get a badge color based on transaction type
 */
export function getTransactionTypeColor(type) {
  return type === 'income' ? '#10b981' : '#6b7280';
}

/**
 * Get a status badge style
 */
export function getStatusBadgeStyle(type) {
  const baseStyle = {
    padding: '4px 8px',
    borderRadius: '4px',
    fontSize: '12px',
    fontWeight: '600',
    textTransform: 'capitalize'
  };
  
  if (type === 'income') {
    return {
      ...baseStyle,
      backgroundColor: '#dcfce7',
      color: '#166534'
    };
  }
  
  return {
    ...baseStyle,
    backgroundColor: '#fecaca',
    color: '#7f1d1d'
  };
}

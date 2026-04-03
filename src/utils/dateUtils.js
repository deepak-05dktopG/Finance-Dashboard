/**
 * Utility functions for working with dates in the dashboard
 */

/**
 * Format a date as a readable string (e.g., "Jan 15, 2026")
 */
export function formatDate(date) {
  if (!(date instanceof Date)) {
    date = new Date(date);
  }
  return date.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
}

/**
 * Format date for display in transactions (shorter format)
 */
export function formatDateShort(date) {
  if (!(date instanceof Date)) {
    date = new Date(date);
  }
  return date.toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
}

/**
 * Get the start of a month
 */
export function getMonthStart(date = new Date()) {
  const d = new Date(date);
  d.setDate(1);
  d.setHours(0, 0, 0, 0);
  return d;
}

/**
 * Get the end of a month
 */
export function getMonthEnd(date = new Date()) {
  const d = new Date(date);
  d.setMonth(d.getMonth() + 1);
  d.setDate(0);
  d.setHours(23, 59, 59, 999);
  return d;
}

/**
 * Compare two months, return -1, 0, or 1
 */
export function compareMonths(date1, date2) {
  const d1 = new Date(date1);
  const d2 = new Date(date2);
  const m1 = d1.getFullYear() * 12 + d1.getMonth();
  const m2 = d2.getFullYear() * 12 + d2.getMonth();
  return m1 - m2;
}

/**
 * Get the last N days from today
 */
export function getLast(n, unit = 'days') {
  const end = new Date();
  const start = new Date();
  if (unit === 'days') {
    start.setDate(start.getDate() - n);
  } else if (unit === 'months') {
    start.setMonth(start.getMonth() - n);
  }
  return { start, end };
}

/**
 * Get formatted month name (e.g., "January 2026")
 */
export function getMonthName(date = new Date()) {
  const d = new Date(date);
  return d.toLocaleDateString('en-US', { month: 'long', year: 'numeric' });
}

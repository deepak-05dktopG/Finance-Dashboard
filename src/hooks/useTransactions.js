/**
 * Custom hook for managing transactions, filtering, and sorting
 * Handles CRUD operations and state management for transactions
 */

import { useState, useCallback, useEffect } from 'react';
import { saveTransactions, loadTransactions } from '../utils/storageUtils';
import { initialMockData } from '../data/mockData';

export function useTransactions() {
  const [transactions, setTransactions] = useState([]);
  const [filters, setFilters] = useState({
    searchText: '',
    selectedCategory: 'all',
    selectedType: 'all',
    dateFrom: '',
    dateTo: '',
    amountFrom: '',
    amountTo: ''
  });
  const [sortBy, setSortBy] = useState('date-desc');

  // Initialize from localStorage or use mock data
  useEffect(() => {
    const savedTransactions = loadTransactions();
    if (savedTransactions && savedTransactions.length > 0) {
      setTransactions(savedTransactions);
    } else {
      setTransactions(initialMockData);
      saveTransactions(initialMockData);
    }
  }, []);

  // Save to localStorage whenever transactions change
  useEffect(() => {
    if (transactions.length > 0) {
      saveTransactions(transactions);
    }
  }, [transactions]);

  /**
   * Add a new transaction
   */
  const addTransaction = useCallback((transaction) => {
    const newTransaction = {
      ...transaction,
      id: `${Date.now()}-${Math.random().toString(36).substr(2, 9)}`,
      date: new Date(transaction.date)
    };
    setTransactions(prev => [newTransaction, ...prev]);
    return newTransaction;
  }, []);

  /**
   * Edit an existing transaction
   */
  const editTransaction = useCallback((id, updates) => {
    setTransactions(prev =>
      prev.map(t =>
        t.id === id
          ? { ...t, ...updates, date: new Date(updates.date || t.date) }
          : t
      )
    );
  }, []);

  /**
   * Delete a transaction
   */
  const deleteTransaction = useCallback((id) => {
    setTransactions(prev => prev.filter(t => t.id !== id));
  }, []);

  /**
   * Delete all transactions (reset data)
   */
  const deleteAllTransactions = useCallback(() => {
    setTransactions([]);
  }, []);

  /**
   * Get all unique categories from transactions
   */
  const getAllCategories = useCallback(() => {
    const categories = new Set(transactions.map(t => t.category));
    return Array.from(categories).sort();
  }, [transactions]);

  /**
   * Apply filters and sorting to transactions
   */
  const getFilteredTransactions = useCallback(() => {
    let result = [...transactions];

    // Apply search filter
    if (filters.searchText) {
      const search = filters.searchText.toLowerCase();
      result = result.filter(t =>
        t.description.toLowerCase().includes(search) ||
        t.category.toLowerCase().includes(search)
      );
    }

    // Apply category filter
    if (filters.selectedCategory !== 'all') {
      result = result.filter(t => t.category === filters.selectedCategory);
    }

    // Apply type filter
    if (filters.selectedType !== 'all') {
      result = result.filter(t => t.type === filters.selectedType);
    }

    // Apply date from filter
    if (filters.dateFrom) {
      const fromDate = new Date(filters.dateFrom);
      result = result.filter(t => t.date >= fromDate);
    }

    // Apply date to filter
    if (filters.dateTo) {
      const toDate = new Date(filters.dateTo);
      toDate.setHours(23, 59, 59, 999); // Include entire day
      result = result.filter(t => t.date <= toDate);
    }

    // Apply amount from filter
    if (filters.amountFrom !== '' && filters.amountFrom !== null && filters.amountFrom !== undefined) {
      result = result.filter(t => t.amount >= filters.amountFrom);
    }

    // Apply amount to filter
    if (filters.amountTo !== '' && filters.amountTo !== null && filters.amountTo !== undefined) {
      result = result.filter(t => t.amount <= filters.amountTo);
    }

    // Apply sorting
    result.sort((a, b) => {
      switch (sortBy) {
        case 'date-asc':
          return a.date - b.date;
        case 'date-desc':
          return b.date - a.date;
        case 'amount-asc':
          return a.amount - b.amount;
        case 'amount-desc':
          return b.amount - a.amount;
        default:
          return b.date - a.date;
      }
    });

    return result;
  }, [transactions, filters, sortBy]);

  /**
   * Calculate summary statistics
   */
  const getSummary = useCallback(() => {
    const allTransactions = transactions;
    
    const totalIncome = allTransactions
      .filter(t => t.type === 'income')
      .reduce((sum, t) => sum + t.amount, 0);

    const totalExpenses = allTransactions
      .filter(t => t.type === 'expense')
      .reduce((sum, t) => sum + t.amount, 0);

    const balance = totalIncome - totalExpenses;

    return {
      balance,
      totalIncome,
      totalExpenses,
      transactionCount: allTransactions.length
    };
  }, [transactions]);

  /**
   * Get spending breakdown by category
   */
  const getSpendingByCategory = useCallback(() => {
    const categoryTotals = {};

    transactions
      .filter(t => t.type === 'expense')
      .forEach(t => {
        categoryTotals[t.category] = (categoryTotals[t.category] || 0) + t.amount;
      });

    return Object.entries(categoryTotals)
      .map(([name, value]) => ({ name, value }))
      .sort((a, b) => b.value - a.value);
  }, [transactions]);

  /**
   * Get balance trend over time (daily)
   */
  const getBalanceTrend = useCallback(() => {
    const dailyBalances = {};
    let runningBalance = 0;

    // Sort by date ascending
    const sortedTransactions = [...transactions].sort((a, b) => a.date - b.date);

    sortedTransactions.forEach(t => {
      const dateKey = t.date.toISOString().split('T')[0];
      const amount = t.type === 'income' ? t.amount : -t.amount;
      
      if (!dailyBalances[dateKey]) {
        dailyBalances[dateKey] = {};
      }
      runningBalance += amount;
      dailyBalances[dateKey].balance = runningBalance;
    });

    // Convert to array format for charting
    return Object.entries(dailyBalances)
      .map(([date, data]) => ({
        date,
        balance: Math.round(data.balance * 100) / 100
      }))
      .slice(-90); // Last 90 days
  }, [transactions]);

  /**
   * Get monthly comparison
   */
  const getMonthlyComparison = useCallback(() => {
    const today = new Date();
    const currentMonth = today.getMonth();
    const currentYear = today.getFullYear();

    const currentMonthStart = new Date(currentYear, currentMonth, 1);
    const lastMonthStart = new Date(currentYear, currentMonth - 1, 1);
    const lastMonthEnd = new Date(currentYear, currentMonth, 0);

    const currentMonthExpenses = transactions
      .filter(t => {
        const tDate = new Date(t.date);
        return t.type === 'expense' && tDate >= currentMonthStart;
      })
      .reduce((sum, t) => sum + t.amount, 0);

    const lastMonthExpenses = transactions
      .filter(t => {
        const tDate = new Date(t.date);
        return t.type === 'expense' && tDate >= lastMonthStart && tDate <= lastMonthEnd;
      })
      .reduce((sum, t) => sum + t.amount, 0);

    const percentChange = lastMonthExpenses === 0
      ? 0
      : ((currentMonthExpenses - lastMonthExpenses) / lastMonthExpenses) * 100;

    return {
      currentMonth: currentMonthExpenses,
      lastMonth: lastMonthExpenses,
      percentChange
    };
  }, [transactions]);

  return {
    transactions,
    filters,
    setFilters,
    sortBy,
    setSortBy,
    addTransaction,
    editTransaction,
    deleteTransaction,
    deleteAllTransactions,
    getFilteredTransactions,
    getAllCategories,
    getSummary,
    getSpendingByCategory,
    getBalanceTrend,
    getMonthlyComparison
  };
}

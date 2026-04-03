/**
 * Mock API service - simulates real API calls with delays
 * Replace with actual API when backend is ready
 */

const DELAY = 300; // Simulate network delay

export const mockAPI = {
  // Get all transactions
  async getTransactions() {
    await new Promise(resolve => setTimeout(resolve, DELAY));
    return {
      success: true,
      data: [],
      message: 'Transactions fetched from API'
    };
  },

  // Create transaction
  async createTransaction(transaction) {
    await new Promise(resolve => setTimeout(resolve, DELAY));
    return {
      success: true,
      data: { ...transaction, id: `${Date.now()}-${Math.random().toString(36).substr(2, 9)}` },
      message: 'Transaction created successfully'
    };
  },

  // Update transaction
  async updateTransaction(id, updates) {
    await new Promise(resolve => setTimeout(resolve, DELAY));
    return {
      success: true,
      data: { ...updates, id },
      message: 'Transaction updated successfully'
    };
  },

  // Delete transaction
  async deleteTransaction(id) {
    await new Promise(resolve => setTimeout(resolve, DELAY));
    return {
      success: true,
      message: 'Transaction deleted successfully'
    };
  },

  // Get summary/dashboard data
  async getSummary(transactions) {
    await new Promise(resolve => setTimeout(resolve, DELAY));
    
    const totalIncome = transactions
      .filter(t => t.type === 'income')
      .reduce((sum, t) => sum + t.amount, 0);

    const totalExpenses = transactions
      .filter(t => t.type === 'expense')
      .reduce((sum, t) => sum + t.amount, 0);

    return {
      success: true,
      data: {
        balance: totalIncome - totalExpenses,
        totalIncome,
        totalExpenses,
        transactionCount: transactions.length
      },
      message: 'Summary calculated'
    };
  },

  // Get insights
  async getInsights(transactions) {
    await new Promise(resolve => setTimeout(resolve, DELAY));
    return {
      success: true,
      data: { 
        insights: 'Insights calculated from transactions',
        timestamp: new Date().toISOString()
      },
      message: 'Insights fetched'
    };
  }
};

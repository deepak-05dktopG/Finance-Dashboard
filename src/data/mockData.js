/**
 * Mock data generator for the finance dashboard
 * Creates realistic transaction data for the past 90 days
 */

const categories = ['Food', 'Transport', 'Salary', 'Utilities', 'Entertainment', 'Healthcare', 'Shopping', 'Other'];

/**
 * Generate a date relative to today
 */
function getDateFromNow(daysAgo) {
  const date = new Date();
  date.setDate(date.getDate() - daysAgo);
  return date;
}

/**
 * Create mock transactions for the dashboard
 * Each transaction has id, date, amount, category, type (income/expense), and description
 */
function generateMockTransactions() {
  const transactions = [];
  
  // Generate salary income on the 1st of the month
  for (let i = 0; i < 3; i++) {
    const daysAgo = i * 30 + 15;
    if (daysAgo < 90) {
      transactions.push({
        id: `sal-${i}`,
        date: getDateFromNow(daysAgo),
        amount: 290000,
        category: 'Salary',
        type: 'income',
        description: 'Monthly salary'
      });
    }
  }

  // Generate random expenses (realistic Indian spending patterns)
  const expensePatterns = [
    { category: 'Food', min: 300, max: 1200, frequency: 0.5 },        // Daily meals, groceries
    { category: 'Transport', min: 50, max: 500, frequency: 0.35 },     // Auto, cab, metro
    { category: 'Entertainment', min: 200, max: 1500, frequency: 0.2 }, // Movies, dining out
    { category: 'Shopping', min: 500, max: 5000, frequency: 0.15 },    // Clothes, essentials
    { category: 'Utilities', min: 2000, max: 4000, frequency: 0.08 },  // Electricity, water, internet
    { category: 'Healthcare', min: 500, max: 3000, frequency: 0.06 },  // Medicines, checkups
    { category: 'Other', min: 100, max: 2000, frequency: 0.2 }         // Miscellaneous
  ];

  let transactionId = 0;
  for (let day = 0; day < 90; day++) {
    expensePatterns.forEach(pattern => {
      if (Math.random() < pattern.frequency) {
        const amount = Math.floor(Math.random() * (pattern.max - pattern.min + 1)) + pattern.min;
        transactions.push({
          id: `exp-${transactionId++}`,
          date: getDateFromNow(day),
          amount: amount,
          category: pattern.category,
          type: 'expense',
          description: `${pattern.category} expense`
        });
      }
    });
  }

  // Add a few bonus/random income transactions
  transactions.push({
    id: 'bonus-1',
    date: getDateFromNow(45),
    amount: 41500,
    category: 'Salary',
    type: 'income',
    description: 'Freelance project payment'
  });

  transactions.push({
    id: 'bonus-2',
    date: getDateFromNow(20),
    amount: 20750,
    category: 'Other',
    type: 'income',
    description: 'Refund received'
  });

  return transactions.sort((a, b) => b.date - a.date);
}

export const initialMockData = generateMockTransactions();

/**
 * Get default data summary for first-time users
 */
export function getDefaultDashboardState() {
  return {
    transactions: initialMockData,
    role: 'viewer', // Can be 'viewer' or 'admin'
    filters: {
      searchText: '',
      selectedCategory: 'all',
      selectedType: 'all'
    },
    sortBy: 'date-desc' // 'date-asc', 'date-desc', 'amount-asc', 'amount-desc'
  };
}

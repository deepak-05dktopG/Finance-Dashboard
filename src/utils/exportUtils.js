/**
 * Export utilities for CSV and JSON formats
 * Allows users to download and import their financial data
 */

/**
 * Export transactions to CSV format
 */
export function exportToCSV(transactions, filename = 'transactions.csv') {
  if (!transactions || transactions.length === 0) {
    alert('❌ No transactions to export');
    return;
  }

  try {
    // CSV headers
    const headers = ['Date', 'Description', 'Category', 'Type', 'Amount (₹)'];
    
    // CSV rows
    const rows = transactions.map(t => [
      new Date(t.date).toLocaleDateString('en-IN'),
      `"${t.description}"`,
      t.category,
      t.type.charAt(0).toUpperCase() + t.type.slice(1),
      t.amount
    ]);

    // Combine headers and rows
    const csvContent = [
      headers.join(','),
      ...rows.map(row => row.join(','))
    ].join('\n');

    // Create blob and download
    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const link = document.createElement('a');
    const url = URL.createObjectURL(blob);
    
    link.setAttribute('href', url);
    link.setAttribute('download', filename);
    link.style.visibility = 'hidden';
    
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);

    alert(`✅ Exported ${transactions.length} transactions to ${filename}`);
  } catch (error) {
    alert(`❌ Error exporting CSV: ${error.message}`);
  }
}

/**
 * Export transactions to JSON format
 */
export function exportToJSON(transactions, filename = 'transactions.json') {
  if (!transactions || transactions.length === 0) {
    alert('❌ No transactions to export');
    return;
  }

  try {
    const data = {
      exportDate: new Date().toISOString(),
      appVersion: '1.0.0',
      totalTransactions: transactions.length,
      totalIncome: transactions
        .filter(t => t.type === 'income')
        .reduce((sum, t) => sum + t.amount, 0),
      totalExpenses: transactions
        .filter(t => t.type === 'expense')
        .reduce((sum, t) => sum + t.amount, 0),
      transactions: transactions.map(t => ({
        ...t,
        date: t.date.toISOString()
      }))
    };

    const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
    const link = document.createElement('a');
    const url = URL.createObjectURL(blob);
    
    link.setAttribute('href', url);
    link.setAttribute('download', filename);
    link.style.visibility = 'hidden';
    
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);

    alert(`✅ Exported ${transactions.length} transactions to ${filename}`);
  } catch (error) {
    alert(`❌ Error exporting JSON: ${error.message}`);
  }
}

/**
 * Import transactions from JSON file
 */
export function importFromJSON(file) {
  return new Promise((resolve, reject) => {
    if (!file) {
      reject(new Error('No file selected'));
      return;
    }

    const reader = new FileReader();
    
    reader.onload = (event) => {
      try {
        const data = JSON.parse(event.target.result);
        
        if (!data.transactions || !Array.isArray(data.transactions)) {
          throw new Error('Invalid JSON format: missing transactions array');
        }

        const transactions = data.transactions.map(t => ({
          ...t,
          date: new Date(t.date)
        }));

        resolve(transactions);
      } catch (error) {
        reject(new Error(`Invalid JSON file: ${error.message}`));
      }
    };

    reader.onerror = () => {
      reject(new Error('Could not read file'));
    };

    reader.readAsText(file);
  });
}

/**
 * Generate filename with current date
 */
export function generateFilename(format) {
  const date = new Date().toISOString().split('T')[0];
  const ext = format === 'csv' ? 'csv' : 'json';
  return `finance-dashboard-${date}.${ext}`;
}

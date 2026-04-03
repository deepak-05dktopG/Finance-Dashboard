import { useRef } from 'react';
import { exportToCSV, exportToJSON, importFromJSON } from '../utils/exportUtils';

function DataManagement({ transactions }) {
  const fileInputRef = useRef(null);

  const handleExportCSV = () => {
    const filtered = transactions.getFilteredTransactions();
    exportToCSV(filtered);
  };

  const handleExportJSON = () => {
    const filtered = transactions.getFilteredTransactions();
    const summary = transactions.getSummary();
    exportToJSON(filtered, summary);
  };

  const handleImportJSON = () => {
    fileInputRef.current?.click();
  };

  const handleFileSelect = async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;

    try {
      const importedTransactions = await importFromJSON(file);
      
      // Clear existing and add imported
      transactions.deleteAllTransactions?.();
      importedTransactions.forEach(t => {
        transactions.addTransaction(t);
      });
      
      alert(`✅ Successfully imported ${importedTransactions.length} transactions`);
    } catch (error) {
      alert(`❌ Import failed: ${error.message}`);
    }

    // Reset file input
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
  };

  const handleResetData = () => {
    if (window.confirm('⚠️  Are you sure? This will delete all transactions permanently!')) {
      transactions.deleteAllTransactions?.();
      alert('✅ All data has been reset');
    }
  };

  return (
    <div className="data-management-dropdown">
      <div className="dropdown">
        <button
          className="btn btn-outline-secondary dropdown-toggle"
          type="button"
          data-bs-toggle="dropdown"
          aria-expanded="false"
          title="Data Management"
        >
          📊 Data
        </button>
        <ul className="dropdown-menu dropdown-menu-end">
          <li>
            <button
              className="dropdown-item"
              onClick={handleExportCSV}
              type="button"
            >
              📥 Export as CSV
            </button>
          </li>
          <li>
            <button
              className="dropdown-item"
              onClick={handleExportJSON}
              type="button"
            >
              📄 Export as JSON
            </button>
          </li>
          <li>
            <hr className="dropdown-divider" />
          </li>
          <li>
            <button
              className="dropdown-item"
              onClick={handleImportJSON}
              type="button"
            >
              📤 Import JSON
            </button>
          </li>
          <li>
            <hr className="dropdown-divider" />
          </li>
          <li>
            <button
              className="dropdown-item text-danger"
              onClick={handleResetData}
              type="button"
            >
              🗑️  Reset All Data
            </button>
          </li>
        </ul>
      </div>

      {/* Hidden file input for import */}
      <input
        ref={fileInputRef}
        type="file"
        accept=".json"
        onChange={handleFileSelect}
        style={{ display: 'none' }}
      />
    </div>
  );
}

export default DataManagement;

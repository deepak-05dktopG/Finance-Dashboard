import './Header.css';
import DataManagement from '../DataManagement';

function Header({ role, transactions, darkMode }) {
  return (
    <header className="header">
      <div className="header-container">
        <div className="header-left">
          <h1 className="header-title">
            <span className="logo-icon">💰</span>
            Finance Dashboard
          </h1>
          <p className="header-subtitle">Track your income and expenses</p>
        </div>

        <div className="header-right">
          <DataManagement transactions={transactions} />

          <button
            onClick={darkMode.toggleDarkMode}
            className="btn btn-outline-secondary"
            title={darkMode.isDarkMode ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
            aria-label="Toggle dark mode"
          >
            {darkMode.isDarkMode ? '☀️ Light' : '🌙 Dark'}
          </button>

          <div className="role-selector">
            <label htmlFor="roleSelect" className="role-label">
              Current Role:
            </label>
            <select
              id="roleSelect"
              value={role.role}
              onChange={(e) => role.setRole(e.target.value)}
              className="role-dropdown"
            >
              <option value="viewer">👁️ Viewer (Read-only)</option>
              <option value="admin">⚙️ Admin (Can edit)</option>
            </select>
          </div>

          <div className="role-badge">
            {role.isAdmin ? (
              <span className="badge-admin">Admin Mode</span>
            ) : (
              <span className="badge-viewer">Viewer Mode</span>
            )}
          </div>
        </div>
      </div>
    </header>
  );
}

export default Header;

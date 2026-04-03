import { PieChart, Pie, Cell, Legend, Tooltip, ResponsiveContainer } from 'recharts';
import { formatCurrency, formatPercentage } from '../../utils/numberUtils';

const COLORS = [
  '#3b82f6', // Blue
  '#10b981', // Green
  '#f59e0b', // Amber
  '#ef4444', // Red
  '#8b5cf6', // Purple
  '#ec4899', // Pink
  '#06b6d4', // Cyan
  '#14b8a6'  // Teal
];

function SpendingBreakdown({ transactions }) {
  const spendingData = transactions.getSpendingByCategory();

  if (!spendingData || spendingData.length === 0) {
    return (
      <div className="empty-state">
        <p className="empty-state-text">No expense data available</p>
      </div>
    );
  }

  const totalSpending = spendingData.reduce((sum, item) => sum + item.value, 0);

  return (
    <ResponsiveContainer width="100%" height={300}>
      <PieChart>
        <Pie
          data={spendingData}
          cx="50%"
          cy="50%"
          labelLine={false}
          label={({ name, value }) => {
            const percentage = ((value / totalSpending) * 100).toFixed(1);
            return `${name} ${percentage}%`;
          }}
          outerRadius={80}
          fill="#8884d8"
          dataKey="value"
        >
          {spendingData.map((entry, index) => (
            <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
          ))}
        </Pie>
        <Tooltip
          formatter={(value) => formatCurrency(value)}
          contentStyle={{
            backgroundColor: '#1f2937',
            border: 'none',
            borderRadius: '6px',
            color: 'white'
          }}
        />
        <Legend />
      </PieChart>
    </ResponsiveContainer>
  );
}

export default SpendingBreakdown;

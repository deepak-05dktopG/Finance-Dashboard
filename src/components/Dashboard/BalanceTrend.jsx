import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { formatDate, formatDateShort } from '../../utils/dateUtils';
import { formatCurrency } from '../../utils/numberUtils';

function BalanceTrend({ transactions }) {
  const balanceTrend = transactions.getBalanceTrend();

  if (!balanceTrend || balanceTrend.length === 0) {
    return (
      <div className="empty-state">
        <p className="empty-state-text">No balance data available</p>
      </div>
    );
  }

  // Format data for display (show every 7th day to avoid crowding)
  const displayData = balanceTrend.filter((_, idx) => idx % 7 === 0 || idx === balanceTrend.length - 1);

  return (
    <ResponsiveContainer width="100%" height={300}>
      <LineChart
        data={balanceTrend}
        margin={{ top: 5, right: 30, left: 0, bottom: 5 }}
      >
        <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
        <XAxis
          dataKey="date"
          tick={{ fontSize: 12 }}
          stroke="#9ca3af"
          tickFormatter={(date) => {
            const d = new Date(date);
            return `${d.getMonth() + 1}/${d.getDate()}`;
          }}
        />
        <YAxis
          tick={{ fontSize: 12 }}
          stroke="#9ca3af"
          tickFormatter={(value) => `₹${(value / 100000).toFixed(1)}L`}
        />
        <Tooltip
          formatter={(value) => formatCurrency(value)}
          contentStyle={{
            backgroundColor: '#1f2937',
            border: 'none',
            borderRadius: '6px',
            color: 'white'
          }}
          cursor={{ fill: 'rgba(59, 130, 246, 0.1)' }}
        />
        <Line
          type="monotone"
          dataKey="balance"
          stroke="#3b82f6"
          strokeWidth={3}
          dot={false}
          isAnimationActive={true}
        />
      </LineChart>
    </ResponsiveContainer>
  );
}

export default BalanceTrend;

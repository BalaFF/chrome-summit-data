import React from 'react';
import { LineChart, Line, XAxis, YAxis, ResponsiveContainer } from 'recharts';
import { format } from 'date-fns';
import * as Icons from 'lucide-react';

const Icon = ({ name, ...props }) => {
  const LucideIcon = Icons?.[name] || Icons.HelpCircle;
  return <LucideIcon {...props} />;
};

export default function MiniHistory({ historyData = [] }) {
  const chartData = historyData.slice(-14).map(d => ({
    date: format(new Date(d.date), 'MMM dd'),
    price: d.pricePerGram || d.price
  }));

  const recent = historyData.slice(-5).reverse();

  return (
    <div className="bg-white rounded-lg shadow-soft border border-gray-100 p-4 md:p-6 font-['Inter']">
      <div className="flex items-center gap-3 mb-4">
        <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-[#5E6AD2]/20 to-[#5E6AD2]/10 flex items-center justify-center">
          <Icon name="TrendingUp" className="w-4 h-4 text-[#5E6AD2]" />
        </div>
        <h3 className="text-gray-900 text-lg font-semibold">Recent History</h3>
      </div>

      <div className="h-32 mb-4">
        <ResponsiveContainer width="100%" height="100%">
          <LineChart data={chartData} margin={{ top: 5, right: 5, left: -20, bottom: 5 }}>
            <XAxis dataKey="date" hide />
            <YAxis hide />
            <Line
              type="monotone"
              dataKey="price"
              stroke="#5E6AD2"
              strokeWidth={2}
              dot={false}
            />
          </LineChart>
        </ResponsiveContainer>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b border-gray-200">
              <th className="text-left py-2 text-gray-600 font-medium">Date</th>
              <th className="text-right py-2 text-gray-600 font-medium">Price/g</th>
              <th className="text-right py-2 text-gray-600 font-medium">Price/oz</th>
            </tr>
          </thead>
          <tbody>
            {recent.map((d, i) => (
              <tr key={i} className="border-b border-gray-100 last:border-0">
                <td className="py-2 text-gray-900">{format(new Date(d.date), 'MMM dd')}</td>
                <td className="py-2 text-right text-gray-900 font-medium">${(d.pricePerGram || 0).toFixed(2)}</td>
                <td className="py-2 text-right text-gray-900 font-medium">${(d.pricePerOunce || 0).toFixed(2)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
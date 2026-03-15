import React from 'react';
import { LineChart, Line, XAxis, YAxis, ResponsiveContainer, Tooltip } from 'recharts';
import { format } from 'date-fns';
import * as Icons from 'lucide-react';

const Icon = ({ name, ...props }) => {
  const LucideIcon = Icons?.[name] || Icons.HelpCircle;
  return <LucideIcon {...props} />;
};

const formatPrice = (price) =>
  new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    minimumFractionDigits: 2,
    maximumFractionDigits: 2
  }).format(price);

export default function MiniDashboard({ currentPrice, prediction, historyData }) {
  const chartData = (historyData || []).slice(-7).map((d) => ({
    date: format(new Date(d.date), 'MMM dd'),
    price: d.pricePerGram || d.price
  }));

  return (
    <div className="bg-white rounded-lg shadow-soft border border-gray-200 p-4 md:p-6 font-['Inter']">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 md:gap-6">
        <div className="md:col-span-2">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-gray-900 text-lg font-semibold">7-Day Trend</h3>
            <div className="flex items-center gap-2 text-sm text-gray-600">
              <Icon name="TrendingUp" className="w-4 h-4 text-[#5E6AD2]" />
              <span>Live</span>
            </div>
          </div>
          <div className="h-32">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={chartData} margin={{ top: 5, right: 5, left: -20, bottom: 5 }}>
                <XAxis dataKey="date" tick={{ fontSize: 12, fill: '#6b7280' }} axisLine={false} tickLine={false} />
                <YAxis tick={{ fontSize: 12, fill: '#6b7280' }} axisLine={false} tickLine={false} tickFormatter={(v) => `$${v}`} />
                <Tooltip
                  contentStyle={{ backgroundColor: '#eef1f8', border: '1px solid #d1d5db', borderRadius: '8px', fontSize: '12px' }}
                  formatter={(v) => [`$${v}`, 'Price']}
                />
                <Line type="monotone" dataKey="price" stroke="#5E6AD2" strokeWidth={2} dot={false} />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="space-y-4">
          <div className="bg-gray-50 rounded-lg p-4 border border-gray-200">
            <div className="flex items-center gap-2 mb-2">
              <Icon name="DollarSign" className="w-4 h-4 text-[#5E6AD2]" />
              <span className="text-gray-600 text-sm">Current</span>
            </div>
            <div className="text-gray-900 text-xl font-bold">
              {formatPrice(currentPrice?.perGram || 68.42)}
              <span className="text-xs text-gray-500 ml-1">/g</span>
            </div>
          </div>

          <div className="bg-gray-50 rounded-lg p-4 border border-gray-200">
            <div className="flex items-center gap-2 mb-2">
              <Icon name="Target" className="w-4 h-4 text-[#5E6AD2]" />
              <span className="text-gray-600 text-sm">Next Prediction</span>
            </div>
            <div className="text-gray-900 text-xl font-bold">
              {formatPrice(prediction?.nextPrice || 2045.32)}
              <span className="text-xs text-gray-500 ml-1">/oz</span>
            </div>
            <div className="text-xs text-gray-500 mt-1">{prediction?.confidence || 87}% confidence</div>
          </div>
        </div>
      </div>
    </div>
  );
}
import React, { useState, useEffect } from 'react';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { format } from 'date-fns';
import { faker } from '@faker-js/faker';
import * as Icons from 'lucide-react';

const fake = {
  uuid: () => faker.string?.uuid?.() || Math.random().toString(36).slice(2),
  pastDate: () => faker.date?.past?.(30)?.toISOString?.() || new Date(Date.now() - Math.random() * 30 * 24 * 60 * 60 * 1000).toISOString(),
  amount: (min = 1800, max = 2100) => parseFloat((Math.random() * (max - min) + min).toFixed(2)),
  int: (options = { min: 1, max: 100 }) => faker.number?.int?.(options) || Math.floor(Math.random() * 100)
};

const generateMockHistory = (days = 60) => {
  const data = [];
  for (let i = days; i >= 0; i--) {
    const date = new Date();
    date.setDate(date.getDate() - i);
    data.push({
      date: date.toISOString(),
      pricePerGram: fake.amount(58, 68),
      pricePerOunce: fake.amount(1800, 2100),
      volume: fake.int({ min: 12000, max: 18000 })
    });
  }
  return data;
};

const Icon = ({ name, ...props }) => {
  const LucideIcon = Icons?.[name] || Icons.HelpCircle;
  return <LucideIcon {...props} />;
};

const CustomTooltip = ({ active, payload, label }) => {
  if (!active || !payload || !payload.length) return null;
  const date = new Date(label);
  return (
    <div className="bg-white border border-gray-200 rounded-lg p-3 shadow-lg">
      <p className="text-gray-900 text-sm mb-2">{format(date, 'MMM dd, yyyy')}</p>
      <div className="flex items-center gap-3">
        <Icon name="TrendingUp" className="w-4 h-4 text-[#5E6AD2]" />
        <div>
          <p className="text-gray-900 font-semibold">${payload[0].value.toFixed(2)}</p>
          <p className="text-gray-600 text-xs">per gram</p>
        </div>
      </div>
    </div>
  );
};

export default function GoldPriceChart({ historyData }) {
  const [unit, setUnit] = useState('gram');
  const [range, setRange] = useState('30d');
  const [data, setData] = useState(() => historyData || generateMockHistory(30));

  useEffect(() => {
    const days = range === '7d' ? 7 : range === '30d' ? 30 : 60;
    if (!historyData) setData(generateMockHistory(days));
  }, [range, historyData]);

  const chartData = data.map(d => ({
    ...d,
    price: unit === 'gram' ? d.pricePerGram : d.pricePerOunce
  }));

  return (
    <div className="bg-white rounded-lg shadow-soft border border-gray-100 p-6 font-['Inter']">
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 mb-6">
        <div>
          <h3 className="text-gray-900 text-xl md:text-2xl font-bold">Gold Price History</h3>
          <p className="text-gray-600 mt-1">Interactive chart showing historical gold rates</p>
        </div>
        <div className="flex items-center gap-3">
          <div className="flex bg-gray-100 rounded-lg p-1">
            {['gram', 'ounce'].map(u => (
              <button
                key={u}
                onClick={() => setUnit(u)}
                className={`px-3 py-2 rounded-lg text-sm font-medium transition duration-300 ${unit === u ? 'bg-[#5E6AD2] text-white shadow-sm' : 'text-gray-700 hover:text-gray-900'}`}
              >
                Per {u}
              </button>
            ))}
          </div>
          <div className="flex bg-gray-100 rounded-lg p-1">
            {[{ k: '7d', v: '7D' }, { k: '30d', v: '30D' }, { k: '60d', v: '60D' }].map(({ k, v }) => (
              <button
                key={k}
                onClick={() => setRange(k)}
                className={`px-3 py-2 rounded-lg text-sm font-medium transition duration-300 ${range === k ? 'bg-[#5E6AD2] text-white shadow-sm' : 'text-gray-700 hover:text-gray-900'}`}
              >
                {v}
              </button>
            ))}
          </div>
        </div>
      </div>
      <div className="h-64 md:h-80">
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart data={chartData} margin={{ top: 5, right: 20, left: -10, bottom: 5 }}>
            <defs>
              <linearGradient id="goldGradient" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#5E6AD2" stopOpacity={0.3}/>
                <stop offset="95%" stopColor="#5E6AD2" stopOpacity={0}/>
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
            <XAxis
              dataKey="date"
              tickFormatter={(ts) => format(new Date(ts), 'MMM dd')}
              stroke="#6b7280"
              tick={{ fill: '#6b7280', fontSize: 12 }}
              axisLine={false}
              tickLine={false}
            />
            <YAxis
              stroke="#6b7280"
              tick={{ fill: '#6b7280', fontSize: 12 }}
              axisLine={false}
              tickLine={false}
              tickFormatter={(val) => `$${val.toFixed(0)}`}
            />
            <Tooltip content={<CustomTooltip />} cursor={{ stroke: '#5E6AD2', strokeWidth: 1, strokeDasharray: '4 4' }} />
            <Area
              type="monotone"
              dataKey="price"
              stroke="#5E6AD2"
              strokeWidth={2}
              fill="url(#goldGradient)"
              dot={false}
              activeDot={{ r: 4, fill: '#5E6AD2', stroke: '#ffffff', strokeWidth: 2 }}
            />
          </AreaChart>
        </ResponsiveContainer>
      </div>
      <div className="mt-6 grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="bg-gray-50 rounded-lg p-4">
          <div className="flex items-center gap-2 mb-1">
            <Icon name="TrendingUp" className="w-4 h-4 text-[#5E6AD2]" />
            <span className="text-gray-600 text-sm">Current Price</span>
          </div>
          <p className="text-xl font-bold text-gray-900">${chartData[chartData.length - 1]?.price.toFixed(2)}</p>
          <p className="text-gray-500 text-xs mt-1">per {unit}</p>
        </div>
        <div className="bg-gray-50 rounded-lg p-4">
          <div className="flex items-center gap-2 mb-1">
            <Icon name="BarChart3" className="w-4 h-4 text-[#5E6AD2]" />
            <span className="text-gray-600 text-sm">24h Change</span>
          </div>
          <p className="text-xl font-bold text-green-600">+2.34%</p>
          <p className="text-gray-500 text-xs mt-1">+$1.42</p>
        </div>
        <div className="bg-gray-50 rounded-lg p-4">
          <div className="flex items-center gap-2 mb-1">
            <Icon name="Activity" className="w-4 h-4 text-[#5E6AD2]" />
            <span className="text-gray-600 text-sm">Volume</span>
          </div>
          <p className="text-xl font-bold text-gray-900">{chartData[chartData.length - 1]?.volume.toLocaleString()}</p>
          <p className="text-gray-500 text-xs mt-1">oz traded</p>
        </div>
      </div>
    </div>
  );
}
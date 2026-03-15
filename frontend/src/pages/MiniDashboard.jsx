import React, { useState, useEffect } from 'react';
import { faker } from '@faker-js/faker';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import * as Icons from 'lucide-react';
import Header from '../components/Header';
import Footer from '../components/Footer';

const fake = {
  amount: (min = 1800, max = 2100) => parseFloat((Math.random() * (max - min) + min).toFixed(2)),
  int: (options = { min: 1, max: 100 }) => faker.number?.int?.(options) || Math.floor(Math.random() * 100),
  recentDate: () => faker.date?.recent?.()?.toISOString?.() || new Date().toISOString()
};

const generateMiniHistory = (days = 14) => {
  const data = [];
  for (let i = days; i >= 0; i--) {
    const date = new Date();
    date.setDate(date.getDate() - i);
    data.push({
      date: date.toISOString(),
      price: fake.amount(1900, 2100)
    });
  }
  return data;
};

const generatePrediction = () => ({
  price: fake.amount(2000, 2200),
  confidence: fake.int({ min: 80, max: 95 }),
  method: 'ARIMA'
});

const Icon = ({ name, ...props }) => {
  const LucideIcon = Icons?.[name] || Icons.HelpCircle;
  return <LucideIcon {...props} />;
};

export default function MiniDashboard() {
  const [currentUser] = useState({ name: 'John Doe' });
  const [currentPrice] = useState(() => fake.amount(2000, 2100));
  const [miniHistory] = useState(() => generateMiniHistory(14));
  const [prediction] = useState(() => generatePrediction());
  const [currentTime, setCurrentTime] = useState(new Date());

  useEffect(() => {
    const timer = setInterval(() => setCurrentTime(new Date()), 60000);
    return () => clearInterval(timer);
  }, []);

  const handleLogout = () => {
    console.log('Logout clicked');
  };

  return (
    <div className="min-h-screen bg-[#eef1f8] font-['Inter']">
      <Header currentUser={currentUser} onLogout={handleLogout} />
      
      <main className="pt-24 pb-16">
        <div className="container mx-auto px-4 md:px-6" style={{ maxWidth: '1000px' }}>
          <div className="mb-8">
            <h1 className="text-gray-900 text-3xl md:text-4xl font-bold mb-2">Gold Price Dashboard</h1>
            <p className="text-gray-600">Real-time gold rates and market analysis</p>
          </div>

          <div className="bg-white rounded-lg shadow-soft border border-gray-100 p-4 mb-4">
            <div className="flex items-center justify-between mb-3">
              <h1 className="text-xl font-bold text-gray-900">Gold Price</h1>
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse"></div>
                <span className="text-xs text-gray-500">{currentTime.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</span>
              </div>
            </div>
            <div className="text-3xl font-bold text-gray-900">${currentPrice.toFixed(2)}</div>
            <div className="text-sm text-gray-600">per ounce</div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
            <div className="bg-white rounded-lg shadow-soft border border-gray-200 p-4">
              <div className="flex items-center gap-2 mb-2">
                <Icon name="TrendingUp" className="w-4 h-4 text-[#5E6AD2]" />
                <span className="text-sm font-medium text-gray-700">Prediction</span>
              </div>
              <div className="text-2xl font-bold text-gray-900">${prediction.price.toFixed(2)}</div>
              <div className="text-xs text-gray-500">{prediction.confidence}% confidence • {prediction.method}</div>
            </div>

            <div className="bg-white rounded-lg shadow-soft border border-gray-200 p-4">
              <div className="flex items-center gap-2 mb-2">
                <Icon name="Activity" className="w-4 h-4 text-[#5E6AD2]" />
                <span className="text-sm font-medium text-gray-700">24h Change</span>
              </div>
              <div className="text-2xl font-bold text-green-600">+2.34%</div>
              <div className="text-xs text-gray-500">+$48.50</div>
            </div>
          </div>

          <div className="bg-white rounded-lg shadow-soft border border-gray-200 p-4">
            <div className="flex items-center justify-between mb-3">
              <h2 className="text-lg font-semibold text-gray-900">14-Day Trend</h2>
              <div className="text-xs text-gray-500">Last 14 days</div>
            </div>
            <div className="h-32">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={miniHistory} margin={{ top: 5, right: 5, left: -10, bottom: 5 }}>
                  <defs>
                    <linearGradient id="miniGradient" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#5E6AD2" stopOpacity={0.2}/>
                      <stop offset="95%" stopColor="#5E6AD2" stopOpacity={0}/>
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
                  <XAxis dataKey="date" tick={false} axisLine={false} />
                  <YAxis tick={false} axisLine={false} />
                  <Tooltip 
                    content={({ active, payload }) => {
                      if (active && payload && payload.length) {
                        return (
                          <div className="bg-white border border-gray-200 rounded p-2 shadow">
                            <p className="text-xs text-gray-900">${payload[0].value.toFixed(2)}</p>
                          </div>
                        );
                      }
                      return null;
                    }}
                  />
                  <Area type="monotone" dataKey="price" stroke="#5E6AD2" strokeWidth={2} fill="url(#miniGradient)" dot={false} />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
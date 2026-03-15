import React, { useState } from 'react';
import { faker } from '@faker-js/faker';
import * as Icons from 'lucide-react';
import Header from '../components/Header';
import Footer from '../components/Footer';
import GoldPriceChart from '../components/GoldPriceChart';

const fake = {
  amount: (min = 1800, max = 2100) => parseFloat((Math.random() * (max - min) + min).toFixed(2)),
  int: (options = { min: 1, max: 100 }) => faker.number?.int?.(options) || Math.floor(Math.random() * 100),
  recentDate: () => faker.date?.recent?.()?.toISOString?.() || new Date().toISOString()
};

const generateHistoryData = (days = 60) => {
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

export default function HistoricalData() {
  const [currentUser] = useState({ name: 'John Doe' });
  const [historyData] = useState(() => generateHistoryData(60));

  const handleLogout = () => {
    console.log('Logout clicked');
  };

  return (
    <div className="min-h-screen bg-[#eef1f8] font-['Inter']">
      <Header currentUser={currentUser} onLogout={handleLogout} />
      
      <main className="pt-24 pb-16">
        <div className="container mx-auto px-4 md:px-6" style={{ maxWidth: '1000px' }}>
          <div className="mb-8">
            <h1 className="text-gray-900 text-3xl md:text-4xl font-bold mb-2">Historical Gold Prices</h1>
            <p className="text-gray-600">Explore past gold price trends and patterns</p>
          </div>

          <div className="bg-white rounded-lg shadow-soft border border-gray-100 p-6 md:p-8">
            <GoldPriceChart historyData={historyData} />
          </div>

          <div className="mt-8 bg-white rounded-lg shadow-soft border border-gray-100 p-6">
            <h2 className="text-xl font-semibold text-gray-900 mb-4">Quick Stats</h2>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              <div className="text-center">
                <div className="text-2xl font-bold text-[#5E6AD2]">$2,045</div>
                <div className="text-sm text-gray-600">Current Price</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-green-600">+2.34%</div>
                <div className="text-sm text-gray-600">24h Change</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-gray-900">15,234</div>
                <div className="text-sm text-gray-600">Volume (oz)</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-[#5E6AD2]">87%</div>
                <div className="text-sm text-gray-600">Confidence</div>
              </div>
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
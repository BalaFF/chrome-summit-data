import React, { useState, useEffect } from 'react';
import { faker } from '@faker-js/faker';
import * as Icons from 'lucide-react';
import Header from '../components/Header';
import Footer from '../components/Footer';
import MiniHistory from '../components/MiniHistory';

const fake = {
  uuid: () => faker.string?.uuid?.() || Math.random().toString(36).slice(2),
  amount: (min = 1800, max = 2100) => parseFloat((Math.random() * (max - min) + min).toFixed(2)),
  int: (options = { min: 1, max: 100 }) => faker.number?.int?.(options) || Math.floor(Math.random() * 100),
  pastDate: (days = 30) => faker.date?.past?.(days)?.toISOString?.() || new Date(Date.now() - Math.random() * days * 24 * 60 * 60 * 1000).toISOString()
};

const generateHistoryData = (days = 30) => {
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

export default function History() {
  const [currentUser] = useState({ name: 'John Doe' });
  const [historyData] = useState(() => generateHistoryData(30));

  const handleLogout = () => {
    console.log('Logout clicked');
  };

  return (
    <div className="min-h-screen bg-[#eef1f8] font-['Inter']">
      <Header currentUser={currentUser} onLogout={handleLogout} />
      
      <main className="pt-24 pb-12">
        <div className="container mx-auto px-4 md:px-6" style={{ maxWidth: '1000px' }}>
          <div className="mb-8">
            <h1 className="text-gray-900 text-3xl md:text-4xl font-bold mb-2">Historical Gold Prices</h1>
            <p className="text-gray-600">Recent price trends and data</p>
          </div>

          <MiniHistory historyData={historyData} />
        </div>
      </main>

      <Footer />
    </div>
  );
}
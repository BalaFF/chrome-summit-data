import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { faker } from '@faker-js/faker';
import * as Icons from 'lucide-react';
import Header from '../components/Header';
import Footer from '../components/Footer';
import CurrentGoldPriceCard from '../components/CurrentGoldPriceCard';
import GoldPriceChart from '../components/GoldPriceChart';

const fake = {
  uuid: () => faker.string?.uuid?.() || Math.random().toString(36).slice(2),
  amount: (min = 1800, max = 2100) => parseFloat((Math.random() * (max - min) + min).toFixed(2)),
  recentDate: () => faker.date?.recent?.()?.toISOString?.() || new Date().toISOString(),
  int: (options = { min: 1, max: 100 }) => faker.number?.int?.(options) || Math.floor(Math.random() * 100)
};

const generateCurrentPrice = () => ({
  timestamp: fake.recentDate(),
  perGram: fake.amount(58, 68),
  perOunce: fake.amount(1800, 2100),
  currency: 'USD'
});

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

const Icon = ({ name, ...props }) => {
  const LucideIcon = Icons?.[name] || Icons.HelpCircle;
  return <LucideIcon {...props} />;
};

export default function Dashboard() {
  const [currentUser] = useState({ name: 'John Doe', email: 'john@example.com' });
  const [currentPrice, setCurrentPrice] = useState(() => generateCurrentPrice());
  const [historyData] = useState(() => generateHistoryData(60));

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentPrice(generateCurrentPrice());
    }, 5000);
    return () => clearInterval(interval);
  }, []);

  const handleLogout = () => {
    console.log('Logout clicked');
  };

  return (
    <div className="min-h-screen bg-[#050506] font-['Inter']">
      <Header currentUser={currentUser} onLogout={handleLogout} />
      
      <main className="pt-24 pb-16">
        <div className="container mx-auto px-4 md:px-6">
          <div className="mb-8">
            <h1 className="text-white text-3xl md:text-4xl font-bold mb-2">Gold Price Dashboard</h1>
            <p className="text-gray-400">Real-time gold rates and market analysis</p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 md:gap-8">
            <div className="lg:col-span-1">
              <CurrentGoldPriceCard currentPrice={currentPrice} />
            </div>
            
            <div className="lg:col-span-2">
              <GoldPriceChart historyData={historyData} />
            </div>
          </div>

          <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="bg-[#050506] rounded-2xl p-6 border border-white/10 shadow-[0_25px_50px_-12px_rgba(94,106,210,0.25)]">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 rounded-2xl bg-gradient-to-br from-[#5E6AD2]/20 to-[#5E6AD2]/10 flex items-center justify-center">
                  <Icon name="Brain" className="w-5 h-5 text-[#5E6AD2]" />
                </div>
                <h3 className="text-white text-lg font-semibold">AI Predictions</h3>
              </div>
              <p className="text-gray-400 text-sm mb-4">Get intelligent forecasts powered by machine learning algorithms.</p>
              <Link 
                to="/predict" 
                className="inline-flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-[#5E6AD2] to-[#23244a] text-white rounded-2xl hover:shadow-[0_0_20px_rgba(94,106,210,0.5)] active:scale-95 transition-all duration-300"
              >
                <span>View Predictions</span>
                <Icon name="ArrowRight" className="w-4 h-4" />
              </Link>
            </div>

            <div className="bg-[#050506] rounded-2xl p-6 border border-white/10 shadow-[0_25px_50px_-12px_rgba(94,106,210,0.25)]">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 rounded-2xl bg-gradient-to-br from-[#5E6AD2]/20 to-[#5E6AD2]/10 flex items-center justify-center">
                  <Icon name="BarChart3" className="w-5 h-5 text-[#5E6AD2]" />
                </div>
                <h3 className="text-white text-lg font-semibold">Market Analysis</h3>
              </div>
              <p className="text-gray-400 text-sm mb-4">Deep insights into market trends and volatility indicators.</p>
              <button className="inline-flex items-center gap-2 px-4 py-2 bg-[#23244a] text-white rounded-2xl hover:bg-[#5E6AD2] active:scale-95 transition-all duration-300">
                <span>Explore Data</span>
                <Icon name="TrendingUp" className="w-4 h-4" />
              </button>
            </div>

            <div className="bg-[#050506] rounded-2xl p-6 border border-white/10 shadow-[0_25px_50px_-12px_rgba(94,106,210,0.25)]">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 rounded-2xl bg-gradient-to-br from-[#5E6AD2]/20 to-[#5E6AD2]/10 flex items-center justify-center">
                  <Icon name="Bell" className="w-5 h-5 text-[#5E6AD2]" />
                </div>
                <h3 className="text-white text-lg font-semibold">Price Alerts</h3>
              </div>
              <p className="text-gray-400 text-sm mb-4">Set custom alerts for price thresholds and market movements.</p>
              <button className="inline-flex items-center gap-2 px-4 py-2 bg-[#23244a] text-white rounded-2xl hover:bg-[#5E6AD2] active:scale-95 transition-all duration-300">
                <span>Configure Alerts</span>
                <Icon name="Settings" className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
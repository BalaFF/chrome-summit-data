import React, { useState } from 'react';
import { faker } from '@faker-js/faker';
import * as Icons from 'lucide-react';
import Header from '../components/Header';
import Footer from '../components/Footer';
import GoldPredictionChart from '../components/GoldPredictionChart';
import PredictionSummary from '../components/PredictionSummary';

const fake = {
  uuid: () => faker.string?.uuid?.() || Math.random().toString(36).slice(2),
  amount: (min = 1800, max = 2200) => parseFloat((Math.random() * (max - min) + min).toFixed(2)),
  int: (options = { min: 1, max: 100 }) => faker.number?.int?.(options) || Math.floor(Math.random() * 100),
  recentDate: () => faker.date?.recent?.(30)?.toISOString?.() || new Date(Date.now() - Math.random() * 30 * 24 * 60 * 60 * 1000).toISOString(),
  paragraph: () => faker.lorem?.paragraph?.() || "Lorem ipsum dolor sit amet, consectetur adipiscing elit."
};

const generateMockPredictions = (days = 30) => {
  const data = [];
  const historicalDays = 15;
  const predictionDays = 15;
  
  for (let i = historicalDays; i >= 0; i--) {
    const date = new Date();
    date.setDate(date.getDate() - i);
    data.push({
      date: date.toISOString(),
      historical: fake.amount(1900, 2100),
      predicted: null,
      upper: null,
      lower: null,
      isPredictionStart: false
    });
  }
  
  const startIndex = data.length - 1;
  for (let i = 1; i <= predictionDays; i++) {
    const date = new Date();
    date.setDate(date.getDate() + i);
    const base = fake.amount(2000, 2200);
    data.push({
      date: date.toISOString(),
      historical: null,
      predicted: base,
      upper: base + 50,
      lower: base - 50,
      isPredictionStart: i === 1
    });
  }
  
  return data;
};

export default function Prediction() {
  const [currentUser] = useState({ name: 'John Doe' });
  const [predictionData] = useState(() => generateMockPredictions(30));
  const [nextPrice] = useState(() => fake.amount(2000, 2200));
  const [confidence] = useState(() => fake.int({ min: 80, max: 95 }));
  const [method] = useState('ARIMA Model');

  const handleLogout = () => {
    console.log('Logout clicked');
  };

  return (
    <div className="min-h-screen bg-[#ffffff] font-['Inter']">
      <Header currentUser={currentUser} onLogout={handleLogout} />
      
      <main className="pt-20 pb-12">
        <div className="container mx-auto px-4 md:px-6">
          <div className="max-w-6xl mx-auto">
            <div className="text-center mb-12">
              <h1 className="text-3xl md:text-5xl font-bold text-gray-900 mb-4">
                Gold Price
                <span className="text-[#5E6AD2]"> Predictions</span>
              </h1>
              <p className="text-gray-600 text-lg md:text-xl max-w-3xl mx-auto">
                AI-powered forecasting with high accuracy and detailed market analysis
              </p>
            </div>

            <GoldPredictionChart predictionData={predictionData} confidence={confidence} />
            
            <div className="mt-8">
              <PredictionSummary nextPrice={nextPrice} confidence={confidence} method={method} />
            </div>

            <div className="mt-12 bg-white rounded-lg shadow-soft border border-gray-100 p-6 md:p-8">
              <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-6">Analysis Method</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-4">
                  <div className="flex items-start gap-3">
                    <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-[#5E6AD2] to-[#23244a] flex items-center justify-center flex-shrink-0">
                      <Icons.Cpu className="w-4 h-4 text-white" />
                    </div>
                    <div>
                      <h3 className="text-gray-900 font-semibold mb-1">{method}</h3>
                      <p className="text-gray-600 text-sm">Advanced time-series forecasting model</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-[#5E6AD2] to-[#23244a] flex items-center justify-center flex-shrink-0">
                      <Icons.BarChart3 className="w-4 h-4 text-white" />
                    </div>
                    <div>
                      <h3 className="text-gray-900 font-semibold mb-1">Market Analysis</h3>
                      <p className="text-gray-600 text-sm">Historical price patterns and volatility trends</p>
                    </div>
                  </div>
                </div>
                <div className="space-y-4">
                  <div className="flex items-start gap-3">
                    <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-[#5E6AD2] to-[#23244a] flex items-center justify-center flex-shrink-0">
                      <Icons.Activity className="w-4 h-4 text-white" />
                    </div>
                    <div>
                      <h3 className="text-gray-900 font-semibold mb-1">Real-time Data</h3>
                      <p className="text-gray-600 text-sm">Live market feeds and economic indicators</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-[#5E6AD2] to-[#23244a] flex items-center justify-center flex-shrink-0">
                      <Icons.Shield className="w-4 h-4 text-white" />
                    </div>
                    <div>
                      <h3 className="text-gray-900 font-semibold mb-1">Risk Assessment</h3>
                      <p className="text-gray-600 text-sm">Dynamic confidence intervals and error margins</p>
                    </div>
                  </div>
                </div>
              </div>
              <div className="mt-6 p-4 bg-[#eef1f8] rounded-lg border border-gray-200">
                <div className="flex items-start gap-3">
                  <Icons.Info className="w-5 h-5 text-[#5E6AD2] mt-0.5 flex-shrink-0" />
                  <div className="text-sm text-gray-600 leading-relaxed">
                    This prediction is based on historical price data and statistical analysis. Actual prices may vary due to market volatility and unforeseen events.
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
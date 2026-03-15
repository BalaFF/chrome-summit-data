import React, { useState, useEffect } from 'react';
import { faker } from '@faker-js/faker';
import * as Icons from 'lucide-react';

const fake = {
  amount: (min = 1800, max = 2100) => parseFloat((Math.random() * (max - min) + min).toFixed(2)),
  recentDate: () => faker.date?.recent?.()?.toISOString?.() || new Date().toISOString()
};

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

const formatTimestamp = (isoString) => {
  const date = new Date(isoString);
  return date.toLocaleTimeString('en-US', {
    hour: '2-digit',
    minute: '2-digit',
    hour12: true
  });
};

export default function CurrentGoldPriceCard({ currentPrice }) {
  const [price, setPrice] = useState(currentPrice || { perGram: 68.42, perOunce: 2128.15, timestamp: new Date().toISOString() });

  useEffect(() => {
    if (!currentPrice) {
      const interval = setInterval(() => {
        setPrice({
          perGram: fake.amount(58, 68),
          perOunce: fake.amount(1800, 2100),
          timestamp: new Date().toISOString()
        });
      }, 5000);
      return () => clearInterval(interval);
    }
  }, [currentPrice]);

  return (
    <div className="bg-white rounded-lg shadow-soft border border-gray-200 p-6 font-['Inter']">
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-[#5E6AD2]/20 to-[#5E6AD2]/10 flex items-center justify-center">
            <Icon name="TrendingUp" className="w-5 h-5 text-[#5E6AD2]" />
          </div>
          <div>
            <h2 className="text-gray-900 text-lg font-semibold">Current Gold Price</h2>
            <p className="text-gray-500 text-sm">Live market data</p>
          </div>
        </div>
        <div className="flex items-center gap-2 text-green-600">
          <Icon name="ArrowUpRight" className="w-4 h-4" />
          <span className="text-sm font-medium">+2.4%</span>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-6">
        <div className="bg-[#eef1f8] rounded-lg p-4">
          <div className="flex items-center justify-between mb-2">
            <span className="text-gray-600 text-sm">Per Gram</span>
            <Icon name="Weight" className="w-4 h-4 text-gray-400" />
          </div>
          <div className="text-gray-900 text-xl font-bold">{formatPrice(price.perGram)}</div>
        </div>

        <div className="bg-[#eef1f8] rounded-lg p-4">
          <div className="flex items-center justify-between mb-2">
            <span className="text-gray-600 text-sm">Per Ounce</span>
            <Icon name="Scale" className="w-4 h-4 text-gray-400" />
          </div>
          <div className="text-gray-900 text-xl font-bold">{formatPrice(price.perOunce)}</div>
        </div>
      </div>

      <div className="flex items-center justify-between pt-4 border-t border-gray-200">
        <div className="flex items-center gap-2 text-gray-500">
          <Icon name="Clock" className="w-4 h-4" />
          <span className="text-sm">{formatTimestamp(price.timestamp)}</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse"></div>
          <span className="text-green-500 text-sm font-medium">Live</span>
        </div>
      </div>
    </div>
  );
}
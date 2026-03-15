import React, { useState, useEffect } from 'react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, ReferenceLine } from 'recharts';
import { motion } from 'framer-motion';
import { format } from 'date-fns';
import * as Icons from 'lucide-react';

const Icon = ({ name, ...props }) => {
  const LucideIcon = Icons?.[name] || Icons.HelpCircle;
  return <LucideIcon {...props} />;
};

export default function GoldPredictionChart({ predictionData = [], confidence = 85 }) {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setVisible(true), 200);
    return () => clearTimeout(timer);
  }, []);

  const CustomTooltip = ({ active, payload, label }) => {
    if (active && payload && payload.length) {
      const date = new Date(label);
      return (
        <div className="bg-white border border-gray-200 rounded-lg p-3 shadow-lg">
          <p className="text-gray-900 font-medium mb-1">{format(date, 'MMM dd, yyyy')}</p>
          {payload.map((p, i) => (
            <p key={i} className="text-sm" style={{ color: p.color }}>
              {p.name}: ${p.value.toFixed(2)}
            </p>
          ))}
        </div>
      );
    }
    return null;
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      animate={{ opacity: visible ? 1 : 0, y: visible ? 0 : 40 }}
      transition={{ duration: 0.8, ease: 'easeOut' }}
      className="w-full bg-white rounded-lg p-6 shadow-soft border border-gray-100 font-['Inter']"
    >
      <div className="flex items-center justify-between mb-6">
        <div>
          <h3 className="text-xl md:text-2xl font-bold text-gray-900 mb-1">Gold Price Prediction</h3>
          <p className="text-gray-600 text-sm md:text-base">30-day forecast with confidence intervals</p>
        </div>
        <div className="flex items-center gap-2 bg-gray-50 px-3 py-1.5 rounded-lg border border-gray-200">
          <Icon name="TrendingUp" className="w-4 h-4 text-[#5E6AD2]" />
          <span className="text-gray-900 text-sm font-medium">{confidence}% Confidence</span>
        </div>
      </div>

      <div className="h-64 md:h-80 w-full">
        <ResponsiveContainer width="100%" height="100%">
          <LineChart data={predictionData} margin={{ top: 20, right: 20, left: -10, bottom: 20 }}>
            <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
            <XAxis
              dataKey="date"
              tick={{ fill: '#6b7280', fontSize: 12 }}
              tickLine={{ stroke: '#e5e7eb' }}
              axisLine={{ stroke: '#e5e7eb' }}
            />
            <YAxis
              tick={{ fill: '#6b7280', fontSize: 12 }}
              tickLine={{ stroke: '#e5e7eb' }}
              axisLine={{ stroke: '#e5e7eb' }}
              tickFormatter={(val) => `$${val}`}
            />
            <Tooltip content={<CustomTooltip />} />

            <Line
              type="monotone"
              dataKey="lower"
              stroke="#5E6AD2"
              strokeWidth={1}
              strokeDasharray="4 4"
              dot={false}
              name="Lower Bound"
            />
            <Line
              type="monotone"
              dataKey="upper"
              stroke="#5E6AD2"
              strokeWidth={1}
              strokeDasharray="4 4"
              dot={false}
              name="Upper Bound"
            />

            <Line
              type="monotone"
              dataKey="historical"
              stroke="#6b7280"
              strokeWidth={2}
              dot={{ r: 3, fill: '#6b7280' }}
              name="Historical"
            />

            <Line
              type="monotone"
              dataKey="predicted"
              stroke="#5E6AD2"
              strokeWidth={3}
              dot={{ r: 4, fill: '#5E6AD2' }}
              name="Predicted"
            />

            <ReferenceLine
              x={predictionData.findIndex(d => d.isPredictionStart)}
              stroke="#f59e0b"
              strokeDasharray="5 5"
              label={{ value: "Prediction Start", position: "top", fill: "#f59e0b", fontSize: 12 }}
            />
          </LineChart>
        </ResponsiveContainer>
      </div>

      <div className="mt-6 grid grid-cols-1 md:grid-cols-3 gap-4 text-center">
        <div className="bg-gray-50 rounded-lg p-4 border border-gray-200">
          <div className="text-sm text-gray-600 mb-1">Current Price</div>
          <div className="text-xl font-bold text-gray-900">$2,045.30</div>
        </div>
        <div className="bg-gray-50 rounded-lg p-4 border border-gray-200">
          <div className="text-sm text-gray-600 mb-1">30-Day Target</div>
          <div className="text-xl font-bold text-[#5E6AD2]">$2,120.00</div>
        </div>
        <div className="bg-gray-50 rounded-lg p-4 border border-gray-200">
          <div className="text-sm text-gray-600 mb-1">Volatility Index</div>
          <div className="text-xl font-bold text-gray-900">Low</div>
        </div>
      </div>

      <div className="mt-6 flex items-start gap-3 text-gray-600 text-sm">
        <Icon name="Info" className="w-5 h-5 text-[#5E6AD2] flex-shrink-0 mt-0.5" />
        <p>Prediction model uses ARIMA statistical analysis trained on 10 years of market data including macroeconomic indicators, USD index, and commodity trends.</p>
      </div>
    </motion.div>
  );
}
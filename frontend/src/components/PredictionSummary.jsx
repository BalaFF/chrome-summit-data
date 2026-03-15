import * as Icons from 'lucide-react';

const Icon = ({ name, ...props }) => {
  const LucideIcon = Icons?.[name] || Icons.HelpCircle;
  return <LucideIcon {...props} />;
};

export default function PredictionSummary({ nextPrice = 2045.32, confidence = 87.5, method = 'ARIMA Model' }) {
  return (
    <div className="w-full max-w-3xl mx-auto bg-white rounded-lg shadow-soft border border-gray-100 p-6 font-['Inter']">
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-lg font-semibold text-gray-900">Next Price Prediction</h2>
        <div className="flex items-center gap-2">
          <div className="w-2 h-2 rounded-full bg-[#5E6AD2] animate-pulse" />
          <span className="text-xs text-gray-500">Live</span>
        </div>
      </div>

      <div className="grid grid-cols-3 gap-4">
        <div className="bg-gray-50 rounded-lg p-3 border border-gray-100">
          <div className="flex items-center gap-2 mb-1">
            <Icon name="TrendingUp" className="w-4 h-4 text-[#5E6AD2]" />
            <span className="text-xs text-gray-600 uppercase tracking-wide">Predicted</span>
          </div>
          <div className="text-xl font-bold text-gray-900">${nextPrice.toLocaleString()}</div>
          <div className="text-xs text-gray-500">per oz</div>
        </div>

        <div className="bg-gray-50 rounded-lg p-3 border border-gray-100">
          <div className="flex items-center gap-2 mb-1">
            <Icon name="Target" className="w-4 h-4 text-[#5E6AD2]" />
            <span className="text-xs text-gray-600 uppercase tracking-wide">Confidence</span>
          </div>
          <div className="text-xl font-bold text-gray-900">{confidence}%</div>
          <div className="w-full bg-gray-200 rounded-full h-1 mt-1">
            <div className="bg-[#5E6AD2] h-1 rounded-full" style={{ width: `${confidence}%` }} />
          </div>
        </div>

        <div className="bg-gray-50 rounded-lg p-3 border border-gray-100">
          <div className="flex items-center gap-2 mb-1">
            <Icon name="Cpu" className="w-4 h-4 text-[#5E6AD2]" />
            <span className="text-xs text-gray-600 uppercase tracking-wide">Method</span>
          </div>
          <div className="text-sm font-medium text-gray-900">{method}</div>
        </div>
      </div>

      <div className="mt-4 flex items-start gap-2">
        <Icon name="Info" className="w-4 h-4 text-[#5E6AD2] mt-0.5 flex-shrink-0" />
        <p className="text-xs text-gray-600">Based on historical data and statistical analysis. Actual prices may vary.</p>
      </div>
    </div>
  );
}
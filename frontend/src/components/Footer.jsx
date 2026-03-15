import { Link } from 'react-router-dom';
import * as Icons from 'lucide-react';

const Icon = ({ name, ...props }) => {
  const LucideIcon = Icons?.[name] || Icons.HelpCircle;
  return <LucideIcon {...props} />;
};

export default function Footer() {
  return (
    <footer className="bg-[#eef1f8] text-gray-800 font-['Inter']">
      <div className="container mx-auto px-4 md:px-6 py-12 md:py-16" style={{ maxWidth: '1000px' }}>
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 md:gap-12">
          <div className="md:col-span-2">
            <Link to="/" className="inline-block mb-4">
              <span className="text-2xl font-bold tracking-tight bg-gradient-to-r from-gray-900 to-[#5E6AD2] bg-clip-text text-transparent">
                gold-price-dynamic
              </span>
            </Link>
            <p className="text-gray-600 max-w-md mb-6">
              Professional gold rate prediction platform with real-time data, historical analysis, and intelligent forecasting to help you make informed investment decisions.
            </p>
            <div className="flex space-x-4">
              <a href="#" className="p-2 rounded-lg bg-white hover:bg-[#5E6AD2] hover:text-white transition-colors duration-300">
                <Icon name="Twitter" className="w-5 h-5" />
              </a>
              <a href="#" className="p-2 rounded-lg bg-white hover:bg-[#5E6AD2] hover:text-white transition-colors duration-300">
                <Icon name="Linkedin" className="w-5 h-5" />
              </a>
              <a href="#" className="p-2 rounded-lg bg-white hover:bg-[#5E6AD2] hover:text-white transition-colors duration-300">
                <Icon name="Mail" className="w-5 h-5" />
              </a>
            </div>
          </div>

          <div>
            <h3 className="text-lg font-semibold mb-4 text-[#5E6AD2]">Platform</h3>
            <ul className="space-y-3">
              <li>
                <Link to="/dashboard" className="text-gray-600 hover:text-[#5E6AD2] transition-colors duration-300">
                  Dashboard
                </Link>
              </li>
              <li>
                <Link to="/predict" className="text-gray-600 hover:text-[#5E6AD2] transition-colors duration-300">
                  Price Predictions
                </Link>
              </li>
              <li>
                <Link to="/history" className="text-gray-600 hover:text-[#5E6AD2] transition-colors duration-300">
                  Historical Data
                </Link>
              </li>
              <li>
                <a href="#" className="text-gray-600 hover:text-[#5E6AD2] transition-colors duration-300">
                  Market Analysis
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-lg font-semibold mb-4 text-[#5E6AD2]">Company</h3>
            <ul className="space-y-3">
              <li>
                <Link to="/about" className="text-gray-600 hover:text-[#5E6AD2] transition-colors duration-300">
                  About Us
                </Link>
              </li>
              <li>
                <Link to="/contact" className="text-gray-600 hover:text-[#5E6AD2] transition-colors duration-300">
                  Contact
                </Link>
              </li>
              <li>
                <Link to="/privacy" className="text-gray-600 hover:text-[#5E6AD2] transition-colors duration-300">
                  Privacy Policy
                </Link>
              </li>
              <li>
                <a href="#" className="text-gray-600 hover:text-[#5E6AD2] transition-colors duration-300">
                  Terms of Service
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-gray-200 mt-12 pt-8 flex flex-col md:flex-row justify-between items-center">
          <p className="text-gray-500 text-sm">
            © 2024 gold-price-dynamic. All rights reserved.
          </p>
          <div className="flex items-center space-x-6 mt-4 md:mt-0">
            <span className="text-gray-500 text-sm">Powered by AI Analytics</span>
            <div className="flex items-center space-x-2">
              <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
              <span className="text-green-600 text-sm">Live Data</span>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
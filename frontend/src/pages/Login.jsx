import { lazy, Suspense } from 'react';
import { useNavigate } from 'react-router-dom';
import * as Icons from 'lucide-react';
import Header from '../components/Header';
import LoginForm from '../components/LoginForm';

const Footer = lazy(() => import('../components/Footer'));

const Icon = ({ name, ...props }) => {
  const LucideIcon = Icons?.[name] || Icons.HelpCircle;
  return <LucideIcon {...props} />;
};

export default function Login() {
  const navigate = useNavigate();

  const handleLoginSuccess = () => {
    navigate('/dashboard');
  };

  return (
    <div className="min-h-screen bg-[#eef1f8] font-['Inter']">
      <Header />
      <main className="pt-24 pb-12">
        <div className="container mx-auto px-4 md:px-6 max-w-6xl">
          <div className="flex flex-col lg:flex-row items-center justify-between min-h-[calc(100vh-12rem)]">
            <div className="w-full lg:w-1/2 mb-12 lg:mb-0">
              <div className="max-w-lg mx-auto lg:mx-0">
                <div className="mb-8">
                  <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-gray-900 mb-4">
                    Gold Price
                    <span className="block text-[#5E6AD2]">Predictions</span>
                  </h1>
                  <p className="text-gray-600 text-lg md:text-xl max-w-md">
                    Access intelligent gold rate forecasting powered by advanced AI analytics and real-time market data.
                  </p>
                </div>
                <div className="flex items-center gap-6 text-gray-600">
                  <div className="flex items-center gap-2">
                    <Icon name="TrendingUp" className="w-5 h-5 text-[#5E6AD2]" />
                    <span>Live Data</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Icon name="Brain" className="w-5 h-5 text-[#5E6AD2]" />
                    <span>AI Powered</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Icon name="Shield" className="w-5 h-5 text-[#5E6AD2]" />
                    <span>Secure</span>
                  </div>
                </div>
              </div>
            </div>
            <div className="w-full lg:w-1/2">
              <LoginForm onSuccess={handleLoginSuccess} />
            </div>
          </div>
        </div>
      </main>
      <Suspense fallback={<div className="h-64" />}>
        <Footer />
      </Suspense>
    </div>
  );
}
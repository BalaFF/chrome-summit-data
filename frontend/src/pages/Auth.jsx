import { lazy, Suspense } from 'react';
import { useNavigate } from 'react-router-dom';
import * as Icons from 'lucide-react';
import Header from '../components/Header';
import AuthToggleForm from '../components/AuthToggleForm';

const Footer = lazy(() => import('../components/Footer'));

export default function Auth() {
  const navigate = useNavigate();

  const handleSuccess = () => {
    navigate('/dashboard');
  };

  return (
    <div className="min-h-screen bg-[#eef1f8] font-['Inter']">
      <Header />
      <main className="pt-20 pb-12">
        <div className="container mx-auto px-4 md:px-6 max-w-3xl">
          <div className="text-center mb-8">
            <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-2">Gold Price Analytics</h1>
            <p className="text-gray-600">Sign in or create an account to access predictions</p>
          </div>
          <AuthToggleForm onSuccess={handleSuccess} />
        </div>
      </main>
      <Suspense fallback={<div className="h-64" />}>
        <Footer />
      </Suspense>
    </div>
  );
}
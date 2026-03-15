import { lazy, Suspense } from 'react';
import { useNavigate } from 'react-router-dom';
import * as Icons from 'lucide-react';
import Header from '../components/Header';
import RegisterForm from '../components/RegisterForm';

const Footer = lazy(() => import('../components/Footer'));

export default function Register() {
  const navigate = useNavigate();

  const handleSuccess = () => {
    setTimeout(() => navigate('/dashboard'), 1200);
  };

  return (
    <div className="min-h-screen bg-[#eef1f8] font-['Inter']">
      <Header />
      <main className="pt-16 min-h-screen flex items-center justify-center">
        <div className="w-full max-w-6xl mx-auto px-4 md:px-6 grid md:grid-cols-2 gap-12 items-center">
          <div className="hidden md:block">
            <div className="relative">
              <div className="absolute -top-8 -left-8 w-72 h-72 bg-[#5E6AD2]/20 rounded-full blur-3xl" />
              <div className="absolute -bottom-8 -right-8 w-64 h-64 bg-gray-200/30 rounded-full blur-3xl" />
              <img
                src="https://images.pexels.com/photos/29775797/pexels-photo-29775797.jpeg"
                alt="Gold trading platform"
                className="relative rounded-lg shadow-soft border border-gray-200"
                onError={(e) => (e.target.src = 'https://placehold.co/600x400/eef1f8/5E6AD2?text=Gold+Trading')}
              />
            </div>
          </div>
          <div>
            <RegisterForm onSuccess={handleSuccess} />
          </div>
        </div>
      </main>
      <Suspense fallback={<div className="flex justify-center p-8">Loading...</div>}>
        <Footer />
      </Suspense>
    </div>
  );
}
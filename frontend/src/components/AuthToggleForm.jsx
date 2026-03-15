import React, { useState } from 'react';
import * as Icons from 'lucide-react';

const Icon = ({ name, ...props }) => {
  const LucideIcon = Icons?.[name] || Icons.HelpCircle;
  return <LucideIcon {...props} />;
};

export default function AuthToggleForm({ mode = 'login', onToggle, onSuccess }) {
  const [form, setForm] = useState({ email: '', password: '', name: '' });
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);
  const [currentMode, setCurrentMode] = useState(mode);

  const validate = () => {
    const newErrors = {};
    if (!form.email) newErrors.email = 'Email required';
    else if (!/\S+@\S+\.\S+/.test(form.email)) newErrors.email = 'Invalid email';
    if (!form.password) newErrors.password = 'Password required';
    else if (form.password.length < 6) newErrors.password = 'Min 6 characters';
    if (currentMode === 'register' && !form.name) newErrors.name = 'Name required';
    return newErrors;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm(prev => ({ ...prev, [name]: value }));
    if (errors[name]) setErrors(prev => ({ ...prev, [name]: '' }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const validationErrors = validate();
    if (Object.keys(validationErrors).length) {
      setErrors(validationErrors);
      return;
    }
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      onSuccess();
    }, 1000);
  };

  const handleToggle = () => {
    const newMode = currentMode === 'login' ? 'register' : 'login';
    setCurrentMode(newMode);
    setForm({ email: '', password: '', name: '' });
    setErrors({});
    onToggle(newMode);
  };

  return (
    <div className="w-full max-w-md mx-auto bg-white rounded-lg shadow-soft border border-gray-200 p-6 md:p-8 font-['Inter']">
      <div className="text-center mb-6">
        <h2 className="text-2xl md:text-3xl font-bold text-gray-900">
          {currentMode === 'login' ? 'Welcome Back' : 'Create Account'}
        </h2>
        <p className="text-gray-600 mt-2">
          {currentMode === 'login' ? 'Sign in to access gold insights' : 'Join gold-price-dynamic'}
        </p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-5">
        {currentMode === 'register' && (
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Full Name</label>
            <div className="relative">
              <Icon name="User" className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
              <input
                type="text"
                name="name"
                value={form.name}
                onChange={handleChange}
                className={`w-full pl-10 pr-4 py-3 bg-gray-50 border rounded-lg text-gray-900 placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-[#5E6AD2] focus:border-transparent transition duration-300 ${errors.name ? 'border-red-500' : 'border-gray-200'}`}
                placeholder="Enter your name"
              />
            </div>
            {errors.name && <p className="mt-1 text-sm text-red-500">{errors.name}</p>}
          </div>
        )}

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">Email Address</label>
          <div className="relative">
            <Icon name="Mail" className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
            <input
              type="email"
              name="email"
              value={form.email}
              onChange={handleChange}
              className={`w-full pl-10 pr-4 py-3 bg-gray-50 border rounded-lg text-gray-900 placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-[#5E6AD2] focus:border-transparent transition duration-300 ${errors.email ? 'border-red-500' : 'border-gray-200'}`}
              placeholder="you@example.com"
            />
          </div>
          {errors.email && <p className="mt-1 text-sm text-red-500">{errors.email}</p>}
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">Password</label>
          <div className="relative">
            <Icon name="Lock" className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
            <input
              type="password"
              name="password"
              value={form.password}
              onChange={handleChange}
              className={`w-full pl-10 pr-4 py-3 bg-gray-50 border rounded-lg text-gray-900 placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-[#5E6AD2] focus:border-transparent transition duration-300 ${errors.password ? 'border-red-500' : 'border-gray-200'}`}
              placeholder="Min 6 characters"
            />
          </div>
          {errors.password && <p className="mt-1 text-sm text-red-500">{errors.password}</p>}
        </div>

        <button
          type="submit"
          disabled={loading}
          className="w-full py-3 px-4 bg-[#5E6AD2] hover:bg-[#4a55c0] text-white font-semibold rounded-lg transition duration-300 active:scale-95 disabled:opacity-50 disabled:cursor-not-allowed"
        >
          {loading ? (
            <span className="flex items-center justify-center gap-2">
              <Icon name="Loader" className="w-5 h-5 animate-spin" />
              {currentMode === 'login' ? 'Signing in...' : 'Creating...'}
            </span>
          ) : (
            currentMode === 'login' ? 'Sign In' : 'Register'
          )}
        </button>
      </form>

      <div className="mt-6 text-center">
        <button
          type="button"
          onClick={handleToggle}
          className="text-sm text-[#5E6AD2] hover:text-[#4a55c0] transition-colors duration-300"
        >
          {currentMode === 'login' ? "Don't have an account? Sign up" : 'Already have an account? Sign in'}
        </button>
      </div>
    </div>
  );
}
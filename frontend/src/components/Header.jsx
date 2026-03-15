import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import * as Icons from 'lucide-react';

const Icon = ({ name, ...props }) => {
  const LucideIcon = Icons?.[name] || Icons.HelpCircle;
  return <LucideIcon {...props} />;
};

export default function Header({ currentUser, onLogout }) {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const navLinks = [
    { label: 'Dashboard', route: '/dashboard' },
    { label: 'Historical Data', route: '/history' }
  ];

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-white/95 backdrop-blur-sm border-b border-gray-200 font-['Inter']">
      <div className="container mx-auto px-4 md:px-6" style={{ maxWidth: '1000px' }}>
        <div className="flex items-center justify-between h-16">
          <Link to="/" className="text-2xl font-bold tracking-tight text-gray-900 hover:text-[#5E6AD2] transition-colors duration-300">
            gold-price-dynamic
          </Link>

          <nav className="hidden md:flex items-center gap-6">
            {navLinks.map((link) => (
              <Link key={link.route} to={link.route} className="text-gray-600 hover:text-[#5E6AD2] transition-colors duration-300 font-medium">
                {link.label}
              </Link>
            ))}
          </nav>

          <div className="flex items-center gap-4">
            {currentUser ? (
              <div className="flex items-center gap-3">
                <div className="hidden md:flex items-center gap-2">
                  <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-[#5E6AD2] to-[#23244a] flex items-center justify-center">
                    <span className="text-white text-sm font-medium">{currentUser.name?.charAt(0).toUpperCase() || 'U'}</span>
                  </div>
                  <span className="text-gray-700 text-sm">{currentUser.name}</span>
                </div>
                <button onClick={onLogout} className="px-4 py-2 text-sm font-medium text-white bg-gradient-to-r from-[#5E6AD2] to-[#23244a] rounded-lg hover:shadow-lg active:scale-95 transition-all duration-300">
                  Logout
                </button>
              </div>
            ) : (
              <Link to="/auth" className="px-4 py-2 text-sm font-medium text-white bg-gradient-to-r from-[#5E6AD2] to-[#23244a] rounded-lg hover:shadow-lg active:scale-95 transition-all duration-300">
                Login
              </Link>
            )}

            <button onClick={() => setIsMenuOpen(!isMenuOpen)} className="md:hidden p-2 text-gray-600 hover:text-[#5E6AD2] transition-colors duration-300">
              <Icon name={isMenuOpen ? 'X' : 'Menu'} className="w-6 h-6" />
            </button>
          </div>
        </div>

        {isMenuOpen && (
          <div className="md:hidden py-4 border-t border-gray-200">
            <nav className="flex flex-col gap-3">
              {navLinks.map((link) => (
                <Link key={link.route} to={link.route} onClick={() => setIsMenuOpen(false)} className="text-gray-600 hover:text-[#5E6AD2] transition-colors duration-300 font-medium py-2">
                  {link.label}
                </Link>
              ))}
              {currentUser && (
                <div className="flex items-center gap-3 pt-3 border-t border-gray-200">
                  <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-[#5E6AD2] to-[#23244a] flex items-center justify-center">
                    <span className="text-white text-sm font-medium">{currentUser.name?.charAt(0).toUpperCase() || 'U'}</span>
                  </div>
                  <span className="text-gray-700 text-sm">{currentUser.name}</span>
                </div>
              )}
            </nav>
          </div>
        )}
      </div>
    </header>
  );
}

import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { SCE_LOGO } from '../constants';
import { User } from '../types';
import { User as UserIcon, LogOut, LayoutDashboard, Settings, Phone, Menu, X } from 'lucide-react';

interface NavbarProps {
  user: User | null;
  onLogout: () => void;
}

const Navbar: React.FC<NavbarProps> = ({ user, onLogout }) => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const navigate = useNavigate();

  const handleLogout = () => {
    onLogout();
    navigate('/');
  };

  return (
    <nav className="sticky top-0 z-50 glass border-b border-gray-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-20">
          <div className="flex items-center space-x-4">
            <Link to="/" className="flex items-center space-x-3 group" onClick={() => setIsMenuOpen(false)}>
              {SCE_LOGO}
              <div className="flex flex-col">
                <span className="text-xl font-bold text-forest leading-tight group-hover:text-forest-dark transition-colors">SHAILLY</span>
                <span className="text-[10px] md:text-xs font-medium text-gray-500 uppercase tracking-widest">Computer Education</span>
              </div>
            </Link>
          </div>

          <div className="hidden md:flex items-center space-x-8">
            <Link to="/" className="text-gray-700 hover:text-forest font-medium transition-colors">Home</Link>
            <Link to="/courses" className="text-gray-700 hover:text-forest font-medium transition-colors">Courses</Link>
            <Link to="/about" className="text-gray-700 hover:text-forest font-medium transition-colors">About</Link>
            <a 
              href="https://wa.me/919904708232" 
              target="_blank" 
              rel="noopener noreferrer" 
              className="flex items-center space-x-1 text-gray-700 hover:text-forest font-medium transition-colors"
            >
              <Phone size={18} />
              <span>Contact</span>
            </a>

            {user ? (
              <div className="relative">
                <button 
                  onClick={() => setIsDropdownOpen(!isDropdownOpen)}
                  className="flex items-center space-x-2 bg-white border border-gray-200 rounded-full px-4 py-2 hover:shadow-md transition-all"
                >
                  <div className="w-8 h-8 rounded-full bg-forest flex items-center justify-center text-white">
                    <UserIcon size={18} />
                  </div>
                  <span className="text-sm font-semibold text-gray-700">{user.name.split(' ')[0]}</span>
                </button>
                {isDropdownOpen && (
                  <div className="absolute right-0 mt-2 w-48 bg-white border border-gray-100 rounded-xl shadow-2xl py-2 overflow-hidden animate-in fade-in slide-in-from-top-2 duration-200">
                    <Link to="/dashboard" onClick={() => setIsDropdownOpen(false)} className="flex items-center px-4 py-3 text-sm text-gray-700 hover:bg-gray-50 transition-colors">
                      <LayoutDashboard size={16} className="mr-3 text-forest" />
                      Dashboard
                    </Link>
                    <Link to="/settings" onClick={() => setIsDropdownOpen(false)} className="flex items-center px-4 py-3 text-sm text-gray-700 hover:bg-gray-50 transition-colors">
                      <Settings size={16} className="mr-3 text-forest" />
                      Settings
                    </Link>
                    <hr className="my-1 border-gray-100" />
                    <button 
                      onClick={() => { handleLogout(); setIsDropdownOpen(false); }}
                      className="flex w-full items-center px-4 py-3 text-sm text-red-600 hover:bg-red-50 transition-colors"
                    >
                      <LogOut size={16} className="mr-3" />
                      Logout
                    </button>
                  </div>
                )}
              </div>
            ) : (
              <Link to="/login" className="bg-forest hover:bg-forest-dark text-white px-6 py-2.5 rounded-full font-semibold transition-all shadow-lg hover:shadow-forest/20">
                Get Started
              </Link>
            )}
          </div>

          <div className="md:hidden flex items-center">
            <button onClick={() => setIsMenuOpen(!isMenuOpen)} className="text-gray-700 p-2">
              {isMenuOpen ? <X size={28} /> : <Menu size={28} />}
            </button>
          </div>
        </div>
      </div>

      {isMenuOpen && (
        <div className="md:hidden bg-white border-t border-gray-100 animate-in slide-in-from-top duration-300">
          <div className="px-4 pt-4 pb-6 space-y-3">
            <Link to="/" className="block py-2 text-lg font-medium text-gray-700" onClick={() => setIsMenuOpen(false)}>Home</Link>
            <Link to="/courses" className="block py-2 text-lg font-medium text-gray-700" onClick={() => setIsMenuOpen(false)}>Courses</Link>
            <Link to="/dashboard" className="block py-2 text-lg font-medium text-gray-700" onClick={() => setIsMenuOpen(false)}>Dashboard</Link>
            <a 
              href="https://wa.me/919904708232" 
              target="_blank" 
              rel="noopener noreferrer" 
              className="block py-2 text-lg font-medium text-forest" 
              onClick={() => setIsMenuOpen(false)}
            >
              Contact WhatsApp
            </a>
            {user ? (
               <button onClick={handleLogout} className="w-full text-left py-2 text-lg font-medium text-red-600">Logout</button>
            ) : (
               <Link to="/login" className="block py-3 text-center bg-forest text-white rounded-xl font-bold" onClick={() => setIsMenuOpen(false)}>Login</Link>
            )}
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;

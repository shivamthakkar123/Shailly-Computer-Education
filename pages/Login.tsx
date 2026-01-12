
import React, { useState } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { storage } from '../services/storage';
import { User } from '../types';
import { SCE_LOGO } from '../constants';
import { Mail, Lock, ArrowRight, User as UserIcon } from 'lucide-react';

interface LoginProps {
  onLogin: (user: User) => void;
}

const Login: React.FC<LoginProps> = ({ onLogin }) => {
  const [isLogin, setIsLogin] = useState(true);
  const [email, setEmail] = useState('');
  const [name, setName] = useState('');
  const navigate = useNavigate();
  const location = useLocation();

  const handleAuth = (e: React.FormEvent) => {
    e.preventDefault();
    const mockUser: User = {
      id: Math.random().toString(36).substr(2, 9),
      name: name || 'Student',
      email: email,
      role: email.includes('admin') ? 'admin' : 'student'
    };
    storage.setUser(mockUser);
    onLogin(mockUser);

    // Dynamic redirect logic
    const params = new URLSearchParams(location.search);
    const redirect = params.get('redirect');
    if (redirect) {
      navigate(`/${redirect}`);
    } else {
      navigate('/dashboard');
    }
  };

  return (
    <div className="min-h-[80vh] flex items-center justify-center py-20 px-4">
      <div className="w-full max-w-md space-y-12">
        <div className="text-center space-y-6">
          <div className="inline-block scale-150 mb-4">{SCE_LOGO}</div>
          <h2 className="text-4xl font-bold text-slate-900">{isLogin ? 'Welcome Back' : 'Create Account'}</h2>
          <p className="text-slate-500">Join Shailly Computer Education's digital learning platform.</p>
        </div>

        <form onSubmit={handleAuth} className="bg-white p-10 rounded-[2.5rem] shadow-2xl border border-gray-100 space-y-8">
          <div className="space-y-6">
            {!isLogin && (
              <div className="space-y-2">
                <label className="text-sm font-bold text-slate-700 ml-1">Full Name</label>
                <div className="relative">
                  <UserIcon className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={20} />
                  <input 
                    type="text" 
                    required 
                    placeholder="John Doe"
                    className="w-full pl-12 pr-4 py-4 bg-gray-50 border-none rounded-2xl ring-1 ring-gray-200 focus:ring-2 focus:ring-forest transition-all outline-none"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                  />
                </div>
              </div>
            )}
            <div className="space-y-2">
              <label className="text-sm font-bold text-slate-700 ml-1">Email Address</label>
              <div className="relative">
                <Mail className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={20} />
                <input 
                  type="email" 
                  required 
                  placeholder="name@company.com"
                  className="w-full pl-12 pr-4 py-4 bg-gray-50 border-none rounded-2xl ring-1 ring-gray-200 focus:ring-2 focus:ring-forest transition-all outline-none"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                />
              </div>
            </div>
            <div className="space-y-2">
              <div className="flex justify-between items-center ml-1">
                <label className="text-sm font-bold text-slate-700">Password</label>
                {isLogin && <button type="button" className="text-xs font-bold text-forest hover:underline">Forgot?</button>}
              </div>
              <div className="relative">
                <Lock className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={20} />
                <input 
                  type="password" 
                  required 
                  placeholder="••••••••"
                  className="w-full pl-12 pr-4 py-4 bg-gray-50 border-none rounded-2xl ring-1 ring-gray-200 focus:ring-2 focus:ring-forest transition-all outline-none"
                />
              </div>
            </div>
          </div>

          <button className="w-full bg-forest text-white py-4 rounded-2xl font-bold text-lg hover:bg-forest-dark transition-all shadow-xl shadow-forest/20 flex items-center justify-center space-x-2 group">
            <span>{isLogin ? 'Sign In' : 'Create Account'}</span>
            <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
          </button>

          <div className="text-center">
            <button 
              type="button"
              onClick={() => setIsLogin(!isLogin)}
              className="text-sm text-slate-500 font-medium"
            >
              {isLogin ? "Don't have an account?" : "Already have an account?"} <span className="text-forest font-bold hover:underline ml-1">{isLogin ? 'Register' : 'Login'}</span>
            </button>
          </div>
        </form>
        
        <div className="text-center text-xs text-slate-400">
           By continuing, you agree to SCE's Terms of Service and Privacy Policy.
        </div>
      </div>
    </div>
  );
};

export default Login;

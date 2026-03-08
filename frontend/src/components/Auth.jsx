import React, { useState } from 'react';
import { authService } from '../services/api.js';
import { LogIn, UserPlus, Mail, Lock, Loader2, Briefcase, ChevronRight } from 'lucide-react';

const Auth = ({ onAuthSuccess }) => {
  const [isLogin, setIsLogin] = useState(true);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    try {
      if (isLogin) {
        // Handle Login
        const formData = new URLSearchParams();
        formData.append('username', email); 
        formData.append('password', password);
        
        const response = await authService.login(formData);
        localStorage.setItem('token', response.data.access_token);
        onAuthSuccess();
      } else {
        // Handle Registration
        await authService.register(email, password);
        setIsLogin(true);
        setError('Initialization successful! Please log in to your new portal.');
      }
    } catch (err) {
      console.error(err);
      setError(err.response?.data?.detail || 'Connection refused. Check your backend status.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="w-full max-w-[480px] mx-auto">
      {/* Brand Header */}
      <div className="text-center mb-10">
        <div className="inline-flex items-center justify-center w-20 h-20 rounded-[2rem] bg-gray-900 text-white shadow-2xl mb-6 shadow-gray-200">
          <Briefcase className="w-10 h-10" />
        </div>
        <h2 className="text-4xl font-black text-gray-900 tracking-tighter mb-2">
          {isLogin ? 'Welcome Back' : 'Initialize Account'}
        </h2>
        <p className="text-gray-500 font-bold text-sm uppercase tracking-widest">
          {isLogin ? 'Authenticate to access your pipeline' : 'Create your tracking workspace'}
        </p>
      </div>

      {/* Main Card */}
      <div className="bg-white rounded-[3rem] p-10 shadow-2xl shadow-gray-100/50 border border-gray-100">
        {error && (
          <div className={`p-5 mb-8 rounded-2xl text-sm font-black tracking-wide border ${error.includes('successful') ? 'bg-emerald-50 text-emerald-700 border-emerald-100' : 'bg-rose-50 text-rose-700 border-rose-100'}`}>
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="space-y-3">
            <label className="text-xs font-black text-gray-900 uppercase tracking-widest ml-1">Email Designation</label>
            <div className="relative group">
              <Mail className="absolute left-6 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-300 group-focus-within:text-indigo-600 transition-colors" />
              <input
                type="email"
                required
                className="w-full pl-16 pr-6 py-5 bg-gray-50 border border-transparent rounded-[1.5rem] focus:ring-4 focus:ring-indigo-50 focus:bg-white focus:border-indigo-600 outline-none transition font-bold text-gray-800"
                placeholder="system@example.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
            </div>
          </div>

          <div className="space-y-3">
            <label className="text-xs font-black text-gray-900 uppercase tracking-widest ml-1">Access Credential</label>
            <div className="relative group">
              <Lock className="absolute left-6 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-300 group-focus-within:text-indigo-600 transition-colors" />
              <input
                type="password"
                required
                className="w-full pl-16 pr-6 py-5 bg-gray-50 border border-transparent rounded-[1.5rem] focus:ring-4 focus:ring-indigo-50 focus:bg-white focus:border-indigo-600 outline-none transition font-bold text-gray-800"
                placeholder="••••••••"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
              />
            </div>
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full py-6 mt-4 bg-gray-900 hover:bg-indigo-600 text-white rounded-[1.5rem] font-black text-lg shadow-xl shadow-gray-200 hover:shadow-indigo-200 transition-all transform active:scale-95 flex items-center justify-center disabled:opacity-70 group"
          >
            {loading ? (
              <Loader2 className="w-6 h-6 animate-spin" />
            ) : isLogin ? (
              <><LogIn className="w-5 h-5 mr-3" /> Authenticate <ChevronRight className="w-5 h-5 ml-1 opacity-50 group-hover:translate-x-1 transition-transform" /></>
            ) : (
              <><UserPlus className="w-5 h-5 mr-3" /> Initialize <ChevronRight className="w-5 h-5 ml-1 opacity-50 group-hover:translate-x-1 transition-transform" /></>
            )}
          </button>
        </form>
      </div>

      {/* Toggle Link */}
      <div className="mt-10 text-center">
        <button
          type="button"
          onClick={() => { setIsLogin(!isLogin); setError(''); }}
          className="text-sm font-black text-gray-400 hover:text-indigo-600 uppercase tracking-widest transition-colors"
        >
          {isLogin ? "Request New Access Profile" : "Return to Authentication"}
        </button>
      </div>
    </div>
  );
};

export default Auth;
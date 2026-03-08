import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { 
  LogIn, UserPlus, Mail, Lock, Loader2, Briefcase, ChevronRight,
  LogOut, User, Plus, Search, Trash2, ExternalLink, Clock, 
  CheckCircle2, XCircle, MessageSquare, Calendar, LayoutGrid, 
  List as ListIcon, TrendingUp, ArrowUpRight 
} from 'lucide-react';

// ==========================================
// API SERVICES
// ==========================================
// Changed localhost to 127.0.0.1 to prevent IPv6 resolution connection errors
const API_URL = 'http://127.0.0.1:8000';

const api = axios.create({
  baseURL: API_URL,
});

api.interceptors.request.use((config) => {
  const token = localStorage.getItem('token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

const authService = {
  register: (email, password) => api.post('/auth/register', { email, password }),
  login: (formData) => api.post('/auth/login', formData, {
    headers: { 'Content-Type': 'application/x-www-form-urlencoded' }
  }),
};

const appService = {
  getApplications: () => api.get('/applications/'),
  createApplication: (data) => api.post('/applications/', data),
  getSummary: () => api.get('/applications/summary'),
  deleteApplication: (id) => api.delete(`/applications/${id}`),
};

// ==========================================
// AUTHENTICATION COMPONENT
// ==========================================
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
        const formData = new URLSearchParams();
        formData.append('username', email); 
        formData.append('password', password);
        
        const response = await authService.login(formData);
        localStorage.setItem('token', response.data.access_token);
        onAuthSuccess();
      } else {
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

// ==========================================
// DASHBOARD COMPONENT
// ==========================================
const Dashboard = () => {
  const [applications, setApplications] = useState([]);
  const [summary, setSummary] = useState(null);
  const [loading, setLoading] = useState(true);
  const [showAddModal, setShowAddModal] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  const [viewMode, setViewMode] = useState('list');

  const [newApp, setNewApp] = useState({
    company_name: '',
    position_title: '',
    status: 'Applied',
    job_link: '',
    notes: ''
  });

  const fetchData = async () => {
    try {
      setLoading(true);
      const [appsRes, summaryRes] = await Promise.all([
        appService.getApplications(),
        appService.getSummary()
      ]);
      setApplications(appsRes.data);
      setSummary(summaryRes.data);
    } catch (err) {
      console.error("Error fetching data:", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  const handleAddApplication = async (e) => {
    e.preventDefault();
    try {
      await appService.createApplication(newApp);
      setShowAddModal(false);
      setNewApp({ company_name: '', position_title: '', status: 'Applied', job_link: '', notes: '' });
      fetchData();
    } catch (err) {
      console.error(err);
    }
  };

  const handleDelete = async (id) => {
    try {
      await appService.deleteApplication(id);
      fetchData();
    } catch (err) {
      console.error(err);
    }
  };

  const getStatusConfig = (status) => {
    const configs = {
      'Applied': { color: 'text-blue-600', bg: 'bg-blue-50/50', border: 'border-blue-100', icon: Clock },
      'Interviewing': { color: 'text-purple-600', bg: 'bg-purple-50/50', border: 'border-purple-100', icon: MessageSquare },
      'Offered': { color: 'text-emerald-600', bg: 'bg-emerald-50/50', border: 'border-emerald-100', icon: CheckCircle2 },
      'Rejected': { color: 'text-rose-600', bg: 'bg-rose-50/50', border: 'border-rose-100', icon: XCircle },
    };
    return configs[status] || { color: 'text-gray-600', bg: 'bg-gray-50', border: 'border-gray-100', icon: Briefcase };
  };

  const getInitials = (name) => name.split(' ').map(n => n[0]).join('').toUpperCase().substring(0, 2);

  const filteredApplications = applications.filter(app => 
    app.company_name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    app.position_title.toLowerCase().includes(searchTerm.toLowerCase())
  );

  if (loading) return (
    <div className="flex flex-col items-center justify-center min-h-[60vh]">
      <div className="relative w-16 h-16">
        <div className="absolute top-0 left-0 w-full h-full border-4 border-indigo-50 rounded-full"></div>
        <div className="absolute top-0 left-0 w-full h-full border-4 border-indigo-600 rounded-full border-t-transparent animate-spin"></div>
      </div>
      <p className="mt-6 text-gray-400 font-medium tracking-tight animate-pulse text-lg">Syncing with your career data...</p>
    </div>
  );

  return (
    <div className="max-w-[1440px] mx-auto px-6 lg:px-12">
      <div className="flex flex-col md:flex-row md:items-center justify-between mb-16 gap-8">
        <div>
          <div className="flex items-center space-x-2 mb-3">
            <span className="h-1.5 w-8 bg-indigo-600 rounded-full"></span>
            <span className="text-xs font-black uppercase tracking-[0.3em] text-indigo-600">Enterprise Edition</span>
          </div>
          <h1 className="text-5xl font-black text-gray-900 tracking-tighter mb-4">
            Command <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-600 to-violet-600">Center</span>
          </h1>
          <p className="text-gray-500 font-medium text-xl max-w-lg">
            A comprehensive overview of your <span className="text-gray-900 font-bold">active applications</span> and recruitment performance.
          </p>
        </div>
        <div className="flex items-center space-x-4">
          <button 
            onClick={() => setShowAddModal(true)}
            className="group relative inline-flex items-center px-8 py-4 bg-gray-900 text-white text-lg font-black rounded-2xl transition-all hover:bg-indigo-600 hover:-translate-y-1 active:translate-y-0 shadow-2xl shadow-gray-200"
          >
            <Plus className="w-5 h-5 mr-2 group-hover:rotate-90 transition-transform" />
            Add Application
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-16">
        {[
          { label: 'Pipeline Velocity', value: summary?.total || 0, color: 'text-indigo-600', icon: Briefcase, desc: 'Total tracked apps' },
          { label: 'Actionable Leads', value: (summary?.total || 0) - (summary?.Rejected || 0), color: 'text-blue-600', icon: TrendingUp, desc: 'Excluding rejections' },
          { label: 'Success Rate', value: summary?.total ? Math.round(((summary?.Offered || 0) / summary.total) * 100) + '%' : '0%', color: 'text-emerald-600', icon: ArrowUpRight, desc: 'Offers to Total ratio' },
          { label: 'Active Interviews', value: summary?.Interviewing || 0, color: 'text-purple-600', icon: MessageSquare, desc: 'High priority items' }
        ].map((stat, i) => (
          <div key={i} className="bg-white p-8 rounded-[2.5rem] border border-gray-100 shadow-sm hover:shadow-2xl hover:border-indigo-100 transition-all group">
            <div className="flex justify-between items-start mb-6">
              <div className={`p-4 rounded-2xl bg-gray-50 group-hover:bg-indigo-50 transition-colors ${stat.color}`}>
                <stat.icon className="w-7 h-7" />
              </div>
              <span className={`text-5xl font-black tracking-tighter ${stat.color}`}>{stat.value}</span>
            </div>
            <div>
              <p className="text-sm font-black text-gray-900 uppercase tracking-widest mb-1">{stat.label}</p>
              <p className="text-xs font-bold text-gray-400">{stat.desc}</p>
            </div>
          </div>
        ))}
      </div>

      <div className="flex flex-col lg:flex-row items-center justify-between gap-6 mb-10">
        <div className="relative w-full lg:max-w-xl group">
          <Search className="absolute left-6 top-1/2 -translate-y-1/2 w-6 h-6 text-gray-300 group-focus-within:text-indigo-600 transition-colors" />
          <input 
            type="text" 
            placeholder="Search company, role, or keywords..."
            className="w-full pl-16 pr-8 py-5 bg-white border border-gray-100 rounded-[2rem] focus:ring-8 focus:ring-indigo-50/50 focus:border-indigo-600 outline-none transition shadow-sm font-bold text-lg text-gray-700"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
        <div className="flex items-center space-x-3 bg-white p-2 border border-gray-100 rounded-[1.5rem] shadow-sm">
          <button 
            onClick={() => setViewMode('list')}
            className={`flex items-center px-6 py-3 rounded-xl font-black text-xs uppercase tracking-widest transition-all ${viewMode === 'list' ? 'bg-gray-900 text-white shadow-xl' : 'text-gray-400 hover:text-gray-600'}`}
          >
            <ListIcon className="w-4 h-4 mr-2" /> List
          </button>
          <button 
            onClick={() => setViewMode('grid')}
            className={`flex items-center px-6 py-3 rounded-xl font-black text-xs uppercase tracking-widest transition-all ${viewMode === 'grid' ? 'bg-gray-900 text-white shadow-xl' : 'text-gray-400 hover:text-gray-600'}`}
          >
            <LayoutGrid className="w-4 h-4 mr-2" /> Grid
          </button>
        </div>
      </div>

      {filteredApplications.length === 0 ? (
        <div className="bg-white rounded-[3rem] border-4 border-dashed border-gray-50 p-32 text-center flex flex-col items-center">
          <div className="w-32 h-32 bg-indigo-50 text-indigo-200 rounded-full flex items-center justify-center mb-10">
            <Briefcase size={64} />
          </div>
          <h2 className="text-3xl font-black text-gray-900 mb-4 tracking-tight">No intelligence found</h2>
          <p className="text-gray-400 text-lg max-w-sm mb-12 font-medium">Your application pipeline is currently empty. Start tracking to see real-time performance analytics.</p>
          <button 
            onClick={() => setShowAddModal(true)}
            className="px-12 py-5 bg-indigo-600 text-white font-black text-lg rounded-2xl hover:bg-indigo-700 transition shadow-2xl shadow-indigo-100"
          >
            Initialize First Entry
          </button>
        </div>
      ) : viewMode === 'list' ? (
        <div className="bg-white rounded-[3rem] border border-gray-100 shadow-sm overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-left">
              <thead>
                <tr className="bg-gray-50/50">
                  <th className="px-10 py-8 text-xs font-black text-gray-400 uppercase tracking-[0.3em]">Corporate Entity</th>
                  <th className="px-10 py-8 text-xs font-black text-gray-400 uppercase tracking-[0.3em]">Internal Status</th>
                  <th className="px-10 py-8 text-xs font-black text-gray-400 uppercase tracking-[0.3em]">Date Logged</th>
                  <th className="px-10 py-8 text-right text-xs font-black text-gray-400 uppercase tracking-[0.3em]">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-50">
                {filteredApplications.map((app) => {
                  const config = getStatusConfig(app.status);
                  const StatusIcon = config.icon;
                  return (
                    <tr key={app.id} className="group hover:bg-indigo-50/20 transition-colors">
                      <td className="px-10 py-8">
                        <div className="flex items-center">
                          <div className="w-16 h-16 rounded-3xl bg-gray-900 text-white flex items-center justify-center font-black text-xl mr-6 shadow-xl group-hover:bg-indigo-600 transition-colors">
                            {getInitials(app.company_name)}
                          </div>
                          <div>
                            <p className="font-black text-gray-900 text-xl leading-tight mb-1">{app.company_name}</p>
                            <p className="text-sm text-gray-400 font-bold uppercase tracking-wider">{app.position_title}</p>
                          </div>
                        </div>
                      </td>
                      <td className="px-10 py-8">
                        <div className={`inline-flex items-center px-5 py-2 rounded-full border ${config.bg} ${config.color} ${config.border} font-black text-xs uppercase tracking-widest`}>
                          <StatusIcon className="w-4 h-4 mr-2" />
                          {app.status}
                        </div>
                      </td>
                      <td className="px-10 py-8 font-black text-gray-400 text-sm">
                        {new Date(app.date_applied).toLocaleDateString(undefined, { month: 'short', day: 'numeric', year: 'numeric' })}
                      </td>
                      <td className="px-10 py-8 text-right">
                        <div className="flex justify-end items-center space-x-3">
                          {app.job_link && (
                            <a href={app.job_link} target="_blank" rel="noreferrer" className="p-4 text-gray-300 hover:text-indigo-600 hover:bg-white rounded-2xl transition border border-transparent hover:border-gray-100 shadow-sm">
                              <ExternalLink className="w-6 h-6" />
                            </a>
                          )}
                          <button onClick={() => handleDelete(app.id)} className="p-4 text-gray-300 hover:text-rose-600 hover:bg-white rounded-2xl transition border border-transparent hover:border-gray-100 shadow-sm">
                            <Trash2 className="w-6 h-6" />
                          </button>
                        </div>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredApplications.map((app) => {
            const config = getStatusConfig(app.status);
            return (
              <div key={app.id} className="bg-white p-10 rounded-[3rem] border border-gray-100 shadow-sm hover:shadow-2xl hover:-translate-y-2 transition-all group">
                <div className="flex justify-between items-start mb-10">
                  <div className="w-20 h-20 rounded-[2rem] bg-gray-900 text-white flex items-center justify-center font-black text-2xl shadow-2xl group-hover:bg-indigo-600 transition-colors">
                    {getInitials(app.company_name)}
                  </div>
                  <div className={`px-4 py-2 rounded-xl border ${config.bg} ${config.color} ${config.border} font-black text-[10px] uppercase tracking-[0.2em]`}>
                    {app.status}
                  </div>
                </div>
                <h3 className="text-2xl font-black text-gray-900 mb-2 leading-tight">{app.company_name}</h3>
                <p className="text-gray-400 font-bold uppercase tracking-wider text-sm mb-10">{app.position_title}</p>
                
                <div className="flex items-center justify-between pt-8 border-t border-gray-50">
                  <div className="flex items-center text-xs font-black text-gray-300 uppercase tracking-widest">
                    <Calendar className="w-4 h-4 mr-2" />
                    {new Date(app.date_applied).toLocaleDateString()}
                  </div>
                  <div className="flex space-x-2">
                    {app.job_link && (
                      <a href={app.job_link} target="_blank" rel="noreferrer" className="p-3 bg-gray-50 text-gray-400 rounded-xl hover:text-indigo-600 transition">
                        <ExternalLink className="w-5 h-5" />
                      </a>
                    )}
                    <button onClick={() => handleDelete(app.id)} className="p-3 bg-gray-50 text-gray-400 rounded-xl hover:text-rose-600 transition">
                      <Trash2 className="w-5 h-5" />
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}

      {showAddModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-6">
          <div className="absolute inset-0 bg-gray-900/60 backdrop-blur-xl" onClick={() => setShowAddModal(false)}></div>
          <div className="relative bg-white rounded-[3.5rem] w-full max-w-2xl shadow-2xl overflow-hidden animate-in fade-in zoom-in duration-300">
            <div className="p-12">
              <div className="flex items-center justify-between mb-12">
                <div>
                  <h2 className="text-4xl font-black text-gray-900 tracking-tighter">New Entry</h2>
                  <p className="text-gray-400 font-bold text-sm uppercase tracking-widest mt-1">Application Database Initialization</p>
                </div>
                <button onClick={() => setShowAddModal(false)} className="p-4 bg-gray-50 rounded-2xl text-gray-400 hover:text-gray-900 transition">
                  <XCircle className="w-8 h-8" />
                </button>
              </div>
              
              <form onSubmit={handleAddApplication} className="space-y-8">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                  <div className="space-y-3">
                    <label className="text-xs font-black text-gray-900 uppercase tracking-widest ml-1">Entity Name</label>
                    <input 
                      placeholder="e.g. OpenAI" 
                      className="w-full px-6 py-5 bg-gray-50 border border-transparent rounded-[1.5rem] focus:ring-8 focus:ring-indigo-50 focus:bg-white focus:border-indigo-600 outline-none transition font-black text-lg" 
                      required
                      value={newApp.company_name}
                      onChange={e => setNewApp({...newApp, company_name: e.target.value})}
                    />
                  </div>
                  <div className="space-y-3">
                    <label className="text-xs font-black text-gray-900 uppercase tracking-widest ml-1">Role Designation</label>
                    <input 
                      placeholder="e.g. Product Engineer" 
                      className="w-full px-6 py-5 bg-gray-50 border border-transparent rounded-[1.5rem] focus:ring-8 focus:ring-indigo-50 focus:bg-white focus:border-indigo-600 outline-none transition font-black text-lg" 
                      required
                      value={newApp.position_title}
                      onChange={e => setNewApp({...newApp, position_title: e.target.value})}
                    />
                  </div>
                </div>

                <div className="space-y-3">
                  <label className="text-xs font-black text-gray-900 uppercase tracking-widest ml-1">Resource URL</label>
                  <input 
                    placeholder="Link to job description or portal" 
                    className="w-full px-6 py-5 bg-gray-50 border border-transparent rounded-[1.5rem] focus:ring-8 focus:ring-indigo-50 focus:bg-white focus:border-indigo-600 outline-none transition font-black text-lg" 
                    value={newApp.job_link}
                    onChange={e => setNewApp({...newApp, job_link: e.target.value})}
                  />
                </div>

                <div className="space-y-3">
                  <label className="text-xs font-black text-gray-900 uppercase tracking-widest ml-1">Current Status Pipeline</label>
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                    {['Applied', 'Interviewing', 'Offered', 'Rejected'].map((status) => (
                      <button
                        key={status}
                        type="button"
                        onClick={() => setNewApp({...newApp, status})}
                        className={`py-4 px-2 rounded-2xl text-[10px] font-black uppercase tracking-[0.2em] border transition-all ${newApp.status === status ? 'bg-indigo-600 text-white border-indigo-600 shadow-2xl shadow-indigo-200 scale-105' : 'bg-white text-gray-400 border-gray-100 hover:border-indigo-200'}`}
                      >
                        {status}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="flex gap-6 pt-8">
                  <button 
                    type="submit" 
                    className="flex-1 py-6 bg-gray-900 text-white rounded-[1.8rem] font-black text-xl shadow-2xl shadow-gray-200 hover:bg-indigo-600 hover:shadow-indigo-200 transition-all transform active:scale-95"
                  >
                    Authorize Entry
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

// ==========================================
// MAIN APP COMPONENT
// ==========================================
function App() {
  const [isAuthenticated, setIsAuthenticated] = useState(false);

  useEffect(() => {
    const token = localStorage.getItem('token');
    if (token) {
      setIsAuthenticated(true);
    }
  }, []);

  const handleAuthSuccess = () => {
    setIsAuthenticated(true);
  };

  const handleLogout = () => {
    localStorage.removeItem('token');
    setIsAuthenticated(false);
  };

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col font-sans">
      <nav className="bg-white border-b border-gray-200 px-6 py-4 flex justify-between items-center shadow-sm sticky top-0 z-40">
        <div className="flex items-center space-x-2">
          <div className="bg-blue-600 p-2 rounded-lg">
            <Briefcase className="w-6 h-6 text-white" />
          </div>
          <span className="text-xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-blue-600 to-indigo-600">
            InternTrack
          </span>
        </div>
        
        {isAuthenticated && (
          <div className="flex items-center space-x-6">
            <div className="hidden md:flex items-center text-gray-500 text-sm font-medium">
              <User className="w-4 h-4 mr-1" />
              My Account
            </div>
            <button 
              onClick={handleLogout}
              className="flex items-center text-gray-600 hover:text-red-600 font-semibold transition-colors duration-200 py-1 px-3 rounded-md hover:bg-red-50"
            >
              <LogOut className="w-5 h-5 mr-1" /> Logout
            </button>
          </div>
        )}
      </nav>

      <main className="flex-grow flex flex-col items-center justify-center">
        {!isAuthenticated ? (
          <div className="w-full flex justify-center py-12 px-4">
            <Auth onAuthSuccess={handleAuthSuccess} />
          </div>
        ) : (
          <div className="w-full py-8">
            <Dashboard />
          </div>
        )}
      </main>

      <footer className="bg-white border-t border-gray-200 py-6 text-center text-gray-400 text-sm">
        <p>&copy; {new Date().getFullYear()} InternTrack. All rights reserved.</p>
      </footer>
    </div>
  );
}

export default App;
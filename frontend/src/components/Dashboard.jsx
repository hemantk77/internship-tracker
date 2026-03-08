import React, { useState, useEffect } from 'react';
import { appService } from '../services/api';
import { 
  Plus, 
  Search, 
  Filter, 
  Trash2, 
  ExternalLink, 
  Clock, 
  CheckCircle2, 
  XCircle, 
  MessageSquare,
  Building2,
  Calendar,
  LayoutGrid,
  List as ListIcon,
  TrendingUp,
  ArrowUpRight,
  Briefcase,
  Bell,
  ChevronRight
} from 'lucide-react';

const Dashboard = () => {
  const [applications, setApplications] = useState([]);
  const [summary, setSummary] = useState(null);
  const [loading, setLoading] = useState(true);
  const [showAddModal, setShowAddModal] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  const [viewMode, setViewMode] = useState('list');

  // Form State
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
      'Applied': { color: '', bg: 'bg-blue-500/20', border: 'border-blue-500/30', icon: Clock },
      'Interviewing': { color: '', bg: 'bg-purple-500/20', border: 'border-purple-500/30', icon: MessageSquare },
      'Offered': { color: '', bg: 'bg-emerald-500/20', border: 'border-emerald-500/30', icon: CheckCircle2 },
      'Rejected': { color: '', bg: 'bg-rose-500/20', border: 'border-rose-500/30', icon: XCircle },
    };
    return configs[status] || { color: '', bg: 'bg-gray-500/20', border: 'border-gray-500/30', icon: Briefcase };
  };

  const getInitials = (name) => name.split(' ').map(n => n[0]).join('').toUpperCase().substring(0, 2);

  const filteredApplications = applications.filter(app => 
    app.company_name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    app.position_title.toLowerCase().includes(searchTerm.toLowerCase())
  );

  if (loading) return (
    <div className="flex flex-col items-center justify-center min-h-[60vh]">
      <div className="relative w-20 h-20">
        <div className="absolute inset-0 bg-gradient-to-r from-cyan-500 to-blue-600 rounded-full animate-pulse"></div>
        <div className="absolute inset-1 bg-slate-900 rounded-full"></div>
        <div className="absolute inset-0 border-4 border-transparent border-t-cyan-400 border-r-blue-400 rounded-full animate-spin"></div>
      </div>
      <p className="mt-8 text-white/70 font-bold tracking-tight animate-pulse text-lg">Loading your career data...</p>
    </div>
  );

  return (
    <div className="max-w-[1920px] mx-auto px-6 lg:px-12 py-12 space-y-12">
      {/* Header Section */}
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-12">
        <div className="flex-1">
          <div className="inline-block px-4 py-2 rounded-full bg-gradient-to-r from-cyan-500/20 to-blue-500/20 backdrop-blur border border-cyan-400/30 mb-5">
            <span className="text-xs font-black uppercase tracking-widest text-cyan-300">Career Pipeline</span>
          </div>
          <h1 className="text-6xl lg:text-7xl font-black text-white tracking-tighter mb-4 leading-none">
            Your <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-300 via-blue-400 to-purple-500">Journey</span>
          </h1>
          <p className="text-white/60 font-semibold text-lg max-w-2xl leading-relaxed">
            Track, manage, and optimize your internship and job applications in one powerful dashboard.
          </p>
        </div>
        <button 
          onClick={() => setShowAddModal(true)}
          className="group relative inline-flex items-center px-8 py-4 bg-gradient-to-r from-cyan-500 to-blue-600 text-white text-lg font-black rounded-2xl transition-all hover:shadow-2xl hover:shadow-cyan-500/50 hover:-translate-y-1 active:scale-95 shadow-lg shadow-cyan-500/30 uppercase tracking-wider"
        >
          <Plus className="w-6 h-6 mr-2 group-hover:rotate-90 transition-transform duration-300" />
          Add Application
        </button>
      </div>

      {/* Stats Board */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {[
          { label: 'Total Applications', value: summary?.total || 0, color: 'from-cyan-500 to-blue-600', icon: Briefcase, desc: 'Applications tracked' },
          { label: 'Active Status', value: (summary?.total || 0) - (summary?.Rejected || 0), color: 'from-blue-500 to-purple-600', icon: TrendingUp, desc: 'Active opportunities' },
          { label: 'Success Rate', value: summary?.total ? Math.round(((summary?.Offered || 0) / summary.total) * 100) + '%' : '0%', color: 'from-purple-500 to-pink-600', icon: ArrowUpRight, desc: 'Offer conversion' },
          { label: 'Interviewing', value: summary?.Interviewing || 0, color: 'from-pink-500 to-rose-600', icon: MessageSquare, desc: 'In progress' }
        ].map((stat, i) => (
          <div key={i} className="group relative overflow-hidden bg-white/5 backdrop-blur border border-white/10 p-6 rounded-2xl hover:bg-white/10 transition-all duration-300">
            <div className={`absolute inset-0 bg-gradient-to-br ${stat.color} opacity-0 group-hover:opacity-20 transition-opacity`}></div>
            <div className="relative">
              <div className="flex justify-between items-start mb-4">
                <div className={`p-3 rounded-xl bg-gradient-to-br ${stat.color} shadow-lg`}>
                  <stat.icon className="w-6 h-6 text-white" />
                </div>
                <span className={`text-4xl font-black text-transparent bg-clip-text bg-gradient-to-r ${stat.color}`}>{stat.value}</span>
              </div>
              <div>
                <p className="text-xs font-black text-white/90 uppercase tracking-widest">{stat.label}</p>
                <p className="text-xs font-semibold text-white/50 mt-1">{stat.desc}</p>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Control Bar */}
      <div className="flex flex-col lg:flex-row items-stretch lg:items-center justify-between gap-4">
        <div className="relative flex-1 group">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-white/40 group-focus-within:text-cyan-400 transition-colors" />
          <input 
            type="text" 
            placeholder="Search companies, roles..."
            className="w-full pl-12 pr-6 py-4 bg-white/5 border border-white/10 rounded-xl focus:ring-2 focus:ring-cyan-500/50 focus:border-cyan-500 outline-none transition backdrop-blur font-semibold text-white placeholder-white/40 text-lg"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
        <div className="inline-flex items-center space-x-2 bg-white/5 backdrop-blur p-2 border border-white/10 rounded-xl">
          <button 
            onClick={() => setViewMode('list')}
            className={`flex items-center px-5 py-2.5 rounded-lg font-bold text-sm uppercase tracking-wider transition-all ${viewMode === 'list' ? 'bg-gradient-to-r from-cyan-500 to-blue-600 text-white shadow-lg shadow-cyan-500/30' : 'text-white/60 hover:text-white'}`}
          >
            <ListIcon className="w-4 h-4 mr-2" /> List
          </button>
          <button 
            onClick={() => setViewMode('grid')}
            className={`flex items-center px-5 py-2.5 rounded-lg font-bold text-sm uppercase tracking-wider transition-all ${viewMode === 'grid' ? 'bg-gradient-to-r from-cyan-500 to-blue-600 text-white shadow-lg shadow-cyan-500/30' : 'text-white/60 hover:text-white'}`}
          >
            <LayoutGrid className="w-4 h-4 mr-2" /> Grid
          </button>
        </div>
      </div>

      {/* Data Visualization */}
      {filteredApplications.length === 0 ? (
        <div className="relative overflow-hidden bg-gradient-to-br from-white/10 to-white/5 backdrop-blur border border-white/10 rounded-3xl p-20 text-center flex flex-col items-center">
          <div className="absolute inset-0 bg-gradient-to-br from-cyan-500/5 via-transparent to-purple-500/5 pointer-events-none"></div>
          <div className="relative">
            <div className="w-24 h-24 bg-gradient-to-br from-cyan-500/20 to-blue-500/20 rounded-full flex items-center justify-center mb-8 mx-auto">
              <Briefcase size={48} className="text-cyan-300/60" />
            </div>
            <h2 className="text-4xl font-black text-white mb-4 tracking-tight">Start Your Journey</h2>
            <p className="text-white/60 text-lg max-w-md mx-auto mb-10 font-semibold">No applications yet. Add your first one to begin tracking your career path.</p>
            <button 
              onClick={() => setShowAddModal(true)}
              className="px-10 py-4 bg-gradient-to-r from-cyan-500 to-blue-600 text-white font-black rounded-xl hover:shadow-2xl hover:shadow-cyan-500/50 transition-all active:scale-95 uppercase tracking-wider"
            >
              Add First Application
            </button>
          </div>
        </div>
      ) : viewMode === 'list' ? (
        <div className="bg-white/5 backdrop-blur border border-white/10 rounded-2xl shadow-2xl overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-left">
              <thead>
                <tr className="bg-white/5 border-b border-white/10">
                  <th className="px-8 py-6 text-xs font-black text-white/70 uppercase tracking-widest">Company</th>
                  <th className="px-8 py-6 text-xs font-black text-white/70 uppercase tracking-widest">Position</th>
                  <th className="px-8 py-6 text-xs font-black text-white/70 uppercase tracking-widest">Status</th>
                  <th className="px-8 py-6 text-xs font-black text-white/70 uppercase tracking-widest">Date</th>
                  <th className="px-8 py-6 text-right text-xs font-black text-white/70 uppercase tracking-widest">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/5">
                {filteredApplications.map((app) => {
                  const config = getStatusConfig(app.status);
                  const StatusIcon = config.icon;
                  return (
                    <tr key={app.id} className="group hover:bg-white/5 transition-colors">
                      <td className="px-8 py-6">
                        <div className="flex items-center">
                          <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-cyan-500 to-blue-600 text-white flex items-center justify-center font-black text-sm mr-4 shadow-lg group-hover:shadow-cyan-500/30 transition-all">
                            {getInitials(app.company_name)}
                          </div>
                          <span className="font-bold text-white">{app.company_name}</span>
                        </div>
                      </td>
                      <td className="px-8 py-6">
                        <span className="text-white/70 font-semibold">{app.position_title}</span>
                      </td>
                      <td className="px-8 py-6">
                        <div className={`inline-flex items-center px-3 py-1.5 rounded-lg border text-xs font-bold uppercase tracking-wider text-white/90 ${config.bg} ${config.border}`}>
                          <StatusIcon className="w-3.5 h-3.5 mr-1.5" />
                          {app.status}
                        </div>
                      </td>
                      <td className="px-8 py-6">
                        <span className="text-white/60 text-sm font-semibold">
                          {new Date(app.date_applied).toLocaleDateString(undefined, { month: 'short', day: 'numeric' })}
                        </span>
                      </td>
                      <td className="px-8 py-6 text-right">
                        <div className="flex justify-end items-center space-x-2">
                          {app.job_link && (
                            <a href={app.job_link} target="_blank" rel="noreferrer" className="p-2.5 text-white/50 hover:text-cyan-400 hover:bg-white/5 rounded-lg transition border border-transparent hover:border-white/10">
                              <ExternalLink className="w-5 h-5" />
                            </a>
                          )}
                          <button onClick={() => handleDelete(app.id)} className="p-2.5 text-white/50 hover:text-red-400 hover:bg-white/5 rounded-lg transition border border-transparent hover:border-white/10">
                            <Trash2 className="w-5 h-5" />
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
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredApplications.map((app) => {
            const config = getStatusConfig(app.status);
            return (
              <div key={app.id} className="group relative overflow-hidden bg-gradient-to-br from-white/10 to-white/5 backdrop-blur border border-white/10 p-7 rounded-2xl hover:border-white/20 hover:bg-white/[0.07] transition-all hover:shadow-xl hover:shadow-cyan-500/10 hover:-translate-y-1">
                <div className="absolute inset-0 bg-gradient-to-br opacity-0 group-hover:opacity-30 transition-opacity pointer-events-none"></div>
                <div className="relative">
                  <div className="flex justify-between items-start mb-5">
                    <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-cyan-500 to-blue-600 text-white flex items-center justify-center font-black text-lg shadow-lg group-hover:shadow-cyan-500/40 transition-all">
                      {getInitials(app.company_name)}
                    </div>
                    <div className={`px-3 py-1.5 rounded-lg border text-xs font-bold uppercase tracking-wider ${config.bg} ${config.border}`}>
                      {app.status}
                    </div>
                  </div>
                  <h3 className="text-lg font-black text-white mb-1 leading-tight">{app.company_name}</h3>
                  <p className="text-white/60 font-semibold text-sm mb-6">{app.position_title}</p>
                  
                  <div className="flex items-center justify-between pt-5 border-t border-white/10">
                    <div className="flex items-center text-xs font-semibold text-white/50 uppercase tracking-wider">
                      <Calendar className="w-4 h-4 mr-2" />
                      {new Date(app.date_applied).toLocaleDateString(undefined, { month: 'short', day: 'numeric' })}
                    </div>
                    <div className="flex space-x-1">
                      {app.job_link && (
                        <a href={app.job_link} target="_blank" rel="noreferrer" className="p-2.5 bg-white/10 text-white/60 rounded-lg hover:text-cyan-400 hover:bg-cyan-500/20 transition border border-white/10 hover:border-cyan-400/30">
                          <ExternalLink className="w-4 h-4" />
                        </a>
                      )}
                      <button onClick={() => handleDelete(app.id)} className="p-2.5 bg-white/10 text-white/60 rounded-lg hover:text-red-400 hover:bg-red-500/20 transition border border-white/10 hover:border-red-400/30">
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* Modern Modal */}
      {showAddModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div className="absolute inset-0 bg-black/50 backdrop-blur-sm" onClick={() => setShowAddModal(false)}></div>
          <div className="relative bg-gradient-to-br from-slate-800 to-slate-900 border border-white/10 rounded-3xl w-full max-w-2xl shadow-2xl overflow-hidden animate-in fade-in zoom-in duration-300">
            <div className="p-10">
              <div className="flex items-center justify-between mb-10">
                <div>
                  <h2 className="text-3xl font-black text-white tracking-tight">Add Application</h2>
                  <p className="text-white/60 font-semibold text-sm uppercase tracking-widest mt-2">Track a new opportunity</p>
                </div>
                <button onClick={() => setShowAddModal(false)} className="p-3 bg-white/10 rounded-xl text-white/60 hover:text-white hover:bg-white/20 transition">
                  <XCircle className="w-6 h-6" />
                </button>
              </div>
              
              <form onSubmit={handleAddApplication} className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2.5">
                    <label className="text-xs font-black text-white/90 uppercase tracking-widest">Company Name</label>
                    <input 
                      placeholder="e.g. Apple" 
                      className="w-full px-5 py-3.5 bg-white/5 border border-white/10 rounded-xl focus:ring-2 focus:ring-cyan-500/50 focus:border-cyan-500 outline-none transition backdrop-blur text-white placeholder-white/40 font-semibold" 
                      required
                      value={newApp.company_name}
                      onChange={e => setNewApp({...newApp, company_name: e.target.value})}
                    />
                  </div>
                  <div className="space-y-2.5">
                    <label className="text-xs font-black text-white/90 uppercase tracking-widest">Position Title</label>
                    <input 
                      placeholder="e.g. Software Engineering Intern" 
                      className="w-full px-5 py-3.5 bg-white/5 border border-white/10 rounded-xl focus:ring-2 focus:ring-cyan-500/50 focus:border-cyan-500 outline-none transition backdrop-blur text-white placeholder-white/40 font-semibold" 
                      required
                      value={newApp.position_title}
                      onChange={e => setNewApp({...newApp, position_title: e.target.value})}
                    />
                  </div>
                </div>

                <div className="space-y-2.5">
                  <label className="text-xs font-black text-white/90 uppercase tracking-widest">Job Link (Optional)</label>
                  <input 
                    placeholder="https://example.com/jobs/..." 
                    className="w-full px-5 py-3.5 bg-white/5 border border-white/10 rounded-xl focus:ring-2 focus:ring-cyan-500/50 focus:border-cyan-500 outline-none transition backdrop-blur text-white placeholder-white/40 font-semibold" 
                    value={newApp.job_link}
                    onChange={e => setNewApp({...newApp, job_link: e.target.value})}
                  />
                </div>

                <div className="space-y-3">
                  <label className="text-xs font-black text-white/90 uppercase tracking-widest">Application Status</label>
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                    {['Applied', 'Interviewing', 'Offered', 'Rejected'].map((status) => (
                      <button
                        key={status}
                        type="button"
                        onClick={() => setNewApp({...newApp, status})}
                        className={`py-3 px-3 rounded-xl text-xs font-black uppercase tracking-wider border transition-all ${newApp.status === status ? 'bg-gradient-to-r from-cyan-500 to-blue-600 text-white border-transparent shadow-lg shadow-cyan-500/30 scale-105' : 'bg-white/5 text-white/70 border-white/10 hover:border-white/20 hover:bg-white/10'}`}
                      >
                        {status}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="flex gap-4 pt-4">
                  <button 
                    type="submit" 
                    className="flex-1 py-4 bg-gradient-to-r from-cyan-500 to-blue-600 text-white rounded-xl font-black shadow-lg shadow-cyan-500/30 hover:shadow-cyan-500/50 transition-all transform active:scale-95 uppercase tracking-wider"
                  >
                    Add Application
                  </button>
                  <button 
                    type="button"
                    onClick={() => setShowAddModal(false)}
                    className="flex-1 py-4 bg-white/5 border border-white/10 text-white/90 rounded-xl font-black hover:bg-white/10 transition uppercase tracking-wider"
                  >
                    Cancel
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

export default Dashboard;
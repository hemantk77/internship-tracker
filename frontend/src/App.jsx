import { useState, useEffect } from 'react';
import Auth from './components/Auth.jsx';
import Dashboard from './components/Dashboard.jsx';
import { LogOut, Briefcase, User } from 'lucide-react';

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
    <div className="min-h-screen bg-slate-100 flex flex-col font-sans text-gray-900">
      <nav className="bg-white border-b border-gray-200 px-6 py-4 flex justify-between items-center shadow-sm sticky top-0 z-40">
        <div className="flex items-center space-x-3">
          <div className="bg-blue-600 p-2 rounded-lg shadow-sm">
            <Briefcase className="w-5 h-5 text-white" />
          </div>
          <span className="text-xl font-bold text-gray-900 tracking-tight">
            InternTrack
          </span>
        </div>
        
        {isAuthenticated && (
          <div className="flex items-center space-x-6">
            <div className="hidden md:flex items-center text-gray-600 text-sm font-medium">
              <User className="w-4 h-4 mr-1.5" />
              My Account
            </div>
            <button 
              onClick={handleLogout}
              className="flex items-center text-gray-600 hover:text-red-600 font-semibold transition-colors duration-200 py-1.5 px-3 rounded-md hover:bg-red-50"
            >
              <LogOut className="w-4 h-4 mr-1.5" /> Logout
            </button>
          </div>
        )}
      </nav>

      <main className="flex-grow flex flex-col items-center justify-center w-full">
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

      <footer className="bg-white border-t border-gray-200 py-6 text-center text-gray-500 text-sm">
        <p>&copy; {new Date().getFullYear()} InternTrack. All rights reserved.</p>
      </footer>
    </div>
  );
}

export default App;
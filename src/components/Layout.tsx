import React, { useState, useEffect } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { useAppStore } from '../store/useAppStore';
import { authService } from '../services/api';
import { 
  Leaf, 
  LogOut, 
  LayoutDashboard, 
  PlusCircle, 
  BarChart2, 
  Calendar,
  User,
  Menu,
  X,
  Sun,
  Moon
} from 'lucide-react';
import { Button } from './ui/Button';

export const Layout: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const navigate = useNavigate();
  const location = useLocation();
  const { user, logout } = useAppStore();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  
  // Dark mode state
  const [isDark, setIsDark] = useState(() => {
    if (typeof window !== 'undefined') {
        return localStorage.getItem('theme') === 'dark' || 
               (!localStorage.getItem('theme') && window.matchMedia('(prefers-color-scheme: dark)').matches);
    }
    return false;
  });

  useEffect(() => {
    if (isDark) {
      document.documentElement.classList.add('dark');
      localStorage.setItem('theme', 'dark');
    } else {
      document.documentElement.classList.remove('dark');
      localStorage.setItem('theme', 'light');
    }
  }, [isDark]);

  const handleLogout = async () => {
    await authService.logout();
    logout();
    navigate('/login');
  };

  const navItems = [
    { label: 'Dashboard', path: '/dashboard', icon: LayoutDashboard },
    { label: 'Daily Log', path: '/log', icon: PlusCircle },
    { label: 'Weekly Plan', path: '/weekly-plan', icon: Calendar },
    { label: 'Insights', path: '/insights', icon: BarChart2 },
    { label: 'Profile', path: '/profile', icon: User },
  ];

  return (
    <div className="flex bg-warm-sand dark:bg-gray-900 min-h-screen transition-colors duration-300 font-sans">
        {/* Mobile Sidebar Overlay */}
        {isMobileMenuOpen && (
            <div 
                className="fixed inset-0 bg-black/50 z-40 md:hidden"
                onClick={() => setIsMobileMenuOpen(false)}
            />
        )}

        {/* Sidebar */}
        <aside className={`fixed md:sticky top-0 z-50 h-screen w-64 bg-white dark:bg-gray-800 border-r border-gray-200 dark:border-gray-700 transition-transform duration-300 ease-in-out md:translate-x-0 flex flex-col ${
            isMobileMenuOpen ? 'translate-x-0' : '-translate-x-full'
        }`}>
          <div className="p-6 border-b border-gray-200 dark:border-gray-700 flex items-center justify-between">
            <div className="flex items-center gap-2">
                <Leaf className="h-8 w-8 text-earthy-green" />
                <span className="text-xl font-bold text-gray-900 dark:text-white">DoshaTrack</span>
            </div>
            <button className="md:hidden" onClick={() => setIsMobileMenuOpen(false)}>
                <X className="h-6 w-6 text-gray-500" />
            </button>
          </div>
          
          <nav className="flex-1 p-4 space-y-2 overflow-y-auto">
            {navItems.map((item) => {
              const isActive = location.pathname === item.path;
              const Icon = item.icon;
              return (
                <Link
                  key={item.path}
                  to={item.path}
                  onClick={() => setIsMobileMenuOpen(false)}
                  className={`flex items-center gap-3 px-4 py-3 rounded-xl transition-all ${
                    isActive 
                      ? 'bg-earthy-green/10 text-earthy-green font-medium' 
                      : 'text-gray-600 dark:text-gray-400 hover:bg-gray-50 dark:hover:bg-gray-700/50'
                  }`}
                >
                  <Icon className={`h-5 w-5 ${isActive ? 'text-earthy-green' : 'text-gray-400'}`} />
                  {item.label}
                </Link>
              );
            })}
          </nav>

          <div className="p-4 border-t border-gray-200 dark:border-gray-700 md:hidden">
                <Button 
                    variant="outline" 
                    fullWidth 
                    onClick={handleLogout}
                    className="flex items-center justify-center gap-2 border-gray-200 dark:border-gray-700 dark:text-white"
                >
                    <LogOut className="h-4 w-4" /> Sign Out
                </Button>
          </div>
        </aside>

        {/* Main Content */}
        <main className="flex-1 flex flex-col min-w-0">
           {/* Header */}
           <header className="bg-white dark:bg-gray-800 border-b border-gray-200 dark:border-gray-700 p-4 sticky top-0 z-30">
               <div className="flex items-center justify-between max-w-5xl mx-auto w-full">
                   <div className="flex items-center gap-3 md:hidden">
                       <button onClick={() => setIsMobileMenuOpen(true)}>
                           <Menu className="h-6 w-6 text-gray-600 dark:text-gray-300" />
                       </button>
                       <span className="font-bold text-gray-900 dark:text-white">DoshaTrack</span>
                   </div>

                   {/* Desktop Header Actions */}
                    <div className="hidden md:flex items-center justify-end w-full gap-4">
                        <button 
                        onClick={() => setIsDark(!isDark)}
                        className="p-2 rounded-full text-gray-500 hover:bg-gray-100 dark:text-gray-400 dark:hover:bg-gray-700 transition-colors"
                        >
                            {isDark ? <Sun className="h-5 w-5" /> : <Moon className="h-5 w-5" />}
                        </button>
                        <div className="text-right">
                            <p className="text-sm font-medium text-gray-900 dark:text-gray-100">{user?.name}</p>
                            <p className="text-xs text-gray-500 dark:text-gray-400 capitalize">{user?.prakriti.primary}</p>
                        </div>
                        <Button 
                            variant="outline" 
                            size="sm" 
                            onClick={handleLogout}
                            className="flex items-center gap-2 border-gray-200 dark:border-gray-700 dark:text-gray-300 dark:hover:bg-gray-700"
                        >
                            <LogOut className="h-4 w-4" />
                        </Button>
                    </div>

                    {/* Mobile Header Actions */}
                    <div className="md:hidden flex items-center gap-2">
                        <button 
                        onClick={() => setIsDark(!isDark)}
                        className="p-2 rounded-full text-gray-500 hover:bg-gray-100 dark:text-gray-400 dark:hover:bg-gray-700"
                        >
                            {isDark ? <Sun className="h-5 w-5" /> : <Moon className="h-5 w-5" />}
                        </button>
                    </div>
               </div>
           </header>

           {/* Page Content */}
           <div className="flex-1 p-4 md:p-8 overflow-y-auto max-w-5xl mx-auto w-full pb-20 md:pb-8">
               {children}
           </div>
        </main>
    </div>
  );
};

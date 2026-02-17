
import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { useAppStore } from '../../store/useAppStore';
import { Button } from './Button';
import { Leaf, User, LogOut, BarChart2, PlusCircle } from 'lucide-react';

export const Header: React.FC = () => {
  const { isAuthenticated, logout } = useAppStore();
  const location = useLocation();

  const isActive = (path: string) => location.pathname === path;

  return (
    <header className="bg-white shadow-sm sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <Link to="/" className="flex items-center space-x-2">
            <Leaf className="h-8 w-8 text-earthy-green" />
            <span className="font-bold text-xl text-gray-900 hidden sm:block">
              DoshaTrack
            </span>
          </Link>

          {isAuthenticated && (
            <nav className="flex items-center space-x-4">
              <Link to="/dashboard">
                <Button variant={isActive('/dashboard') ? 'primary' : 'ghost'} size="sm">
                  Dashboard
                </Button>
              </Link>
              <Link to="/log">
                <Button variant={isActive('/log') ? 'primary' : 'ghost'} size="sm">
                  <PlusCircle className="h-5 w-5 sm:mr-1" />
                  <span className="hidden sm:inline">Log</span>
                </Button>
              </Link>
              <Link to="/insights">
                <Button variant={isActive('/insights') ? 'primary' : 'ghost'} size="sm">
                  <BarChart2 className="h-5 w-5 sm:mr-1" />
                  <span className="hidden sm:inline">Insights</span>
                </Button>
              </Link>
              <Button variant="ghost" size="sm" onClick={logout}>
                <LogOut className="h-5 w-5" />
              </Button>
            </nav>
          )}

          {!isAuthenticated && (
            <div className="flex items-center space-x-2">
              <Link to="/login">
                <Button variant="ghost">Sign In</Button>
              </Link>
              <Link to="/login?mode=signup">
                <Button variant="primary">Get Started</Button>
              </Link>
            </div>
          )}
        </div>
      </div>
    </header>
  );
};

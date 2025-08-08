import React, { useState } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { signOut } from 'firebase/auth';
import { auth } from '../firebase/config';
import useUserStore from '../store/userStore';
import { 
  Code, 
  Home, 
  BookOpen, 
  Trophy, 
  User, 
  LogOut, 
  Menu, 
  X,
  Zap,
  Target,
  Shield
} from 'lucide-react';

const Navbar = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isProfileOpen, setIsProfileOpen] = useState(false);
  const { user, isAuthenticated, logout, currentLevel, totalXP, getCurrentLevelProgress } = useUserStore();
  const navigate = useNavigate();
  const location = useLocation();

  const handleLogout = async () => {
    try {
      await signOut(auth);
      logout();
      navigate('/');
    } catch (error) {
      console.error('Logout error:', error);
    }
  };

  // التحقق من صلاحيات الإدمن
  const isAdmin = user?.email === 'codeinglearn@admin.com';

  const navItems = [
    { path: '/', label: 'الرئيسية', icon: Home },
    { path: '/lessons', label: 'الدروس', icon: BookOpen },
    { path: '/dashboard', label: 'لوحة التحكم', icon: Target, authRequired: true },
    { path: '/achievements', label: 'الإنجازات', icon: Trophy, authRequired: true },
    ...(isAdmin ? [{ path: '/admin', label: 'لوحة الإدمن', icon: Shield, authRequired: true, adminOnly: true }] : []),
  ];

  const isActivePath = (path) => {
    if (path === '/') {
      return location.pathname === '/';
    }
    return location.pathname.startsWith(path);
  };

  const levelProgress = getCurrentLevelProgress();

  return (
    <nav className="bg-slate-900/95 backdrop-blur-md border-b border-slate-700/50 sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link to="/" className="flex items-center space-x-3 space-x-reverse">
            <div className="w-10 h-10 bg-gradient-to-r from-primary-500 to-secondary-500 rounded-lg flex items-center justify-center">
              <Code className="w-6 h-6 text-white" />
            </div>
            <div className="hidden sm:block">
              <h1 className="text-xl font-game font-bold text-white">
                كود لرن
              </h1>
              <p className="text-xs text-gray-400 -mt-1">تعلم البرمجة بالألعاب</p>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-8 space-x-reverse">
            {navItems.map((item) => {
              if (item.authRequired && !isAuthenticated) return null;
              
              const Icon = item.icon;
              return (
                <Link
                  key={item.path}
                  to={item.path}
                  className={`flex items-center space-x-2 space-x-reverse px-3 py-2 rounded-lg transition-colors ${
                    isActivePath(item.path)
                      ? (item.adminOnly ? 'bg-red-600 text-white' : 'bg-primary-600 text-white')
                      : (item.adminOnly ? 'text-red-300 hover:text-white hover:bg-red-800/50' : 'text-gray-300 hover:text-white hover:bg-slate-800')
                  }`}
                >
                  <Icon className="w-5 h-5" />
                  <span>{item.label}</span>
                  {item.adminOnly && (
                    <span className="text-xs bg-red-500 text-white px-1 rounded">إدمن</span>
                  )}
                </Link>
              );
            })}
          </div>

          {/* User Section */}
          <div className="flex items-center space-x-4 space-x-reverse">
            {isAuthenticated ? (
              <>
                {/* XP and Level (Desktop) */}
                <div className="hidden lg:flex items-center space-x-4 space-x-reverse">
                  <div className="text-right">
                    <div className="flex items-center space-x-2 space-x-reverse">
                      <Zap className="w-4 h-4 text-yellow-400" />
                      <span className="text-white font-semibold">{totalXP} XP</span>
                    </div>
                    <div className="text-xs text-gray-400">المستوى {currentLevel}</div>
                  </div>
                  <div className="w-20">
                    <div className="w-full bg-gray-700 rounded-full h-2">
                      <div 
                        className="xp-bar h-2 rounded-full transition-all duration-500"
                        style={{ width: `${levelProgress}%` }}
                      ></div>
                    </div>
                  </div>
                </div>

                {/* Profile Dropdown */}
                <div className="relative">
                  <button
                    onClick={() => setIsProfileOpen(!isProfileOpen)}
                    className="flex items-center space-x-2 space-x-reverse p-2 rounded-lg hover:bg-slate-800 transition-colors"
                  >
                    <img
                      src={user?.photoURL}
                      alt={user?.displayName}
                      className="w-8 h-8 rounded-full border-2 border-primary-500"
                    />
                    <span className="hidden sm:block text-white font-medium">
                      {user?.displayName?.split(' ')[0]}
                    </span>
                  </button>

                  {isProfileOpen && (
                    <div className="absolute left-0 mt-2 w-64 bg-slate-800 rounded-lg shadow-xl border border-slate-700 py-2">
                      <div className="px-4 py-3 border-b border-slate-700">
                        <div className="flex items-center space-x-3 space-x-reverse">
                          <img
                            src={user?.photoURL}
                            alt={user?.displayName}
                            className="w-12 h-12 rounded-full"
                          />
                          <div>
                            <div className="text-white font-semibold">
                              {user?.displayName}
                            </div>
                            <div className="text-gray-400 text-sm">
                              {user?.email}
                            </div>
                          </div>
                        </div>
                      </div>

                      <div className="px-4 py-3 border-b border-slate-700">
                        <div className="flex items-center justify-between mb-2">
                          <span className="text-gray-300">المستوى {currentLevel}</span>
                          <span className="text-primary-400 font-semibold">{totalXP} XP</span>
                        </div>
                        <div className="w-full bg-gray-700 rounded-full h-2">
                          <div 
                            className="xp-bar h-2 rounded-full transition-all duration-500"
                            style={{ width: `${levelProgress}%` }}
                          ></div>
                        </div>
                        <div className="text-xs text-gray-400 mt-1">
                          {100 - (totalXP % 100)} XP للمستوى التالي
                        </div>
                      </div>

                      <Link
                        to="/dashboard"
                        className="flex items-center space-x-3 space-x-reverse px-4 py-2 text-gray-300 hover:text-white hover:bg-slate-700 transition-colors"
                        onClick={() => setIsProfileOpen(false)}
                      >
                        <User className="w-5 h-5" />
                        <span>لوحة التحكم</span>
                      </Link>

                      <Link
                        to="/achievements"
                        className="flex items-center space-x-3 space-x-reverse px-4 py-2 text-gray-300 hover:text-white hover:bg-slate-700 transition-colors"
                        onClick={() => setIsProfileOpen(false)}
                      >
                        <Trophy className="w-5 h-5" />
                        <span>الإنجازات</span>
                      </Link>

                      <button
                        onClick={handleLogout}
                        className="flex items-center space-x-3 space-x-reverse px-4 py-2 text-red-400 hover:text-red-300 hover:bg-slate-700 transition-colors w-full text-right"
                      >
                        <LogOut className="w-5 h-5" />
                        <span>تسجيل الخروج</span>
                      </button>
                    </div>
                  )}
                </div>
              </>
            ) : (
              <Link
                to="/login"
                className="btn-primary text-sm px-4 py-2"
              >
                تسجيل الدخول
              </Link>
            )}

            {/* Mobile Menu Button */}
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="md:hidden p-2 rounded-lg text-gray-300 hover:text-white hover:bg-slate-800 transition-colors"
            >
              {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <div className="md:hidden border-t border-slate-700 py-4">
            <div className="space-y-2">
              {navItems.map((item) => {
                if (item.authRequired && !isAuthenticated) return null;
                
                const Icon = item.icon;
                return (
                  <Link
                    key={item.path}
                    to={item.path}
                    className={`flex items-center space-x-3 space-x-reverse px-4 py-3 rounded-lg transition-colors ${
                      isActivePath(item.path)
                        ? 'bg-primary-600 text-white'
                        : 'text-gray-300 hover:text-white hover:bg-slate-800'
                    }`}
                    onClick={() => setIsMenuOpen(false)}
                  >
                    <Icon className="w-5 h-5" />
                    <span>{item.label}</span>
                  </Link>
                );
              })}
            </div>

            {/* Mobile User Info */}
            {isAuthenticated && (
              <div className="mt-4 pt-4 border-t border-slate-700">
                <div className="px-4 py-2">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-gray-300">المستوى {currentLevel}</span>
                    <span className="text-primary-400 font-semibold">{totalXP} XP</span>
                  </div>
                  <div className="w-full bg-gray-700 rounded-full h-2">
                    <div 
                      className="xp-bar h-2 rounded-full transition-all duration-500"
                      style={{ width: `${levelProgress}%` }}
                    ></div>
                  </div>
                </div>
              </div>
            )}
          </div>
        )}
      </div>

      {/* Click outside to close dropdowns */}
      {(isProfileOpen || isMenuOpen) && (
        <div
          className="fixed inset-0 z-40"
          onClick={() => {
            setIsProfileOpen(false);
            setIsMenuOpen(false);
          }}
        />
      )}
    </nav>
  );
};

export default Navbar;
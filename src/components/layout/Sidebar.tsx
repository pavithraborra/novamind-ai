import React, { useState, useCallback } from 'react';
import { NavLink, useNavigate, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Zap, Clock, Bookmark, Settings, HelpCircle, Home,
  ChevronLeft, ChevronRight, LogOut, User, Plus,
  Sparkles, Menu, X,
} from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { useTheme } from '../../context/ThemeContext';
import { cn, getInitials } from '../../utils';

const navItems = [
  { label: 'Home', path: '/', icon: Home },
  { label: 'Workspace', path: '/workspace', icon: Zap, protected: true },
  { label: 'History', path: '/history', icon: Clock, protected: true },
  { label: 'Saved', path: '/saved', icon: Bookmark, protected: true },
  { label: 'Settings', path: '/settings', icon: Settings, protected: true },
  { label: 'Help', path: '/help', icon: HelpCircle },
];

export function Sidebar() {
  const [collapsed, setCollapsed] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const { user, isAuthenticated, logout } = useAuth();
  const { isDark, toggleTheme } = useTheme();
  const navigate = useNavigate();
  const location = useLocation();

  const handleLogout = useCallback(() => {
    logout();
    navigate('/login');
  }, [logout, navigate]);

  const SidebarContent = () => (
    <div className="flex flex-col h-full select-none">
      {/* Logo Header */}
      <div className={cn('flex items-center gap-3 px-4 py-5 border-b border-white/8', collapsed && 'justify-center px-2')}>
        <div className="w-9 h-9 rounded-xl overflow-hidden shrink-0 ring-2 ring-violet-500/30">
          <img src="/logo.jpg" alt="NovaMind AI Logo" className="w-full h-full object-cover" />
        </div>
        <AnimatePresence mode="wait">
          {!collapsed && (
            <motion.div
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -10 }}
              className="overflow-hidden whitespace-nowrap"
            >
              <span className="font-black text-base gradient-text tracking-wide">NovaMind</span>
              <p className="text-xs text-slate-500 font-medium -mt-0.5">AI Platform</p>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* New Prompt Button */}
      <div className="px-3 py-4">
        <button
          onClick={() => navigate('/workspace')}
          className={cn(
            'w-full flex items-center justify-center gap-2.5 px-3.5 py-2.5 rounded-xl',
            'bg-gradient-to-r from-violet-600 to-indigo-600 text-white font-semibold text-sm',
            'hover:from-violet-500 hover:to-indigo-500 transition-all duration-200 shadow-lg shadow-violet-500/20',
            collapsed && 'px-0 justify-center',
          )}
        >
          <Plus size={18} className="shrink-0" />
          {!collapsed && <span>New Prompt</span>}
        </button>
      </div>

      {/* Navigation */}
      <nav className="flex-1 px-3 space-y-1 overflow-y-auto" aria-label="Main navigation">
        {navItems.map(({ label, path, icon: Icon, protected: isProtected }) => {
          if (isProtected && !isAuthenticated) return null;
          const isActive = location.pathname === path || (path !== '/' && location.pathname.startsWith(path));

          return (
            <NavLink
              key={path}
              to={path}
              onClick={() => setMobileOpen(false)}
              className={cn(
                'flex flex-row items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-all duration-200 text-left',
                isActive
                  ? 'bg-violet-500/15 text-violet-400 border border-violet-500/30 shadow-sm'
                  : 'text-slate-400 hover:text-slate-200 hover:bg-white/6',
                collapsed && 'justify-center px-0 gap-0',
              )}
              aria-label={label}
            >
              <Icon size={18} className="shrink-0 text-current" />
              {!collapsed && <span className="truncate flex-1">{label}</span>}
              {isActive && !collapsed && (
                <motion.div
                  layoutId="sidebar-indicator"
                  className="w-1.5 h-1.5 rounded-full bg-violet-400 shrink-0"
                />
              )}
            </NavLink>
          );
        })}
      </nav>

      {/* Stats Meter */}
      {isAuthenticated && user && !collapsed && (
        <div className="mx-3 mb-3 p-3.5 rounded-xl bg-white/4 border border-white/8 space-y-2">
          <div className="flex items-center justify-between text-xs">
            <span className="text-slate-400 font-medium">Monthly Prompts</span>
            <span className="text-violet-400 font-bold">
              {user.usage.promptsUsed} / {user.usage.promptsLimit === 999 ? '∞' : user.usage.promptsLimit}
            </span>
          </div>
          <div className="h-1.5 bg-white/8 rounded-full overflow-hidden">
            <motion.div
              className="h-full rounded-full bg-gradient-to-r from-violet-500 to-indigo-500"
              initial={{ width: 0 }}
              animate={{
                width: user.usage.promptsLimit === 999
                  ? '47%'
                  : `${Math.min((user.usage.promptsUsed / user.usage.promptsLimit) * 100, 100)}%`
              }}
              transition={{ duration: 0.8, ease: 'easeOut' }}
            />
          </div>
          <div className="flex items-center gap-1.5 pt-0.5">
            <Sparkles size={12} className="text-amber-400 shrink-0" />
            <span className="text-xs text-amber-400/90 font-semibold capitalize">{user.plan} Plan Active</span>
          </div>
        </div>
      )}

      {/* Bottom User / Controls */}
      <div className="border-t border-white/8 p-3 space-y-1">
        {/* Theme toggle */}
        <button
          onClick={toggleTheme}
          className={cn(
            'flex flex-row items-center gap-3 w-full px-3 py-2.5 rounded-xl text-sm font-medium text-slate-400 hover:text-slate-200 hover:bg-white/6 transition-all text-left',
            collapsed && 'justify-center px-0 gap-0',
          )}
          aria-label="Toggle theme"
        >
          <span className="text-base leading-none shrink-0">{isDark ? '☀️' : '🌙'}</span>
          {!collapsed && <span>{isDark ? 'Light Mode' : 'Dark Mode'}</span>}
        </button>

        {isAuthenticated && user ? (
          <>
            <button
              onClick={handleLogout}
              className={cn(
                'flex flex-row items-center gap-3 w-full px-3 py-2.5 rounded-xl text-sm font-medium text-red-400/80 hover:text-red-400 hover:bg-red-500/10 transition-all text-left',
                collapsed && 'justify-center px-0 gap-0',
              )}
              aria-label="Sign out"
            >
              <LogOut size={18} className="shrink-0" />
              {!collapsed && <span>Sign Out</span>}
            </button>

            {!collapsed && (
              <div className="flex items-center gap-3 px-3 py-2 mt-1 rounded-xl bg-white/3 border border-white/6">
                <div className="w-8 h-8 rounded-full bg-gradient-to-br from-violet-500 to-indigo-600 flex items-center justify-center text-xs font-bold text-white shrink-0">
                  {getInitials(user.name)}
                </div>
                <div className="overflow-hidden min-w-0">
                  <p className="text-xs font-semibold text-slate-200 truncate">{user.name}</p>
                  <p className="text-xs text-slate-500 truncate">{user.email}</p>
                </div>
              </div>
            )}
          </>
        ) : (
          <button
            onClick={() => navigate('/login')}
            className={cn(
              'flex flex-row items-center gap-3 w-full px-3 py-2.5 rounded-xl text-sm font-medium text-slate-400 hover:text-slate-200 hover:bg-white/6 transition-all text-left',
              collapsed && 'justify-center px-0 gap-0',
            )}
            aria-label="Sign in"
          >
            <User size={18} className="shrink-0" />
            {!collapsed && <span>Sign In</span>}
          </button>
        )}
      </div>

      {/* Collapse Button */}
      <button
        onClick={() => setCollapsed((c) => !c)}
        className="absolute -right-3 top-16 w-6 h-6 rounded-full bg-dark-600 border border-white/15 hidden lg:flex items-center justify-center text-slate-400 hover:text-white hover:bg-violet-600 transition-all shadow-md"
        aria-label={collapsed ? 'Expand sidebar' : 'Collapse sidebar'}
      >
        {collapsed ? <ChevronRight size={12} /> : <ChevronLeft size={12} />}
      </button>
    </div>
  );

  return (
    <>
      {/* Desktop Sidebar */}
      <motion.aside
        className={cn(
          'hidden lg:flex relative flex-col h-screen',
          'bg-dark-800/95 border-r border-white/8',
          'transition-all duration-300 ease-in-out shrink-0 z-30',
        )}
        animate={{ width: collapsed ? 72 : 240 }}
        transition={{ duration: 0.3, ease: 'easeInOut' }}
      >
        <SidebarContent />
      </motion.aside>

      {/* Mobile Header */}
      <div className="lg:hidden fixed top-0 left-0 right-0 z-40 flex items-center justify-between px-4 py-3 bg-dark-800/95 border-b border-white/8 backdrop-blur-xl">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-xl overflow-hidden ring-2 ring-violet-500/30">
            <img src="/logo.jpg" alt="NovaMind AI Logo" className="w-full h-full object-cover" />
          </div>
          <span className="font-bold gradient-text">NovaMind</span>
        </div>
        <button
          onClick={() => setMobileOpen(true)}
          className="p-2 rounded-xl text-slate-400 hover:text-white hover:bg-white/8 transition-all"
          aria-label="Open menu"
        >
          <Menu size={20} />
        </button>
      </div>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <>
            <motion.div
              className="sidebar-overlay lg:hidden"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setMobileOpen(false)}
            />
            <motion.aside
              className="fixed left-0 top-0 bottom-0 w-72 z-50 bg-dark-800 border-r border-white/8 lg:hidden flex flex-col"
              initial={{ x: -288 }}
              animate={{ x: 0 }}
              exit={{ x: -288 }}
              transition={{ type: 'spring', stiffness: 400, damping: 40 }}
            >
              <button
                onClick={() => setMobileOpen(false)}
                className="absolute top-4 right-4 p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-white/8"
                aria-label="Close menu"
              >
                <X size={18} />
              </button>
              <SidebarContent />
            </motion.aside>
          </>
        )}
      </AnimatePresence>
    </>
  );
}

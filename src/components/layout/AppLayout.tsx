import React, { useEffect } from 'react';
import { Outlet, useLocation, Navigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Sidebar } from './Sidebar';
import { ToastContainer } from '../ui/Toast';
import { useAuth } from '../../context/AuthContext';
import { Spinner } from '../ui/Skeleton';

// Page transition variants
const pageVariants = {
  initial: { opacity: 0, y: 12 },
  animate: { opacity: 1, y: 0 },
  exit: { opacity: 0, y: -8 },
};

const pageTransition = {
  duration: 0.25,
  ease: "easeInOut" as const,
};

// Main app layout with sidebar
export function AppLayout() {
  const location = useLocation();
  const { isLoading } = useAuth();

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' });
  }, [location.pathname]);

  if (isLoading) {
    return (
      <div className="flex items-center justify-center min-h-screen bg-dark-900">
        <div className="flex flex-col items-center gap-4">
          <div className="w-12 h-12 rounded-2xl overflow-hidden ring-2 ring-violet-500/30">
            <img src="/logo.jpg" alt="NovaMind AI" className="w-full h-full object-cover" />
          </div>
          <Spinner size="md" />
          <p className="text-sm text-slate-500">Initializing NovaMind...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="flex h-screen overflow-hidden bg-dark-900">
      {/* Background mesh */}
      <div className="mesh-bg" />
      <div className="noise-overlay" />

      {/* Sidebar */}
      <Sidebar />

      {/* Main Content */}
      <main className="flex-1 overflow-y-auto lg:ml-0 pt-16 lg:pt-0 relative z-10">
        <AnimatePresence mode="wait" initial={false}>
          <motion.div
            key={location.pathname}
            variants={pageVariants}
            initial="initial"
            animate="animate"
            exit="exit"
            transition={pageTransition}
            className="min-h-full"
          >
            <Outlet />
          </motion.div>
        </AnimatePresence>
      </main>

      {/* Toasts */}
      <ToastContainer />
    </div>
  );
}

// Auth layout (no sidebar)
export function AuthLayout() {
  const location = useLocation();

  return (
    <div className="min-h-screen bg-dark-900 relative overflow-hidden">
      <div className="mesh-bg" />
      <div className="noise-overlay" />
      <AnimatePresence mode="wait" initial={false}>
        <motion.div
          key={location.pathname}
          variants={pageVariants}
          initial="initial"
          animate="animate"
          exit="exit"
          transition={pageTransition}
          className="relative z-10"
        >
          <Outlet />
        </motion.div>
      </AnimatePresence>
      <ToastContainer />
    </div>
  );
}

// Protected route wrapper
export function ProtectedRoute({ children }: { children?: React.ReactNode }) {
  const { isAuthenticated, isLoading } = useAuth();
  const location = useLocation();

  if (isLoading) return null;

  if (!isAuthenticated) {
    return <Navigate to="/login" state={{ from: location }} replace />;
  }

  return children ? <>{children}</> : <Outlet />;
}

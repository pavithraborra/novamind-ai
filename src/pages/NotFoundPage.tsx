import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Home, ArrowLeft, Zap } from 'lucide-react';
import { Button } from '../components/ui/Button';

export default function NotFoundPage() {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen flex items-center justify-center p-6 text-center">
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        className="max-w-md space-y-6"
      >
        <div className="relative inline-block">
          <span className="text-9xl font-black gradient-text tracking-tighter opacity-80">404</span>
          <div className="absolute inset-0 flex items-center justify-center">
            <span className="text-xl font-bold text-white glass px-4 py-1.5 rounded-full border border-violet-500/30">
              Page Not Found
            </span>
          </div>
        </div>

        <p className="text-slate-400 text-base leading-relaxed">
          The page you are looking for doesn't exist, has been moved, or is temporarily unavailable.
        </p>

        <div className="flex justify-center gap-3 pt-2">
          <Button variant="secondary" leftIcon={<ArrowLeft size={16} />} onClick={() => navigate(-1)}>
            Go Back
          </Button>
          <Button leftIcon={<Home size={16} />} onClick={() => navigate('/')}>
            Back to Home
          </Button>
        </div>
      </motion.div>
    </div>
  );
}

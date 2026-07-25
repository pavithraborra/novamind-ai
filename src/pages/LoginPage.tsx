import React, { useState } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { motion } from 'framer-motion';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { Eye, EyeOff, ArrowRight, Brain, Sparkles } from 'lucide-react';
import { Button } from '../components/ui/Button';
import { Input } from '../components/ui/Input';
import { useAuth } from '../context/AuthContext';
import { useToast } from '../context/ToastContext';
import { DEMO_CREDENTIALS } from '../constants';

const loginSchema = z.object({
  email: z.string().email('Enter a valid email address'),
  password: z.string().min(6, 'Password must be at least 6 characters'),
});

type LoginForm = z.infer<typeof loginSchema>;

export default function LoginPage() {
  const [showPassword, setShowPassword] = useState(false);
  const { login } = useAuth();
  const { success, error: toastError } = useToast();
  const navigate = useNavigate();
  const location = useLocation();
  const from = (location.state as { from?: Location })?.from?.pathname || '/workspace';

  const {
    register,
    handleSubmit,
    setValue,
    formState: { errors, isSubmitting },
  } = useForm<LoginForm>({ resolver: zodResolver(loginSchema) });

  const onSubmit = async (data: LoginForm) => {
    const result = await login(data.email, data.password);
    if (result.success) {
      success('Welcome back!', 'You\'ve successfully signed in to NovaMind AI.');
      navigate(from, { replace: true });
    } else {
      toastError('Sign in failed', result.error);
    }
  };

  const fillDemo = () => {
    setValue('email', DEMO_CREDENTIALS.email);
    setValue('password', DEMO_CREDENTIALS.password);
  };

  return (
    <div className="min-h-screen flex">
      {/* Left - Decorative */}
      <div className="hidden lg:flex flex-1 items-center justify-center p-12 relative overflow-hidden">
        {/* Background orbs */}
        <motion.div
          className="absolute top-1/4 left-1/4 w-80 h-80 orb orb-purple opacity-40"
          animate={{ scale: [1, 1.2, 1], rotate: [0, 10, 0] }}
          transition={{ duration: 8, repeat: Infinity }}
        />
        <motion.div
          className="absolute bottom-1/4 right-1/4 w-64 h-64 orb orb-cyan opacity-30"
          animate={{ scale: [1, 0.9, 1], rotate: [0, -15, 0] }}
          transition={{ duration: 10, repeat: Infinity, delay: 2 }}
        />

        <div className="relative z-10 text-center max-w-md">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
          >
            <div className="flex justify-center mb-8">
              <div className="w-20 h-20 rounded-3xl overflow-hidden ring-4 ring-violet-500/30 shadow-2xl shadow-violet-500/30">
                <img src="/logo.jpg" alt="NovaMind AI" className="w-full h-full object-cover" />
              </div>
            </div>
            <h1 className="text-4xl font-black text-white mb-4">
              Think <span className="gradient-text">structured.</span>
            </h1>
            <p className="text-slate-400 text-lg leading-relaxed">
              Transform any prompt into beautiful timelines, quizzes, action plans, and more.
            </p>

            <div className="mt-10 space-y-3">
              {[
                { emoji: '📊', text: 'Instant structured outputs' },
                { emoji: '🧠', text: '8 specialized AI modes' },
                { emoji: '⚡', text: 'Real-time streaming results' },
                { emoji: '🔒', text: 'Enterprise-grade security' },
              ].map(({ emoji, text }) => (
                <div key={text} className="flex items-center gap-3 glass rounded-xl px-4 py-3 text-left">
                  <span className="text-xl">{emoji}</span>
                  <span className="text-sm text-slate-300">{text}</span>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>

      {/* Right - Form */}
      <div className="flex-1 flex items-center justify-center p-6 lg:p-12">
        <motion.div
          initial={{ opacity: 0, x: 30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6 }}
          className="w-full max-w-md"
        >
          {/* Mobile logo */}
          <div className="flex items-center gap-3 mb-8 lg:hidden">
            <div className="w-10 h-10 rounded-xl overflow-hidden ring-2 ring-violet-500/30">
              <img src="/logo.jpg" alt="NovaMind AI" className="w-full h-full object-cover" />
            </div>
            <span className="font-bold text-xl gradient-text">NovaMind AI</span>
          </div>

          <div className="mb-8">
            <h2 className="text-3xl font-black text-white mb-2">Welcome back</h2>
            <p className="text-slate-400">Sign in to your NovaMind workspace</p>
          </div>

          {/* Demo badge */}
          <motion.button
            onClick={fillDemo}
            whileHover={{ scale: 1.01 }}
            whileTap={{ scale: 0.99 }}
            className="w-full mb-6 p-3 rounded-xl border border-violet-500/30 bg-violet-500/8 text-sm text-slate-300 hover:bg-violet-500/12 transition-all text-left"
          >
            <div className="flex items-center gap-2">
              <Sparkles size={14} className="text-violet-400" />
              <span className="font-medium text-violet-400">Demo credentials</span>
            </div>
            <p className="mt-1 text-xs text-slate-500 font-mono">
              {DEMO_CREDENTIALS.email} / {DEMO_CREDENTIALS.password}
            </p>
            <p className="text-xs text-slate-600 mt-0.5">Click to fill automatically →</p>
          </motion.button>

          <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
            <Input
              label="Email address"
              type="email"
              placeholder="you@example.com"
              autoComplete="email"
              error={errors.email?.message}
              {...register('email')}
            />

            <Input
              label="Password"
              type={showPassword ? 'text' : 'password'}
              placeholder="••••••••"
              autoComplete="current-password"
              error={errors.password?.message}
              rightIcon={
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="hover:text-slate-200 transition-colors"
                  aria-label={showPassword ? 'Hide password' : 'Show password'}
                >
                  {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
                </button>
              }
              {...register('password')}
            />

            <div className="flex justify-end">
              <Link
                to="/forgot-password"
                className="text-sm text-violet-400 hover:text-violet-300 transition-colors"
              >
                Forgot password?
              </Link>
            </div>

            <Button
              type="submit"
              fullWidth
              size="lg"
              loading={isSubmitting}
              rightIcon={<ArrowRight size={18} />}
              className="mt-2"
            >
              Sign In
            </Button>
          </form>

          <div className="mt-6 text-center">
            <p className="text-sm text-slate-500">
              Don't have an account?{' '}
              <Link to="/signup" className="text-violet-400 font-semibold hover:text-violet-300 transition-colors">
                Sign up free
              </Link>
            </p>
          </div>

          {/* Trust badges */}
          <div className="mt-8 pt-6 border-t border-white/8 flex items-center justify-center gap-6 text-xs text-slate-600">
            <span>🔒 Encrypted</span>
            <span>🛡️ SOC 2</span>
            <span>✓ No spam</span>
          </div>
        </motion.div>
      </div>
    </div>
  );
}

import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { Eye, EyeOff, ArrowRight, CheckCircle } from 'lucide-react';
import { Button } from '../components/ui/Button';
import { Input } from '../components/ui/Input';
import { useAuth } from '../context/AuthContext';
import { useToast } from '../context/ToastContext';

const signupSchema = z.object({
  name: z.string().min(2, 'Name must be at least 2 characters').max(60),
  email: z.string().email('Enter a valid email address'),
  password: z.string().min(8, 'Password must be at least 8 characters'),
  confirmPassword: z.string(),
}).refine((data) => data.password === data.confirmPassword, {
  message: "Passwords don't match",
  path: ['confirmPassword'],
});

type SignupForm = z.infer<typeof signupSchema>;

export default function SignupPage() {
  const [showPassword, setShowPassword] = useState(false);
  const { signup } = useAuth();
  const { success, error: toastError } = useToast();
  const navigate = useNavigate();

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<SignupForm>({ resolver: zodResolver(signupSchema) });

  const onSubmit = async (data: SignupForm) => {
    const result = await signup(data.name, data.email, data.password);
    if (result.success) {
      success('Account created!', 'Welcome to NovaMind AI. Your workspace is ready.');
      navigate('/workspace');
    } else {
      toastError('Signup failed', result.error);
    }
  };

  const perks = [
    '50 free prompts per month',
    '8 AI output modes',
    'Drag & drop file uploads',
    'Save & export results',
  ];

  return (
    <div className="min-h-screen flex">
      {/* Left decorative */}
      <div className="hidden lg:flex flex-1 items-center justify-center p-12 relative overflow-hidden">
        <motion.div
          className="absolute top-1/3 left-1/3 w-72 h-72 orb orb-purple opacity-40"
          animate={{ scale: [1, 1.3, 1] }}
          transition={{ duration: 10, repeat: Infinity }}
        />
        <motion.div
          className="absolute bottom-1/3 right-1/3 w-56 h-56 orb orb-cyan opacity-30"
          animate={{ scale: [1, 0.8, 1] }}
          transition={{ duration: 8, repeat: Infinity, delay: 3 }}
        />
        <div className="relative z-10 text-center max-w-md">
          <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7 }}>
            <div className="flex justify-center mb-8">
              <div className="w-20 h-20 rounded-3xl overflow-hidden ring-4 ring-violet-500/30 shadow-2xl">
                <img src="/logo.jpg" alt="NovaMind AI" className="w-full h-full object-cover" />
              </div>
            </div>
            <h1 className="text-4xl font-black text-white mb-4">
              Start <span className="gradient-text">for free.</span>
            </h1>
            <p className="text-slate-400 text-lg mb-10">No credit card required. Start in 30 seconds.</p>
            <div className="space-y-3">
              {perks.map((perk) => (
                <div key={perk} className="flex items-center gap-3 glass rounded-xl px-4 py-3">
                  <CheckCircle size={16} className="text-emerald-400 shrink-0" />
                  <span className="text-sm text-slate-300">{perk}</span>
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
          <div className="flex items-center gap-3 mb-8 lg:hidden">
            <div className="w-10 h-10 rounded-xl overflow-hidden ring-2 ring-violet-500/30">
              <img src="/logo.jpg" alt="NovaMind AI" className="w-full h-full object-cover" />
            </div>
            <span className="font-bold text-xl gradient-text">NovaMind AI</span>
          </div>

          <div className="mb-8">
            <h2 className="text-3xl font-black text-white mb-2">Create your account</h2>
            <p className="text-slate-400">Join 50,000+ professionals using NovaMind AI</p>
          </div>

          <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
            <Input
              label="Full name"
              type="text"
              placeholder="Alex Johnson"
              autoComplete="name"
              error={errors.name?.message}
              {...register('name')}
            />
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
              placeholder="Min. 8 characters"
              autoComplete="new-password"
              error={errors.password?.message}
              rightIcon={
                <button type="button" onClick={() => setShowPassword(!showPassword)} aria-label="Toggle password">
                  {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
                </button>
              }
              {...register('password')}
            />
            <Input
              label="Confirm password"
              type={showPassword ? 'text' : 'password'}
              placeholder="Repeat your password"
              autoComplete="new-password"
              error={errors.confirmPassword?.message}
              {...register('confirmPassword')}
            />

            <Button type="submit" fullWidth size="lg" loading={isSubmitting} rightIcon={<ArrowRight size={18} />} className="mt-2">
              Create Account — It's Free
            </Button>
          </form>

          <p className="mt-4 text-xs text-center text-slate-600">
            By creating an account, you agree to our{' '}
            <span className="text-violet-400 cursor-pointer hover:underline">Terms of Service</span> and{' '}
            <span className="text-violet-400 cursor-pointer hover:underline">Privacy Policy</span>.
          </p>

          <div className="mt-6 text-center">
            <p className="text-sm text-slate-500">
              Already have an account?{' '}
              <Link to="/login" className="text-violet-400 font-semibold hover:text-violet-300 transition-colors">
                Sign in
              </Link>
            </p>
          </div>
        </motion.div>
      </div>
    </div>
  );
}

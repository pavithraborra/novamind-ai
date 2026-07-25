import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { ArrowLeft, Mail, CheckCircle } from 'lucide-react';
import { Button } from '../components/ui/Button';
import { Input } from '../components/ui/Input';

const forgotSchema = z.object({
  email: z.string().email('Enter a valid email address'),
});

type ForgotForm = z.infer<typeof forgotSchema>;

export default function ForgotPasswordPage() {
  const [submitted, setSubmitted] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<ForgotForm>({ resolver: zodResolver(forgotSchema) });

  const onSubmit = async (_data: ForgotForm) => {
    await new Promise((resolve) => setTimeout(resolve, 1200));
    setSubmitted(true);
  };

  return (
    <div className="min-h-screen flex items-center justify-center p-6">
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        className="w-full max-w-md card p-8 space-y-6"
      >
        <Link to="/login" className="inline-flex items-center gap-2 text-xs text-slate-400 hover:text-slate-200 transition-colors">
          <ArrowLeft size={14} /> Back to Sign In
        </Link>

        {submitted ? (
          <div className="text-center py-6 space-y-4">
            <div className="w-16 h-16 rounded-full bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center mx-auto text-emerald-400">
              <CheckCircle size={32} />
            </div>
            <h2 className="text-2xl font-bold text-white">Check your inbox</h2>
            <p className="text-sm text-slate-400 leading-relaxed">
              We've sent a password reset link to your email address. Please follow the instructions to reset your password.
            </p>
            <Button fullWidth onClick={() => setSubmitted(false)} variant="secondary" className="mt-4">
              Resend Email
            </Button>
          </div>
        ) : (
          <>
            <div>
              <h2 className="text-2xl font-black text-white mb-2">Reset Password</h2>
              <p className="text-slate-400 text-sm">Enter your email and we'll send you recovery instructions.</p>
            </div>

            <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
              <Input
                label="Email Address"
                type="email"
                placeholder="you@example.com"
                error={errors.email?.message}
                {...register('email')}
              />
              <Button type="submit" fullWidth size="lg" loading={isSubmitting}>
                Send Reset Link
              </Button>
            </form>
          </>
        )}
      </motion.div>
    </div>
  );
}

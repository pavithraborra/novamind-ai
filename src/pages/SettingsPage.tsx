import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Settings, User as UserIcon, Key, Shield, Bell, Moon, Sun, Save, CheckCircle } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { useTheme } from '../context/ThemeContext';
import { useToast } from '../context/ToastContext';
import { Button } from '../components/ui/Button';
import { Input } from '../components/ui/Input';
import { Badge } from '../components/ui/index';

export default function SettingsPage() {
  const { user, updateUser } = useAuth();
  const { isDark, toggleTheme } = useTheme();
  const { success } = useToast();

  const [name, setName] = useState(user?.name || '');
  const [email, setEmail] = useState(user?.email || '');
  const [apiKey, setApiKey] = useState('sk-novamind-demo-****************');
  const [notifications, setNotifications] = useState(true);

  const handleSaveProfile = (e: React.FormEvent) => {
    e.preventDefault();
    updateUser({ name, email });
    success('Profile updated!', 'Your changes have been saved.');
  };

  return (
    <div className="max-w-4xl mx-auto p-4 md:p-6 lg:p-8 space-y-8">
      {/* Header */}
      <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }}>
        <h1 className="text-2xl md:text-3xl font-black text-white flex items-center gap-3">
          <Settings size={28} className="text-violet-400" />
          Settings
        </h1>
        <p className="text-slate-500 text-sm mt-1">Manage your account preferences and API credentials</p>
      </motion.div>

      {/* Account Info */}
      <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }} className="card p-6 space-y-6">
        <div className="flex items-center justify-between border-b border-white/8 pb-4">
          <h2 className="text-lg font-bold text-white flex items-center gap-2">
            <UserIcon size={20} className="text-violet-400" />
            Profile Preferences
          </h2>
          <Badge variant="primary" className="capitalize">{user?.plan || 'Free'} Plan</Badge>
        </div>

        <form onSubmit={handleSaveProfile} className="space-y-4 max-w-md">
          <Input
            label="Full Name"
            value={name}
            onChange={(e) => setName(e.target.value)}
          />
          <Input
            label="Email Address"
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
          <Button type="submit" size="sm" leftIcon={<Save size={16} />}>
            Save Profile
          </Button>
        </form>
      </motion.div>

      {/* Appearance */}
      <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }} className="card p-6 space-y-4">
        <h2 className="text-lg font-bold text-white flex items-center gap-2 border-b border-white/8 pb-4">
          {isDark ? <Moon size={20} className="text-violet-400" /> : <Sun size={20} className="text-amber-400" />}
          Appearance & Theme
        </h2>
        <div className="flex items-center justify-between">
          <div>
            <p className="text-sm font-semibold text-slate-200">Dark Mode</p>
            <p className="text-xs text-slate-500">Toggle between dark obsidian and sleek light theme</p>
          </div>
          <Button variant="secondary" size="sm" onClick={toggleTheme}>
            {isDark ? 'Switch to Light' : 'Switch to Dark'}
          </Button>
        </div>
      </motion.div>

      {/* API Layer Settings */}
      <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }} className="card p-6 space-y-4">
        <h2 className="text-lg font-bold text-white flex items-center gap-2 border-b border-white/8 pb-4">
          <Key size={20} className="text-violet-400" />
          API & Security Layer
        </h2>
        <p className="text-xs text-slate-400 leading-relaxed">
          NovaMind routes requests through a secure proxy. Frontend code never exposes secret environment keys.
        </p>
        <div className="space-y-3 max-w-md">
          <Input
            label="Simulated API Key"
            type="password"
            value={apiKey}
            onChange={(e) => setApiKey(e.target.value)}
          />
        </div>
      </motion.div>
    </div>
  );
}

import React, { useState } from 'react';
import { Lock, Unlock, ShieldAlert, ArrowLeft, Loader2, ShieldCheck } from 'lucide-react';
import { supabase } from '../lib/supabase';

interface AdminLoginViewProps {
  onLoginSuccess: () => void;
  onBackToHome: () => void;
  darkMode: boolean;
}

export const AdminLoginView: React.FC<AdminLoginViewProps> = ({
  onLoginSuccess,
  onBackToHome,
  darkMode,
}) => {
  const [email, setEmail] = useState('fedeex14@outlook.com');
  const [password, setPassword] = useState('');
  const [errorMsg, setErrorMsg] = useState('');
  const [loading, setLoading] = useState(false);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email || !password) {
      setErrorMsg('Please enter both email and password.');
      return;
    }

    if (!supabase) {
      setErrorMsg('Authentication service is not configured. Please verify Supabase environment variables.');
      return;
    }

    setLoading(true);
    setErrorMsg('');

    try {
      const { data, error } = await supabase.auth.signInWithPassword({ email, password });

      if (error) {
        setErrorMsg(error.message);
      } else if (data.user) {
        onLoginSuccess();
      }
    } catch (err: any) {
      setErrorMsg(err?.message || 'Unable to connect to authentication service.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className={`max-w-md mx-auto px-4 py-16 ${darkMode ? 'text-slate-100' : 'text-slate-800'}`}>
      <div className={`rounded-2xl p-8 border shadow-xl space-y-6 ${
        darkMode ? 'bg-slate-900 border-slate-800' : 'bg-white border-slate-200'
      }`}>
        <div className="text-center space-y-2">
          <div className="w-14 h-14 rounded-2xl bg-[#4D148C] text-white flex items-center justify-center mx-auto shadow-md">
            <Lock className="w-7 h-7 text-[#FF6200]" />
          </div>
          <div>
            <h1 className="text-2xl font-black text-slate-900 dark:text-white">Admin Portal</h1>
            <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
              Secure Dispatch & Logistics Telemetry Center
            </p>
          </div>
        </div>

        <form onSubmit={handleLogin} className="space-y-4">
          <div>
            <label className="block text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-1">
              Admin Email
            </label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Enter admin email"
              className={`w-full px-4 py-3 rounded-xl border text-sm font-mono focus:outline-none focus:ring-2 focus:ring-[#4D148C] ${
                darkMode 
                  ? 'bg-slate-950 text-white border-slate-700' 
                  : 'bg-slate-50 text-slate-900 border-slate-300'
              }`}
            />
          </div>

          <div>
            <label className="block text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-1">
              Password
            </label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Enter admin password"
              className={`w-full px-4 py-3 rounded-xl border text-sm focus:outline-none focus:ring-2 focus:ring-[#4D148C] ${
                darkMode 
                  ? 'bg-slate-950 text-white border-slate-700' 
                  : 'bg-slate-50 text-slate-900 border-slate-300'
              }`}
            />
          </div>

          {errorMsg && (
            <div className="p-3 rounded-xl bg-orange-50 dark:bg-orange-950/40 border border-orange-200 dark:border-orange-900 text-orange-800 dark:text-orange-300 text-xs font-semibold flex items-center space-x-2">
              <ShieldAlert className="w-4 h-4 shrink-0 text-[#FF6200]" />
              <span>{errorMsg}</span>
            </div>
          )}

          <button
            type="submit"
            disabled={loading}
            className="w-full bg-[#FF6200] hover:bg-[#e05600] active:bg-[#cc4e00] text-white font-extrabold py-3.5 rounded-xl transition-all shadow-md flex items-center justify-center space-x-2 cursor-pointer disabled:opacity-50 uppercase tracking-wider text-sm"
          >
            {loading ? (
              <Loader2 className="w-4 h-4 animate-spin" />
            ) : (
              <Unlock className="w-4 h-4" />
            )}
            <span>{loading ? 'Authenticating...' : 'Sign In to Admin Portal'}</span>
          </button>
        </form>

        <div className="text-center pt-4 border-t border-slate-200 dark:border-slate-800">
          <button
            type="button"
            onClick={onBackToHome}
            className="text-xs text-[#4D148C] dark:text-purple-400 hover:underline font-bold cursor-pointer inline-flex items-center space-x-1"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Return to Public Tracking</span>
          </button>
        </div>
      </div>
    </div>
  );
};

import React, { useState } from 'react';
import { Lock, Mail, KeyRound } from 'lucide-react';
import { isSupabaseConfigured, supabase } from '../lib/supabase';

interface AdminLoginPageProps {
  onLoginSuccess: () => void;
}

export const AdminLoginPage: React.FC<AdminLoginPageProps> = ({ onLoginSuccess }) => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = async (event: React.FormEvent) => {
    event.preventDefault();
    setError('');

    if (!isSupabaseConfigured) {
      setError('Supabase belum dikonfigurasi. Isi VITE_SUPABASE_URL dan VITE_SUPABASE_ANON_KEY di file .env, lalu restart npm run dev.');
      return;
    }

    setIsLoading(true);

    try {
      const { error: loginError } = await supabase.auth.signInWithPassword({
        email,
        password,
      });

      if (loginError) {
        setError(loginError.message || 'Login admin gagal. Periksa email dan password.');
        return;
      }

      onLoginSuccess();
    } catch (loginError) {
      setError(loginError instanceof Error ? loginError.message : 'Gagal terhubung ke Supabase. Periksa konfigurasi .env dan koneksi internet.');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <main className="min-h-screen overflow-x-hidden bg-[#faf8f3] dark:bg-[#0f1015] text-[#111111] dark:text-neutral-200 transition-colors duration-200 relative flex items-center justify-center p-4">
      <div className="absolute inset-0 tech-pattern-grid pointer-events-none" />
      <div className="absolute inset-0 tech-pattern-lines pointer-events-none" />

      <section className="relative w-full max-w-md bg-[#fdfbf7] dark:bg-[#191a22] border-2 border-[#111111] dark:border-neutral-800 rounded-2xl p-6 shadow-[6px_6px_0px_0px_rgba(28,25,23,1)]">
        <div className="mx-auto mb-4 w-14 h-14 rounded-2xl bg-[#FFEDD5] dark:bg-[#431407]/50 border-2 border-[#111111] dark:border-[#FB923C] flex items-center justify-center">
          <Lock className="w-7 h-7 text-[#F97316] dark:text-[#FB923C]" />
        </div>

        <div className="text-center mb-6">
          <p className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-[#111111] dark:bg-[#FB923C] text-[#FFF7ED] dark:text-[#1C1917] text-[10px] font-black uppercase tracking-widest mb-3">
            Private Admin Area
          </p>
          <h1 className="text-3xl font-black tracking-tight text-[#1C1917] dark:text-white">
            Admin SourceKita
          </h1>
          <p className="mt-2 text-sm font-medium text-neutral-600 dark:text-neutral-400">
            Masuk untuk mengelola produk, bundle, dan konten.
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="space-y-1.5">
            <label htmlFor="admin-email" className="text-[10px] font-black uppercase text-neutral-500 tracking-wider">
              Email
            </label>
            <div className="relative">
              <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-neutral-400" />
              <input
                id="admin-email"
                type="email"
                required
                value={email}
                onChange={(event) => setEmail(event.target.value)}
                placeholder="owner@sourcekita.com"
                className="w-full pl-9 pr-3 py-2.5 bg-white dark:bg-neutral-900 border-2 border-[#1C1917] dark:border-neutral-700 rounded-lg text-sm outline-none focus:border-[#F97316] text-neutral-900 dark:text-neutral-100"
              />
            </div>
          </div>

          <div className="space-y-1.5">
            <label htmlFor="admin-password" className="text-[10px] font-black uppercase text-neutral-500 tracking-wider">
              Password
            </label>
            <div className="relative">
              <KeyRound className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-neutral-400" />
              <input
                id="admin-password"
                type="password"
                required
                value={password}
                onChange={(event) => setPassword(event.target.value)}
                placeholder="Masukkan password admin"
                className="w-full pl-9 pr-3 py-2.5 bg-white dark:bg-neutral-900 border-2 border-[#1C1917] dark:border-neutral-700 rounded-lg text-sm outline-none focus:border-[#F97316] text-neutral-900 dark:text-neutral-100"
              />
            </div>
          </div>

          {error && (
            <div className="rounded-lg border-2 border-red-300 bg-red-50 dark:bg-red-950/30 px-3 py-2 text-xs font-bold text-red-600 dark:text-red-300">
              {error}
            </div>
          )}

          <button
            type="submit"
            disabled={isLoading}
            className="w-full py-2.5 px-4 bg-[#F97316] hover:bg-[#EA580C] disabled:opacity-60 disabled:cursor-not-allowed dark:bg-[#FB923C] dark:hover:bg-[#F97316] text-[#FFF7ED] dark:text-[#1C1917] text-xs font-black border-2 border-[#1C1917] rounded-lg shadow-[3px_3px_0px_0px_rgba(28,25,23,1)] active:translate-y-[1px] transition-all cursor-pointer"
          >
            {isLoading ? 'Memproses...' : 'Masuk Admin'}
          </button>
        </form>
      </section>
    </main>
  );
};

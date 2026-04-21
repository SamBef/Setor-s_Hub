'use client';

import { signIn }   from 'next-auth/react';
import { useState } from 'react';

export default function AdminLoginPage() {
  const [email,    setEmail]    = useState('');
  const [password, setPassword] = useState('');
  const [loading,  setLoading]  = useState(false);
  const [error,    setError]    = useState('');

  async function handleSubmit(e: { preventDefault(): void }) {
    e.preventDefault();
    setLoading(true);
    setError('');

    const result = await signIn('credentials', {
      email,
      password,
      redirect:    false,
      callbackUrl: '/admin/orders',
    });

    if (result?.error) {
      setError('Invalid email or password.');
      setLoading(false);
    } else if (result?.url) {
      window.location.href = result.url;
    }
  }

  return (
    <div className="min-h-screen flex flex-col items-center justify-center px-4 bg-[var(--bg)]">
      <div className="w-full max-w-sm">
        <div className="flex justify-center mb-10">
          <span className="font-display font-bold text-[24px] text-[#0B3D5E]">Setor&apos;s Hub</span>
        </div>

        <div className="bg-[var(--surface)] border border-[var(--border)] rounded-[12px] p-8 shadow-[var(--card-shadow)]">
          <h1 className="font-serif text-xl text-[var(--heading)] mb-1">Admin Login</h1>
          <p className="font-sans text-[13px] text-[var(--text-muted)] mb-8">
            Sign in to access the order dashboard.
          </p>

          {error && (
            <div role="alert" className="bg-[#FAECE7] border border-[#C0352A]/20 rounded-[6px] px-4 py-3 mb-5">
              <p className="font-sans text-[13px] text-[#C0352A]">{error}</p>
            </div>
          )}

          <form onSubmit={handleSubmit} className="flex flex-col gap-4">
            <div>
              <label htmlFor="email" className="block font-sans text-[12px] font-medium text-[var(--text-muted)] mb-1.5 uppercase tracking-[0.08em]">
                Email
              </label>
              <input
                id="email" type="email" autoComplete="email" required
                value={email} onChange={e => setEmail(e.target.value)}
                className="w-full bg-[var(--bg)] border border-[var(--border)] rounded-[6px] px-3.5 py-2.5 font-sans text-[14px] text-[var(--text)] placeholder:text-[var(--text-muted)] focus:outline-none focus:ring-2 focus:ring-[#2ABFA3]/40 focus:border-[#2ABFA3] transition-colors"
                placeholder="you@example.com"
              />
            </div>

            <div>
              <label htmlFor="password" className="block font-sans text-[12px] font-medium text-[var(--text-muted)] mb-1.5 uppercase tracking-[0.08em]">
                Password
              </label>
              <input
                id="password" type="password" autoComplete="current-password" required
                value={password} onChange={e => setPassword(e.target.value)}
                className="w-full bg-[var(--bg)] border border-[var(--border)] rounded-[6px] px-3.5 py-2.5 font-sans text-[14px] text-[var(--text)] placeholder:text-[var(--text-muted)] focus:outline-none focus:ring-2 focus:ring-[#2ABFA3]/40 focus:border-[#2ABFA3] transition-colors"
                placeholder="••••••••"
              />
            </div>

            <button
              type="submit" disabled={loading}
              className="mt-2 w-full bg-[#0B3D5E] hover:bg-[#0a3352] text-white font-sans text-[14px] font-medium py-3 px-5 rounded-[6px] transition-colors disabled:opacity-50 disabled:pointer-events-none"
            >
              {loading ? (
                <span className="flex items-center justify-center gap-2">
                  <span className="w-4 h-4 border-2 border-white/40 border-t-white rounded-full animate-spin" />
                  Signing in…
                </span>
              ) : 'Sign in'}
            </button>
          </form>
        </div>

        <p className="font-sans text-[11.5px] text-[var(--text-muted)] text-center mt-6">
          Access restricted to authorised accounts only.
        </p>
      </div>
    </div>
  );
}

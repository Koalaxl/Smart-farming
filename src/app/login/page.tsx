'use client';

import React, { useState } from 'react';
import { BrandPanel, AuthTabSwitcher, LoginForm } from '../../components/auth';
import type { AuthMode } from '../../components/auth';

export default function LoginPage() {
  const [mode, setMode] = useState<AuthMode>('login');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | undefined>();

  const handleLogin = async (email: string, password: string, remember: boolean) => {
    setLoading(true);
    setError(undefined);
    try {
      await new Promise((r) => setTimeout(r, 1200)); // TODO: ganti dengan API call
      console.log('Login:', { email, remember });
      // router.push('/dashboard');
    } catch {
      setError('Email atau password salah. Silakan coba lagi.');
    } finally {
      setLoading(false);
    }
  };

  const handleDemoLogin = (role: 'admin' | 'farmer') => {
    console.log('Demo login as:', role);
    // TODO: isi kredensial demo atau bypass auth
  };

  return (
    <div className="min-h-screen bg-[#f0f7f2] flex items-center justify-center px-6 py-10 gap-50">

      {/* Kiri: Brand Panel — hidden di mobile */}
      <div className="hidden lg:flex flex-1 max-w-[460px] items-center justify-end">
        <BrandPanel />
      </div>

      {/* Kanan: Auth Card — spec Figma: 560px, padding 32px, gap 24px, top offset 22px */}
      <div className="mt-[22px] flex-shrink-0 w-full max-w-[560px]">
        <div className="bg-white rounded-2xl shadow-[0_4px_24px_rgba(0,0,0,0.08)] p-8 flex flex-col gap-6 min-h-[512px]">

          {/* Header */}
          <div>
            <h2 className="text-[22px] font-bold text-gray-800 tracking-tight">Selamat Datang</h2>
            <p className="text-sm text-gray-400 mt-1">
              {mode === 'login'
                ? 'Masuk ke akun Anda atau buat akun baru'
                : 'Buat akun baru untuk memulai'}
            </p>
          </div>

          {/* Tab switcher */}
          <AuthTabSwitcher active={mode} onChange={setMode} />

          {/* Form */}
          {mode === 'login' ? (
            <LoginForm
              onSubmit={handleLogin}
              loading={loading}
              error={error}
              onDemoLogin={handleDemoLogin}
            />
          ) : (
            <div className="flex-1 flex items-center justify-center text-sm text-gray-400">
              {/* TODO: RegisterForm */}
              Register form coming soon…
            </div>
          )}

        </div>
      </div>

    </div>
  );
}
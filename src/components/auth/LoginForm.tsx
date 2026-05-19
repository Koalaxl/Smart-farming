/**
 * LoginForm Component
 * Usage:
 *   <LoginForm onSubmit={handleLogin} loading={isLoading} error={errorMsg} onDemoLogin={...} />
 */

'use client';

import React, { useState } from 'react';
import { Button, Input, Checkbox, Divider } from '../ui';

const MailIcon = () => (
  <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <rect x="2" y="4" width="20" height="16" rx="2"/>
    <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/>
  </svg>
);

const LockIcon = () => (
  <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <rect x="3" y="11" width="18" height="11" rx="2" ry="2"/>
    <path d="M7 11V7a5 5 0 0 1 10 0v4"/>
  </svg>
);

interface LoginFormProps {
  onSubmit?: (email: string, password: string, remember: boolean) => void;
  loading?: boolean;
  error?: string;
  onDemoLogin?: (role: 'admin' | 'farmer') => void;
}

const LoginForm: React.FC<LoginFormProps> = ({
  onSubmit,
  loading = false,
  error,
  onDemoLogin,
}) => {
  const [email, setEmail] = useState('admin@ecofarming.com');
  const [password, setPassword] = useState('');
  const [remember, setRemember] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSubmit?.(email, password, remember);
  };

  return (
    <form className="flex flex-col gap-6" onSubmit={handleSubmit} noValidate>

      <Input
        type="email"
        label="Email"
        id="login-email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        placeholder="admin@ecofarming.com"
        leftIcon={<MailIcon />}
        autoComplete="email"
        required
      />

      <Input
        type="password"
        label="Password"
        id="login-password"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
        placeholder="Enter your password"
        leftIcon={<LockIcon />}
        autoComplete="current-password"
        required
      />

      {/* Remember + Forgot */}
      <div className="flex items-center justify-between -mt-2">
        <Checkbox
          label="Ingat saya"
          checked={remember}
          onChange={(e) => setRemember(e.target.checked)}
        />
        <a href="/forgot-password" className="text-sm text-gray-500 hover:text-green-600 transition-colors">
          Lupa password?
        </a>
      </div>

      {/* Error */}
      {error && (
        <p className="text-sm text-red-500 bg-red-50 border border-red-200 rounded-lg px-3 py-2.5">
          {error}
        </p>
      )}

      <Button type="submit" variant="primary" size="lg" fullWidth loading={loading}>
        Masuk
      </Button>

      <Divider label="DEMO LOGIN" />

      <Button type="button" variant="outline" size="md" fullWidth onClick={() => onDemoLogin?.('admin')}>
        Login sebagai Admin
      </Button>

      <Button type="button" variant="outline" size="md" fullWidth onClick={() => onDemoLogin?.('farmer')}>
        Login sebagai Petani Baru (Empty Data)
      </Button>

    </form>
  );
};

export default LoginForm;
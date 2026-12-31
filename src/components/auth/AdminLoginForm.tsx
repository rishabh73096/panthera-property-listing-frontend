'use client';

import { useRef, useState } from 'react';
import { useRouter } from 'next/navigation';
import { getAuthErrorMessage } from '@/lib/auth';
import { login } from '@/services/authService';

interface AdminLoginFormProps {
  onSuccess?: () => void;
}

const IS_DEV = process.env.NODE_ENV === 'development';
const DEMO_ADMIN_EMAIL = 'admin@panthera.example';
const DEMO_ADMIN_PASSWORD = 'PantheraAdmin#2026';

export default function AdminLoginForm({ onSuccess }: AdminLoginFormProps) {
  const router = useRouter();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const submittingRef = useRef(false);

  const performLogin = async (loginEmail: string, loginPassword: string) => {
    if (submittingRef.current) return;
    setErrorMessage(null);

    const trimmedEmail = loginEmail.trim();
    if (!trimmedEmail || !loginPassword) {
      setErrorMessage('Please enter both your email and password.');
      return;
    }

    submittingRef.current = true;
    setSubmitting(true);
    try {
      await login({ email: trimmedEmail, password: loginPassword });
      onSuccess?.();
      router.replace('/admin');
    } catch (error: unknown) {
      setErrorMessage(
        getAuthErrorMessage(error, 'Invalid email or password.')
      );
    } finally {
      submittingRef.current = false;
      setSubmitting(false);
    }
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    await performLogin(email, password);
  };

  const handleDemoLogin = async () => {
    setEmail(DEMO_ADMIN_EMAIL);
    setPassword(DEMO_ADMIN_PASSWORD);
    await performLogin(DEMO_ADMIN_EMAIL, DEMO_ADMIN_PASSWORD);
  };

  return (
    <>
      {errorMessage && (
        <div
          role="alert"
          className="mt-4 rounded-xl border border-rose-200 bg-rose-50 px-4 py-3 text-sm text-rose-800"
        >
          {errorMessage}
        </div>
      )}

      <form onSubmit={(e) => void handleSubmit(e)} className="mt-5 space-y-4">
        <div>
          <label
            htmlFor="admin-email"
            className="block text-xs font-semibold text-[#3a3935]"
          >
            Admin Email
          </label>
          <input
            id="admin-email"
            type="email"
            autoComplete="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="admin@panthera.example"
            className="mt-1.5 w-full rounded-xl border border-[#dedad0] bg-white px-3.5 py-2.5 text-sm text-[#1a1a18] placeholder-[#8a8882] focus:border-[#b56b45] focus:ring-2 focus:ring-[#b56b45]/15 focus:outline-none"
          />
        </div>

        <div>
          <label
            htmlFor="admin-password"
            className="block text-xs font-semibold text-[#3a3935]"
          >
            Password
          </label>
          <input
            id="admin-password"
            type="password"
            autoComplete="current-password"
            required
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="Enter your password"
            className="mt-1.5 w-full rounded-xl border border-[#dedad0] bg-white px-3.5 py-2.5 text-sm text-[#1a1a18] placeholder-[#8a8882] focus:border-[#b56b45] focus:ring-2 focus:ring-[#b56b45]/15 focus:outline-none"
          />
        </div>

        <button
          type="submit"
          disabled={submitting}
          className="w-full cursor-pointer rounded-md bg-[#b56b45] px-4 py-3 text-sm font-semibold text-white transition hover:bg-[#9f5b38] disabled:cursor-not-allowed disabled:opacity-55"
        >
          {submitting ? 'Signing in...' : 'Sign In'}
        </button>

        {IS_DEV && (
          <button
            type="button"
            disabled={submitting}
            onClick={() => void handleDemoLogin()}
            className="w-full cursor-pointer rounded-md border border-[#dedad0] bg-white px-4 py-2.5 text-xs font-semibold text-[#3a3935] transition hover:border-[#b56b45] hover:text-[#b56b45] disabled:cursor-not-allowed disabled:opacity-55"
          >
            Demo Admin Login (Local Only)
          </button>
        )}
      </form>
    </>
  );
}

'use client';

import { useRef, useState } from 'react';
import { useRouter } from 'next/navigation';
import Button from '@/components/common/Button';
import { FormInput } from '@/components/common/FormInput';
import { getAuthErrorMessage } from '@/lib/auth';
import { login } from '@/services/authService';

interface AdminLoginFormProps {
  onSuccess?: () => void;
}

const IS_DEV = process.env.NODE_ENV === 'development';
const DEMO_ADMIN_EMAIL = 'adminprathma@yopmail.com';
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
        <FormInput
          id="admin-email"
          label="Admin Email"
          type="email"
          autoComplete="email"
          required
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="adminprathma@yopmail.com"
        />

        <FormInput
          id="admin-password"
          label="Password"
          type="password"
          autoComplete="current-password"
          required
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          placeholder="Enter your password"
        />

        <Button
          type="submit"
          variant="primary"
          size="lg"
          fullWidth
          loading={submitting}
        >
          {submitting ? 'Signing in...' : 'Sign In'}
        </Button>

        {IS_DEV && (
          <Button
            type="button"
            variant="secondary"
            size="md"
            fullWidth
            disabled={submitting}
            onClick={() => void handleDemoLogin()}
            className="text-xs"
          >
            Demo Admin Login (Local Only)
          </Button>
        )}
      </form>
    </>
  );
}

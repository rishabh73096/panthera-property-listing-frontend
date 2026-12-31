'use client';

import { FormEvent, useState } from 'react';
import AdminLoading from '@/components/admin/AdminLoading';
import { useAdminToast } from '@/components/admin/AdminToast';
import ConfirmDialog from '@/components/admin/ConfirmDialog';
import StatusBadge from '@/components/admin/StatusBadge';
import Button from '@/components/common/Button';
import { FormInput } from '@/components/common/FormInput';
import { useAuth } from '@/hooks/useAuth';
import { getAuthErrorMessage } from '@/lib/auth';
import { changePassword } from '@/services/authService';

interface PasswordFormErrors {
  currentPassword?: string;
  newPassword?: string;
  confirmPassword?: string;
}

export default function AdminProfilePage() {
  const { admin, loading, logout } = useAuth();
  const { showToast } = useAdminToast();
  const [showLogoutConfirm, setShowLogoutConfirm] = useState(false);

  const [currentPassword, setCurrentPassword] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [fieldErrors, setFieldErrors] = useState<PasswordFormErrors>({});
  const [submitting, setSubmitting] = useState(false);

  const handleLogoutConfirm = async () => {
    setShowLogoutConfirm(false);
    await logout();
    showToast('Signed out from admin console.', 'info');
  };

  const validatePasswordForm = (): boolean => {
    const errors: PasswordFormErrors = {};

    if (!currentPassword) {
      errors.currentPassword = 'Current password is required.';
    }
    if (!newPassword) {
      errors.newPassword = 'New password is required.';
    } else if (newPassword.length < 8) {
      errors.newPassword = 'New password must be at least 8 characters.';
    } else if (newPassword === currentPassword) {
      errors.newPassword = 'New password must be different from current password.';
    }
    if (!confirmPassword) {
      errors.confirmPassword = 'Please confirm your new password.';
    } else if (confirmPassword !== newPassword) {
      errors.confirmPassword = 'Passwords do not match.';
    }

    setFieldErrors(errors);
    return Object.keys(errors).length === 0;
  };

  const handlePasswordSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!validatePasswordForm()) return;

    setSubmitting(true);
    try {
      const response = await changePassword({
        currentPassword,
        newPassword,
        confirmPassword,
      });
      setCurrentPassword('');
      setNewPassword('');
      setConfirmPassword('');
      setFieldErrors({});
      showToast(response.message || 'Password updated successfully.', 'success');
    } catch (error) {
      showToast(
        getAuthErrorMessage(error, 'Failed to update password. Please try again.'),
        'error'
      );
    } finally {
      setSubmitting(false);
    }
  };

  if (loading || !admin) {
    return <AdminLoading label="Loading admin settings..." />;
  }

  return (
    <div className="space-y-6">
      <section
        aria-label="Profile details"
        className="rounded-2xl border border-[#e6e2da] bg-white p-5 sm:p-6"
      >
        <div className="flex flex-wrap items-start justify-between gap-4 border-b border-[#e6e2da] pb-5">
          <div className="flex items-center gap-4">
            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-[#faf4f0] text-base font-semibold text-[#b56b45]">
              {admin.name
                .split(' ')
                .map((part) => part[0])
                .join('')
                .slice(0, 2)
                .toUpperCase()}
            </div>
            <div>
              <h2 className="text-base font-semibold text-[#1a1a18] sm:text-lg">
                {admin.name}
              </h2>
              <p className="text-sm text-[#6e6d68]">{admin.email}</p>
            </div>
          </div>
          <StatusBadge label={admin.role} variant="info" />
        </div>

        <dl className="mt-5 grid gap-4 sm:grid-cols-2">
          <div className="rounded-xl border border-[#e6e2da] bg-[#faf9f6] p-4">
            <dt className="text-xs font-medium uppercase tracking-wider text-[#6e6d68]">
              Full Name
            </dt>
            <dd className="mt-1 text-sm font-medium text-[#1a1a18]">
              {admin.name}
            </dd>
          </div>
          <div className="rounded-xl border border-[#e6e2da] bg-[#faf9f6] p-4">
            <dt className="text-xs font-medium uppercase tracking-wider text-[#6e6d68]">
              Email Address
            </dt>
            <dd className="mt-1 text-sm font-medium text-[#1a1a18]">
              {admin.email}
            </dd>
          </div>
          <div className="rounded-xl border border-[#e6e2da] bg-[#faf9f6] p-4">
            <dt className="text-xs font-medium uppercase tracking-wider text-[#6e6d68]">
              Access Role
            </dt>
            <dd className="mt-1 text-sm font-medium capitalize text-[#1a1a18]">
              {admin.role}
            </dd>
          </div>
          <div className="rounded-xl border border-[#e6e2da] bg-[#faf9f6] p-4">
            <dt className="text-xs font-medium uppercase tracking-wider text-[#6e6d68]">
              Account Created
            </dt>
            <dd className="mt-1 text-sm font-medium text-[#1a1a18]">
              {admin.createdAt
                ? new Date(admin.createdAt).toLocaleDateString('en-IN', {
                    day: 'numeric',
                    month: 'short',
                    year: 'numeric',
                  })
                : 'Active Session'}
            </dd>
          </div>
        </dl>

        <div className="mt-5 flex flex-wrap items-center justify-between gap-4 border-t border-[#e6e2da] pt-5">
          <p className="text-xs text-[#6e6d68]">
            Need to end your current session? Sign out safely.
          </p>
          <Button
            type="button"
            variant="danger"
            size="sm"
            onClick={() => setShowLogoutConfirm(true)}
          >
            Sign Out
          </Button>
        </div>
      </section>

      <section
        aria-label="Change password"
        className="rounded-2xl border border-[#e6e2da] bg-white p-5 sm:p-6"
      >
        <div className="max-w-xl">
          <h2 className="text-base font-semibold text-[#1a1a18] sm:text-lg">
            Change Password
          </h2>
          <p className="mt-1 text-sm text-[#6e6d68]">
            Update your admin password. Use at least 8 characters that differ
            from your current password.
          </p>

          <form onSubmit={handlePasswordSubmit} className="mt-5 space-y-4" noValidate>
            <FormInput
              id="currentPassword"
              label="Current Password"
              type="password"
              autoComplete="current-password"
              required
              value={currentPassword}
              onChange={(e) => {
                setCurrentPassword(e.target.value);
                if (fieldErrors.currentPassword) {
                  setFieldErrors((prev) => ({
                    ...prev,
                    currentPassword: undefined,
                  }));
                }
              }}
              error={fieldErrors.currentPassword}
              placeholder="Enter current password"
            />

            <div className="grid gap-4 sm:grid-cols-2">
              <FormInput
                id="newPassword"
                label="New Password"
                type="password"
                autoComplete="new-password"
                required
                value={newPassword}
                onChange={(e) => {
                  setNewPassword(e.target.value);
                  if (fieldErrors.newPassword) {
                    setFieldErrors((prev) => ({
                      ...prev,
                      newPassword: undefined,
                    }));
                  }
                }}
                error={fieldErrors.newPassword}
                placeholder="At least 8 characters"
              />

              <FormInput
                id="confirmPassword"
                label="Confirm New Password"
                type="password"
                autoComplete="new-password"
                required
                value={confirmPassword}
                onChange={(e) => {
                  setConfirmPassword(e.target.value);
                  if (fieldErrors.confirmPassword) {
                    setFieldErrors((prev) => ({
                      ...prev,
                      confirmPassword: undefined,
                    }));
                  }
                }}
                error={fieldErrors.confirmPassword}
                placeholder="Re-enter new password"
              />
            </div>

            <div className="pt-2">
              <Button type="submit" variant="primary" loading={submitting}>
                Update Password
              </Button>
            </div>
          </form>
        </div>
      </section>

      <ConfirmDialog
        open={showLogoutConfirm}
        title="Sign Out"
        description="Are you sure you want to sign out of the admin console?"
        confirmLabel="Yes, Sign Out"
        cancelLabel="Stay Signed In"
        variant="danger"
        onConfirm={handleLogoutConfirm}
        onCancel={() => setShowLogoutConfirm(false)}
      />
    </div>
  );
}

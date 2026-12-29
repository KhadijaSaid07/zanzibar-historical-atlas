import { useState } from 'react';
import { CheckCircle2, Save } from 'lucide-react';
import { Button } from '../common/Button';
import { PasswordInput } from './PasswordInput';
import { useAuth } from '../../context/AuthContext';
import { authApi } from '../../services/api/authApi';
import { hasNumbers, stripNumbers } from '../../utils/validation';

/**
 * Allows signed-in Administrators and Contributors to update their full name
 * and optionally change their password.
 */
export function ProfileEditForm() {
  const { user, updateSessionUser } = useAuth();
  const [name, setName] = useState(user?.name || '');
  const [currentPassword, setCurrentPassword] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setSuccess('');

    if (!name.trim() || hasNumbers(name)) {
      setError('Full name is required and cannot contain numbers.');
      return;
    }
    if (newPassword && newPassword.length < 6) {
      setError('New password must be at least 6 characters.');
      return;
    }
    if (newPassword && !currentPassword) {
      setError('Enter your current password to set a new password.');
      return;
    }

    try {
      setSaving(true);
      const updated = await authApi.updateProfile({
        email: user.email,
        name: name.trim(),
        currentPassword,
        newPassword,
      });
      updateSessionUser({ name: updated.name });
      setCurrentPassword('');
      setNewPassword('');
      setSuccess('Profile updated.');
    } catch (err) {
      setError(err.message || 'Could not update profile.');
    } finally {
      setSaving(false);
    }
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="rounded-[26px] bg-soft-white p-6 shadow-[0_14px_34px_-22px_rgba(14,56,58,0.14)] ring-1 ring-border-warm"
    >
      <h3 className="font-editorial text-xl font-medium text-charcoal">Edit Profile</h3>

      {error && (
        <p className="mt-3 rounded-xl bg-terracotta/10 px-4 py-2.5 text-xs font-medium text-terracotta">
          {error}
        </p>
      )}
      {success && (
        <p className="mt-3 inline-flex items-center gap-1.5 rounded-xl bg-emerald-50 px-4 py-2.5 text-xs font-medium text-emerald-800 ring-1 ring-emerald-200">
          <CheckCircle2 className="h-4 w-4" />
          <span>{success}</span>
        </p>
      )}

      <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div className="sm:col-span-2">
          <label
            htmlFor="profile-full-name"
            className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-olive"
          >
            Full Name
          </label>
          <input
            id="profile-full-name"
            name="name"
            type="text"
            autoComplete="name"
            required
            value={name}
            onChange={(e) => setName(stripNumbers(e.target.value))}
            placeholder="Your full name (letters only)"
            className="min-h-[46px] w-full rounded-2xl border border-border-strong bg-ivory/70 px-4 text-sm text-charcoal focus:border-heritage focus:bg-soft-white"
          />
        </div>

        <div>
          <label
            htmlFor="profile-current-password"
            className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-olive"
          >
            Current Password (optional)
          </label>
          <PasswordInput
            id="profile-current-password"
            name="currentPassword"
            autoComplete="current-password"
            value={currentPassword}
            onChange={(e) => setCurrentPassword(e.target.value)}
            placeholder="Required only if changing password"
          />
        </div>

        <div>
          <label
            htmlFor="profile-new-password"
            className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-olive"
          >
            New Password (optional)
          </label>
          <PasswordInput
            id="profile-new-password"
            name="newPassword"
            autoComplete="new-password"
            value={newPassword}
            onChange={(e) => setNewPassword(e.target.value)}
            placeholder="At least 6 characters"
          />
        </div>
      </div>

      <div className="mt-5">
        <Button type="submit" size="sm" icon={Save} iconPosition="left" disabled={saving}>
          {saving ? 'Saving...' : 'Save Changes'}
        </Button>
      </div>
    </form>
  );
}

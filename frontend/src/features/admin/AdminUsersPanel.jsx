import { useEffect, useMemo, useState } from 'react';
import { RefreshCw, Shield, Trash2, UserCheck, UserPlus, UserX } from 'lucide-react';
import { Button } from '../../components/common/Button';
import { ConfirmDialog } from '../../components/common/ConfirmDialog';
import { PasswordInput } from '../../components/forms/PasswordInput';
import { useAuth } from '../../context/AuthContext';
import { apiClient, USE_BACKEND_API } from '../../services/api/apiClient';
import { addManagedUser, getManagedUsers } from '../../services/adminService';
import { hasNumbers, stripNumbers } from '../../utils/validation';

export function AdminUsersPanel({ onLog }) {
  const { user: currentUser } = useAuth();
  const [users, setUsers] = useState(() => getManagedUsers());
  const [roleFilter, setRoleFilter] = useState('ALL');
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [role, setRole] = useState('CONTRIBUTOR');
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');
  const [pendingDelete, setPendingDelete] = useState(null);
  const [loading, setLoading] = useState(false);

  const loadUsers = () => {
    if (!USE_BACKEND_API) return;
    setLoading(true);
    setError('');
    apiClient
      .get('/admin/users')
      .then((res) => {
        if (Array.isArray(res.data)) setUsers(res.data);
      })
      .catch((err) => {
        setError(err.message || 'Could not load users from server.');
      })
      .finally(() => setLoading(false));
  };

  useEffect(() => {
    loadUsers();
  }, []);

  const filteredUsers = useMemo(() => {
    let list = users;
    if (roleFilter === 'PENDING') {
      list = users.filter((u) => u.status === 'Pending Approval');
    } else if (roleFilter === 'ADMINS') {
      list = users.filter((u) => u.role === 'ADMIN' || u.role === 'SUPERUSER');
    } else if (roleFilter === 'CONTRIBUTORS') {
      list = users.filter((u) => u.role === 'CONTRIBUTOR');
    }
    return [...list].sort((a, b) => {
      const aPending = a.status === 'Pending Approval' ? 0 : 1;
      const bPending = b.status === 'Pending Approval' ? 0 : 1;
      if (aPending !== bPending) return aPending - bPending;
      return new Date(b.createdAt || 0).getTime() - new Date(a.createdAt || 0).getTime();
    });
  }, [users, roleFilter]);

  const handleAddUser = async (e) => {
    e.preventDefault();
    setError('');
    setMessage('');

    if (!name.trim() || hasNumbers(name)) {
      setError('Full name is required and cannot contain numbers.');
      return;
    }
    if (!email.trim() || password.length < 6) {
      setError('Enter a valid email and a password of at least 6 characters.');
      return;
    }

    if (USE_BACKEND_API) {
      try {
        const res = await apiClient.post('/admin/users', {
          name: name.trim(),
          email: email.trim(),
          password,
          role,
          actorEmail: currentUser?.email,
        });
        setUsers((prev) => [res.data, ...prev]);
        setName('');
        setEmail('');
        setPassword('');
        setMessage(`Added ${res.data.name} (${res.data.role}).`);
        if (onLog) onLog(`Added ${res.data.role}`, `${res.data.name} (${res.data.email})`);
        return;
      } catch (err) {
        setError(err.message || 'Could not add user.');
        return;
      }
    }

    const { user, list } = addManagedUser({ name, email, role });
    setUsers(list);
    setName('');
    setEmail('');
    setPassword('');
    setMessage(`Added ${user.name} (${user.role}).`);
  };

  const handleUpdateUser = async (target, updates) => {
    setError('');
    if (USE_BACKEND_API && typeof target.id === 'number') {
      try {
        const res = await apiClient.patch(`/admin/users/${target.id}`, {
          ...updates,
          actorEmail: currentUser?.email,
        });
        setUsers((prev) => prev.map((u) => (u.id === target.id ? res.data : u)));
        if (onLog) onLog('Updated User Account', `${target.name} (${target.email})`);
        return;
      } catch (err) {
        setError(err.message || 'Could not update user.');
        return;
      }
    }
    setUsers((prev) => prev.map((u) => (u.id === target.id ? { ...u, ...updates } : u)));
  };

  const handlePermissionChange = async (target, permission) => {
    setError('');
    if (USE_BACKEND_API && typeof target.id === 'number') {
      try {
        const res = await apiClient.patch(`/admin/users/${target.id}/permission`, {
          permission,
          actorEmail: currentUser?.email,
        });
        setUsers((prev) => prev.map((u) => (u.id === target.id ? res.data : u)));
        if (onLog) onLog('Updated Contributor Permission', `${target.name} -> ${permission}`);
        return;
      } catch (err) {
        setError(err.message || 'Could not update permission.');
        return;
      }
    }
    const now = Date.now();
    const expiresAt =
      permission === 'ONE_DAY'
        ? new Date(now + 86400000).toISOString()
        : permission === 'ONE_WEEK'
          ? new Date(now + 7 * 86400000).toISOString()
          : null;
    setUsers((prev) =>
      prev.map((u) =>
        u.id === target.id
          ? { ...u, editPermission: permission, editPermissionExpiresAt: expiresAt }
          : u
      )
    );
  };

  const handleDeleteUser = async (target) => {
    setError('');
    if (USE_BACKEND_API && typeof target.id === 'number') {
      try {
        await apiClient.delete(`/admin/users/${target.id}`);
        setUsers((prev) => prev.filter((u) => u.id !== target.id));
        if (onLog) onLog('Deleted User Account', `${target.name} (${target.email})`);
        return;
      } catch (err) {
        setError(err.message || 'Could not delete user.');
        return;
      }
    }
    setUsers((prev) => prev.filter((u) => u.id !== target.id));
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 className="font-editorial text-2xl font-medium text-charcoal">
            Manage Contributors &amp; Administrators
          </h2>
          <p className="text-sm text-ink-muted">
            Add accounts, promote contributors to admin, suspend/activate access, or remove users.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={loadUsers}
            disabled={loading}
            className="inline-flex min-h-[36px] items-center gap-1.5 rounded-full bg-surface-tinted px-3.5 text-xs font-medium text-charcoal hover:bg-charcoal hover:text-soft-white cursor-pointer"
          >
            <RefreshCw className={`h-3.5 w-3.5 ${loading ? 'animate-spin' : ''}`} />
            <span>Refresh</span>
          </button>

          <div className="inline-flex flex-wrap gap-1 rounded-2xl bg-surface-tinted p-1">
            {[
              { id: 'ALL', label: `All (${users.length})` },
              {
                id: 'PENDING',
                label: `Pending (${users.filter((u) => u.status === 'Pending Approval').length})`,
              },
              {
                id: 'CONTRIBUTORS',
                label: `Contributors (${users.filter((u) => u.role === 'CONTRIBUTOR').length})`,
              },
              {
                id: 'ADMINS',
                label: `Admins (${users.filter((u) => u.role !== 'CONTRIBUTOR').length})`,
              },
            ].map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => setRoleFilter(tab.id)}
                className={`rounded-xl px-3 py-1.5 text-xs font-medium cursor-pointer ${
                  roleFilter === tab.id ? 'bg-charcoal text-soft-white' : 'text-charcoal'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>
      </div>

      <form
        onSubmit={handleAddUser}
        className="rounded-[24px] bg-soft-white p-6 ring-1 ring-border-warm"
      >
        <h3 className="inline-flex items-center gap-2 font-editorial text-xl font-medium text-charcoal">
          <UserPlus className="h-5 w-5 text-gold" />
          <span>Add New Contributor or Administrator</span>
        </h3>

        {error && (
          <p className="mt-3 rounded-xl bg-terracotta/10 px-4 py-2.5 text-xs font-medium text-terracotta">
            {error}
          </p>
        )}
        {message && (
          <p className="mt-3 rounded-xl bg-surface-tinted px-4 py-2.5 text-xs font-medium text-heritage">
            {message}
          </p>
        )}

        <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <input
            type="text"
            required
            value={name}
            onChange={(e) => setName(stripNumbers(e.target.value))}
            placeholder="Full name (letters only)"
            className="min-h-[44px] rounded-xl border border-border-strong bg-ivory px-3.5 text-sm text-charcoal"
          />
          <input
            type="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="Email address"
            className="min-h-[44px] rounded-xl border border-border-strong bg-ivory px-3.5 text-sm text-charcoal"
          />
          <PasswordInput
            required
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="Password (min 6 chars)"
            className="min-h-[44px] w-full rounded-xl border border-border-strong bg-ivory py-2 pr-10 pl-3.5 text-sm text-charcoal"
          />
          <select
            value={role}
            onChange={(e) => setRole(e.target.value)}
            className="min-h-[44px] rounded-xl border border-border-strong bg-ivory px-3.5 text-sm text-charcoal"
          >
            <option value="CONTRIBUTOR">Contributor</option>
            <option value="ADMIN">Administrator</option>
          </select>
        </div>

        <div className="mt-4">
          <Button type="submit" variant="primary" size="sm" icon={UserPlus} iconPosition="left">
            Add Account
          </Button>
        </div>
      </form>

      <div className="overflow-x-auto rounded-[24px] bg-soft-white ring-1 ring-border-warm">
        <table className="w-full text-left text-sm">
          <thead className="border-b border-border-warm bg-ivory text-xs uppercase tracking-wider text-olive">
            <tr>
              <th className="px-5 py-3.5">Name</th>
              <th className="px-5 py-3.5">Email</th>
              <th className="px-5 py-3.5">Role</th>
              <th className="px-5 py-3.5">Status</th>
              <th className="px-5 py-3.5">Edit Permission</th>
              <th className="px-5 py-3.5">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-border-warm">
            {filteredUsers.map((u) => {
              const isPending = u.status === 'Pending Approval';
              const isSuspended = u.status === 'Suspended';
              const isSelf = currentUser?.email?.toLowerCase() === u.email?.toLowerCase();
              return (
                <tr key={u.id}>
                  <td className="px-5 py-3.5 font-medium text-charcoal">{u.name}</td>
                  <td className="px-5 py-3.5 text-ink-muted">{u.email}</td>
                  <td className="px-5 py-3.5">
                    <span
                      className={`inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-xs font-semibold ${
                        u.role === 'ADMIN' || u.role === 'SUPERUSER'
                          ? 'bg-charcoal text-ivory'
                          : 'bg-surface-tinted text-charcoal'
                      }`}
                    >
                      {(u.role === 'ADMIN' || u.role === 'SUPERUSER') && (
                        <Shield className="h-3 w-3 text-sandstone" />
                      )}
                      <span>{u.role}</span>
                    </span>
                  </td>
                  <td className="px-5 py-3.5 text-xs">
                    <span
                      className={
                        isPending
                          ? 'rounded-full bg-gold/20 px-2.5 py-0.5 font-semibold text-charcoal'
                          : isSuspended
                            ? 'text-terracotta font-semibold'
                            : 'text-heritage font-medium'
                      }
                    >
                      {u.status}
                    </span>
                  </td>
                  <td className="px-5 py-3.5">
                    {u.role === 'CONTRIBUTOR' ? (
                      <select
                        value={u.editPermission || 'ALWAYS_APPROVE'}
                        onChange={(e) => handlePermissionChange(u, e.target.value)}
                        aria-label={`Edit permission for ${u.name}`}
                        className="min-h-[34px] rounded-full border border-border-strong bg-ivory px-3 text-xs font-medium text-charcoal"
                      >
                        <option value="ALWAYS_APPROVE">Always Ask Approval</option>
                        <option value="ONE_DAY">Allow 1 Day</option>
                        <option value="ONE_WEEK">Allow 1 Week</option>
                        <option value="EVERYDAY">Allow Everyday</option>
                      </select>
                    ) : (
                      <span className="text-xs text-olive">Full Admin Access</span>
                    )}
                  </td>
                  <td className="px-5 py-3.5">
                    {isSelf ? (
                      <span className="text-xs text-olive">Current session</span>
                    ) : (
                      <div className="flex flex-wrap items-center gap-2">
                        {isPending && (
                          <button
                            type="button"
                            onClick={() => handleUpdateUser(u, { status: 'Active' })}
                            className="inline-flex items-center gap-1 rounded-full bg-charcoal px-3 py-1 text-xs font-semibold text-soft-white hover:bg-heritage cursor-pointer"
                          >
                            <UserCheck className="h-3.5 w-3.5" />
                            <span>Approve</span>
                          </button>
                        )}
                        {u.role === 'CONTRIBUTOR' && !isPending ? (
                          <button
                            type="button"
                            onClick={() => handleUpdateUser(u, { role: 'ADMIN' })}
                            className="rounded-full bg-surface-tinted px-2.5 py-1 text-xs font-medium text-charcoal hover:bg-charcoal hover:text-soft-white cursor-pointer"
                          >
                            Make Admin
                          </button>
                        ) : (
                          u.role !== 'SUPERUSER' && (
                            <button
                              type="button"
                              onClick={() => handleUpdateUser(u, { role: 'CONTRIBUTOR' })}
                              className="rounded-full bg-surface-tinted px-2.5 py-1 text-xs font-medium text-charcoal hover:bg-charcoal hover:text-soft-white cursor-pointer"
                            >
                              Set Contributor
                            </button>
                          )
                        )}

                        <button
                          type="button"
                          onClick={() =>
                            handleUpdateUser(u, { status: isSuspended ? 'Active' : 'Suspended' })
                          }
                          className="inline-flex items-center gap-1 rounded-full bg-ivory px-2.5 py-1 text-xs font-medium text-charcoal ring-1 ring-border-strong hover:bg-surface-tinted cursor-pointer"
                        >
                          {isSuspended ? (
                            <>
                              <UserCheck className="h-3 w-3 text-heritage" />
                              <span>Activate</span>
                            </>
                          ) : (
                            <>
                              <UserX className="h-3 w-3 text-terracotta" />
                              <span>Suspend</span>
                            </>
                          )}
                        </button>

                        {u.role !== 'SUPERUSER' && (
                          <button
                            type="button"
                            onClick={() => setPendingDelete(u)}
                            aria-label={`Delete ${u.name}`}
                            className="inline-flex items-center justify-center rounded-full bg-terracotta/10 p-1.5 text-terracotta hover:bg-terracotta hover:text-soft-white cursor-pointer"
                          >
                            <Trash2 className="h-3.5 w-3.5" />
                          </button>
                        )}
                      </div>
                    )}
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>

      <ConfirmDialog
        open={Boolean(pendingDelete)}
        title="Delete Account"
        message={
          pendingDelete
            ? `Permanently delete ${pendingDelete.name} (${pendingDelete.email})? This action cannot be undone.`
            : ''
        }
        confirmLabel="Delete Account"
        onConfirm={async () => {
          const target = pendingDelete;
          setPendingDelete(null);
          if (target) await handleDeleteUser(target);
        }}
        onCancel={() => setPendingDelete(null)}
      />
    </div>
  );
}

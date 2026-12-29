import { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ArrowLeft, CheckCircle2, KeyRound, Lock, Shield, UserPlus } from 'lucide-react';
import { PageTransition } from '../components/animations/MotionPrimitives';
import { BrandLogo } from '../components/common/BrandLogo';
import { Button } from '../components/common/Button';
import { PasswordInput } from '../components/forms/PasswordInput';
import { useAuth } from '../context/AuthContext';
import { apiClient, USE_BACKEND_API } from '../services/api/apiClient';
import { hasNumbers, stripNumbers } from '../utils/validation';

/**
 * Dedicated full-screen authentication shell with NO navbar and NO footer.
 * Pre-warms the Render backend on mount so free-tier cold starts finish faster.
 */
function AuthCardShell({ icon: Icon, eyebrow, title, subtitle, children }) {
  useEffect(() => {
    if (!USE_BACKEND_API) return;
    apiClient.get('/health').catch(() => {});
  }, []);

  return (
    <PageTransition>
      <div className="flex min-h-screen flex-col items-center justify-start bg-coastal-mist px-4 py-6 sm:justify-center sm:py-10">
        <div className="mb-4 w-full max-w-md sm:mb-6">
          <Link
            to="/"
            className="inline-flex items-center gap-1.5 text-xs font-medium text-charcoal hover:text-terracotta"
          >
            <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Back to Zanzibar Historical Atlas</span>
          </Link>
        </div>

        <div className="w-full max-w-md rounded-[30px] bg-soft-white p-7 shadow-[0_24px_56px_-24px_rgba(14,56,58,0.22)] ring-1 ring-border-warm sm:p-9">
          <div className="mb-6 flex justify-center">
            <Link to="/">
              <BrandLogo size="sm" />
            </Link>
          </div>

          <div className="text-center">
            <span className="mx-auto inline-flex h-11 w-11 items-center justify-center rounded-2xl bg-surface-tinted text-heritage">
              <Icon className="h-5 w-5" aria-hidden="true" />
            </span>
            <p className="mt-3 text-[11px] font-semibold uppercase tracking-[0.18em] text-terracotta">
              {eyebrow}
            </p>
            <h1 className="mt-1 font-editorial text-3xl font-medium text-charcoal">{title}</h1>
            <p className="mt-2 text-sm text-ink-muted">{subtitle}</p>
          </div>

          <div className="mt-7">{children}</div>
        </div>
      </div>
    </PageTransition>
  );
}

export function LoginPage() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const { loginContributor } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    if (!email.trim() || !password) {
      setError('Please enter both your email and password.');
      return;
    }
    try {
      setLoading(true);
      const session = await loginContributor({ email: email.trim(), password });
      if (session.role === 'ADMIN' || session.role === 'SUPERUSER') {
        navigate('/admin/dashboard');
      } else {
        navigate('/contributor/dashboard');
      }
    } catch (err) {
      setError(err.message || 'Invalid email or password.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <AuthCardShell
      icon={Lock}
      eyebrow="Account Access"
      title="Sign In"
      subtitle="Enter your email and password to access your dashboard."
    >
      <form onSubmit={handleSubmit} className="space-y-4">
        {error && (
          <p role="alert" className="rounded-xl bg-terracotta/10 px-3.5 py-2.5 text-xs text-terracotta">
            {error}
          </p>
        )}
        <div>
          <label htmlFor="login-email" className="mb-1 block text-xs font-semibold text-olive">
            Email Address
          </label>
          <input
            id="login-email"
            name="email"
            type="email"
            autoComplete="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="you@example.com"
            className="min-h-[46px] w-full rounded-2xl border border-border-strong bg-ivory px-4 text-sm text-charcoal"
          />
        </div>
        <div>
          <label htmlFor="login-password" className="mb-1 block text-xs font-semibold text-olive">
            Password
          </label>
          <PasswordInput
            id="login-password"
            name="password"
            autoComplete="current-password"
            required
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="Enter password"
          />
        </div>
        <div className="flex justify-end">
          <Link to="/forgot-password" className="text-xs font-medium text-heritage hover:underline">
            Forgot password?
          </Link>
        </div>
        <Button type="submit" variant="primary" size="lg" disabled={loading} className="w-full">
          {loading ? 'Signing In...' : 'Sign In'}
        </Button>
      </form>

      <p className="mt-5 text-center text-xs text-ink-muted">
        New contributor?{' '}
        <Link to="/register" className="font-semibold text-charcoal underline">
          Create an account
        </Link>
      </p>
    </AuthCardShell>
  );
}

export function RegisterPage() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [registeredUser, setRegisteredUser] = useState(null);
  const { registerContributor } = useAuth();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    if (!name.trim() || hasNumbers(name)) {
      setError('Full name is required and cannot contain numbers.');
      return;
    }
    if (!email.trim() || password.length < 6) {
      setError('Please enter a valid email and a password of at least 6 characters.');
      return;
    }
    try {
      setLoading(true);
      const created = await registerContributor({
        name: name.trim(),
        email: email.trim(),
        password,
      });
      setRegisteredUser(created);
    } catch (err) {
      setError(err.message || 'Could not create account.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <AuthCardShell
      icon={UserPlus}
      eyebrow="Contributor"
      title="Create Account"
      subtitle="Wait for admin approval after registering."
    >
      {registeredUser ? (
        <div className="space-y-4 text-center">
          <CheckCircle2 className="mx-auto h-11 w-11 text-heritage" />
          <h2 className="font-editorial text-2xl font-medium text-charcoal">
            Pending Approval
          </h2>
          <p className="text-sm text-ink-muted">
            <strong className="text-charcoal">{registeredUser.email}</strong> is registered and
            waiting for admin approval.
          </p>
          <Button to="/login" variant="primary" className="w-full">
            Go to Login
          </Button>
        </div>
      ) : (
        <>
          <form onSubmit={handleSubmit} className="space-y-4">
            {error && (
              <p role="alert" className="rounded-xl bg-terracotta/10 px-3.5 py-2.5 text-xs text-terracotta">
                {error}
              </p>
            )}
            <div>
              <label htmlFor="reg-name" className="mb-1 block text-xs font-semibold text-olive">
                Full Name
              </label>
              <input
                id="reg-name"
                name="name"
                type="text"
                autoComplete="name"
                required
                value={name}
                onChange={(e) => setName(stripNumbers(e.target.value))}
                placeholder="Your full name (letters only)"
                className="min-h-[46px] w-full rounded-2xl border border-border-strong bg-ivory px-4 text-sm text-charcoal"
              />
            </div>
            <div>
              <label htmlFor="reg-email" className="mb-1 block text-xs font-semibold text-olive">
                Email Address
              </label>
              <input
                id="reg-email"
                name="email"
                type="email"
                autoComplete="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@example.com"
                className="min-h-[46px] w-full rounded-2xl border border-border-strong bg-ivory px-4 text-sm text-charcoal"
              />
            </div>
            <div>
              <label htmlFor="reg-password" className="mb-1 block text-xs font-semibold text-olive">
                Password
              </label>
              <PasswordInput
                id="reg-password"
                name="password"
                autoComplete="new-password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="At least 6 characters"
              />
            </div>
            <Button type="submit" variant="primary" size="lg" disabled={loading} className="w-full">
              {loading ? 'Submitting...' : 'Register Account'}
            </Button>
          </form>

          <p className="mt-5 text-center text-xs text-ink-muted">
            Already approved?{' '}
            <Link to="/login" className="font-semibold text-charcoal underline">
              Sign in here
            </Link>
          </p>
        </>
      )}
    </AuthCardShell>
  );
}

export function AdminLoginPage() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const { loginAdmin } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    if (!email.trim() || !password) {
      setError('Please enter administrator email and password.');
      return;
    }
    try {
      setLoading(true);
      await loginAdmin({ email: email.trim(), password });
      navigate('/admin/dashboard');
    } catch (err) {
      setError(err.message || 'Invalid administrator credentials.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <AuthCardShell
      icon={Shield}
      eyebrow="Administrator"
      title="Administrator Login"
      subtitle="Sign in to verify records, review submissions, and manage feedback."
    >
      <form onSubmit={handleSubmit} className="space-y-4">
        {error && (
          <p role="alert" className="rounded-xl bg-terracotta/10 px-3.5 py-2.5 text-xs text-terracotta">
            {error}
          </p>
        )}
        <div>
          <label htmlFor="admin-email" className="mb-1 block text-xs font-semibold text-olive">
            Administrator Email
          </label>
          <input
            id="admin-email"
            name="email"
            type="email"
            autoComplete="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="admin@zanzibar-atlas.local"
            className="min-h-[46px] w-full rounded-2xl border border-border-strong bg-ivory px-4 text-sm text-charcoal"
          />
        </div>
        <div>
          <label htmlFor="admin-password" className="mb-1 block text-xs font-semibold text-olive">
            Password
          </label>
          <PasswordInput
            id="admin-password"
            name="password"
            autoComplete="current-password"
            required
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="Enter password"
          />
        </div>
        <Button type="submit" variant="primary" size="lg" disabled={loading} className="w-full">
          {loading ? 'Signing In...' : 'Sign In as Administrator'}
        </Button>
      </form>
    </AuthCardShell>
  );
}

export function ForgotPasswordPage() {
  const [email, setEmail] = useState('');
  const [sent, setSent] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!email.trim()) return;
    setSent(true);
  };

  return (
    <AuthCardShell
      icon={KeyRound}
      eyebrow="Account Recovery"
      title="Reset Password"
      subtitle="Enter your email address to request password reset instructions."
    >
      {sent ? (
        <div className="space-y-4 text-center">
          <CheckCircle2 className="mx-auto h-10 w-10 text-heritage" />
          <p className="text-sm text-ink-muted">
            Your reset request for <strong className="text-charcoal">{email}</strong> has been
            recorded. Please contact an administrator if you need immediate access.
          </p>
          <Button to="/login" variant="secondary" className="w-full">
            Return to Login
          </Button>
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label htmlFor="reset-email" className="mb-1 block text-xs font-semibold text-olive">
              Email Address
            </label>
            <input
              id="reset-email"
              name="email"
              type="email"
              autoComplete="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="you@example.com"
              className="min-h-[46px] w-full rounded-2xl border border-border-strong bg-ivory px-4 text-sm text-charcoal"
            />
          </div>
          <Button type="submit" variant="primary" size="lg" className="w-full">
            Request Reset Link
          </Button>
        </form>
      )}
    </AuthCardShell>
  );
}

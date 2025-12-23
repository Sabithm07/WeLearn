import React, { useState } from 'react';
import { useApp } from '../contexts/AppContext';
import { Eye, EyeOff, Mail, Lock, AlertCircle } from 'lucide-react';

interface LoginProps {
  onNavigate: (path: string) => void;
}

const Login: React.FC<LoginProps> = ({ onNavigate }) => {
  const { signIn } = useApp();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    const { error } = await signIn(email, password);

    if (error) {
      setError(error.message || 'Failed to sign in');
      setLoading(false);
    } else {
      onNavigate('/dashboard');
    }
  };

  const fillDemo = (userEmail: string) => {
    setEmail(userEmail);
    setPassword('password123');
  };

  return (
    <div className="min-h-screen pt-24 pb-12 px-4 sm:px-6 lg:px-8 flex items-center justify-center">
      <div className="max-w-md w-full fade-in">
        <div className="glass rounded-2xl p-8 sm:p-10">
          <div className="text-center mb-8">
            <div className="text-4xl mb-4">🔗</div>
            <h1 className="text-3xl font-bold mb-2">Welcome Back</h1>
            <p style={{ color: 'var(--color-text-secondary)' }}>
              Sign in to your account
            </p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-5">
            {error && (
              <div className="p-4 rounded-lg flex items-start gap-3" style={{ backgroundColor: '#EF444420', border: '1px solid #EF4444' }}>
                <AlertCircle size={20} style={{ color: '#EF4444', flexShrink: 0, marginTop: '2px' }} />
                <p className="text-sm" style={{ color: '#EF4444' }}>{error}</p>
              </div>
            )}

            <div>
              <label className="block text-sm font-semibold mb-2">
                Email Address
              </label>
              <div className="relative">
                <div className="absolute left-3 top-1/2 -translate-y-1/2">
                  <Mail size={20} style={{ color: 'var(--color-text-tertiary)' }} />
                </div>
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="input w-full pl-11"
                  placeholder="you@example.com"
                  required
                  disabled={loading}
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-semibold mb-2">
                Password
              </label>
              <div className="relative">
                <div className="absolute left-3 top-1/2 -translate-y-1/2">
                  <Lock size={20} style={{ color: 'var(--color-text-tertiary)' }} />
                </div>
                <input
                  type={showPassword ? 'text' : 'password'}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="input w-full pl-11 pr-11"
                  placeholder="Enter your password"
                  required
                  disabled={loading}
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 p-1 hover:bg-white/10 rounded transition-colors"
                >
                  {showPassword ? (
                    <EyeOff size={20} style={{ color: 'var(--color-text-tertiary)' }} />
                  ) : (
                    <Eye size={20} style={{ color: 'var(--color-text-tertiary)' }} />
                  )}
                </button>
              </div>
            </div>

            <div className="flex items-center justify-between">
              <label className="flex items-center gap-2 cursor-pointer">
                <input
                  type="checkbox"
                  className="accent-green-500"
                />
                <span className="text-sm" style={{ color: 'var(--color-text-secondary)' }}>
                  Remember me
                </span>
              </label>
              <button
                type="button"
                className="text-sm hover:underline"
                style={{ color: 'var(--color-portal-accent)' }}
              >
                Forgot password?
              </button>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full btn-primary justify-center text-base py-3"
              style={{ backgroundColor: '#1f7135' }}
            >
              {loading ? 'Signing in...' : 'Sign In'}
            </button>
          </form>

          <div className="mt-6">
            <div className="relative">
              <div className="absolute inset-0 flex items-center">
                <div className="w-full border-t" style={{ borderColor: 'var(--color-glass-border)' }} />
              </div>
              <div className="relative flex justify-center text-sm">
                <span className="px-4" style={{ backgroundColor: 'var(--color-glass-bg)', color: 'var(--color-text-tertiary)' }}>
                  Demo Accounts
                </span>
              </div>
            </div>

            <div className="mt-6 grid grid-cols-2 gap-3">
              <button
                type="button"
                onClick={() => fillDemo('learner@example.com')}
                className="btn-secondary text-xs py-2 justify-center"
              >
                Learner
              </button>
              <button
                type="button"
                onClick={() => fillDemo('educator@example.com')}
                className="btn-secondary text-xs py-2 justify-center"
              >
                Educator
              </button>
              <button
                type="button"
                onClick={() => fillDemo('employer@example.com')}
                className="btn-secondary text-xs py-2 justify-center"
              >
                Employer
              </button>
              <button
                type="button"
                onClick={() => fillDemo('demo@example.com')}
                className="btn-secondary text-xs py-2 justify-center"
              >
                All Roles
              </button>
            </div>
          </div>

          <div className="mt-8 text-center">
            <p style={{ color: 'var(--color-text-secondary)' }}>
              Don't have an account?{' '}
              <button
                onClick={() => onNavigate('/auth/signup')}
                className="font-semibold hover:underline"
                style={{ color: '#1f7135' }}
              >
                Sign up
              </button>
            </p>
          </div>
        </div>

        <div className="mt-6 text-center">
          <button
            onClick={() => onNavigate('/')}
            className="text-sm hover:underline"
            style={{ color: 'var(--color-text-tertiary)' }}
          >
            ← Back to home
          </button>
        </div>
      </div>
    </div>
  );
};

export default Login;

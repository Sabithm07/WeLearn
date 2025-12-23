import React, { useState } from 'react';
import { useApp } from '../contexts/AppContext';
import { Eye, EyeOff, Mail, Lock, User, AlertCircle, Check } from 'lucide-react';

interface SignupProps {
  onNavigate: (path: string) => void;
}

const Signup: React.FC<SignupProps> = ({ onNavigate }) => {
  const { signUp } = useApp();
  const [firstName, setFirstName] = useState('');
  const [lastName, setLastName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [selectedRoles, setSelectedRoles] = useState<string[]>(['learner']);
  const [agreeToTerms, setAgreeToTerms] = useState(false);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const getPasswordStrength = () => {
    if (!password) return { strength: 0, label: '', color: '' };
    let strength = 0;
    if (password.length >= 8) strength++;
    if (/[a-z]/.test(password) && /[A-Z]/.test(password)) strength++;
    if (/\d/.test(password)) strength++;
    if (/[!@#$%^&*]/.test(password)) strength++;

    if (strength <= 1) return { strength, label: 'Weak', color: '#EF4444' };
    if (strength === 2) return { strength, label: 'Fair', color: '#F59E0B' };
    if (strength === 3) return { strength, label: 'Good', color: '#10B981' };
    return { strength, label: 'Strong', color: '#10B981' };
  };

  const toggleRole = (role: string) => {
    if (selectedRoles.includes(role)) {
      if (selectedRoles.length > 1) {
        setSelectedRoles(selectedRoles.filter(r => r !== role));
      }
    } else {
      setSelectedRoles([...selectedRoles, role]);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    if (!firstName || !lastName || !email || !password) {
      setError('Please fill in all required fields');
      return;
    }

    if (password.length < 6) {
      setError('Password must be at least 6 characters');
      return;
    }

    if (password !== confirmPassword) {
      setError('Passwords do not match');
      return;
    }

    if (!agreeToTerms) {
      setError('Please agree to the Terms of Service and Privacy Policy');
      return;
    }

    setLoading(true);

    const fullName = `${firstName} ${lastName}`.trim();
    const { error } = await signUp(email, password, fullName, selectedRoles);

    if (error) {
      setError(error.message || 'Failed to sign up');
      setLoading(false);
    } else {
      onNavigate('/dashboard');
    }
  };

  const passwordStrength = getPasswordStrength();

  return (
    <div className="min-h-screen pt-24 pb-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-2xl mx-auto fade-in">
        <div className="glass rounded-2xl p-8 sm:p-10">
          <div className="text-center mb-8">
            <div className="text-4xl mb-4">🚀</div>
            <h1 className="text-3xl font-bold mb-2">Create Account</h1>
            <p style={{ color: 'var(--color-text-secondary)' }}>
              Join our community and start learning or teaching
            </p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-5">
            {error && (
              <div className="p-4 rounded-lg flex items-start gap-3" style={{ backgroundColor: '#EF444420', border: '1px solid #EF4444' }}>
                <AlertCircle size={20} style={{ color: '#EF4444', flexShrink: 0, marginTop: '2px' }} />
                <p className="text-sm" style={{ color: '#EF4444' }}>{error}</p>
              </div>
            )}

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-semibold mb-2">
                  First Name <span style={{ color: '#EF4444' }}>*</span>
                </label>
                <div className="relative">
                  <div className="absolute left-3 top-1/2 -translate-y-1/2">
                    <User size={20} style={{ color: 'var(--color-text-tertiary)' }} />
                  </div>
                  <input
                    type="text"
                    value={firstName}
                    onChange={(e) => setFirstName(e.target.value)}
                    className="input w-full pl-11"
                    placeholder="John"
                    required
                    disabled={loading}
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-semibold mb-2">
                  Last Name <span style={{ color: '#EF4444' }}>*</span>
                </label>
                <input
                  type="text"
                  value={lastName}
                  onChange={(e) => setLastName(e.target.value)}
                  className="input w-full"
                  placeholder="Doe"
                  required
                  disabled={loading}
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-semibold mb-2">
                Email Address <span style={{ color: '#EF4444' }}>*</span>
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
                Password <span style={{ color: '#EF4444' }}>*</span>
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
                  placeholder="Create a strong password"
                  required
                  disabled={loading}
                  minLength={6}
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

              {password && (
                <div className="mt-2">
                  <div className="flex items-center gap-2 mb-1">
                    <div className="flex-1 h-2 rounded-full bg-white/10">
                      <div
                        className="h-full rounded-full transition-all"
                        style={{
                          width: `${(passwordStrength.strength / 4) * 100}%`,
                          backgroundColor: passwordStrength.color
                        }}
                      />
                    </div>
                    <span className="text-xs font-semibold" style={{ color: passwordStrength.color }}>
                      {passwordStrength.label}
                    </span>
                  </div>
                </div>
              )}
            </div>

            <div>
              <label className="block text-sm font-semibold mb-2">
                Confirm Password <span style={{ color: '#EF4444' }}>*</span>
              </label>
              <div className="relative">
                <div className="absolute left-3 top-1/2 -translate-y-1/2">
                  <Lock size={20} style={{ color: 'var(--color-text-tertiary)' }} />
                </div>
                <input
                  type={showConfirmPassword ? 'text' : 'password'}
                  value={confirmPassword}
                  onChange={(e) => setConfirmPassword(e.target.value)}
                  className="input w-full pl-11 pr-11"
                  placeholder="Confirm your password"
                  required
                  disabled={loading}
                />
                <button
                  type="button"
                  onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 p-1 hover:bg-white/10 rounded transition-colors"
                >
                  {showConfirmPassword ? (
                    <EyeOff size={20} style={{ color: 'var(--color-text-tertiary)' }} />
                  ) : (
                    <Eye size={20} style={{ color: 'var(--color-text-tertiary)' }} />
                  )}
                </button>
              </div>
            </div>

            <div>
              <label className="block text-sm font-semibold mb-3">
                I want to... <span style={{ color: '#EF4444' }}>*</span>
              </label>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                {[
                  { id: 'learner', label: 'Learn', icon: '📚', description: 'Take courses' },
                  { id: 'employer', label: 'Hire', icon: '💼', description: 'Post jobs' },
                  { id: 'educator', label: 'Teach', icon: '🎓', description: 'Create courses' }
                ].map((role) => (
                  <button
                    key={role.id}
                    type="button"
                    onClick={() => toggleRole(role.id)}
                    className={`p-4 rounded-lg border-2 transition-all text-left ${
                      selectedRoles.includes(role.id)
                        ? 'border-green-500 bg-green-500/10'
                        : 'border-white/10 hover:border-white/30'
                    }`}
                  >
                    <div className="flex items-start justify-between mb-2">
                      <span className="text-2xl">{role.icon}</span>
                      {selectedRoles.includes(role.id) && (
                        <Check size={20} style={{ color: '#10B981' }} />
                      )}
                    </div>
                    <div className="font-semibold mb-1">{role.label}</div>
                    <div className="text-xs" style={{ color: 'var(--color-text-tertiary)' }}>
                      {role.description}
                    </div>
                  </button>
                ))}
              </div>
              <p className="text-xs mt-2" style={{ color: 'var(--color-text-tertiary)' }}>
                You can select multiple roles
              </p>
            </div>

            <label className="flex items-start gap-3 cursor-pointer p-4 rounded-lg hover:bg-white/5">
              <input
                type="checkbox"
                checked={agreeToTerms}
                onChange={(e) => setAgreeToTerms(e.target.checked)}
                className="mt-1 accent-green-500"
                required
              />
              <span className="text-sm" style={{ color: 'var(--color-text-secondary)' }}>
                I agree to the{' '}
                <a href="#" className="underline hover:no-underline" style={{ color: '#1f7135' }}>
                  Terms of Service
                </a>
                {' '}and{' '}
                <a href="#" className="underline hover:no-underline" style={{ color: '#1f7135' }}>
                  Privacy Policy
                </a>
              </span>
            </label>

            <button
              type="submit"
              disabled={loading}
              className="w-full btn-primary justify-center text-base py-3"
              style={{ backgroundColor: '#1f7135' }}
            >
              {loading ? 'Creating account...' : 'Create Account'}
            </button>
          </form>

          <div className="mt-8 text-center">
            <p style={{ color: 'var(--color-text-secondary)' }}>
              Already have an account?{' '}
              <button
                onClick={() => onNavigate('/auth/login')}
                className="font-semibold hover:underline"
                style={{ color: '#1f7135' }}
              >
                Sign in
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

export default Signup;

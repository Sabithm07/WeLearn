import React, { useState } from 'react';
import { useApp } from '../contexts/AppContext';
import {
  User,
  Lock,
  Bell,
  Shield,
  CreditCard,
  HelpCircle,
  Settings as SettingsIcon,
  Upload,
  Save,
  X,
  Check,
  AlertCircle,
  Download,
  Trash2,
  Eye,
  EyeOff,
  Plus,
  Globe,
  Monitor,
  Sun,
  Moon
} from 'lucide-react';

interface SettingsProps {
  onNavigate: (path: string) => void;
}

const Settings: React.FC<SettingsProps> = ({ onNavigate }) => {
  const { user, profile, signOut } = useApp();
  const [activeTab, setActiveTab] = useState('profile');
  const [showPasswordModal, setShowPasswordModal] = useState(false);
  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [saveSuccess, setSaveSuccess] = useState(false);

  const [profileData, setProfileData] = useState({
    firstName: profile?.name?.split(' ')[0] || '',
    lastName: profile?.name?.split(' ').slice(1).join(' ') || '',
    email: user?.email || '',
    phone: '',
    bio: '',
    linkedin: '',
    github: ''
  });

  const [preferences, setPreferences] = useState({
    theme: 'dark',
    language: 'en',
    defaultPortal: 'welearn',
    emailDigest: 'weekly'
  });

  const [notifications, setNotifications] = useState({
    courseAnnouncements: true,
    jobRecommendations: true,
    newJobs: true,
    instructorMessages: true,
    employerMessages: true,
    platformUpdates: true,
    marketing: false
  });

  const [privacy, setPrivacy] = useState({
    profileVisibility: 'public',
    showCourses: true,
    showApplications: false,
    showCertificates: true,
    allowEducators: true,
    allowEmployers: true
  });

  if (!user) {
    onNavigate('/auth/login');
    return null;
  }

  const tabs = [
    { id: 'profile', label: 'Profile', icon: User },
    { id: 'security', label: 'Account Security', icon: Lock },
    { id: 'preferences', label: 'Preferences', icon: SettingsIcon },
    { id: 'notifications', label: 'Notifications', icon: Bell },
    { id: 'privacy', label: 'Privacy', icon: Shield },
    { id: 'billing', label: 'Billing', icon: CreditCard },
    { id: 'help', label: 'Help & Support', icon: HelpCircle }
  ];

  const handleSave = () => {
    setSaveSuccess(true);
    setTimeout(() => setSaveSuccess(false), 3000);
  };

  const handleExportData = () => {
    const data = {
      profile: profileData,
      preferences,
      notifications,
      privacy
    };
    const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'weconnect-data.json';
    a.click();
  };

  const renderContent = () => {
    switch (activeTab) {
      case 'profile':
        return (
          <div className="space-y-8">
            <div>
              <h2 className="text-2xl font-bold mb-6">Edit Profile</h2>

              <div className="flex items-start gap-6 mb-6">
                <div className="flex flex-col items-center gap-3">
                  <div className="w-32 h-32 rounded-full bg-gradient-to-br from-green-400 to-blue-500 flex items-center justify-center text-4xl font-bold text-white">
                    {profileData.firstName?.[0]}{profileData.lastName?.[0]}
                  </div>
                  <button className="btn-secondary text-sm">
                    <Upload size={16} />
                    Upload
                  </button>
                </div>

                <div className="flex-1 grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-semibold mb-2">First Name</label>
                    <input
                      type="text"
                      value={profileData.firstName}
                      onChange={(e) => setProfileData({ ...profileData, firstName: e.target.value })}
                      className="input w-full"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-semibold mb-2">Last Name</label>
                    <input
                      type="text"
                      value={profileData.lastName}
                      onChange={(e) => setProfileData({ ...profileData, lastName: e.target.value })}
                      className="input w-full"
                    />
                  </div>

                  <div className="sm:col-span-2">
                    <label className="block text-sm font-semibold mb-2">Email</label>
                    <input
                      type="email"
                      value={profileData.email}
                      disabled
                      className="input w-full opacity-60 cursor-not-allowed"
                    />
                    <p className="text-xs mt-1" style={{ color: 'var(--color-text-tertiary)' }}>
                      Email cannot be changed
                    </p>
                  </div>

                  <div>
                    <label className="block text-sm font-semibold mb-2">Phone</label>
                    <input
                      type="tel"
                      value={profileData.phone}
                      onChange={(e) => setProfileData({ ...profileData, phone: e.target.value })}
                      className="input w-full"
                      placeholder="+971 50 123 4567"
                    />
                  </div>
                </div>
              </div>

              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-semibold mb-2">Bio / About</label>
                  <textarea
                    value={profileData.bio}
                    onChange={(e) => setProfileData({ ...profileData, bio: e.target.value })}
                    className="input w-full h-24 resize-none"
                    placeholder="Tell us about yourself..."
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-semibold mb-2">LinkedIn URL</label>
                    <input
                      type="url"
                      value={profileData.linkedin}
                      onChange={(e) => setProfileData({ ...profileData, linkedin: e.target.value })}
                      className="input w-full"
                      placeholder="https://linkedin.com/in/username"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-semibold mb-2">GitHub URL</label>
                    <input
                      type="url"
                      value={profileData.github}
                      onChange={(e) => setProfileData({ ...profileData, github: e.target.value })}
                      className="input w-full"
                      placeholder="https://github.com/username"
                    />
                  </div>
                </div>
              </div>

              <button onClick={handleSave} className="btn-primary mt-6" style={{ backgroundColor: '#1f7135' }}>
                <Save size={18} />
                Save Changes
              </button>

              {saveSuccess && (
                <div className="mt-4 p-4 rounded-lg flex items-center gap-3" style={{ backgroundColor: '#10B98120', border: '1px solid #10B981' }}>
                  <Check size={20} style={{ color: '#10B981' }} />
                  <span style={{ color: '#10B981' }}>Profile updated successfully!</span>
                </div>
              )}
            </div>

            <div className="pt-8 border-t" style={{ borderColor: 'var(--color-glass-border)' }}>
              <h3 className="text-xl font-bold mb-4">My Projects</h3>
              <button className="btn-secondary">
                <Plus size={18} />
                Add Project
              </button>
            </div>
          </div>
        );

      case 'security':
        return (
          <div className="space-y-8">
            <div>
              <h2 className="text-2xl font-bold mb-6">Account Security</h2>

              <div className="glass rounded-xl p-6 mb-6">
                <h3 className="text-lg font-bold mb-4">Password</h3>
                <p className="text-sm mb-4" style={{ color: 'var(--color-text-secondary)' }}>
                  Last changed 3 months ago
                </p>
                <button onClick={() => setShowPasswordModal(true)} className="btn-secondary">
                  Change Password
                </button>
              </div>

              <div className="glass rounded-xl p-6 mb-6">
                <div className="flex items-center justify-between mb-4">
                  <div>
                    <h3 className="text-lg font-bold mb-1">Two-Factor Authentication</h3>
                    <p className="text-sm" style={{ color: 'var(--color-text-secondary)' }}>
                      Add an extra layer of security to your account
                    </p>
                  </div>
                  <div className="px-3 py-1 rounded-full text-sm" style={{ backgroundColor: '#EF444420', color: '#EF4444' }}>
                    Disabled
                  </div>
                </div>
                <button className="btn-primary" style={{ backgroundColor: '#1f7135' }}>
                  Enable 2FA
                </button>
              </div>

              <div className="glass rounded-xl p-6">
                <h3 className="text-lg font-bold mb-4">Active Sessions</h3>
                <div className="space-y-3 mb-4">
                  <div className="p-4 rounded-lg flex items-center justify-between" style={{ backgroundColor: 'var(--color-glass-bg)' }}>
                    <div>
                      <div className="font-semibold">MacBook Pro • Dubai, UAE</div>
                      <div className="text-sm" style={{ color: 'var(--color-text-tertiary)' }}>
                        Last accessed: 2 minutes ago (Current)
                      </div>
                    </div>
                    <span className="text-xs px-2 py-1 rounded-full" style={{ backgroundColor: '#10B98120', color: '#10B981' }}>
                      Active
                    </span>
                  </div>
                </div>
                <button className="btn-secondary text-sm" style={{ color: '#EF4444', borderColor: '#EF4444' }}>
                  Sign out from all devices
                </button>
              </div>
            </div>
          </div>
        );

      case 'preferences':
        return (
          <div className="space-y-8">
            <div>
              <h2 className="text-2xl font-bold mb-6">Preferences</h2>

              <div className="glass rounded-xl p-6 mb-6">
                <h3 className="text-lg font-bold mb-4">Theme</h3>
                <div className="space-y-3">
                  {[
                    { value: 'dark', label: 'Dark Mode', icon: Moon },
                    { value: 'light', label: 'Light Mode', icon: Sun },
                    { value: 'system', label: 'System Default', icon: Monitor }
                  ].map((theme) => {
                    const Icon = theme.icon;
                    return (
                      <label key={theme.value} className="flex items-center gap-3 p-3 rounded-lg hover:bg-white/5 cursor-pointer">
                        <input
                          type="radio"
                          name="theme"
                          value={theme.value}
                          checked={preferences.theme === theme.value}
                          onChange={(e) => setPreferences({ ...preferences, theme: e.target.value })}
                          className="accent-green-500"
                        />
                        <Icon size={20} />
                        <span>{theme.label}</span>
                      </label>
                    );
                  })}
                </div>
              </div>

              <div className="glass rounded-xl p-6 mb-6">
                <h3 className="text-lg font-bold mb-4">Language</h3>
                <select
                  value={preferences.language}
                  onChange={(e) => setPreferences({ ...preferences, language: e.target.value })}
                  className="input w-full max-w-xs"
                >
                  <option value="en">English</option>
                  <option value="ar">العربية (Arabic)</option>
                </select>
              </div>

              <div className="glass rounded-xl p-6 mb-6">
                <h3 className="text-lg font-bold mb-4">Default Portal</h3>
                <p className="text-sm mb-4" style={{ color: 'var(--color-text-secondary)' }}>
                  Which portal to open when you sign in
                </p>
                <select
                  value={preferences.defaultPortal}
                  onChange={(e) => setPreferences({ ...preferences, defaultPortal: e.target.value })}
                  className="input w-full max-w-xs"
                >
                  <option value="welearn">WeLearn</option>
                  <option value="weemploy">WeEmploy</option>
                  <option value="weeducate">WeEducate</option>
                </select>
              </div>

              <div className="glass rounded-xl p-6">
                <h3 className="text-lg font-bold mb-4">Email Digest</h3>
                <div className="space-y-3">
                  {[
                    { value: 'disabled', label: 'Disabled' },
                    { value: 'daily', label: 'Daily' },
                    { value: 'weekly', label: 'Weekly' },
                    { value: 'monthly', label: 'Monthly' }
                  ].map((digest) => (
                    <label key={digest.value} className="flex items-center gap-3 p-3 rounded-lg hover:bg-white/5 cursor-pointer">
                      <input
                        type="radio"
                        name="digest"
                        value={digest.value}
                        checked={preferences.emailDigest === digest.value}
                        onChange={(e) => setPreferences({ ...preferences, emailDigest: e.target.value })}
                        className="accent-green-500"
                      />
                      <span>{digest.label}</span>
                    </label>
                  ))}
                </div>
              </div>

              <button onClick={handleSave} className="btn-primary mt-6" style={{ backgroundColor: '#1f7135' }}>
                <Save size={18} />
                Save Preferences
              </button>
            </div>
          </div>
        );

      case 'notifications':
        return (
          <div className="space-y-8">
            <div>
              <h2 className="text-2xl font-bold mb-6">Notification Settings</h2>

              <div className="space-y-4">
                {Object.entries({
                  courseAnnouncements: 'Course announcements',
                  jobRecommendations: 'Job recommendations',
                  newJobs: 'New jobs matching skills',
                  instructorMessages: 'Messages from instructors',
                  employerMessages: 'Messages from employers',
                  platformUpdates: 'Platform updates',
                  marketing: 'Marketing emails'
                }).map(([key, label]) => (
                  <div key={key} className="glass rounded-xl p-6 flex items-center justify-between">
                    <div>
                      <div className="font-semibold mb-1">{label}</div>
                      <div className="text-sm" style={{ color: 'var(--color-text-tertiary)' }}>
                        Get notified about {label.toLowerCase()}
                      </div>
                    </div>
                    <label className="relative inline-block w-12 h-6 cursor-pointer">
                      <input
                        type="checkbox"
                        checked={notifications[key as keyof typeof notifications]}
                        onChange={(e) => setNotifications({ ...notifications, [key]: e.target.checked })}
                        className="sr-only peer"
                      />
                      <div className="w-12 h-6 rounded-full bg-white/20 peer-checked:bg-green-500 transition-colors"></div>
                      <div className="absolute left-1 top-1 w-4 h-4 bg-white rounded-full transition-transform peer-checked:translate-x-6"></div>
                    </label>
                  </div>
                ))}
              </div>

              <button onClick={handleSave} className="btn-primary mt-6" style={{ backgroundColor: '#1f7135' }}>
                <Save size={18} />
                Save Settings
              </button>
            </div>
          </div>
        );

      case 'privacy':
        return (
          <div className="space-y-8">
            <div>
              <h2 className="text-2xl font-bold mb-6">Privacy Settings</h2>

              <div className="glass rounded-xl p-6 mb-6">
                <h3 className="text-lg font-bold mb-4">Profile Visibility</h3>
                <select
                  value={privacy.profileVisibility}
                  onChange={(e) => setPrivacy({ ...privacy, profileVisibility: e.target.value })}
                  className="input w-full max-w-xs"
                >
                  <option value="public">Public</option>
                  <option value="private">Private</option>
                  <option value="friends">Friends only</option>
                </select>
              </div>

              <div className="space-y-4 mb-6">
                {Object.entries({
                  showCourses: 'Show enrolled courses',
                  showApplications: 'Show job applications',
                  showCertificates: 'Show certificates',
                  allowEducators: 'Allow educators to contact me',
                  allowEmployers: 'Allow employers to contact me'
                }).map(([key, label]) => (
                  <div key={key} className="glass rounded-xl p-6 flex items-center justify-between">
                    <span className="font-semibold">{label}</span>
                    <label className="relative inline-block w-12 h-6 cursor-pointer">
                      <input
                        type="checkbox"
                        checked={privacy[key as keyof typeof privacy] as boolean}
                        onChange={(e) => setPrivacy({ ...privacy, [key]: e.target.checked })}
                        className="sr-only peer"
                      />
                      <div className="w-12 h-6 rounded-full bg-white/20 peer-checked:bg-green-500 transition-colors"></div>
                      <div className="absolute left-1 top-1 w-4 h-4 bg-white rounded-full transition-transform peer-checked:translate-x-6"></div>
                    </label>
                  </div>
                ))}
              </div>

              <div className="glass rounded-xl p-6">
                <h3 className="text-lg font-bold mb-4">Data & Export</h3>
                <div className="space-y-3">
                  <button onClick={handleExportData} className="btn-secondary w-full sm:w-auto">
                    <Download size={18} />
                    Download my data
                  </button>
                  <button
                    onClick={() => setShowDeleteModal(true)}
                    className="btn-secondary w-full sm:w-auto"
                    style={{ color: '#EF4444', borderColor: '#EF4444' }}
                  >
                    <Trash2 size={18} />
                    Delete account
                  </button>
                </div>
              </div>
            </div>
          </div>
        );

      case 'billing':
        return (
          <div className="space-y-8">
            <div>
              <h2 className="text-2xl font-bold mb-6">Billing</h2>

              <div className="glass rounded-xl p-6 mb-6">
                <h3 className="text-lg font-bold mb-4">Current Plan</h3>
                <div className="flex items-center justify-between mb-4">
                  <div>
                    <div className="text-2xl font-bold">Free Plan</div>
                    <div className="text-sm" style={{ color: 'var(--color-text-tertiary)' }}>
                      No billing information on file
                    </div>
                  </div>
                </div>
                <button className="btn-primary" style={{ backgroundColor: '#1f7135' }}>
                  Upgrade Plan
                </button>
              </div>

              <div className="glass rounded-xl p-6">
                <h3 className="text-lg font-bold mb-4">Payment Methods</h3>
                <p className="text-sm mb-4" style={{ color: 'var(--color-text-secondary)' }}>
                  No payment methods added yet
                </p>
                <button className="btn-secondary">
                  <Plus size={18} />
                  Add Payment Method
                </button>
              </div>
            </div>
          </div>
        );

      case 'help':
        return (
          <div className="space-y-8">
            <div>
              <h2 className="text-2xl font-bold mb-6">Help & Support</h2>

              <div className="glass rounded-xl p-6 mb-6">
                <h3 className="text-lg font-bold mb-4">Contact Support</h3>
                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-semibold mb-2">Subject</label>
                    <input type="text" className="input w-full" placeholder="How can we help?" />
                  </div>

                  <div>
                    <label className="block text-sm font-semibold mb-2">Category</label>
                    <select className="input w-full">
                      <option>Technical Issue</option>
                      <option>Account</option>
                      <option>Billing</option>
                      <option>Feature Request</option>
                      <option>Other</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-sm font-semibold mb-2">Message</label>
                    <textarea className="input w-full h-32 resize-none" placeholder="Describe your issue..."></textarea>
                  </div>

                  <button className="btn-primary" style={{ backgroundColor: '#1f7135' }}>
                    Submit Ticket
                  </button>
                </div>
              </div>

              <div className="glass rounded-xl p-6">
                <h3 className="text-lg font-bold mb-4">Other Ways to Reach Us</h3>
                <div className="space-y-3">
                  <div className="flex items-center gap-3">
                    <span className="text-sm font-semibold">Email:</span>
                    <a href="mailto:support@weconnect.com" className="text-sm hover:underline" style={{ color: '#1f7135' }}>
                      support@weconnect.com
                    </a>
                  </div>
                  <button className="btn-secondary">
                    Start Live Chat
                  </button>
                </div>
              </div>
            </div>
          </div>
        );

      default:
        return null;
    }
  };

  return (
    <div className="min-h-screen pt-24 pb-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <h1 className="text-3xl font-bold mb-8">Settings</h1>

        <div className="flex flex-col lg:flex-row gap-6">
          <div className="lg:w-64 shrink-0">
            <div className="glass rounded-xl p-4 sticky top-24">
              <nav className="space-y-1">
                {tabs.map((tab) => {
                  const Icon = tab.icon;
                  return (
                    <button
                      key={tab.id}
                      onClick={() => setActiveTab(tab.id)}
                      className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg transition-colors text-left ${
                        activeTab === tab.id
                          ? 'bg-white/10'
                          : 'hover:bg-white/5'
                      }`}
                    >
                      <Icon size={20} style={{ color: activeTab === tab.id ? '#1f7135' : 'var(--color-text-secondary)' }} />
                      <span className={activeTab === tab.id ? 'font-semibold' : ''}>{tab.label}</span>
                    </button>
                  );
                })}
              </nav>
            </div>
          </div>

          <div className="flex-1 min-w-0">
            <div className="glass rounded-xl p-6 lg:p-8">
              {renderContent()}
            </div>
          </div>
        </div>
      </div>

      {showPasswordModal && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4 z-50">
          <div className="glass rounded-xl p-6 max-w-md w-full">
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-xl font-bold">Change Password</h3>
              <button onClick={() => setShowPasswordModal(false)} className="p-2 hover:bg-white/10 rounded-lg">
                <X size={20} />
              </button>
            </div>

            <div className="space-y-4">
              <div>
                <label className="block text-sm font-semibold mb-2">Current Password</label>
                <input type="password" className="input w-full" />
              </div>

              <div>
                <label className="block text-sm font-semibold mb-2">New Password</label>
                <input type="password" className="input w-full" />
              </div>

              <div>
                <label className="block text-sm font-semibold mb-2">Confirm New Password</label>
                <input type="password" className="input w-full" />
              </div>

              <div className="flex gap-3 pt-4">
                <button onClick={() => setShowPasswordModal(false)} className="btn-secondary flex-1">
                  Cancel
                </button>
                <button className="btn-primary flex-1" style={{ backgroundColor: '#1f7135' }}>
                  Update Password
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {showDeleteModal && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4 z-50">
          <div className="glass rounded-xl p-6 max-w-md w-full">
            <div className="flex items-center gap-3 mb-6">
              <AlertCircle size={24} style={{ color: '#EF4444' }} />
              <h3 className="text-xl font-bold">Delete Account</h3>
            </div>

            <p className="mb-6" style={{ color: 'var(--color-text-secondary)' }}>
              Are you sure you want to delete your account? This action cannot be undone. All your data, courses, and applications will be permanently deleted.
            </p>

            <div>
              <label className="block text-sm font-semibold mb-2">Type your password to confirm</label>
              <input type="password" className="input w-full mb-4" />
            </div>

            <div className="flex gap-3">
              <button onClick={() => setShowDeleteModal(false)} className="btn-secondary flex-1">
                Cancel
              </button>
              <button className="btn-primary flex-1" style={{ backgroundColor: '#EF4444' }}>
                Delete Account
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Settings;

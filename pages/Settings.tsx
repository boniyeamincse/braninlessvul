import React, { useState } from 'react';
import {
  User,
  Bell,
  Palette,
  Shield,
  Key,
  Check,
  Moon,
  Sun
} from 'lucide-react';
import { useTheme } from '../ThemeContext';

const Settings: React.FC = () => {
  const { theme, setTheme, isAuto, setAuto } = useTheme();

  // State for profile settings
  const [profile, setProfile] = useState({
    name: 'Admin User',
    email: 'admin@brainlessvul.security',
    avatar: ''
  });

  // State for notification preferences
  const [notifications, setNotifications] = useState({
    email: true,
    push: false,
    sms: false
  });

  // State for security settings (change password)
  const [passwords, setPasswords] = useState({
    current: '',
    new: '',
    confirm: ''
  });

  // State for API settings
  const [apiKey, setApiKey] = useState('');

  // Handler for profile changes
  const handleProfileChange = (field: keyof typeof profile, value: string) => {
    setProfile(prev => ({ ...prev, [field]: value }));
  };

  // Handler for notification changes
  const handleNotificationChange = (field: keyof typeof notifications, value: boolean) => {
    setNotifications(prev => ({ ...prev, [field]: value }));
  };

  // Handler for password changes
  const handlePasswordChange = (field: keyof typeof passwords, value: string) => {
    setPasswords(prev => ({ ...prev, [field]: value }));
  };

  // Mock save function - in production, this would call an API
  const handleSave = () => {
    // Basic validation for password change
    if (passwords.new && passwords.new !== passwords.confirm) {
      alert('New passwords do not match!');
      return;
    }
    // Here you would typically send the data to the server
    console.log('Saving settings:', { profile, notifications, passwords, apiKey });
    alert('Settings saved successfully!');
  };

  // Reset all forms to default values
  const handleDiscard = () => {
    setProfile({ name: 'Admin User', email: 'admin@brainlessvul.security', avatar: '' });
    setNotifications({ email: true, push: false, sms: false });
    setPasswords({ current: '', new: '', confirm: '' });
    setApiKey('');
  };

  return (
    <div className="max-w-4xl mx-auto space-y-8 p-6">
      <div>
        <h1 className="text-3xl font-bold text-slate-900 dark:text-white">Settings</h1>
        <p className="text-slate-500 dark:text-slate-400">Manage your account and preferences</p>
      </div>

      <div className="space-y-6">
        {/* Profile Settings Section */}
        <section className="bg-white dark:bg-[#111112] p-6 rounded-2xl border border-slate-200 dark:border-[#1a1a1b]">
          <h3 className="font-bold text-slate-900 dark:text-white flex items-center gap-2 mb-4">
            <User size={18} className="text-emerald-500" />
            Profile Settings
          </h3>
          <div className="space-y-4">
            <div className="flex items-center gap-4">
              <div className="w-16 h-16 bg-slate-200 dark:bg-slate-700 rounded-full flex items-center justify-center">
                {profile.avatar ? (
                  <img
                    src={profile.avatar}
                    alt="Avatar"
                    className="w-full h-full rounded-full object-cover"
                  />
                ) : (
                  <User size={24} className="text-slate-500" />
                )}
              </div>
              <div className="flex-1">
                <label className="text-xs text-slate-500 uppercase font-mono mb-2 block">Avatar URL</label>
                <input
                  type="text"
                  value={profile.avatar}
                  onChange={(e) => handleProfileChange('avatar', e.target.value)}
                  placeholder="https://example.com/avatar.jpg"
                  className="w-full bg-slate-50 dark:bg-[#0a0a0b] border border-slate-200 dark:border-[#1a1a1b] rounded-lg px-4 py-2 text-sm text-slate-900 dark:text-white focus:outline-none focus:border-emerald-500/50"
                />
              </div>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="text-xs text-slate-500 uppercase font-mono mb-2 block">Name</label>
                <input
                  type="text"
                  value={profile.name}
                  onChange={(e) => handleProfileChange('name', e.target.value)}
                  className="w-full bg-slate-50 dark:bg-[#0a0a0b] border border-slate-200 dark:border-[#1a1a1b] rounded-lg px-4 py-2 text-sm text-slate-900 dark:text-white focus:outline-none focus:border-emerald-500/50"
                />
              </div>
              <div>
                <label className="text-xs text-slate-500 uppercase font-mono mb-2 block">Email</label>
                <input
                  type="email"
                  value={profile.email}
                  onChange={(e) => handleProfileChange('email', e.target.value)}
                  className="w-full bg-slate-50 dark:bg-[#0a0a0b] border border-slate-200 dark:border-[#1a1a1b] rounded-lg px-4 py-2 text-sm text-slate-900 dark:text-white focus:outline-none focus:border-emerald-500/50"
                />
              </div>
            </div>
          </div>
        </section>

        {/* Notification Preferences Section */}
        <section className="bg-white dark:bg-[#111112] p-6 rounded-2xl border border-slate-200 dark:border-[#1a1a1b]">
          <h3 className="font-bold text-slate-900 dark:text-white flex items-center gap-2 mb-4">
            <Bell size={18} className="text-emerald-500" />
            Notification Preferences
          </h3>
          <div className="space-y-4">
            <div className="flex items-center justify-between p-4 bg-slate-50 dark:bg-[#0a0a0b] border border-slate-200 dark:border-[#1a1a1b] rounded-xl">
              <div>
                <p className="text-sm font-bold text-slate-900 dark:text-white">Email Notifications</p>
                <p className="text-xs text-slate-500">Receive updates via email</p>
              </div>
              <div
                className={`w-10 h-5 rounded-full p-1 relative cursor-pointer transition-colors ${notifications.email ? 'bg-emerald-500' : 'bg-slate-200 dark:bg-slate-800'}`}
                onClick={() => handleNotificationChange('email', !notifications.email)}
              >
                <div className={`w-3 h-3 bg-white rounded-full absolute transition-all ${notifications.email ? 'left-6' : 'left-1'}`}></div>
              </div>
            </div>
            <div className="flex items-center justify-between p-4 bg-slate-50 dark:bg-[#0a0a0b] border border-slate-200 dark:border-[#1a1a1b] rounded-xl">
              <div>
                <p className="text-sm font-bold text-slate-900 dark:text-white">Push Notifications</p>
                <p className="text-xs text-slate-500">Receive push notifications in browser</p>
              </div>
              <div
                className={`w-10 h-5 rounded-full p-1 relative cursor-pointer transition-colors ${notifications.push ? 'bg-emerald-500' : 'bg-slate-200 dark:bg-slate-800'}`}
                onClick={() => handleNotificationChange('push', !notifications.push)}
              >
                <div className={`w-3 h-3 bg-white rounded-full absolute transition-all ${notifications.push ? 'left-6' : 'left-1'}`}></div>
              </div>
            </div>
            <div className="flex items-center justify-between p-4 bg-slate-50 dark:bg-[#0a0a0b] border border-slate-200 dark:border-[#1a1a1b] rounded-xl">
              <div>
                <p className="text-sm font-bold text-slate-900 dark:text-white">SMS Notifications</p>
                <p className="text-xs text-slate-500">Receive alerts via SMS</p>
              </div>
              <div
                className={`w-10 h-5 rounded-full p-1 relative cursor-pointer transition-colors ${notifications.sms ? 'bg-emerald-500' : 'bg-slate-200 dark:bg-slate-800'}`}
                onClick={() => handleNotificationChange('sms', !notifications.sms)}
              >
                <div className={`w-3 h-3 bg-white rounded-full absolute transition-all ${notifications.sms ? 'left-6' : 'left-1'}`}></div>
              </div>
            </div>
          </div>
        </section>

        {/* Theme Settings Section */}
        <section className="bg-white dark:bg-[#111112] p-6 rounded-2xl border border-slate-200 dark:border-[#1a1a1b] space-y-6">
          <h3 className="font-bold text-slate-900 dark:text-white flex items-center gap-2">
            <Palette size={18} className="text-emerald-500" />
            Appearance
          </h3>
          <div className="space-y-4">
            <p className="text-sm text-slate-500 dark:text-slate-400 mb-2">Customize how the platform looks for you.</p>
            <div className="grid grid-cols-2 gap-4">
              <button
                onClick={() => setTheme('light')}
                className={`flex flex-col items-center gap-3 p-4 rounded-xl border transition-all ${!isAuto && theme === 'light' ? 'bg-emerald-500/10 border-emerald-500 text-emerald-600' : 'bg-slate-50 dark:bg-[#0a0a0b] border-slate-200 dark:border-[#1a1a1b] text-slate-500'}`}
              >
                <Sun size={24} />
                <span className="text-sm font-semibold">Light Mode</span>
              </button>
              <button
                onClick={() => setTheme('dark')}
                className={`flex flex-col items-center gap-3 p-4 rounded-xl border transition-all ${!isAuto && theme === 'dark' ? 'bg-emerald-500/10 border-emerald-500 text-emerald-400' : 'bg-slate-50 dark:bg-[#0a0a0b] border-slate-200 dark:border-[#1a1a1b] text-slate-500'}`}
              >
                <Moon size={24} />
                <span className="text-sm font-semibold">Dark Mode</span>
              </button>
            </div>
            <div
              className="flex items-center justify-between p-4 bg-slate-50 dark:bg-[#0a0a0b] border border-slate-200 dark:border-[#1a1a1b] rounded-xl cursor-pointer hover:border-slate-300 dark:hover:border-slate-700 transition-colors"
              onClick={() => setAuto(!isAuto)}
            >
              <div>
                <p className="text-sm font-bold text-slate-900 dark:text-white">Auto-Switch</p>
                <p className="text-xs text-slate-500">Sync with system preferences</p>
              </div>
              <div className={`w-10 h-5 rounded-full p-1 relative transition-colors ${isAuto ? 'bg-emerald-500' : 'bg-slate-200 dark:bg-slate-800'}`}>
                <div className={`w-3 h-3 bg-white rounded-full absolute transition-all ${isAuto ? 'left-6' : 'left-1'}`}></div>
              </div>
            </div>
          </div>
        </section>

        {/* Security Settings Section */}
        <section className="bg-white dark:bg-[#111112] p-6 rounded-2xl border border-slate-200 dark:border-[#1a1a1b]">
          <h3 className="font-bold text-slate-900 dark:text-white flex items-center gap-2 mb-4">
            <Shield size={18} className="text-emerald-500" />
            Security Settings
          </h3>
          <div className="space-y-4">
            <div>
              <label className="text-xs text-slate-500 uppercase font-mono mb-2 block">Current Password</label>
              <input
                type="password"
                value={passwords.current}
                onChange={(e) => handlePasswordChange('current', e.target.value)}
                className="w-full bg-slate-50 dark:bg-[#0a0a0b] border border-slate-200 dark:border-[#1a1a1b] rounded-lg px-4 py-2 text-sm text-slate-900 dark:text-white focus:outline-none focus:border-emerald-500/50"
              />
            </div>
            <div>
              <label className="text-xs text-slate-500 uppercase font-mono mb-2 block">New Password</label>
              <input
                type="password"
                value={passwords.new}
                onChange={(e) => handlePasswordChange('new', e.target.value)}
                className="w-full bg-slate-50 dark:bg-[#0a0a0b] border border-slate-200 dark:border-[#1a1a1b] rounded-lg px-4 py-2 text-sm text-slate-900 dark:text-white focus:outline-none focus:border-emerald-500/50"
              />
            </div>
            <div>
              <label className="text-xs text-slate-500 uppercase font-mono mb-2 block">Confirm New Password</label>
              <input
                type="password"
                value={passwords.confirm}
                onChange={(e) => handlePasswordChange('confirm', e.target.value)}
                className="w-full bg-slate-50 dark:bg-[#0a0a0b] border border-slate-200 dark:border-[#1a1a1b] rounded-lg px-4 py-2 text-sm text-slate-900 dark:text-white focus:outline-none focus:border-emerald-500/50"
              />
            </div>
          </div>
        </section>

        {/* API Settings Section */}
        <section className="bg-white dark:bg-[#111112] p-6 rounded-2xl border border-slate-200 dark:border-[#1a1a1b]">
          <h3 className="font-bold text-slate-900 dark:text-white flex items-center gap-2 mb-4">
            <Key size={18} className="text-emerald-500" />
            API Settings
          </h3>
          <div className="space-y-4">
            <div>
              <label className="text-xs text-slate-500 uppercase font-mono mb-2 block">API Key</label>
              <input
                type="text"
                value={apiKey}
                onChange={(e) => setApiKey(e.target.value)}
                placeholder="Enter your API key"
                className="w-full bg-slate-50 dark:bg-[#0a0a0b] border border-slate-200 dark:border-[#1a1a1b] rounded-lg px-4 py-2 text-sm text-slate-900 dark:text-white focus:outline-none focus:border-emerald-500/50"
              />
            </div>
            <p className="text-xs text-slate-500">Keep your API key secure. It grants access to your account data.</p>
          </div>
        </section>

        {/* Action Buttons */}
        <div className="flex justify-end gap-3">
          <button
            onClick={handleDiscard}
            className="px-6 py-2 bg-slate-200 dark:bg-slate-800 text-slate-900 dark:text-white rounded-lg hover:bg-slate-300 dark:hover:bg-slate-700 transition-colors"
          >
            Discard Changes
          </button>
          <button
            onClick={handleSave}
            className="flex items-center gap-2 px-6 py-2 bg-emerald-500 text-white dark:text-black font-bold rounded-lg hover:bg-emerald-400 transition-all"
          >
            <Check size={18} />
            Save Changes
          </button>
        </div>
      </div>
    </div>
  );
};

export default Settings;

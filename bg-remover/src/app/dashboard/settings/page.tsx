'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';

export default function SettingsPage() {
  const [name, setName] = useState('John Doe');
  const [email, setEmail] = useState('john@example.com');
  const [notifications, setNotifications] = useState({
    email: true,
    marketing: false,
    updates: true,
    security: true,
  });

  return (
    <div className="space-y-8 max-w-3xl">
      <div>
        <h1 className="text-2xl font-bold">Settings</h1>
        <p className="text-dark-500 dark:text-dark-400 text-sm mt-1">
          Manage your account settings and preferences
        </p>
      </div>

      {/* Profile Section */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="p-6 rounded-2xl glass-card space-y-6"
      >
        <h2 className="text-lg font-semibold">Profile Information</h2>
        
        <div className="flex items-center gap-4">
          <div className="w-16 h-16 rounded-full bg-gradient-to-br from-primary-500 to-accent-500 flex items-center justify-center text-white text-xl font-bold">
            JD
          </div>
          <div>
            <button className="px-4 py-2 rounded-xl text-sm font-medium bg-dark-100 dark:bg-dark-800 hover:bg-dark-200 dark:hover:bg-dark-700 transition-colors">
              Change Avatar
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium mb-1.5 text-dark-700 dark:text-dark-300">
              Full Name
            </label>
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="w-full px-4 py-3 rounded-xl bg-dark-50 dark:bg-dark-800 border border-dark-200 dark:border-dark-700 focus:ring-2 focus:ring-primary-500 focus:border-transparent outline-none transition-all text-sm"
            />
          </div>
          <div>
            <label className="block text-sm font-medium mb-1.5 text-dark-700 dark:text-dark-300">
              Email
            </label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full px-4 py-3 rounded-xl bg-dark-50 dark:bg-dark-800 border border-dark-200 dark:border-dark-700 focus:ring-2 focus:ring-primary-500 focus:border-transparent outline-none transition-all text-sm"
            />
          </div>
        </div>

        <button className="btn-primary text-sm">Save Changes</button>
      </motion.div>

      {/* Notifications */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
        className="p-6 rounded-2xl glass-card space-y-4"
      >
        <h2 className="text-lg font-semibold">Notifications</h2>
        
        {Object.entries(notifications).map(([key, value]) => (
          <div key={key} className="flex items-center justify-between py-3 border-b border-dark-100 dark:border-dark-800 last:border-0">
            <div>
              <p className="text-sm font-medium capitalize">{key} Notifications</p>
              <p className="text-xs text-dark-500 dark:text-dark-400">
                {key === 'email' && 'Receive notifications about your processed images'}
                {key === 'marketing' && 'Receive promotional emails and offers'}
                {key === 'updates' && 'Get notified about product updates and new features'}
                {key === 'security' && 'Receive security alerts and login notifications'}
              </p>
            </div>
            <button
              onClick={() => setNotifications(prev => ({ ...prev, [key]: !prev[key as keyof typeof prev] }))}
              className={`relative w-11 h-6 rounded-full transition-colors ${
                value ? 'bg-primary-500' : 'bg-dark-300 dark:bg-dark-600'
              }`}
            >
              <div className={`absolute top-0.5 left-0.5 w-5 h-5 rounded-full bg-white shadow transition-transform ${
                value ? 'translate-x-5' : 'translate-x-0'
              }`} />
            </button>
          </div>
        ))}
      </motion.div>

      {/* Security */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
        className="p-6 rounded-2xl glass-card space-y-4"
      >
        <h2 className="text-lg font-semibold">Security</h2>
        
        <div className="flex items-center justify-between py-3">
          <div>
            <p className="text-sm font-medium">Password</p>
            <p className="text-xs text-dark-500 dark:text-dark-400">Last changed 30 days ago</p>
          </div>
          <button className="btn-secondary text-sm py-2">Change Password</button>
        </div>

        <div className="flex items-center justify-between py-3">
          <div>
            <p className="text-sm font-medium">Two-Factor Authentication</p>
            <p className="text-xs text-dark-500 dark:text-dark-400">Add an extra layer of security</p>
          </div>
          <button className="btn-secondary text-sm py-2">Enable 2FA</button>
        </div>

        <div className="flex items-center justify-between py-3">
          <div>
            <p className="text-sm font-medium">Active Sessions</p>
            <p className="text-xs text-dark-500 dark:text-dark-400">2 devices currently logged in</p>
          </div>
          <button className="text-sm text-red-600 dark:text-red-400 hover:underline">Sign out all</button>
        </div>
      </motion.div>

      {/* Danger Zone */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3 }}
        className="p-6 rounded-2xl border-2 border-red-200 dark:border-red-500/20 space-y-4"
      >
        <h2 className="text-lg font-semibold text-red-600 dark:text-red-400">Danger Zone</h2>
        <div className="flex items-center justify-between">
          <div>
            <p className="text-sm font-medium">Delete Account</p>
            <p className="text-xs text-dark-500 dark:text-dark-400">
              Permanently delete your account and all data
            </p>
          </div>
          <button className="px-4 py-2 rounded-xl text-sm font-medium bg-red-500 text-white hover:bg-red-600 transition-colors">
            Delete Account
          </button>
        </div>
      </motion.div>
    </div>
  );
}

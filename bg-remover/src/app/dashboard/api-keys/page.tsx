'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';

const existingKeys = [
  { id: 1, name: 'Production API', key: 'bgr_prod_****************************a1b2', lastUsed: '2 hours ago', requests: 1247, active: true },
  { id: 2, name: 'Development', key: 'bgr_dev_*****************************c3d4', lastUsed: '3 days ago', requests: 89, active: true },
  { id: 3, name: 'Testing (old)', key: 'bgr_test_****************************e5f6', lastUsed: '2 weeks ago', requests: 12, active: false },
];

export default function ApiKeysPage() {
  const [showCreateModal, setShowCreateModal] = useState(false);
  const [newKeyName, setNewKeyName] = useState('');

  return (
    <div className="space-y-8">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold">API Keys</h1>
          <p className="text-dark-500 dark:text-dark-400 text-sm mt-1">
            Manage API keys for programmatic access
          </p>
        </div>
        <button
          onClick={() => setShowCreateModal(true)}
          className="btn-primary text-sm"
        >
          <svg className="w-4 h-4 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
          </svg>
          Create New Key
        </button>
      </div>

      {/* Usage Overview */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="p-5 rounded-2xl glass-card"
        >
          <p className="text-sm text-dark-500 dark:text-dark-400">Total Requests</p>
          <p className="text-2xl font-bold mt-1">1,348</p>
          <p className="text-xs text-green-500 mt-1">+12% from last month</p>
        </motion.div>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="p-5 rounded-2xl glass-card"
        >
          <p className="text-sm text-dark-500 dark:text-dark-400">Rate Limit</p>
          <p className="text-2xl font-bold mt-1">100/min</p>
          <p className="text-xs text-dark-400 mt-1">Enterprise plan</p>
        </motion.div>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="p-5 rounded-2xl glass-card"
        >
          <p className="text-sm text-dark-500 dark:text-dark-400">Active Keys</p>
          <p className="text-2xl font-bold mt-1">2</p>
          <p className="text-xs text-dark-400 mt-1">of 5 allowed</p>
        </motion.div>
      </div>

      {/* API Keys List */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3 }}
        className="p-6 rounded-2xl glass-card"
      >
        <h2 className="text-lg font-semibold mb-4">Your API Keys</h2>
        <div className="space-y-4">
          {existingKeys.map((apiKey) => (
            <div
              key={apiKey.id}
              className="flex flex-col sm:flex-row sm:items-center gap-4 p-4 rounded-xl border border-dark-200 dark:border-dark-700"
            >
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2">
                  <p className="font-medium text-sm">{apiKey.name}</p>
                  <span className={`px-2 py-0.5 rounded-full text-[10px] font-bold ${
                    apiKey.active
                      ? 'bg-green-50 dark:bg-green-500/10 text-green-600 dark:text-green-400'
                      : 'bg-dark-100 dark:bg-dark-800 text-dark-500'
                  }`}>
                    {apiKey.active ? 'ACTIVE' : 'DISABLED'}
                  </span>
                </div>
                <p className="text-xs font-mono text-dark-500 dark:text-dark-400 mt-1 truncate">
                  {apiKey.key}
                </p>
                <div className="flex items-center gap-4 mt-2 text-xs text-dark-400">
                  <span>Last used: {apiKey.lastUsed}</span>
                  <span>{apiKey.requests.toLocaleString()} requests</span>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <button className="px-3 py-1.5 rounded-lg text-xs font-medium bg-dark-100 dark:bg-dark-800 hover:bg-dark-200 dark:hover:bg-dark-700 transition-colors">
                  Copy
                </button>
                <button className="px-3 py-1.5 rounded-lg text-xs font-medium bg-dark-100 dark:bg-dark-800 hover:bg-dark-200 dark:hover:bg-dark-700 transition-colors">
                  Regenerate
                </button>
                <button className="px-3 py-1.5 rounded-lg text-xs font-medium text-red-600 hover:bg-red-50 dark:hover:bg-red-500/10 transition-colors">
                  Revoke
                </button>
              </div>
            </div>
          ))}
        </div>
      </motion.div>

      {/* Quick Start */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4 }}
        className="p-6 rounded-2xl glass-card"
      >
        <h2 className="text-lg font-semibold mb-4">Quick Start</h2>
        <div className="bg-dark-900 dark:bg-dark-950 rounded-xl p-4 overflow-x-auto">
          <pre className="text-sm text-green-400 font-mono">
{`curl -X POST https://api.bgremover.ai/v1/remove \\
  -H "Authorization: Bearer YOUR_API_KEY" \\
  -H "Content-Type: multipart/form-data" \\
  -F "image=@photo.jpg" \\
  -F "size=auto" \\
  -F "format=png" \\
  -o result.png`}
          </pre>
        </div>
        <a href="/api-docs" className="inline-flex items-center gap-1 mt-4 text-sm text-primary-600 dark:text-primary-400 hover:underline">
          View full API documentation
          <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
          </svg>
        </a>
      </motion.div>

      {/* Create Modal */}
      {showCreateModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="w-full max-w-md p-6 rounded-2xl bg-white dark:bg-dark-800 shadow-xl"
          >
            <h3 className="text-lg font-semibold mb-4">Create New API Key</h3>
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium mb-1.5">Key Name</label>
                <input
                  type="text"
                  value={newKeyName}
                  onChange={(e) => setNewKeyName(e.target.value)}
                  placeholder="e.g., Production, Development"
                  className="w-full px-4 py-3 rounded-xl bg-dark-50 dark:bg-dark-900 border border-dark-200 dark:border-dark-700 focus:ring-2 focus:ring-primary-500 focus:border-transparent outline-none transition-all text-sm"
                />
              </div>
              <div className="flex gap-3">
                <button
                  onClick={() => setShowCreateModal(false)}
                  className="btn-secondary flex-1 text-sm"
                >
                  Cancel
                </button>
                <button className="btn-primary flex-1 text-sm">
                  Create Key
                </button>
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </div>
  );
}

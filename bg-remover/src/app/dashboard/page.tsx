'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';

const stats = [
  { label: 'Images Processed', value: '1,247', change: '+12%', icon: '🖼️', color: 'from-blue-500 to-cyan-500' },
  { label: 'Credits Remaining', value: '423', change: '84.6%', icon: '💎', color: 'from-purple-500 to-pink-500' },
  { label: 'Downloads', value: '892', change: '+8%', icon: '📥', color: 'from-green-500 to-emerald-500' },
  { label: 'Saved This Month', value: '$340', change: '+23%', icon: '💰', color: 'from-orange-500 to-yellow-500' },
];

const recentImages = [
  { id: 1, name: 'product-photo-1.jpg', date: '2 hours ago', size: '2.4 MB', status: 'completed' },
  { id: 2, name: 'team-headshot.png', date: '5 hours ago', size: '1.8 MB', status: 'completed' },
  { id: 3, name: 'landscape-banner.jpg', date: '1 day ago', size: '4.2 MB', status: 'completed' },
  { id: 4, name: 'social-media-post.png', date: '2 days ago', size: '890 KB', status: 'completed' },
  { id: 5, name: 'batch-product-12.jpg', date: '3 days ago', size: '3.1 MB', status: 'completed' },
];

export default function DashboardPage() {
  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold">Dashboard</h1>
          <p className="text-dark-500 dark:text-dark-400 text-sm mt-1">
            Welcome back, John! Here&apos;s your overview.
          </p>
        </div>
        <Link href="/tool" className="btn-primary text-sm">
          <svg className="w-4 h-4 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
          </svg>
          Remove Background
        </Link>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {stats.map((stat, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
            className="p-5 rounded-2xl glass-card card-hover"
          >
            <div className="flex items-start justify-between mb-3">
              <span className="text-2xl">{stat.icon}</span>
              <span className="px-2 py-0.5 rounded-full bg-green-50 dark:bg-green-500/10 text-green-600 dark:text-green-400 text-xs font-medium">
                {stat.change}
              </span>
            </div>
            <p className="text-2xl font-bold">{stat.value}</p>
            <p className="text-sm text-dark-500 dark:text-dark-400 mt-1">{stat.label}</p>
          </motion.div>
        ))}
      </div>

      {/* Usage Chart Placeholder */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4 }}
        className="p-6 rounded-2xl glass-card"
      >
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-lg font-semibold">Usage This Month</h2>
          <div className="flex items-center gap-2">
            <button className="px-3 py-1.5 rounded-lg text-xs font-medium bg-primary-50 dark:bg-primary-500/10 text-primary-600 dark:text-primary-400">
              Week
            </button>
            <button className="px-3 py-1.5 rounded-lg text-xs font-medium text-dark-500 hover:bg-dark-100 dark:hover:bg-dark-800">
              Month
            </button>
            <button className="px-3 py-1.5 rounded-lg text-xs font-medium text-dark-500 hover:bg-dark-100 dark:hover:bg-dark-800">
              Year
            </button>
          </div>
        </div>
        {/* Chart Placeholder */}
        <div className="h-48 flex items-end justify-between gap-2 px-4">
          {[40, 65, 55, 80, 72, 90, 60, 85, 70, 95, 75, 88, 65, 92].map((height, i) => (
            <motion.div
              key={i}
              initial={{ height: 0 }}
              animate={{ height: `${height}%` }}
              transition={{ delay: 0.5 + i * 0.05, duration: 0.5 }}
              className="flex-1 rounded-t-lg bg-gradient-to-t from-primary-500 to-primary-400 opacity-80 hover:opacity-100 transition-opacity cursor-pointer"
              title={`${height} images`}
            />
          ))}
        </div>
        <div className="flex justify-between mt-3 px-4 text-xs text-dark-400">
          <span>Mon</span>
          <span>Tue</span>
          <span>Wed</span>
          <span>Thu</span>
          <span>Fri</span>
          <span>Sat</span>
          <span>Sun</span>
        </div>
      </motion.div>

      {/* Recent Activity */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.5 }}
        className="p-6 rounded-2xl glass-card"
      >
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-lg font-semibold">Recent Activity</h2>
          <Link href="/dashboard/history" className="text-sm text-primary-600 dark:text-primary-400 hover:underline">
            View All
          </Link>
        </div>

        <div className="space-y-3">
          {recentImages.map((image) => (
            <div
              key={image.id}
              className="flex items-center gap-4 p-3 rounded-xl hover:bg-dark-50 dark:hover:bg-dark-800/50 transition-colors"
            >
              <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-primary-100 to-accent-100 dark:from-primary-500/20 dark:to-accent-500/20 flex items-center justify-center flex-shrink-0">
                <svg className="w-6 h-6 text-primary-600 dark:text-primary-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
                </svg>
              </div>
              <div className="flex-1 min-w-0">
                <p className="font-medium text-sm truncate">{image.name}</p>
                <p className="text-xs text-dark-500 dark:text-dark-400">{image.date} &bull; {image.size}</p>
              </div>
              <div className="flex items-center gap-2">
                <span className="px-2 py-1 rounded-lg bg-green-50 dark:bg-green-500/10 text-green-600 dark:text-green-400 text-xs font-medium">
                  {image.status}
                </span>
                <button className="p-2 rounded-lg hover:bg-dark-100 dark:hover:bg-dark-700 transition-colors">
                  <svg className="w-4 h-4 text-dark-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
                  </svg>
                </button>
              </div>
            </div>
          ))}
        </div>
      </motion.div>

      {/* Subscription Info */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.6 }}
        className="p-6 rounded-2xl bg-gradient-to-r from-primary-500/10 to-accent-500/10 border border-primary-200 dark:border-primary-500/20"
      >
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div>
            <div className="flex items-center gap-2 mb-1">
              <h3 className="font-semibold">Pro Plan</h3>
              <span className="px-2 py-0.5 rounded-full bg-primary-500 text-white text-[10px] font-bold">ACTIVE</span>
            </div>
            <p className="text-sm text-dark-500 dark:text-dark-400">
              Next billing date: January 15, 2025 &bull; $9.99/month
            </p>
          </div>
          <div className="flex gap-3">
            <button className="btn-secondary text-sm py-2">Manage Subscription</button>
            <Link href="/pricing" className="btn-primary text-sm py-2">Upgrade</Link>
          </div>
        </div>
      </motion.div>
    </div>
  );
}

'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';

const creditPackages = [
  { credits: 50, price: 4.99, perCredit: 0.10, popular: false },
  { credits: 200, price: 14.99, perCredit: 0.075, popular: true },
  { credits: 500, price: 29.99, perCredit: 0.06, popular: false },
  { credits: 1000, price: 49.99, perCredit: 0.05, popular: false },
];

const usageHistory = [
  { date: 'Dec 20, 2024', action: 'Background Removal', credits: -1, balance: 423 },
  { date: 'Dec 20, 2024', action: 'HD Download', credits: -2, balance: 424 },
  { date: 'Dec 19, 2024', action: 'Batch Processing (5 images)', credits: -5, balance: 426 },
  { date: 'Dec 19, 2024', action: 'Background Removal', credits: -1, balance: 431 },
  { date: 'Dec 18, 2024', action: 'AI Photo Enhance', credits: -3, balance: 432 },
  { date: 'Dec 15, 2024', action: 'Monthly Credit Refill', credits: 500, balance: 435 },
];

export default function CreditsPage() {
  return (
    <div className="space-y-8">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-bold">Credits & Usage</h1>
        <p className="text-dark-500 dark:text-dark-400 text-sm mt-1">
          Manage your credits and track usage
        </p>
      </div>

      {/* Credit Overview */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="p-6 rounded-2xl glass-card"
        >
          <p className="text-sm text-dark-500 dark:text-dark-400 mb-1">Available Credits</p>
          <p className="text-3xl font-bold gradient-text">423</p>
          <div className="mt-3 h-2 rounded-full bg-dark-200 dark:bg-dark-700 overflow-hidden">
            <div className="h-full rounded-full bg-gradient-to-r from-primary-500 to-accent-500" style={{ width: '84.6%' }} />
          </div>
          <p className="text-xs text-dark-400 mt-2">423 of 500 monthly credits</p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="p-6 rounded-2xl glass-card"
        >
          <p className="text-sm text-dark-500 dark:text-dark-400 mb-1">Used This Month</p>
          <p className="text-3xl font-bold">77</p>
          <p className="text-xs text-dark-400 mt-3">Resets on Jan 15, 2025</p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="p-6 rounded-2xl glass-card"
        >
          <p className="text-sm text-dark-500 dark:text-dark-400 mb-1">Bonus Credits</p>
          <p className="text-3xl font-bold text-green-500">+25</p>
          <p className="text-xs text-dark-400 mt-3">From referral program</p>
        </motion.div>
      </div>

      {/* Buy Credits */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3 }}
        className="p-6 rounded-2xl glass-card"
      >
        <h2 className="text-lg font-semibold mb-4">Buy Additional Credits</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {creditPackages.map((pkg, index) => (
            <div
              key={index}
              className={`relative p-5 rounded-xl border-2 transition-all cursor-pointer hover:scale-105 ${
                pkg.popular
                  ? 'border-primary-500 bg-primary-50/50 dark:bg-primary-500/5'
                  : 'border-dark-200 dark:border-dark-700 hover:border-primary-300 dark:hover:border-primary-600'
              }`}
            >
              {pkg.popular && (
                <span className="absolute -top-2.5 left-1/2 -translate-x-1/2 px-3 py-0.5 rounded-full bg-primary-500 text-white text-[10px] font-bold">
                  BEST VALUE
                </span>
              )}
              <div className="text-center">
                <p className="text-2xl font-bold">{pkg.credits}</p>
                <p className="text-xs text-dark-500 mb-3">credits</p>
                <p className="text-lg font-semibold">${pkg.price}</p>
                <p className="text-xs text-dark-400">${pkg.perCredit.toFixed(3)}/credit</p>
                <button className="mt-4 w-full py-2 rounded-lg text-sm font-medium bg-primary-500 text-white hover:bg-primary-600 transition-colors">
                  Buy Now
                </button>
              </div>
            </div>
          ))}
        </div>
      </motion.div>

      {/* Usage History */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4 }}
        className="p-6 rounded-2xl glass-card"
      >
        <h2 className="text-lg font-semibold mb-4">Usage History</h2>
        <div className="space-y-3">
          {usageHistory.map((item, index) => (
            <div
              key={index}
              className="flex items-center justify-between py-3 border-b border-dark-100 dark:border-dark-800 last:border-0"
            >
              <div className="flex items-center gap-3">
                <div className={`w-8 h-8 rounded-lg flex items-center justify-center ${
                  item.credits > 0
                    ? 'bg-green-50 dark:bg-green-500/10'
                    : 'bg-dark-50 dark:bg-dark-800'
                }`}>
                  {item.credits > 0 ? (
                    <svg className="w-4 h-4 text-green-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
                    </svg>
                  ) : (
                    <svg className="w-4 h-4 text-dark-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20 12H4" />
                    </svg>
                  )}
                </div>
                <div>
                  <p className="text-sm font-medium">{item.action}</p>
                  <p className="text-xs text-dark-400">{item.date}</p>
                </div>
              </div>
              <div className="text-right">
                <p className={`text-sm font-medium ${item.credits > 0 ? 'text-green-500' : 'text-dark-700 dark:text-dark-300'}`}>
                  {item.credits > 0 ? '+' : ''}{item.credits}
                </p>
                <p className="text-xs text-dark-400">Balance: {item.balance}</p>
              </div>
            </div>
          ))}
        </div>
      </motion.div>
    </div>
  );
}

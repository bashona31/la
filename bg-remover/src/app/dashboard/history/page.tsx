'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { cn } from '@/lib/utils';

const historyItems = [
  { id: 1, name: 'product-photo-1.jpg', date: '2024-12-20', size: '2.4 MB', resolution: '1920x1080', status: 'completed' },
  { id: 2, name: 'team-headshot.png', date: '2024-12-20', size: '1.8 MB', resolution: '800x800', status: 'completed' },
  { id: 3, name: 'landscape-banner.jpg', date: '2024-12-19', size: '4.2 MB', resolution: '3840x2160', status: 'completed' },
  { id: 4, name: 'social-media-post.png', date: '2024-12-19', size: '890 KB', resolution: '1080x1080', status: 'completed' },
  { id: 5, name: 'batch-product-12.jpg', date: '2024-12-18', size: '3.1 MB', resolution: '2400x1600', status: 'completed' },
  { id: 6, name: 'profile-picture.jpg', date: '2024-12-18', size: '1.2 MB', resolution: '500x500', status: 'completed' },
  { id: 7, name: 'ecommerce-item.png', date: '2024-12-17', size: '2.8 MB', resolution: '1200x1200', status: 'completed' },
  { id: 8, name: 'presentation-bg.jpg', date: '2024-12-16', size: '5.1 MB', resolution: '3840x2160', status: 'failed' },
];

export default function HistoryPage() {
  const [filter, setFilter] = useState<'all' | 'completed' | 'failed'>('all');
  const [selectedItems, setSelectedItems] = useState<number[]>([]);

  const filteredItems = historyItems.filter(
    (item) => filter === 'all' || item.status === filter
  );

  const toggleSelect = (id: number) => {
    setSelectedItems((prev) =>
      prev.includes(id) ? prev.filter((i) => i !== id) : [...prev, id]
    );
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold">Upload History</h1>
          <p className="text-dark-500 dark:text-dark-400 text-sm mt-1">
            View and manage all your processed images
          </p>
        </div>
        
        {/* Filters */}
        <div className="flex items-center gap-2">
          {(['all', 'completed', 'failed'] as const).map((f) => (
            <button
              key={f}
              onClick={() => setFilter(f)}
              className={cn(
                'px-4 py-2 rounded-xl text-sm font-medium transition-all',
                filter === f
                  ? 'bg-primary-500 text-white shadow-lg shadow-primary-500/25'
                  : 'bg-dark-100 dark:bg-dark-800 text-dark-600 dark:text-dark-400 hover:bg-dark-200 dark:hover:bg-dark-700'
              )}
            >
              {f.charAt(0).toUpperCase() + f.slice(1)}
            </button>
          ))}
        </div>
      </div>

      {/* Bulk Actions */}
      {selectedItems.length > 0 && (
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          className="flex items-center gap-3 p-3 rounded-xl bg-primary-50 dark:bg-primary-500/10 border border-primary-200 dark:border-primary-500/20"
        >
          <span className="text-sm font-medium text-primary-700 dark:text-primary-300">
            {selectedItems.length} selected
          </span>
          <button className="px-3 py-1.5 rounded-lg text-xs font-medium bg-primary-500 text-white hover:bg-primary-600">
            Download All
          </button>
          <button className="px-3 py-1.5 rounded-lg text-xs font-medium bg-red-500 text-white hover:bg-red-600">
            Delete
          </button>
          <button
            onClick={() => setSelectedItems([])}
            className="px-3 py-1.5 rounded-lg text-xs font-medium text-dark-600 dark:text-dark-400 hover:bg-dark-200 dark:hover:bg-dark-700"
          >
            Clear
          </button>
        </motion.div>
      )}

      {/* History List */}
      <div className="space-y-2">
        {filteredItems.map((item, index) => (
          <motion.div
            key={item.id}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.05 }}
            className={cn(
              'flex items-center gap-4 p-4 rounded-xl border transition-all',
              selectedItems.includes(item.id)
                ? 'border-primary-300 dark:border-primary-500 bg-primary-50/50 dark:bg-primary-500/5'
                : 'border-dark-200 dark:border-dark-700 hover:border-dark-300 dark:hover:border-dark-600'
            )}
          >
            {/* Checkbox */}
            <input
              type="checkbox"
              checked={selectedItems.includes(item.id)}
              onChange={() => toggleSelect(item.id)}
              className="w-4 h-4 rounded border-dark-300 text-primary-500 focus:ring-primary-500"
            />

            {/* Thumbnail */}
            <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-primary-100 to-accent-100 dark:from-primary-500/20 dark:to-accent-500/20 flex items-center justify-center flex-shrink-0">
              <svg className="w-7 h-7 text-primary-600 dark:text-primary-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
              </svg>
            </div>

            {/* Info */}
            <div className="flex-1 min-w-0">
              <p className="font-medium text-sm truncate">{item.name}</p>
              <div className="flex items-center gap-3 mt-1 text-xs text-dark-500 dark:text-dark-400">
                <span>{item.date}</span>
                <span>&bull;</span>
                <span>{item.size}</span>
                <span>&bull;</span>
                <span>{item.resolution}</span>
              </div>
            </div>

            {/* Status & Actions */}
            <div className="flex items-center gap-3">
              <span className={cn(
                'px-2 py-1 rounded-lg text-xs font-medium',
                item.status === 'completed'
                  ? 'bg-green-50 dark:bg-green-500/10 text-green-600 dark:text-green-400'
                  : 'bg-red-50 dark:bg-red-500/10 text-red-600 dark:text-red-400'
              )}>
                {item.status}
              </span>
              <button className="p-2 rounded-lg hover:bg-dark-100 dark:hover:bg-dark-700 transition-colors" title="Download">
                <svg className="w-4 h-4 text-dark-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
                </svg>
              </button>
              <button className="p-2 rounded-lg hover:bg-red-50 dark:hover:bg-red-500/10 transition-colors" title="Delete">
                <svg className="w-4 h-4 text-dark-400 hover:text-red-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                </svg>
              </button>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}

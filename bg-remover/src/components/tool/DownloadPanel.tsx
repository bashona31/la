'use client';

import { motion } from 'framer-motion';
import { cn } from '@/lib/utils';

interface DownloadPanelProps {
  processedImage: string | null;
  originalFileName: string;
  onDownload: (format: string, quality: string) => void;
  isPro: boolean;
}

const downloadOptions = [
  {
    format: 'png',
    quality: 'standard',
    label: 'Standard PNG',
    description: '720p resolution',
    icon: '📄',
    free: true,
  },
  {
    format: 'png',
    quality: 'hd',
    label: 'HD PNG',
    description: 'Full resolution, no compression',
    icon: '🖼️',
    free: false,
  },
  {
    format: 'webp',
    quality: 'hd',
    label: 'HD WebP',
    description: 'Smaller file, same quality',
    icon: '⚡',
    free: false,
  },
  {
    format: 'png',
    quality: '4k',
    label: '4K PNG',
    description: 'Ultra-high resolution',
    icon: '💎',
    free: false,
  },
];

export default function DownloadPanel({
  processedImage,
  originalFileName,
  onDownload,
  isPro,
}: DownloadPanelProps) {
  if (!processedImage) return null;

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay: 0.3 }}
      className="space-y-4"
    >
      <h3 className="text-lg font-semibold flex items-center gap-2">
        <svg className="w-5 h-5 text-primary-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
        </svg>
        Download
      </h3>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        {downloadOptions.map((option, index) => {
          const isLocked = !option.free && !isPro;
          return (
            <button
              key={index}
              onClick={() => !isLocked && onDownload(option.format, option.quality)}
              disabled={isLocked}
              className={cn(
                'relative p-4 rounded-xl text-left transition-all duration-200 border',
                isLocked
                  ? 'opacity-60 cursor-not-allowed border-dark-200 dark:border-dark-700 bg-dark-50 dark:bg-dark-800/50'
                  : 'border-dark-200 dark:border-dark-700 hover:border-primary-400 dark:hover:border-primary-500 hover:bg-primary-50/50 dark:hover:bg-primary-500/5 cursor-pointer hover:shadow-md'
              )}
            >
              <div className="flex items-start gap-3">
                <span className="text-2xl">{option.icon}</span>
                <div className="flex-1">
                  <div className="font-medium text-sm flex items-center gap-2">
                    {option.label}
                    {isLocked && (
                      <span className="px-2 py-0.5 rounded-full bg-gradient-to-r from-primary-500 to-accent-500 text-white text-[10px] font-bold">
                        PRO
                      </span>
                    )}
                  </div>
                  <p className="text-xs text-dark-500 dark:text-dark-400 mt-0.5">
                    {option.description}
                  </p>
                </div>
                {!isLocked && (
                  <svg className="w-5 h-5 text-dark-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
                  </svg>
                )}
              </div>
            </button>
          );
        })}
      </div>

      {/* Upgrade CTA */}
      {!isPro && (
        <div className="p-4 rounded-xl bg-gradient-to-r from-primary-500/10 to-accent-500/10 border border-primary-200 dark:border-primary-500/20">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-primary-500 to-accent-500 flex items-center justify-center text-white flex-shrink-0">
              <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 3v4M3 5h4M6 17v4m-2-2h4m5-16l2.286 6.857L21 12l-5.714 2.143L13 21l-2.286-6.857L5 12l5.714-2.143L13 3z" />
              </svg>
            </div>
            <div className="flex-1">
              <p className="text-sm font-medium">Upgrade to Pro for HD downloads</p>
              <p className="text-xs text-dark-500 dark:text-dark-400">Starting at $9.99/month</p>
            </div>
            <a href="/pricing" className="btn-primary text-xs py-2 px-4">
              Upgrade
            </a>
          </div>
        </div>
      )}
    </motion.div>
  );
}

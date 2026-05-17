'use client';

import { useCallback, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { cn } from '@/lib/utils';

interface ImageUploaderProps {
  onImageUpload: (file: File) => void;
  isProcessing: boolean;
}

export default function ImageUploader({ onImageUpload, isProcessing }: ImageUploaderProps) {
  const [isDragging, setIsDragging] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const validateFile = (file: File): boolean => {
    const validTypes = ['image/jpeg', 'image/png', 'image/webp', 'image/bmp'];
    const maxSize = 25 * 1024 * 1024; // 25MB

    if (!validTypes.includes(file.type)) {
      setError('Please upload a JPG, PNG, WebP, or BMP image.');
      return false;
    }
    if (file.size > maxSize) {
      setError('File size must be less than 25MB.');
      return false;
    }
    setError(null);
    return true;
  };

  const handleDragOver = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragging(true);
  }, []);

  const handleDragLeave = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragging(false);
  }, []);

  const handleDrop = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragging(false);

    const files = e.dataTransfer.files;
    if (files.length > 0 && validateFile(files[0])) {
      onImageUpload(files[0]);
    }
  }, [onImageUpload]);

  const handleFileInput = useCallback((e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (files && files.length > 0 && validateFile(files[0])) {
      onImageUpload(files[0]);
    }
  }, [onImageUpload]);

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="w-full"
    >
      <div
        onDragOver={handleDragOver}
        onDragLeave={handleDragLeave}
        onDrop={handleDrop}
        className={cn(
          'relative group cursor-pointer rounded-3xl border-2 border-dashed transition-all duration-300',
          'p-8 sm:p-12 lg:p-16 text-center',
          isDragging
            ? 'border-primary-500 bg-primary-50 dark:bg-primary-500/10 scale-[1.02]'
            : 'border-dark-300 dark:border-dark-600 hover:border-primary-400 dark:hover:border-primary-500 hover:bg-primary-50/50 dark:hover:bg-primary-500/5',
          isProcessing && 'pointer-events-none opacity-50'
        )}
      >
        <input
          type="file"
          accept="image/jpeg,image/png,image/webp,image/bmp"
          onChange={handleFileInput}
          className="absolute inset-0 w-full h-full opacity-0 cursor-pointer z-10"
          disabled={isProcessing}
        />

        {/* Upload Icon Animation */}
        <motion.div
          animate={isDragging ? { scale: 1.1, y: -5 } : { scale: 1, y: 0 }}
          transition={{ duration: 0.2 }}
          className="mb-6"
        >
          <div className="relative inline-flex">
            <div className="w-20 h-20 rounded-2xl bg-gradient-to-br from-primary-500/10 to-accent-500/10 dark:from-primary-500/20 dark:to-accent-500/20 flex items-center justify-center mx-auto">
              <svg
                className={cn(
                  'w-10 h-10 transition-colors duration-300',
                  isDragging ? 'text-primary-500' : 'text-dark-400 dark:text-dark-500 group-hover:text-primary-500'
                )}
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={1.5}
                  d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M15 13l-3-3m0 0l-3 3m3-3v12"
                />
              </svg>
            </div>
            
            {/* Pulse ring */}
            <div className="absolute inset-0 rounded-2xl bg-primary-500/20 animate-ping opacity-0 group-hover:opacity-100" style={{ animationDuration: '2s' }} />
          </div>
        </motion.div>

        {/* Text */}
        <div className="space-y-2">
          <h3 className="text-xl font-semibold text-dark-800 dark:text-dark-200">
            {isDragging ? 'Drop your image here' : 'Upload Your Image'}
          </h3>
          <p className="text-dark-500 dark:text-dark-400">
            Drag & drop or{' '}
            <span className="text-primary-600 dark:text-primary-400 font-medium">
              browse files
            </span>
          </p>
          <p className="text-sm text-dark-400 dark:text-dark-500">
            Supports JPG, PNG, WebP, BMP up to 25MB
          </p>
        </div>

        {/* Sample Images */}
        <div className="mt-8">
          <p className="text-xs text-dark-400 dark:text-dark-500 mb-3">Or try with a sample:</p>
          <div className="flex items-center justify-center gap-3">
            {['Person', 'Product', 'Animal', 'Car'].map((sample) => (
              <button
                key={sample}
                className="px-3 py-1.5 rounded-lg text-xs font-medium bg-dark-100 dark:bg-dark-800 hover:bg-primary-100 dark:hover:bg-primary-500/10 text-dark-600 dark:text-dark-400 hover:text-primary-600 dark:hover:text-primary-400 transition-all"
                onClick={(e) => e.stopPropagation()}
              >
                {sample}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Error Message */}
      <AnimatePresence>
        {error && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="mt-4 p-3 rounded-xl bg-red-50 dark:bg-red-500/10 border border-red-200 dark:border-red-500/20 flex items-center gap-2"
          >
            <svg className="w-5 h-5 text-red-500 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
            <p className="text-sm text-red-700 dark:text-red-300">{error}</p>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}

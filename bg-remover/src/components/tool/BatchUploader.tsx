'use client';

import { useState, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { cn, formatBytes } from '@/lib/utils';

interface BatchFile {
  id: string;
  file: File;
  preview: string;
  status: 'pending' | 'processing' | 'completed' | 'failed';
  progress: number;
  processedUrl?: string;
}

interface BatchUploaderProps {
  onBatchProcess: (files: File[]) => void;
  isPro: boolean;
}

export default function BatchUploader({ onBatchProcess, isPro }: BatchUploaderProps) {
  const [files, setFiles] = useState<BatchFile[]>([]);
  const [isProcessing, setIsProcessing] = useState(false);

  const handleFilesAdd = useCallback((newFiles: FileList) => {
    const maxFiles = isPro ? 50 : 3;
    const validFiles = Array.from(newFiles)
      .filter((f) => f.type.startsWith('image/'))
      .slice(0, maxFiles - files.length);

    const batchFiles: BatchFile[] = validFiles.map((file) => ({
      id: Math.random().toString(36).slice(2),
      file,
      preview: URL.createObjectURL(file),
      status: 'pending',
      progress: 0,
    }));

    setFiles((prev) => [...prev, ...batchFiles].slice(0, maxFiles));
  }, [files.length, isPro]);

  const removeFile = (id: string) => {
    setFiles((prev) => prev.filter((f) => f.id !== id));
  };

  const startBatchProcess = () => {
    setIsProcessing(true);
    onBatchProcess(files.map((f) => f.file));
    
    // Simulate processing
    files.forEach((file, index) => {
      setTimeout(() => {
        setFiles((prev) =>
          prev.map((f) =>
            f.id === file.id ? { ...f, status: 'processing', progress: 0 } : f
          )
        );
        
        // Simulate progress
        const interval = setInterval(() => {
          setFiles((prev) =>
            prev.map((f) => {
              if (f.id === file.id && f.progress < 100) {
                const newProgress = Math.min(f.progress + 20, 100);
                return {
                  ...f,
                  progress: newProgress,
                  status: newProgress === 100 ? 'completed' : 'processing',
                };
              }
              return f;
            })
          );
        }, 500);

        setTimeout(() => {
          clearInterval(interval);
          setFiles((prev) =>
            prev.map((f) =>
              f.id === file.id ? { ...f, status: 'completed', progress: 100 } : f
            )
          );
        }, 3000);
      }, index * 1000);
    });
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4 }}
      className="space-y-4"
    >
      <div className="flex items-center justify-between">
        <h3 className="text-lg font-semibold flex items-center gap-2">
          <svg className="w-5 h-5 text-primary-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10" />
          </svg>
          Batch Processing
          {!isPro && (
            <span className="px-2 py-0.5 rounded-full bg-gradient-to-r from-primary-500 to-accent-500 text-white text-[10px] font-bold">
              PRO
            </span>
          )}
        </h3>
        <span className="text-sm text-dark-500">
          {files.length}/{isPro ? 50 : 3} files
        </span>
      </div>

      {/* Drop Zone */}
      <div
        className="p-4 rounded-xl border-2 border-dashed border-dark-300 dark:border-dark-600 hover:border-primary-400 dark:hover:border-primary-500 transition-colors cursor-pointer text-center"
        onClick={() => document.getElementById('batch-input')?.click()}
      >
        <input
          id="batch-input"
          type="file"
          multiple
          accept="image/*"
          className="hidden"
          onChange={(e) => e.target.files && handleFilesAdd(e.target.files)}
        />
        <p className="text-sm text-dark-500">
          Click or drag multiple images here
        </p>
      </div>

      {/* File List */}
      <AnimatePresence>
        {files.length > 0 && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="space-y-2 max-h-60 overflow-y-auto custom-scrollbar"
          >
            {files.map((file) => (
              <motion.div
                key={file.id}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 20 }}
                className="flex items-center gap-3 p-3 rounded-xl bg-dark-50 dark:bg-dark-800/50"
              >
                <img
                  src={file.preview}
                  alt={file.file.name}
                  className="w-10 h-10 rounded-lg object-cover"
                />
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium truncate">{file.file.name}</p>
                  <p className="text-xs text-dark-500">{formatBytes(file.file.size)}</p>
                  {file.status === 'processing' && (
                    <div className="mt-1 h-1 rounded-full bg-dark-200 dark:bg-dark-700 overflow-hidden">
                      <div
                        className="h-full rounded-full bg-primary-500 transition-all duration-300"
                        style={{ width: `${file.progress}%` }}
                      />
                    </div>
                  )}
                </div>
                <div className="flex items-center gap-2">
                  {file.status === 'completed' && (
                    <svg className="w-5 h-5 text-green-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                  )}
                  {file.status === 'failed' && (
                    <svg className="w-5 h-5 text-red-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                    </svg>
                  )}
                  {file.status === 'pending' && (
                    <button
                      onClick={() => removeFile(file.id)}
                      className="p-1 rounded-lg hover:bg-dark-200 dark:hover:bg-dark-700 transition-colors"
                    >
                      <svg className="w-4 h-4 text-dark-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                      </svg>
                    </button>
                  )}
                </div>
              </motion.div>
            ))}
          </motion.div>
        )}
      </AnimatePresence>

      {/* Process Button */}
      {files.length > 0 && !isProcessing && (
        <button
          onClick={startBatchProcess}
          className="btn-primary w-full"
        >
          Process {files.length} Image{files.length > 1 ? 's' : ''}
          <svg className="w-4 h-4 ml-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
          </svg>
        </button>
      )}
    </motion.div>
  );
}

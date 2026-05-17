'use client';

import { motion } from 'framer-motion';

interface ProcessingOverlayProps {
  progress: number;
  status: string;
}

export default function ProcessingOverlay({ progress, status }: ProcessingOverlayProps) {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="absolute inset-0 z-30 flex items-center justify-center bg-black/50 backdrop-blur-sm rounded-2xl"
    >
      <div className="text-center p-8">
        {/* AI Brain Animation */}
        <div className="relative w-24 h-24 mx-auto mb-6">
          <motion.div
            animate={{ rotate: 360 }}
            transition={{ duration: 2, repeat: Infinity, ease: 'linear' }}
            className="absolute inset-0 rounded-full border-2 border-transparent border-t-primary-500 border-r-primary-400"
          />
          <motion.div
            animate={{ rotate: -360 }}
            transition={{ duration: 3, repeat: Infinity, ease: 'linear' }}
            className="absolute inset-2 rounded-full border-2 border-transparent border-b-accent-500 border-l-accent-400"
          />
          <div className="absolute inset-4 rounded-full bg-gradient-to-br from-primary-500 to-accent-500 flex items-center justify-center">
            <svg className="w-8 h-8 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
            </svg>
          </div>
        </div>

        {/* Status Text */}
        <h4 className="text-lg font-semibold text-white mb-2">{status}</h4>
        
        {/* Progress Bar */}
        <div className="w-48 mx-auto">
          <div className="h-2 rounded-full bg-white/20 overflow-hidden">
            <motion.div
              initial={{ width: 0 }}
              animate={{ width: `${progress}%` }}
              transition={{ duration: 0.3 }}
              className="h-full rounded-full bg-gradient-to-r from-primary-500 to-accent-500"
            />
          </div>
          <p className="text-sm text-white/70 mt-2">{progress}%</p>
        </div>

        {/* Processing Steps */}
        <div className="mt-6 space-y-2 text-left max-w-xs mx-auto">
          {[
            { label: 'Detecting subject', done: progress > 25 },
            { label: 'Removing background', done: progress > 50 },
            { label: 'Refining edges', done: progress > 75 },
            { label: 'Optimizing output', done: progress > 90 },
          ].map((step, i) => (
            <div key={i} className="flex items-center gap-2 text-sm">
              {step.done ? (
                <svg className="w-4 h-4 text-green-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                </svg>
              ) : progress > i * 25 ? (
                <motion.div
                  animate={{ rotate: 360 }}
                  transition={{ duration: 1, repeat: Infinity, ease: 'linear' }}
                  className="w-4 h-4 border-2 border-primary-400 border-t-transparent rounded-full"
                />
              ) : (
                <div className="w-4 h-4 rounded-full border border-white/30" />
              )}
              <span className={step.done ? 'text-white' : 'text-white/50'}>{step.label}</span>
            </div>
          ))}
        </div>
      </div>
    </motion.div>
  );
}

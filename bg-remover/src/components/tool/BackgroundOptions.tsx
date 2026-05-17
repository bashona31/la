'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { cn } from '@/lib/utils';
import { BackgroundType } from '@/types';

interface BackgroundOptionsProps {
  selectedBackground: BackgroundType;
  selectedColor: string;
  onBackgroundChange: (type: BackgroundType, value?: string) => void;
}

const solidColors = [
  '#ffffff', '#000000', '#f8f9fa', '#dee2e6',
  '#ff6b6b', '#ff8787', '#ffa94d', '#ffd43b',
  '#69db7c', '#38d9a9', '#4dabf7', '#748ffc',
  '#9775fa', '#da77f2', '#f783ac', '#e64980',
];

const gradients = [
  'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
  'linear-gradient(135deg, #f093fb 0%, #f5576c 100%)',
  'linear-gradient(135deg, #4facfe 0%, #00f2fe 100%)',
  'linear-gradient(135deg, #43e97b 0%, #38f9d7 100%)',
  'linear-gradient(135deg, #fa709a 0%, #fee140 100%)',
  'linear-gradient(135deg, #a18cd1 0%, #fbc2eb 100%)',
  'linear-gradient(135deg, #fccb90 0%, #d57eeb 100%)',
  'linear-gradient(135deg, #e0c3fc 0%, #8ec5fc 100%)',
];

export default function BackgroundOptions({
  selectedBackground,
  selectedColor,
  onBackgroundChange,
}: BackgroundOptionsProps) {
  const [customColor, setCustomColor] = useState('#5c7cfa');

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay: 0.2 }}
      className="space-y-6"
    >
      <h3 className="text-lg font-semibold flex items-center gap-2">
        <svg className="w-5 h-5 text-primary-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 21a4 4 0 01-4-4V5a2 2 0 012-2h4a2 2 0 012 2v12a4 4 0 01-4 4zm0 0h12a2 2 0 002-2v-4a2 2 0 00-2-2h-2.343M11 7.343l1.657-1.657a2 2 0 012.828 0l2.829 2.829a2 2 0 010 2.828l-8.486 8.485M7 17h.01" />
        </svg>
        Background Options
      </h3>

      {/* Background Type Tabs */}
      <div className="flex flex-wrap gap-2">
        {[
          { type: 'transparent' as BackgroundType, label: 'Transparent', icon: '🔳' },
          { type: 'solid' as BackgroundType, label: 'Solid Color', icon: '🎨' },
          { type: 'gradient' as BackgroundType, label: 'Gradient', icon: '🌈' },
          { type: 'custom' as BackgroundType, label: 'Upload', icon: '📷' },
          { type: 'blur' as BackgroundType, label: 'Blur', icon: '💫' },
        ].map(({ type, label, icon }) => (
          <button
            key={type}
            onClick={() => onBackgroundChange(type)}
            className={cn(
              'flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-medium transition-all duration-200',
              selectedBackground === type
                ? 'bg-primary-500 text-white shadow-lg shadow-primary-500/25'
                : 'bg-dark-100 dark:bg-dark-800 text-dark-700 dark:text-dark-300 hover:bg-dark-200 dark:hover:bg-dark-700'
            )}
          >
            <span>{icon}</span>
            {label}
          </button>
        ))}
      </div>

      {/* Color Options */}
      {selectedBackground === 'solid' && (
        <motion.div
          initial={{ opacity: 0, height: 0 }}
          animate={{ opacity: 1, height: 'auto' }}
          exit={{ opacity: 0, height: 0 }}
          className="space-y-4"
        >
          <div className="grid grid-cols-8 gap-2">
            {solidColors.map((color) => (
              <button
                key={color}
                onClick={() => onBackgroundChange('solid', color)}
                className={cn(
                  'w-full aspect-square rounded-xl border-2 transition-all duration-200 hover:scale-110',
                  selectedColor === color
                    ? 'border-primary-500 ring-2 ring-primary-500/30 scale-110'
                    : 'border-dark-200 dark:border-dark-700'
                )}
                style={{ backgroundColor: color }}
                title={color}
              />
            ))}
          </div>

          {/* Custom Color Picker */}
          <div className="flex items-center gap-3 p-3 rounded-xl bg-dark-50 dark:bg-dark-800/50">
            <label className="text-sm text-dark-600 dark:text-dark-400">Custom:</label>
            <input
              type="color"
              value={customColor}
              onChange={(e) => {
                setCustomColor(e.target.value);
                onBackgroundChange('solid', e.target.value);
              }}
              className="w-10 h-10 rounded-lg cursor-pointer border-2 border-dark-200 dark:border-dark-700"
            />
            <input
              type="text"
              value={customColor}
              onChange={(e) => {
                setCustomColor(e.target.value);
                onBackgroundChange('solid', e.target.value);
              }}
              className="flex-1 px-3 py-2 rounded-lg bg-white dark:bg-dark-900 border border-dark-200 dark:border-dark-700 text-sm font-mono"
              placeholder="#5c7cfa"
            />
          </div>
        </motion.div>
      )}

      {/* Gradient Options */}
      {selectedBackground === 'gradient' && (
        <motion.div
          initial={{ opacity: 0, height: 0 }}
          animate={{ opacity: 1, height: 'auto' }}
          exit={{ opacity: 0, height: 0 }}
          className="grid grid-cols-4 gap-3"
        >
          {gradients.map((gradient, index) => (
            <button
              key={index}
              onClick={() => onBackgroundChange('gradient', gradient)}
              className={cn(
                'aspect-square rounded-xl border-2 transition-all duration-200 hover:scale-105',
                selectedColor === gradient
                  ? 'border-primary-500 ring-2 ring-primary-500/30 scale-105'
                  : 'border-dark-200 dark:border-dark-700'
              )}
              style={{ background: gradient }}
            />
          ))}
        </motion.div>
      )}

      {/* Custom Upload */}
      {selectedBackground === 'custom' && (
        <motion.div
          initial={{ opacity: 0, height: 0 }}
          animate={{ opacity: 1, height: 'auto' }}
          exit={{ opacity: 0, height: 0 }}
          className="p-6 rounded-xl border-2 border-dashed border-dark-300 dark:border-dark-600 text-center"
        >
          <input
            type="file"
            accept="image/*"
            className="hidden"
            id="bg-upload"
            onChange={(e) => {
              const file = e.target.files?.[0];
              if (file) {
                const url = URL.createObjectURL(file);
                onBackgroundChange('custom', url);
              }
            }}
          />
          <label htmlFor="bg-upload" className="cursor-pointer">
            <svg className="w-8 h-8 mx-auto text-dark-400 mb-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
            </svg>
            <p className="text-sm text-dark-600 dark:text-dark-400">
              Click to upload a background image
            </p>
          </label>
        </motion.div>
      )}

      {/* Blur Option */}
      {selectedBackground === 'blur' && (
        <motion.div
          initial={{ opacity: 0, height: 0 }}
          animate={{ opacity: 1, height: 'auto' }}
          exit={{ opacity: 0, height: 0 }}
          className="space-y-3"
        >
          <label className="text-sm text-dark-600 dark:text-dark-400">Blur Intensity</label>
          <input
            type="range"
            min="5"
            max="30"
            defaultValue="15"
            className="w-full h-2 bg-dark-200 dark:bg-dark-700 rounded-full appearance-none cursor-pointer accent-primary-500"
          />
          <div className="flex justify-between text-xs text-dark-400">
            <span>Subtle</span>
            <span>Strong</span>
          </div>
        </motion.div>
      )}
    </motion.div>
  );
}

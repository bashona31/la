'use client';

import { useState, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import ImageUploader from '@/components/tool/ImageUploader';
import ComparisonSlider from '@/components/tool/ComparisonSlider';
import BackgroundOptions from '@/components/tool/BackgroundOptions';
import DownloadPanel from '@/components/tool/DownloadPanel';
import ProcessingOverlay from '@/components/tool/ProcessingOverlay';
import BatchUploader from '@/components/tool/BatchUploader';
import { BackgroundType } from '@/types';

type ViewMode = 'comparison' | 'original' | 'processed';

export default function ToolPage() {
  const [originalImage, setOriginalImage] = useState<string | null>(null);
  const [processedImage, setProcessedImage] = useState<string | null>(null);
  const [isProcessing, setIsProcessing] = useState(false);
  const [progress, setProgress] = useState(0);
  const [status, setStatus] = useState('');
  const [fileName, setFileName] = useState('');
  const [viewMode, setViewMode] = useState<ViewMode>('comparison');
  const [selectedBackground, setSelectedBackground] = useState<BackgroundType>('transparent');
  const [selectedColor, setSelectedColor] = useState('#ffffff');
  const [showBatch, setShowBatch] = useState(false);

  const handleImageUpload = useCallback(async (file: File) => {
    setFileName(file.name);
    const imageUrl = URL.createObjectURL(file);
    setOriginalImage(imageUrl);
    setProcessedImage(null);
    
    // Start AI processing
    setIsProcessing(true);
    setProgress(0);
    setStatus('Analyzing image...');

    // Simulate AI processing steps
    const steps = [
      { progress: 20, status: 'Detecting subject...', delay: 600 },
      { progress: 45, status: 'Removing background...', delay: 800 },
      { progress: 70, status: 'Refining edges...', delay: 700 },
      { progress: 90, status: 'Optimizing output...', delay: 500 },
      { progress: 100, status: 'Complete!', delay: 300 },
    ];

    for (const step of steps) {
      await new Promise(resolve => setTimeout(resolve, step.delay));
      setProgress(step.progress);
      setStatus(step.status);
    }

    // In production, this would call the Remove.bg API
    // For demo, we'll use the same image as "processed"
    setProcessedImage(imageUrl);
    setIsProcessing(false);
  }, []);

  const handleBackgroundChange = (type: BackgroundType, value?: string) => {
    setSelectedBackground(type);
    if (value) setSelectedColor(value);
  };

  const handleDownload = (format: string, quality: string) => {
    if (!processedImage) return;
    
    // In production, this would generate the proper output
    const link = document.createElement('a');
    link.href = processedImage;
    link.download = `${fileName.replace(/\.[^/.]+$/, '')}_no_bg.${format}`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const handleBatchProcess = (files: File[]) => {
    console.log('Batch processing', files.length, 'files');
  };

  const resetTool = () => {
    setOriginalImage(null);
    setProcessedImage(null);
    setIsProcessing(false);
    setProgress(0);
    setFileName('');
  };

  return (
    <div className="min-h-screen">
      {/* Page Header */}
      <section className="relative section-padding pb-8">
        <div className="absolute inset-0 bg-glow-gradient opacity-50" />
        <div className="relative container-max mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-4">
              AI Background <span className="gradient-text">Remover</span>
            </h1>
            <p className="text-lg text-dark-600 dark:text-dark-400 max-w-2xl mx-auto">
              Upload any image and remove the background instantly with AI precision.
              100% automatic, no manual editing needed.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Main Tool Area */}
      <section className="container-max mx-auto px-4 sm:px-6 lg:px-8 pb-20">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Left Panel - Image/Upload Area */}
          <div className="lg:col-span-2">
            <AnimatePresence mode="wait">
              {!originalImage ? (
                <ImageUploader
                  key="uploader"
                  onImageUpload={handleImageUpload}
                  isProcessing={isProcessing}
                />
              ) : (
                <motion.div
                  key="editor"
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  className="space-y-4"
                >
                  {/* Toolbar */}
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <button
                        onClick={resetTool}
                        className="flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-medium bg-dark-100 dark:bg-dark-800 hover:bg-dark-200 dark:hover:bg-dark-700 transition-colors"
                      >
                        <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
                        </svg>
                        New Image
                      </button>
                      <span className="text-sm text-dark-500 dark:text-dark-400 truncate max-w-[200px]">
                        {fileName}
                      </span>
                    </div>

                    {/* View Mode Toggle */}
                    {processedImage && (
                      <div className="flex items-center gap-1 p-1 rounded-xl bg-dark-100 dark:bg-dark-800">
                        {[
                          { mode: 'comparison' as ViewMode, label: 'Compare' },
                          { mode: 'original' as ViewMode, label: 'Original' },
                          { mode: 'processed' as ViewMode, label: 'Result' },
                        ].map(({ mode, label }) => (
                          <button
                            key={mode}
                            onClick={() => setViewMode(mode)}
                            className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-all ${
                              viewMode === mode
                                ? 'bg-white dark:bg-dark-700 shadow-sm text-dark-900 dark:text-white'
                                : 'text-dark-500 hover:text-dark-700 dark:hover:text-dark-300'
                            }`}
                          >
                            {label}
                          </button>
                        ))}
                      </div>
                    )}
                  </div>

                  {/* Image Display Area */}
                  <div className="relative rounded-2xl overflow-hidden bg-dark-100 dark:bg-dark-800 min-h-[400px] flex items-center justify-center">
                    {/* Processing Overlay */}
                    <AnimatePresence>
                      {isProcessing && (
                        <ProcessingOverlay progress={progress} status={status} />
                      )}
                    </AnimatePresence>

                    {/* Image Views */}
                    {processedImage && viewMode === 'comparison' && (
                      <ComparisonSlider
                        originalImage={originalImage}
                        processedImage={processedImage}
                        className="w-full"
                      />
                    )}

                    {(viewMode === 'original' || (!processedImage && !isProcessing)) && originalImage && (
                      <motion.img
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        src={originalImage}
                        alt="Original"
                        className="max-w-full max-h-[500px] object-contain"
                      />
                    )}

                    {processedImage && viewMode === 'processed' && (
                      <div className="w-full h-full checkerboard flex items-center justify-center min-h-[400px]">
                        <motion.img
                          initial={{ opacity: 0 }}
                          animate={{ opacity: 1 }}
                          src={processedImage}
                          alt="Processed"
                          className="max-w-full max-h-[500px] object-contain"
                        />
                      </div>
                    )}
                  </div>

                  {/* Quick Actions */}
                  {processedImage && (
                    <motion.div
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      className="flex flex-wrap items-center gap-3"
                    >
                      <button className="flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-medium bg-dark-100 dark:bg-dark-800 hover:bg-dark-200 dark:hover:bg-dark-700 transition-colors">
                        <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
                        </svg>
                        Re-process
                      </button>
                      <button className="flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-medium bg-dark-100 dark:bg-dark-800 hover:bg-dark-200 dark:hover:bg-dark-700 transition-colors">
                        <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14.828 14.828a4 4 0 01-5.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                        </svg>
                        AI Enhance
                      </button>
                      <button className="flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-medium bg-dark-100 dark:bg-dark-800 hover:bg-dark-200 dark:hover:bg-dark-700 transition-colors">
                        <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0zM10 7v3m0 0v3m0-3h3m-3 0H7" />
                        </svg>
                        Upscale
                      </button>
                      <button className="flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-medium bg-dark-100 dark:bg-dark-800 hover:bg-dark-200 dark:hover:bg-dark-700 transition-colors">
                        <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364 6.364l-.707-.707M6.343 6.343l-.707-.707m12.728 0l-.707.707M6.343 17.657l-.707.707" />
                        </svg>
                        Add Shadow
                      </button>
                    </motion.div>
                  )}
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* Right Panel - Options & Downloads */}
          <div className="space-y-6">
            {/* Background Options */}
            {processedImage && (
              <BackgroundOptions
                selectedBackground={selectedBackground}
                selectedColor={selectedColor}
                onBackgroundChange={handleBackgroundChange}
              />
            )}

            {/* Download Panel */}
            <DownloadPanel
              processedImage={processedImage}
              originalFileName={fileName}
              onDownload={handleDownload}
              isPro={false}
            />

            {/* Batch Processing */}
            <div className="pt-4 border-t border-dark-200 dark:border-dark-700">
              <button
                onClick={() => setShowBatch(!showBatch)}
                className="flex items-center justify-between w-full text-left"
              >
                <span className="text-sm font-medium text-dark-700 dark:text-dark-300">
                  Batch Processing
                </span>
                <svg
                  className={`w-4 h-4 text-dark-400 transition-transform ${showBatch ? 'rotate-180' : ''}`}
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                </svg>
              </button>
              <AnimatePresence>
                {showBatch && (
                  <motion.div
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: 'auto' }}
                    exit={{ opacity: 0, height: 0 }}
                    className="mt-4"
                  >
                    <BatchUploader onBatchProcess={handleBatchProcess} isPro={false} />
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* AI Tools */}
            {processedImage && (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4 }}
                className="p-4 rounded-2xl glass-card"
              >
                <h4 className="font-semibold mb-3 flex items-center gap-2">
                  <svg className="w-5 h-5 text-accent-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 3v4M3 5h4M6 17v4m-2-2h4m5-16l2.286 6.857L21 12l-5.714 2.143L13 21l-2.286-6.857L5 12l5.714-2.143L13 3z" />
                  </svg>
                  AI Tools
                </h4>
                <div className="grid grid-cols-2 gap-2">
                  {[
                    { label: 'Shadow', icon: '🌑' },
                    { label: 'Enhance', icon: '✨' },
                    { label: 'Upscale', icon: '🔍' },
                    { label: 'Center', icon: '⊡' },
                    { label: 'Smart Crop', icon: '✂️' },
                    { label: 'Resize', icon: '📐' },
                  ].map((tool) => (
                    <button
                      key={tool.label}
                      className="flex items-center gap-2 p-2.5 rounded-xl text-sm bg-dark-50 dark:bg-dark-800 hover:bg-primary-50 dark:hover:bg-primary-500/10 transition-colors"
                    >
                      <span>{tool.icon}</span>
                      <span className="text-xs font-medium">{tool.label}</span>
                    </button>
                  ))}
                </div>
              </motion.div>
            )}
          </div>
        </div>
      </section>
    </div>
  );
}

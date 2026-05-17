'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { cn } from '@/lib/utils';
import Link from 'next/link';

const endpoints = [
  {
    method: 'POST',
    path: '/v1/remove',
    description: 'Remove background from an image',
    params: [
      { name: 'image', type: 'file', required: true, description: 'Image file (JPG, PNG, WebP, BMP)' },
      { name: 'size', type: 'string', required: false, description: 'Output size: preview, small, regular, hd, 4k, auto (default)' },
      { name: 'format', type: 'string', required: false, description: 'Output format: png (default), jpg, webp' },
      { name: 'bg_color', type: 'string', required: false, description: 'Background color (hex code, e.g., #ffffff)' },
      { name: 'bg_image_url', type: 'string', required: false, description: 'URL of custom background image' },
      { name: 'crop', type: 'boolean', required: false, description: 'Auto-crop to subject bounds' },
    ],
    response: 'Binary image data',
    example: `curl -X POST https://api.bgremover.ai/v1/remove \\
  -H "Authorization: Bearer YOUR_API_KEY" \\
  -F "image=@photo.jpg" \\
  -F "size=auto" \\
  -F "format=png" \\
  -o result.png`,
  },
  {
    method: 'POST',
    path: '/v1/enhance',
    description: 'AI-enhance image quality',
    params: [
      { name: 'image', type: 'file', required: true, description: 'Image file to enhance' },
      { name: 'scale', type: 'number', required: false, description: 'Upscale factor: 2 (default), 4' },
      { name: 'denoise', type: 'boolean', required: false, description: 'Apply noise reduction' },
    ],
    response: 'Binary image data',
    example: `curl -X POST https://api.bgremover.ai/v1/enhance \\
  -H "Authorization: Bearer YOUR_API_KEY" \\
  -F "image=@photo.jpg" \\
  -F "scale=2" \\
  -o enhanced.png`,
  },
  {
    method: 'GET',
    path: '/v1/account',
    description: 'Get account information and usage',
    params: [],
    response: '{ credits_remaining, credits_used, plan, rate_limit }',
    example: `curl https://api.bgremover.ai/v1/account \\
  -H "Authorization: Bearer YOUR_API_KEY"`,
  },
  {
    method: 'POST',
    path: '/v1/batch',
    description: 'Process multiple images in batch',
    params: [
      { name: 'images[]', type: 'file[]', required: true, description: 'Array of image files (max 50)' },
      { name: 'settings', type: 'json', required: false, description: 'Processing settings for all images' },
      { name: 'webhook_url', type: 'string', required: false, description: 'URL to receive completion callback' },
    ],
    response: '{ batch_id, status, estimated_time }',
    example: `curl -X POST https://api.bgremover.ai/v1/batch \\
  -H "Authorization: Bearer YOUR_API_KEY" \\
  -F "images[]=@photo1.jpg" \\
  -F "images[]=@photo2.jpg" \\
  -F "webhook_url=https://your-app.com/webhook"`,
  },
];

const sdkExamples = {
  javascript: `import { BGRemover } from '@bgremover/sdk';

const client = new BGRemover('YOUR_API_KEY');

// Remove background
const result = await client.removeBackground({
  image: './photo.jpg',
  size: 'auto',
  format: 'png',
});

await result.save('./output.png');
console.log('Background removed successfully!');`,
  python: `from bgremover import BGRemover

client = BGRemover(api_key="YOUR_API_KEY")

# Remove background
result = client.remove_background(
    image="./photo.jpg",
    size="auto",
    format="png"
)

result.save("./output.png")
print("Background removed successfully!")`,
  curl: `# Remove background from image
curl -X POST https://api.bgremover.ai/v1/remove \\
  -H "Authorization: Bearer YOUR_API_KEY" \\
  -H "Content-Type: multipart/form-data" \\
  -F "image=@photo.jpg" \\
  -F "size=auto" \\
  -F "format=png" \\
  -o result.png`,
};

export default function ApiDocsPage() {
  const [activeTab, setActiveTab] = useState<'javascript' | 'python' | 'curl'>('javascript');
  const [expandedEndpoint, setExpandedEndpoint] = useState<number | null>(0);

  return (
    <div className="min-h-screen">
      {/* Header */}
      <section className="relative section-padding pb-8">
        <div className="absolute inset-0 bg-glow-gradient opacity-30" />
        <div className="relative container-max mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="max-w-3xl"
          >
            <span className="inline-block px-4 py-1.5 rounded-full text-sm font-medium bg-indigo-50 dark:bg-indigo-500/10 text-indigo-700 dark:text-indigo-300 mb-4">
              API Documentation
            </span>
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-4">
              Build with <span className="gradient-text">BGRemover API</span>
            </h1>
            <p className="text-lg text-dark-600 dark:text-dark-400 mb-6">
              Integrate AI background removal into your applications with our RESTful API.
              Simple, fast, and reliable.
            </p>
            <div className="flex items-center gap-4">
              <Link href="/register?plan=enterprise" className="btn-primary text-sm">
                Get API Key
              </Link>
              <span className="text-sm text-dark-500">Base URL: https://api.bgremover.ai</span>
            </div>
          </motion.div>
        </div>
      </section>

      <section className="container-max mx-auto px-4 sm:px-6 lg:px-8 pb-20">
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          {/* Sidebar Navigation */}
          <div className="hidden lg:block">
            <div className="sticky top-24 space-y-2">
              <h3 className="text-sm font-semibold text-dark-500 uppercase tracking-wider mb-3">Endpoints</h3>
              {endpoints.map((endpoint, i) => (
                <button
                  key={i}
                  onClick={() => setExpandedEndpoint(i)}
                  className={cn(
                    'w-full text-left px-3 py-2 rounded-lg text-sm transition-colors',
                    expandedEndpoint === i
                      ? 'bg-primary-50 dark:bg-primary-500/10 text-primary-700 dark:text-primary-300'
                      : 'text-dark-600 dark:text-dark-400 hover:bg-dark-50 dark:hover:bg-dark-800'
                  )}
                >
                  <span className={cn(
                    'text-xs font-mono font-bold mr-2',
                    endpoint.method === 'GET' ? 'text-green-600' : 'text-blue-600'
                  )}>
                    {endpoint.method}
                  </span>
                  {endpoint.path}
                </button>
              ))}

              <h3 className="text-sm font-semibold text-dark-500 uppercase tracking-wider mb-3 mt-6">Quick Links</h3>
              <a href="#sdks" className="block px-3 py-2 rounded-lg text-sm text-dark-600 dark:text-dark-400 hover:bg-dark-50 dark:hover:bg-dark-800">
                SDKs & Libraries
              </a>
              <a href="#auth" className="block px-3 py-2 rounded-lg text-sm text-dark-600 dark:text-dark-400 hover:bg-dark-50 dark:hover:bg-dark-800">
                Authentication
              </a>
              <a href="#errors" className="block px-3 py-2 rounded-lg text-sm text-dark-600 dark:text-dark-400 hover:bg-dark-50 dark:hover:bg-dark-800">
                Error Handling
              </a>
              <a href="#limits" className="block px-3 py-2 rounded-lg text-sm text-dark-600 dark:text-dark-400 hover:bg-dark-50 dark:hover:bg-dark-800">
                Rate Limits
              </a>
            </div>
          </div>

          {/* Main Content */}
          <div className="lg:col-span-3 space-y-8">
            {/* Authentication */}
            <motion.div
              id="auth"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="p-6 rounded-2xl glass-card"
            >
              <h2 className="text-xl font-bold mb-4">Authentication</h2>
              <p className="text-dark-600 dark:text-dark-400 text-sm mb-4">
                All API requests require authentication via a Bearer token in the Authorization header.
              </p>
              <div className="bg-dark-900 dark:bg-dark-950 rounded-xl p-4">
                <pre className="text-sm text-green-400 font-mono">
                  Authorization: Bearer YOUR_API_KEY
                </pre>
              </div>
            </motion.div>

            {/* SDK Examples */}
            <motion.div
              id="sdks"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="p-6 rounded-2xl glass-card"
            >
              <h2 className="text-xl font-bold mb-4">Quick Start</h2>
              
              {/* Language Tabs */}
              <div className="flex gap-1 p-1 rounded-xl bg-dark-100 dark:bg-dark-800 mb-4 w-fit">
                {(['javascript', 'python', 'curl'] as const).map((lang) => (
                  <button
                    key={lang}
                    onClick={() => setActiveTab(lang)}
                    className={cn(
                      'px-4 py-2 rounded-lg text-sm font-medium transition-all capitalize',
                      activeTab === lang
                        ? 'bg-white dark:bg-dark-700 shadow-sm'
                        : 'text-dark-500 hover:text-dark-700 dark:hover:text-dark-300'
                    )}
                  >
                    {lang}
                  </button>
                ))}
              </div>

              <div className="bg-dark-900 dark:bg-dark-950 rounded-xl p-4 overflow-x-auto">
                <pre className="text-sm text-green-400 font-mono whitespace-pre">
                  {sdkExamples[activeTab]}
                </pre>
              </div>
            </motion.div>

            {/* Endpoints */}
            <div className="space-y-4">
              <h2 className="text-xl font-bold">Endpoints</h2>
              {endpoints.map((endpoint, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 10 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  className="rounded-2xl border border-dark-200 dark:border-dark-700 overflow-hidden"
                >
                  <button
                    onClick={() => setExpandedEndpoint(expandedEndpoint === index ? null : index)}
                    className="w-full flex items-center gap-4 p-5 text-left hover:bg-dark-50 dark:hover:bg-dark-800/50 transition-colors"
                  >
                    <span className={cn(
                      'px-2 py-1 rounded-lg text-xs font-mono font-bold',
                      endpoint.method === 'GET'
                        ? 'bg-green-100 dark:bg-green-500/20 text-green-700 dark:text-green-300'
                        : 'bg-blue-100 dark:bg-blue-500/20 text-blue-700 dark:text-blue-300'
                    )}>
                      {endpoint.method}
                    </span>
                    <span className="font-mono text-sm flex-1">{endpoint.path}</span>
                    <span className="text-sm text-dark-500 hidden sm:block">{endpoint.description}</span>
                    <svg className={cn('w-4 h-4 transition-transform', expandedEndpoint === index && 'rotate-180')} fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                    </svg>
                  </button>

                  {expandedEndpoint === index && (
                    <div className="px-5 pb-5 space-y-4 border-t border-dark-200 dark:border-dark-700 pt-4">
                      <p className="text-sm text-dark-600 dark:text-dark-400">{endpoint.description}</p>

                      {/* Parameters */}
                      {endpoint.params.length > 0 && (
                        <div>
                          <h4 className="text-sm font-semibold mb-2">Parameters</h4>
                          <div className="space-y-2">
                            {endpoint.params.map((param, i) => (
                              <div key={i} className="flex items-start gap-3 p-3 rounded-lg bg-dark-50 dark:bg-dark-800/50">
                                <code className="text-xs font-mono bg-dark-200 dark:bg-dark-700 px-2 py-0.5 rounded">{param.name}</code>
                                <span className="text-xs text-dark-400">{param.type}</span>
                                {param.required && <span className="text-xs text-red-500">required</span>}
                                <span className="text-xs text-dark-500 flex-1">{param.description}</span>
                              </div>
                            ))}
                          </div>
                        </div>
                      )}

                      {/* Example */}
                      <div>
                        <h4 className="text-sm font-semibold mb-2">Example</h4>
                        <div className="bg-dark-900 dark:bg-dark-950 rounded-xl p-4 overflow-x-auto">
                          <pre className="text-sm text-green-400 font-mono whitespace-pre">{endpoint.example}</pre>
                        </div>
                      </div>
                    </div>
                  )}
                </motion.div>
              ))}
            </div>

            {/* Rate Limits */}
            <motion.div
              id="limits"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="p-6 rounded-2xl glass-card"
            >
              <h2 className="text-xl font-bold mb-4">Rate Limits</h2>
              <div className="overflow-x-auto">
                <table className="w-full text-sm">
                  <thead>
                    <tr className="border-b border-dark-200 dark:border-dark-700">
                      <th className="text-left py-3 px-4 font-medium">Plan</th>
                      <th className="text-left py-3 px-4 font-medium">Requests/min</th>
                      <th className="text-left py-3 px-4 font-medium">Monthly Limit</th>
                      <th className="text-left py-3 px-4 font-medium">Max File Size</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr className="border-b border-dark-100 dark:border-dark-800">
                      <td className="py-3 px-4">Free</td>
                      <td className="py-3 px-4">5</td>
                      <td className="py-3 px-4">50 images</td>
                      <td className="py-3 px-4">10 MB</td>
                    </tr>
                    <tr className="border-b border-dark-100 dark:border-dark-800">
                      <td className="py-3 px-4">Pro</td>
                      <td className="py-3 px-4">30</td>
                      <td className="py-3 px-4">500 images</td>
                      <td className="py-3 px-4">25 MB</td>
                    </tr>
                    <tr>
                      <td className="py-3 px-4">Enterprise</td>
                      <td className="py-3 px-4">100</td>
                      <td className="py-3 px-4">Unlimited</td>
                      <td className="py-3 px-4">50 MB</td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </motion.div>

            {/* Error Codes */}
            <motion.div
              id="errors"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="p-6 rounded-2xl glass-card"
            >
              <h2 className="text-xl font-bold mb-4">Error Codes</h2>
              <div className="space-y-2">
                {[
                  { code: 400, message: 'Bad Request', description: 'Invalid parameters or missing required fields' },
                  { code: 401, message: 'Unauthorized', description: 'Invalid or missing API key' },
                  { code: 402, message: 'Payment Required', description: 'Insufficient credits' },
                  { code: 413, message: 'Payload Too Large', description: 'File exceeds maximum size' },
                  { code: 429, message: 'Too Many Requests', description: 'Rate limit exceeded' },
                  { code: 500, message: 'Internal Error', description: 'Server error, please retry' },
                ].map((error, i) => (
                  <div key={i} className="flex items-center gap-4 p-3 rounded-lg hover:bg-dark-50 dark:hover:bg-dark-800/50">
                    <code className="text-sm font-mono font-bold text-red-500 w-12">{error.code}</code>
                    <span className="text-sm font-medium w-40">{error.message}</span>
                    <span className="text-sm text-dark-500 flex-1">{error.description}</span>
                  </div>
                ))}
              </div>
            </motion.div>
          </div>
        </div>
      </section>
    </div>
  );
}

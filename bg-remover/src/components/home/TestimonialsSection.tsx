'use client';

import { motion } from 'framer-motion';

const testimonials = [
  {
    name: 'Sarah Johnson',
    role: 'E-commerce Manager',
    company: 'ShopifyPlus Store',
    content: 'BGRemover has transformed our product photography workflow. What used to take hours now takes seconds. The edge quality is incredible.',
    rating: 5,
    avatar: 'SJ',
  },
  {
    name: 'Michael Chen',
    role: 'Graphic Designer',
    company: 'Creative Studio',
    content: 'The AI handles even the most complex backgrounds perfectly. Hair, fur, transparent objects - it gets them all right. Amazing tool!',
    rating: 5,
    avatar: 'MC',
  },
  {
    name: 'Emily Rodriguez',
    role: 'Marketing Director',
    company: 'TechStartup Inc',
    content: 'We switched from manual editing to BGRemover and saved 40+ hours per week. The batch processing feature is a game-changer for our team.',
    rating: 5,
    avatar: 'ER',
  },
  {
    name: 'David Park',
    role: 'Photographer',
    company: 'Freelance',
    content: 'As a professional photographer, I need pixel-perfect results. BGRemover delivers consistently. The API integration with my workflow is seamless.',
    rating: 5,
    avatar: 'DP',
  },
  {
    name: 'Lisa Thompson',
    role: 'Content Creator',
    company: 'YouTube 500K+',
    content: 'I use BGRemover for all my thumbnails and social media posts. The custom background feature saves me so much time. Highly recommend!',
    rating: 5,
    avatar: 'LT',
  },
  {
    name: 'James Wilson',
    role: 'CTO',
    company: 'AutoML Corp',
    content: 'The API is robust, fast, and reliable. We process thousands of images daily without any issues. Enterprise support is exceptional.',
    rating: 5,
    avatar: 'JW',
  },
];

export default function TestimonialsSection() {
  return (
    <section className="relative section-padding overflow-hidden">
      <div className="container-max mx-auto">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <span className="inline-block px-4 py-1.5 rounded-full text-sm font-medium bg-green-50 dark:bg-green-500/10 text-green-700 dark:text-green-300 mb-4">
              Testimonials
            </span>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-4">
              Loved by <span className="gradient-text">50,000+ Users</span>
            </h2>
            <p className="text-lg text-dark-600 dark:text-dark-400">
              Join thousands of creators and businesses who trust BGRemover for their image editing needs.
            </p>
          </motion.div>
        </div>

        {/* Testimonials Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {testimonials.map((testimonial, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="p-6 rounded-2xl glass-card card-hover"
            >
              {/* Stars */}
              <div className="flex gap-1 mb-4">
                {Array.from({ length: testimonial.rating }).map((_, i) => (
                  <svg key={i} className="w-5 h-5 text-yellow-500" fill="currentColor" viewBox="0 0 20 20">
                    <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                  </svg>
                ))}
              </div>

              {/* Content */}
              <p className="text-dark-700 dark:text-dark-300 mb-6 leading-relaxed">
                &ldquo;{testimonial.content}&rdquo;
              </p>

              {/* Author */}
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-gradient-to-br from-primary-500 to-accent-500 flex items-center justify-center text-white text-sm font-semibold">
                  {testimonial.avatar}
                </div>
                <div>
                  <div className="font-medium text-sm">{testimonial.name}</div>
                  <div className="text-xs text-dark-500 dark:text-dark-400">
                    {testimonial.role} at {testimonial.company}
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { cn } from '@/lib/utils';
import Link from 'next/link';

const plans = [
  {
    id: 'free',
    name: 'Free',
    description: 'Perfect for trying out our AI background removal',
    price: { monthly: 0, yearly: 0 },
    features: [
      { text: '5 images per month', included: true },
      { text: 'Standard quality (720p)', included: true },
      { text: 'Basic backgrounds', included: true },
      { text: 'PNG download', included: true },
      { text: 'Watermark on exports', included: true, negative: true },
      { text: 'Batch processing', included: false },
      { text: 'API access', included: false },
      { text: 'Priority support', included: false },
    ],
    cta: 'Get Started Free',
    popular: false,
    gradient: 'from-dark-400 to-dark-600',
  },
  {
    id: 'pro',
    name: 'Pro',
    description: 'For professionals who need high-quality results',
    price: { monthly: 9.99, yearly: 99.99 },
    features: [
      { text: '500 images per month', included: true },
      { text: 'HD quality (4K)', included: true },
      { text: 'All background options', included: true },
      { text: 'PNG & WebP download', included: true },
      { text: 'No watermark', included: true },
      { text: 'Batch processing (50 images)', included: true },
      { text: 'AI photo enhancer', included: true },
      { text: 'Priority processing', included: true },
      { text: 'Email support', included: true },
      { text: 'API access', included: false },
    ],
    cta: 'Start Pro Trial',
    popular: true,
    gradient: 'from-primary-500 to-primary-700',
  },
  {
    id: 'enterprise',
    name: 'Enterprise',
    description: 'Unlimited power for teams and businesses',
    price: { monthly: 29.99, yearly: 299.99 },
    features: [
      { text: 'Unlimited images', included: true },
      { text: 'Ultra HD quality (8K)', included: true },
      { text: 'All background options', included: true },
      { text: 'All format downloads', included: true },
      { text: 'No watermark', included: true },
      { text: 'Unlimited batch processing', included: true },
      { text: 'Full AI suite access', included: true },
      { text: 'API access with keys', included: true },
      { text: 'Dedicated support', included: true },
      { text: 'Custom integrations', included: true },
      { text: 'Team management', included: true },
      { text: 'SLA guarantee', included: true },
    ],
    cta: 'Contact Sales',
    popular: false,
    gradient: 'from-accent-500 to-accent-700',
  },
];

const faqs = [
  {
    question: 'Can I try BGRemover for free?',
    answer: 'Yes! Our free plan gives you 5 images per month with standard quality. No credit card required to start.',
  },
  {
    question: 'What happens if I exceed my monthly limit?',
    answer: 'You can purchase additional credits or upgrade your plan. Unused credits do not roll over to the next month.',
  },
  {
    question: 'Can I cancel my subscription anytime?',
    answer: 'Absolutely. You can cancel anytime from your dashboard. Your plan will remain active until the end of the billing period.',
  },
  {
    question: 'Do you offer refunds?',
    answer: 'We offer a 14-day money-back guarantee on all paid plans. If you\'re not satisfied, contact us for a full refund.',
  },
  {
    question: 'What payment methods do you accept?',
    answer: 'We accept all major credit cards (Visa, Mastercard, Amex), PayPal, and bank transfers for Enterprise plans.',
  },
  {
    question: 'Is there a discount for annual billing?',
    answer: 'Yes! Save up to 17% when you choose annual billing. The discount is automatically applied at checkout.',
  },
];

export default function PricingPage() {
  const [billingPeriod, setBillingPeriod] = useState<'monthly' | 'yearly'>('monthly');
  const [openFaq, setOpenFaq] = useState<number | null>(null);

  return (
    <div className="min-h-screen">
      {/* Header */}
      <section className="relative section-padding pb-8">
        <div className="absolute inset-0 bg-glow-gradient opacity-50" />
        <div className="relative container-max mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <span className="inline-block px-4 py-1.5 rounded-full text-sm font-medium bg-primary-50 dark:bg-primary-500/10 text-primary-700 dark:text-primary-300 mb-4">
              Pricing
            </span>
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-4">
              Simple, Transparent <span className="gradient-text">Pricing</span>
            </h1>
            <p className="text-lg text-dark-600 dark:text-dark-400 max-w-2xl mx-auto mb-8">
              Choose the perfect plan for your needs. Start free and upgrade as you grow.
              No hidden fees, cancel anytime.
            </p>

            {/* Billing Toggle */}
            <div className="inline-flex items-center gap-3 p-1.5 rounded-2xl bg-dark-100 dark:bg-dark-800">
              <button
                onClick={() => setBillingPeriod('monthly')}
                className={cn(
                  'px-6 py-2.5 rounded-xl text-sm font-medium transition-all duration-300',
                  billingPeriod === 'monthly'
                    ? 'bg-white dark:bg-dark-700 shadow-md text-dark-900 dark:text-white'
                    : 'text-dark-500 hover:text-dark-700 dark:hover:text-dark-300'
                )}
              >
                Monthly
              </button>
              <button
                onClick={() => setBillingPeriod('yearly')}
                className={cn(
                  'px-6 py-2.5 rounded-xl text-sm font-medium transition-all duration-300 relative',
                  billingPeriod === 'yearly'
                    ? 'bg-white dark:bg-dark-700 shadow-md text-dark-900 dark:text-white'
                    : 'text-dark-500 hover:text-dark-700 dark:hover:text-dark-300'
                )}
              >
                Yearly
                <span className="absolute -top-2 -right-2 px-2 py-0.5 rounded-full bg-green-500 text-white text-[10px] font-bold">
                  -17%
                </span>
              </button>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Pricing Cards */}
      <section className="container-max mx-auto px-4 sm:px-6 lg:px-8 pb-20">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8 max-w-6xl mx-auto">
          {plans.map((plan, index) => (
            <motion.div
              key={plan.id}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className={cn(
                'relative rounded-3xl p-8 transition-all duration-300',
                plan.popular
                  ? 'bg-white dark:bg-dark-800 border-2 border-primary-500 shadow-neon scale-105 z-10'
                  : 'glass-card hover:shadow-xl'
              )}
            >
              {/* Popular Badge */}
              {plan.popular && (
                <div className="absolute -top-4 left-1/2 -translate-x-1/2">
                  <span className="px-4 py-1.5 rounded-full bg-gradient-to-r from-primary-500 to-accent-500 text-white text-sm font-semibold shadow-lg">
                    Most Popular
                  </span>
                </div>
              )}

              {/* Plan Header */}
              <div className="mb-6">
                <div className={cn('inline-flex p-2 rounded-xl bg-gradient-to-br text-white mb-4', plan.gradient)}>
                  <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 3v4M3 5h4M6 17v4m-2-2h4m5-16l2.286 6.857L21 12l-5.714 2.143L13 21l-2.286-6.857L5 12l5.714-2.143L13 3z" />
                  </svg>
                </div>
                <h3 className="text-2xl font-bold">{plan.name}</h3>
                <p className="text-sm text-dark-500 dark:text-dark-400 mt-1">{plan.description}</p>
              </div>

              {/* Price */}
              <div className="mb-6">
                <div className="flex items-baseline gap-1">
                  <span className="text-4xl font-bold">
                    ${billingPeriod === 'monthly' ? plan.price.monthly : (plan.price.yearly / 12).toFixed(2)}
                  </span>
                  {plan.price.monthly > 0 && (
                    <span className="text-dark-500 dark:text-dark-400 text-sm">/month</span>
                  )}
                </div>
                {billingPeriod === 'yearly' && plan.price.yearly > 0 && (
                  <p className="text-sm text-green-600 dark:text-green-400 mt-1">
                    ${plan.price.yearly}/year (save ${((plan.price.monthly * 12) - plan.price.yearly).toFixed(2)})
                  </p>
                )}
              </div>

              {/* CTA Button */}
              <Link
                href={plan.id === 'free' ? '/register' : '/register?plan=' + plan.id}
                className={cn(
                  'block w-full text-center py-3.5 rounded-xl font-semibold transition-all duration-300',
                  plan.popular
                    ? 'btn-primary'
                    : 'btn-secondary'
                )}
              >
                {plan.cta}
              </Link>

              {/* Features */}
              <div className="mt-8 space-y-3">
                <p className="text-xs font-semibold uppercase tracking-wider text-dark-500 dark:text-dark-400">
                  What&apos;s included:
                </p>
                {plan.features.map((feature, i) => (
                  <div key={i} className="flex items-start gap-3">
                    {feature.included ? (
                      <svg className={cn('w-5 h-5 flex-shrink-0 mt-0.5', feature.negative ? 'text-yellow-500' : 'text-green-500')} fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                      </svg>
                    ) : (
                      <svg className="w-5 h-5 flex-shrink-0 mt-0.5 text-dark-300 dark:text-dark-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                      </svg>
                    )}
                    <span className={cn(
                      'text-sm',
                      feature.included
                        ? 'text-dark-700 dark:text-dark-300'
                        : 'text-dark-400 dark:text-dark-600'
                    )}>
                      {feature.text}
                    </span>
                  </div>
                ))}
              </div>
            </motion.div>
          ))}
        </div>

        {/* Enterprise CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-16 max-w-4xl mx-auto p-8 rounded-3xl glass-card text-center"
        >
          <h3 className="text-2xl font-bold mb-2">Need a Custom Plan?</h3>
          <p className="text-dark-600 dark:text-dark-400 mb-6">
            For high-volume processing, custom integrations, or specific requirements, talk to our sales team.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link href="/contact" className="btn-primary">
              Contact Sales
            </Link>
            <Link href="/api-docs" className="btn-secondary">
              View API Docs
            </Link>
          </div>
        </motion.div>

        {/* FAQ Section */}
        <div className="mt-20 max-w-3xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="text-3xl font-bold mb-4">Frequently Asked Questions</h2>
            <p className="text-dark-600 dark:text-dark-400">
              Have questions? We&apos;ve got answers.
            </p>
          </motion.div>

          <div className="space-y-3">
            {faqs.map((faq, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.05 }}
                className="rounded-2xl border border-dark-200 dark:border-dark-700 overflow-hidden"
              >
                <button
                  onClick={() => setOpenFaq(openFaq === index ? null : index)}
                  className="w-full flex items-center justify-between p-5 text-left hover:bg-dark-50 dark:hover:bg-dark-800/50 transition-colors"
                >
                  <span className="font-medium pr-4">{faq.question}</span>
                  <svg
                    className={cn(
                      'w-5 h-5 flex-shrink-0 text-dark-400 transition-transform duration-300',
                      openFaq === index && 'rotate-180'
                    )}
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                  >
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                  </svg>
                </button>
                {openFaq === index && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    className="px-5 pb-5"
                  >
                    <p className="text-dark-600 dark:text-dark-400 text-sm leading-relaxed">
                      {faq.answer}
                    </p>
                  </motion.div>
                )}
              </motion.div>
            ))}
          </div>
        </div>

        {/* Money Back Guarantee */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-16 text-center"
        >
          <div className="inline-flex items-center gap-3 px-6 py-3 rounded-2xl bg-green-50 dark:bg-green-500/10 border border-green-200 dark:border-green-500/20">
            <svg className="w-8 h-8 text-green-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
            </svg>
            <div className="text-left">
              <p className="font-semibold text-green-800 dark:text-green-300">14-Day Money-Back Guarantee</p>
              <p className="text-sm text-green-600 dark:text-green-400">Not satisfied? Get a full refund, no questions asked.</p>
            </div>
          </div>
        </motion.div>
      </section>
    </div>
  );
}

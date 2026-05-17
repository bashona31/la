import Stripe from 'stripe';

export const stripe = new Stripe(process.env.STRIPE_SECRET_KEY!, {
  apiVersion: '2023-10-16',
  typescript: true,
});

export const PRICING_PLANS = [
  {
    id: 'free',
    name: 'Free',
    description: 'Perfect for trying out our AI background removal',
    price: { monthly: 0, yearly: 0 },
    features: [
      '5 images per month',
      'Standard quality (720p)',
      'Basic background options',
      'PNG download',
      'Watermark on exports',
    ],
    limits: {
      imagesPerMonth: 5,
      maxResolution: '720p',
      batchProcessing: false,
      apiAccess: false,
      prioritySupport: false,
    },
  },
  {
    id: 'pro',
    name: 'Pro',
    description: 'For professionals who need high-quality results',
    price: { monthly: 9.99, yearly: 99.99 },
    features: [
      '500 images per month',
      'HD quality (4K)',
      'All background options',
      'PNG & WebP download',
      'No watermark',
      'Batch processing (up to 50)',
      'Priority processing',
      'AI photo enhancer',
      'Email support',
    ],
    limits: {
      imagesPerMonth: 500,
      maxResolution: '4K',
      batchProcessing: true,
      apiAccess: false,
      prioritySupport: false,
    },
    popular: true,
    stripePriceId: {
      monthly: process.env.STRIPE_PRICE_PRO_MONTHLY || '',
      yearly: process.env.STRIPE_PRICE_PRO_YEARLY || '',
    },
  },
  {
    id: 'enterprise',
    name: 'Enterprise',
    description: 'Unlimited power for teams and businesses',
    price: { monthly: 29.99, yearly: 299.99 },
    features: [
      'Unlimited images',
      'Ultra HD quality (8K)',
      'All background options',
      'All format downloads',
      'No watermark',
      'Unlimited batch processing',
      'Priority processing',
      'Full AI suite access',
      'API access',
      'Dedicated support',
      'Custom integrations',
      'Team management',
    ],
    limits: {
      imagesPerMonth: -1,
      maxResolution: '8K',
      batchProcessing: true,
      apiAccess: true,
      prioritySupport: true,
    },
    stripePriceId: {
      monthly: process.env.STRIPE_PRICE_ENTERPRISE_MONTHLY || '',
      yearly: process.env.STRIPE_PRICE_ENTERPRISE_YEARLY || '',
    },
  },
];

export async function createCheckoutSession(
  priceId: string,
  customerId: string,
  successUrl: string,
  cancelUrl: string
) {
  const session = await stripe.checkout.sessions.create({
    customer: customerId,
    payment_method_types: ['card'],
    line_items: [{ price: priceId, quantity: 1 }],
    mode: 'subscription',
    success_url: successUrl,
    cancel_url: cancelUrl,
    allow_promotion_codes: true,
  });
  return session;
}

export async function createPortalSession(customerId: string, returnUrl: string) {
  const session = await stripe.billingPortal.sessions.create({
    customer: customerId,
    return_url: returnUrl,
  });
  return session;
}

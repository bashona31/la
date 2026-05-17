import { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Terms of Service',
  description: 'Terms and conditions for using BGRemover AI services.',
};

export default function TermsPage() {
  return (
    <div className="container-max mx-auto px-4 sm:px-6 lg:px-8 py-16 max-w-4xl">
      <h1 className="text-3xl sm:text-4xl font-bold mb-4">Terms of Service</h1>
      <p className="text-dark-500 dark:text-dark-400 mb-8">Last updated: December 20, 2024</p>

      <div className="prose prose-lg dark:prose-invert max-w-none space-y-8">
        <section>
          <h2 className="text-2xl font-semibold mb-4">1. Acceptance of Terms</h2>
          <p className="text-dark-600 dark:text-dark-400 leading-relaxed">
            By accessing or using BGRemover AI (&ldquo;the Service&rdquo;), you agree to be bound by these 
            Terms of Service. If you disagree with any part of these terms, you may not access the Service.
          </p>
        </section>

        <section>
          <h2 className="text-2xl font-semibold mb-4">2. Description of Service</h2>
          <p className="text-dark-600 dark:text-dark-400 leading-relaxed">
            BGRemover AI provides AI-powered image background removal, enhancement, and editing services 
            accessible through our web application and API. The Service includes free and paid subscription tiers.
          </p>
        </section>

        <section>
          <h2 className="text-2xl font-semibold mb-4">3. User Accounts</h2>
          <ul className="list-disc pl-6 space-y-2 text-dark-600 dark:text-dark-400">
            <li>You must provide accurate and complete information when creating an account</li>
            <li>You are responsible for maintaining the security of your account credentials</li>
            <li>You must be at least 13 years old to create an account</li>
            <li>One person or entity may not maintain more than one free account</li>
            <li>You are responsible for all activity that occurs under your account</li>
          </ul>
        </section>

        <section>
          <h2 className="text-2xl font-semibold mb-4">4. Acceptable Use</h2>
          <p className="text-dark-600 dark:text-dark-400 leading-relaxed mb-4">
            You agree not to use the Service to:
          </p>
          <ul className="list-disc pl-6 space-y-2 text-dark-600 dark:text-dark-400">
            <li>Process images that contain illegal, harmful, or offensive content</li>
            <li>Violate any applicable laws or regulations</li>
            <li>Infringe on intellectual property rights of others</li>
            <li>Attempt to reverse-engineer or extract our AI models</li>
            <li>Overload, disable, or impair the Service infrastructure</li>
            <li>Share API keys or account access with unauthorized parties</li>
            <li>Process images without proper rights or permissions</li>
          </ul>
        </section>

        <section>
          <h2 className="text-2xl font-semibold mb-4">5. Subscription & Payments</h2>
          <ul className="list-disc pl-6 space-y-2 text-dark-600 dark:text-dark-400">
            <li>Paid plans are billed in advance on a monthly or yearly basis</li>
            <li>Subscriptions automatically renew unless cancelled before the renewal date</li>
            <li>Refunds are available within 14 days of initial purchase</li>
            <li>Credits do not roll over to the next billing period</li>
            <li>Prices may change with 30 days notice to existing subscribers</li>
            <li>Failed payments may result in temporary suspension of paid features</li>
          </ul>
        </section>

        <section>
          <h2 className="text-2xl font-semibold mb-4">6. Intellectual Property</h2>
          <p className="text-dark-600 dark:text-dark-400 leading-relaxed">
            You retain all rights to your original images and processed outputs. 
            BGRemover AI retains all rights to its software, AI models, and documentation. 
            The Service grants you a limited, non-exclusive license to use the processed 
            images for any legal purpose.
          </p>
        </section>

        <section>
          <h2 className="text-2xl font-semibold mb-4">7. API Usage</h2>
          <ul className="list-disc pl-6 space-y-2 text-dark-600 dark:text-dark-400">
            <li>API access is subject to rate limits based on your subscription plan</li>
            <li>API keys are confidential and must not be shared publicly</li>
            <li>We may throttle or suspend API access if usage patterns indicate abuse</li>
            <li>API availability is provided on a best-effort basis</li>
          </ul>
        </section>

        <section>
          <h2 className="text-2xl font-semibold mb-4">8. Limitation of Liability</h2>
          <p className="text-dark-600 dark:text-dark-400 leading-relaxed">
            THE SERVICE IS PROVIDED &ldquo;AS IS&rdquo; WITHOUT WARRANTIES OF ANY KIND. 
            IN NO EVENT SHALL BGREMOVER AI BE LIABLE FOR ANY INDIRECT, INCIDENTAL, 
            SPECIAL, OR CONSEQUENTIAL DAMAGES ARISING FROM USE OF THE SERVICE. 
            OUR TOTAL LIABILITY SHALL NOT EXCEED THE AMOUNT PAID BY YOU IN THE 
            PRECEDING 12 MONTHS.
          </p>
        </section>

        <section>
          <h2 className="text-2xl font-semibold mb-4">9. Termination</h2>
          <p className="text-dark-600 dark:text-dark-400 leading-relaxed">
            We may terminate or suspend your account immediately, without prior notice, 
            for conduct that we believe violates these Terms or is harmful to other users, 
            us, or third parties, or for any other reason at our sole discretion.
          </p>
        </section>

        <section>
          <h2 className="text-2xl font-semibold mb-4">10. Changes to Terms</h2>
          <p className="text-dark-600 dark:text-dark-400 leading-relaxed">
            We reserve the right to modify these Terms at any time. We will notify users 
            of material changes via email or in-app notification at least 30 days before 
            the changes take effect.
          </p>
        </section>

        <section>
          <h2 className="text-2xl font-semibold mb-4">11. Contact</h2>
          <p className="text-dark-600 dark:text-dark-400 leading-relaxed">
            For questions about these Terms, contact us at{' '}
            <a href="mailto:legal@bgremover.ai" className="text-primary-600 dark:text-primary-400 hover:underline">
              legal@bgremover.ai
            </a>.
          </p>
        </section>
      </div>
    </div>
  );
}

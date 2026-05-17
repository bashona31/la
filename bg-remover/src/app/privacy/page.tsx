import { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Privacy Policy',
  description: 'Learn about how BGRemover AI collects, uses, and protects your personal information.',
};

export default function PrivacyPage() {
  return (
    <div className="container-max mx-auto px-4 sm:px-6 lg:px-8 py-16 max-w-4xl">
      <h1 className="text-3xl sm:text-4xl font-bold mb-4">Privacy Policy</h1>
      <p className="text-dark-500 dark:text-dark-400 mb-8">Last updated: December 20, 2024</p>

      <div className="prose prose-lg dark:prose-invert max-w-none space-y-8">
        <section>
          <h2 className="text-2xl font-semibold mb-4">1. Information We Collect</h2>
          <p className="text-dark-600 dark:text-dark-400 leading-relaxed mb-4">
            We collect information you provide directly to us, including:
          </p>
          <ul className="list-disc pl-6 space-y-2 text-dark-600 dark:text-dark-400">
            <li>Account information (name, email, password)</li>
            <li>Payment information (processed securely via Stripe)</li>
            <li>Images uploaded for processing (temporarily stored)</li>
            <li>Usage data and analytics</li>
            <li>Communication preferences</li>
          </ul>
        </section>

        <section>
          <h2 className="text-2xl font-semibold mb-4">2. How We Use Your Information</h2>
          <p className="text-dark-600 dark:text-dark-400 leading-relaxed mb-4">
            We use the information we collect to:
          </p>
          <ul className="list-disc pl-6 space-y-2 text-dark-600 dark:text-dark-400">
            <li>Provide, maintain, and improve our services</li>
            <li>Process transactions and send related information</li>
            <li>Send technical notices, updates, and support messages</li>
            <li>Respond to your comments, questions, and requests</li>
            <li>Monitor and analyze trends, usage, and activities</li>
            <li>Detect, investigate, and prevent fraudulent activities</li>
          </ul>
        </section>

        <section>
          <h2 className="text-2xl font-semibold mb-4">3. Image Data Handling</h2>
          <p className="text-dark-600 dark:text-dark-400 leading-relaxed mb-4">
            We take your image privacy seriously:
          </p>
          <ul className="list-disc pl-6 space-y-2 text-dark-600 dark:text-dark-400">
            <li>Images are processed in memory and not permanently stored on our servers unless you choose to save them</li>
            <li>Processed images are automatically deleted within 24 hours if not saved</li>
            <li>We do not use your images to train AI models without explicit consent</li>
            <li>All image transfers are encrypted using TLS 1.3</li>
          </ul>
        </section>

        <section>
          <h2 className="text-2xl font-semibold mb-4">4. Data Security</h2>
          <p className="text-dark-600 dark:text-dark-400 leading-relaxed">
            We implement industry-standard security measures including 256-bit SSL encryption, 
            secure data centers, regular security audits, and strict access controls. 
            Payment data is handled entirely by Stripe and never touches our servers.
          </p>
        </section>

        <section>
          <h2 className="text-2xl font-semibold mb-4">5. Data Sharing</h2>
          <p className="text-dark-600 dark:text-dark-400 leading-relaxed">
            We do not sell, trade, or rent your personal information to third parties. 
            We may share information with trusted service providers who assist in operating 
            our platform (Stripe for payments, Firebase for authentication, Cloudinary for 
            image hosting) under strict data processing agreements.
          </p>
        </section>

        <section>
          <h2 className="text-2xl font-semibold mb-4">6. Your Rights</h2>
          <p className="text-dark-600 dark:text-dark-400 leading-relaxed mb-4">
            Under GDPR and CCPA, you have the right to:
          </p>
          <ul className="list-disc pl-6 space-y-2 text-dark-600 dark:text-dark-400">
            <li>Access your personal data</li>
            <li>Correct inaccurate data</li>
            <li>Delete your account and associated data</li>
            <li>Export your data in a portable format</li>
            <li>Opt out of marketing communications</li>
            <li>Restrict processing of your data</li>
          </ul>
        </section>

        <section>
          <h2 className="text-2xl font-semibold mb-4">7. Cookies</h2>
          <p className="text-dark-600 dark:text-dark-400 leading-relaxed">
            We use essential cookies for authentication and preferences, and optional 
            analytics cookies to improve our service. You can manage cookie preferences 
            in your browser settings.
          </p>
        </section>

        <section>
          <h2 className="text-2xl font-semibold mb-4">8. Contact Us</h2>
          <p className="text-dark-600 dark:text-dark-400 leading-relaxed">
            If you have questions about this Privacy Policy, please contact us at{' '}
            <a href="mailto:privacy@bgremover.ai" className="text-primary-600 dark:text-primary-400 hover:underline">
              privacy@bgremover.ai
            </a>
            {' '}or through our contact page.
          </p>
        </section>
      </div>
    </div>
  );
}

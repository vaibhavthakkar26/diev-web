'use client';

import React from 'react';

const PrivacyPolicy = () => {
  return (
    <div className="min-h-screen bg-white">
      {/* Hero Section */}
      <section className="bg-black text-white py-16">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 mt-18 pb-10">
          <div className='grid grid-cols-1 items-center'>
            <div className="text-center">
              <h1 className="text-4xl md:text-5xl font-bold mb-6">Privacy Policy</h1>
              <p className="text-xl text-gray-300 max-w-3xl mx-auto">
                Learn how we collect, use, and protect your personal information when you use our services and electric vehicles.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Privacy Content */}
      <section className="py-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-white rounded-xl p-8 shadow-sm">
            <div className="space-y-8">
              {/* Introduction */}
              <div>
                <h2 className="text-2xl font-bold text-gray-900 mb-4">1. Information We Collect</h2>
                <ul className="list-disc pl-6 space-y-2 text-gray-600">
                  <li>Personal information (name, email, phone number)</li>
                  <li>Vehicle usage data and telemetry</li>
                  <li>Payment and billing information</li>
                  <li>Location data for charging services</li>
                  <li>Device and browser information</li>
                </ul>
              </div>

              {/* How We Use Information */}
              <div>
                <h2 className="text-2xl font-bold text-gray-900 mb-4">2. How We Use Your Information</h2>
                <ul className="list-disc pl-6 space-y-2 text-gray-600">
                  <li>To provide and maintain our services</li>
                  <li>To process your vehicle purchases and reservations</li>
                  <li>To improve our products and services</li>
                  <li>To communicate with you about updates and offers</li>
                  <li>To ensure vehicle safety and performance</li>
                </ul>
              </div>

              {/* Data Sharing */}
              <div>
                <h2 className="text-2xl font-bold text-gray-900 mb-4">3. Information Sharing</h2>
                <ul className="list-disc pl-6 space-y-2 text-gray-600">
                  <li>We share data with service providers and partners</li>
                  <li>Information may be shared for legal compliance</li>
                  <li>Data is shared with charging network providers</li>
                  <li>We do not sell your personal information</li>
                  <li>Third-party service providers are bound by confidentiality</li>
                </ul>
              </div>

              {/* Data Security */}
              <div>
                <h2 className="text-2xl font-bold text-gray-900 mb-4">4. Data Security</h2>
                <ul className="list-disc pl-6 space-y-2 text-gray-600">
                  <li>We implement industry-standard security measures</li>
                  <li>Data is encrypted during transmission and storage</li>
                  <li>Regular security audits and updates</li>
                  <li>Access to personal data is strictly controlled</li>
                  <li>We monitor for potential security breaches</li>
                </ul>
              </div>

              {/* Your Rights */}
              <div>
                <h2 className="text-2xl font-bold text-gray-900 mb-4">5. Your Rights</h2>
                <ul className="list-disc pl-6 space-y-2 text-gray-600">
                  <li>Access your personal information</li>
                  <li>Request corrections to your data</li>
                  <li>Delete your account and associated data</li>
                  <li>Opt-out of marketing communications</li>
                  <li>Export your data in a portable format</li>
                </ul>
              </div>

              {/* Cookies */}
              <div>
                <h2 className="text-2xl font-bold text-gray-900 mb-4">6. Cookies and Tracking</h2>
                <ul className="list-disc pl-6 space-y-2 text-gray-600">
                  <li>We use cookies to improve user experience</li>
                  <li>Essential cookies for website functionality</li>
                  <li>Analytics cookies to understand usage patterns</li>
                  <li>Marketing cookies for personalized content</li>
                  <li>You can control cookie preferences in your browser</li>
                </ul>
              </div>

              {/* Children's Privacy */}
              <div>
                <h2 className="text-2xl font-bold text-gray-900 mb-4">7. Children's Privacy</h2>
                <p className="text-gray-600">
                  Our services are not intended for children under 13 years of age. We do not knowingly collect personal information from children under 13.
                </p>
              </div>

              {/* International Data Transfers */}
              <div>
                <h2 className="text-2xl font-bold text-gray-900 mb-4">8. International Data Transfers</h2>
                <p className="text-gray-600">
                  Your information may be transferred to and processed in countries other than your country of residence. We ensure appropriate safeguards are in place for such transfers.
                </p>
              </div>

              {/* Contact Information */}
              <div>
                <h2 className="text-2xl font-bold text-gray-900 mb-4">9. Contact Us</h2>
                <p className="text-gray-600">
                  For any privacy-related questions or concerns, please contact our Data Protection Officer:
                </p>
                <ul className="list-disc pl-6 space-y-2 text-gray-600 mt-2">
                  <li>Email: privacy@evcompany.com</li>
                  <li>Phone: +1 (800) PRIVACY</li>
                  <li>Address: 123 EV Street, Green City, GC 12345</li>
                </ul>
              </div>

              {/* Last Updated */}
              <div className="pt-8 border-t border-gray-200">
                <p className="text-gray-500 text-sm">
                  Last updated: {new Date().toLocaleDateString()}
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default PrivacyPolicy; 
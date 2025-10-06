'use client';

import React from 'react';

const privacyPolicySections = [
  {
    title: '',
    content: [
      {
        type: 'text',
        text: `DIEV (“we,” “our,” or “us”) is committed to protecting your privacy. This Privacy Policy explains how we collect, use, and protect your personal information when you visit our website at www.diev.in (the “Website”). By using our Website, you consent to the practices described in this Privacy Policy.`,
      },
    ],
  },
  {
    title: '1. Information We Collect',
    content: [
      {
        type: 'text',
        text: `1.1 Information You Provide`,
      },
      {
        type: 'list',
        items: [
          'Create an account.',
          'Sign up for our newsletter.',
          'Make a purchase.',
          'Contact us via email at contact@diev.in.',
        ],
      },
      {
        type: 'text',
        text: `This information may include your name, email address, phone number, billing and shipping addresses, and payment details.`,
      },
      {
        type: 'text',
        text: `1.2 Information Collected Automatically`,
      },
      {
        type: 'list',
        items: [
          'IP address.',
          'Browser type and version.',
          'Device type.',
          'Pages visited and time spent on the Website.',
          'Referring website or search engine.',
        ],
      },
      {
        type: 'text',
        text: `We use cookies and similar technologies to collect this information. You can manage your cookie preferences in your browser settings.`,
      },
    ],
  },
  {
    title: '2. How We Use Your Information',
    content: [
      {
        type: 'list',
        items: [
          'Provide and manage our services.',
          'Process transactions and send order confirmations.',
          'Respond to your inquiries and provide customer support.',
          'Send promotional emails, if you have opted in.',
          'Improve the functionality and user experience of our Website.',
          'Comply with legal obligations.',
        ],
      },
    ],
  },
  {
    title: '3. How We Share Your Information',
    content: [
      {
        type: 'text',
        text: `We do not sell or rent your personal information to third parties. However, we may share your information with:`,
      },
      {
        type: 'list',
        items: [
          'Service Providers: Third-party vendors who help us operate our Website, process payments, or provide marketing services.',
          'Legal Authorities: When required by law or to protect our rights, property, or safety.',
          'Business Transfers: In the event of a merger, sale, or transfer of assets, your information may be transferred to the acquiring entity.',
        ],
      },
    ],
  },
  {
    title: '4. Your Privacy Choices',
    content: [
      {
        type: 'text',
        text: '4.1 Access and Update',
      },
      {
        type: 'text',
        text: 'You can access and update your personal information by logging into your account or contacting us at contact@diev.in.',
      },
      {
        type: 'text',
        text: '4.2 Opt-Out',
      },
      {
        type: 'text',
        text: 'You can opt out of receiving promotional emails by clicking the “unsubscribe” link or contacting us directly.',
      },
      {
        type: 'text',
        text: '4.3 Cookie Preferences',
      },
      {
        type: 'text',
        text: 'You can manage cookie preferences through your browser settings. Disabling cookies may affect website functionality.',
      },
    ],
  },
  {
    title: '5. Data Security',
    content: [
      {
        type: 'text',
        text: `We implement appropriate technical and organizational measures to protect your personal information. However, no method of transmission over the internet or electronic storage is 100% secure.`,
      },
    ],
  },
  {
    title: '6. Third-Party Links',
    content: [
      {
        type: 'text',
        text: `Our Website may contain links to third-party websites. We are not responsible for the privacy practices or content of those sites. Please review their policies before providing personal info.`,
      },
    ],
  },
  {
    title: `7. Children’s Privacy`,
    content: [
      {
        type: 'text',
        text: `Our Website is not intended for children under 13. If you believe a child has provided us with personal information, contact us at contact@diev.in.`,
      },
    ],
  },
  {
    title: '8. Changes to This Privacy Policy',
    content: [
      {
        type: 'text',
        text: `We may update this Privacy Policy from time to time. Continued use after changes means you accept the updated policy.`,
      },
    ],
  },
  {
    title: '9. Contact Us',
    content: [
      {
        type: 'text',
        text: `If you have questions or concerns about this Privacy Policy or our data practices, contact us at:`,
      },
      {
        type: 'list',
        items: ['Email: contact@diev.in'],
      },
    ],
  },
];

function PrivacyPolicyPage() {
  return (
    <div className="min-h-screen bg-white">
      {/* Hero Section */}
      <section className="bg-black text-white py-32">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 className="text-4xl md:text-5xl font-bold mb-6">Privacy Policy</h1>
            <p className="text-xl text-gray-300 max-w-3xl mx-auto">
              Learn how we collect, use, and protect your personal information when you use our services.
            </p>
          </div>
        </div>
      </section>

      {/* Policy Content */}
      <section className="py-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-white rounded-xl p-8 shadow-sm">
            <div className="space-y-8">
              {privacyPolicySections.map((section, index) => (
                <div key={index}>
                  {section.title && (
                    <h2 className="text-2xl font-semibold text-black mb-4">{section.title}</h2>
                  )}
                  {section.content.map((block, idx) =>
                    block.type === 'text' ? (
                      <p key={idx} className="text-gray-600 font-semibold mb-2">
                        {block.text}
                      </p>
                    ) : (
                      <ul key={idx} className="list-disc pl-6 space-y-2 text-gray-600 mb-2">
                        {block?.items?.map((item, liIdx) => (
                          <li key={liIdx}>{item}</li>
                        ))}
                      </ul>
                    )
                  )}
                </div>
              ))}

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
}

export default PrivacyPolicyPage;

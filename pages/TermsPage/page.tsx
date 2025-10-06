"use client";

import React from "react";

const termsConditionsContent = [
  {
    title: '',
    content: [
      `For the purpose of these Terms and Conditions, the term “we”, “us”, “our” used anywhere on this page shall mean DENJI MOTORS PRIVATE LIMITED, whose registered/operational office is SURVEY NO 367/ 7 /A PLOTE NO. 203/2/1, OPP SEPAL ELEGANT 4 ZUNDAL GANDHINAGAR Gandhi Nagar GUJARAT 382421. “you”, “your”, “user”, “visitor” shall mean any natural or legal person who is visiting our website and/or agreed to purchase from us.`,
      `Your use of the website and/or purchase from us are governed by the following Terms and Conditions:`,
    ],
  },
  {
    title: '',
    content: [
      `• The content of the pages of this website is subject to change without notice.`,
      `• Neither we nor any third parties provide any warranty or guarantee as to the accuracy, timeliness, performance, completeness or suitability of the information and materials found or offered on this website for any particular purpose. You acknowledge that such information and materials may contain inaccuracies or errors and we expressly exclude liability for any such inaccuracies or errors to the fullest extent permitted by law.`,
      `• Your use of any information or materials on our website and/or product pages is entirely at your own risk, for which we shall not be liable. It shall be your own responsibility to ensure that any products, services or information available through our website and/or product pages meet your specific requirements.`,
      `• Our website contains material which is owned by or licensed to us. This material includes, but is not limited to, the design, layout, look, appearance and graphics. Reproduction is prohibited other than in accordance with the copyright notice, which forms part of these terms and conditions.`,
      `• All trademarks reproduced in our website which are not the property of, or licensed to, the operator are acknowledged on the website.`,
      `• Unauthorized use of information provided by us shall give rise to a claim for damages and/or be a criminal offense.`,
      `• From time to time our website may also include links to other websites. These links are provided for your convenience to provide further information.`,
      `• You may not create a link to our website from another website or document without DENJI MOTORS PRIVATE LIMITED’s prior written consent.`,
      `• Any dispute arising out of use of our website and/or purchase with us and/or any engagement with us is subject to the laws of India.`,
      `• We shall be under no liability whatsoever in respect of any loss or damage arising directly or indirectly out of the decline of authorization for any Transaction, on account of the Cardholder having exceeded the preset limit mutually agreed by us with our acquiring bank from time to time.`,
    ],
  },
];


const TermsAndConditions = () => {
  return (
    <div className="min-h-screen bg-white">
      {/* Hero Section */}
      <section className="bg-black text-white py-16">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 mt-18 pb-10">
          <div className="text-center">
            <h1 className="text-4xl md:text-5xl font-bold mb-6">Terms & Conditions</h1>
            <p className="text-xl text-gray-300 max-w-3xl mx-auto">
              Please read these terms carefully before using our website or services.
            </p>
          </div>
        </div>
      </section>

      {/* Terms Content */}
      <section className="py-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-white rounded-xl p-8 shadow-sm">
            <div className="space-y-8">
              {termsConditionsContent.map((section, index) => (
                <div key={index}>
                  {section.title && (
                    <h2 className="text-2xl font-bold text-gray-900 mb-4">{section.title}</h2>
                  )}
                  {section.content.map((paragraph, pIndex) => (
                    <p key={pIndex} className="text-gray-600 mb-2">
                      {paragraph.startsWith('•') ? (
                        <li className="list-disc ml-5">{paragraph.slice(1).trim()}</li>
                      ) : (
                        paragraph
                      )}
                    </p>
                  ))}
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
};
export default TermsAndConditions;

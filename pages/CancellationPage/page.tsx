'use client';

import React from 'react';

const cancellationContent = {
  intro: `DENJI MOTORS PRIVATE LIMITED believes in helping its customers as far as possible, and has therefore a liberal cancellation policy. Under this policy:`,
  points: [
    `Cancellations will be considered only if the request is made within **7 days** of placing the order. However, the cancellation request may not be entertained if the orders have been communicated to the vendors/merchants and they have initiated the shipping process.`,
    `**DENJI MOTORS PRIVATE LIMITED** does not accept cancellation requests for perishable items like flowers, eatables, etc. However, refund/replacement can be made if the customer establishes that the quality of product delivered is not good.`,
    `In case of receipt of damaged or defective items, please report the same to our Customer Service team. The request will be entertained once the merchant has checked and confirmed the issue. This should be reported within **7 days** of receiving the product.`,
    `If you feel that the product received is not as shown on the site or as per your expectations, you must bring it to the notice of our customer service within **7 days** of receiving the product. The Customer Service Team will review and take an appropriate decision.`,
    `For products that come with a manufacturer warranty, please refer such issues directly to the manufacturer.`,
    `In case of any **Refunds** approved by **DENJI MOTORS PRIVATE LIMITED**, it will take **7 days** for the refund to be processed and credited back to the customer.`,
  ],
};

function CancellationPage() {
  return (
    <div className="min-h-screen bg-white">
      {/* Hero Section */}
      <section className="bg-black text-white py-16">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 mt-18 pb-10">
          <div className="grid grid-cols-1 items-center">
            <div className="text-center">
              <h1 className="text-4xl md:text-5xl font-bold mb-6">
                Cancellations & Refunds
              </h1>
              <p className="text-xl text-gray-300 max-w-3xl mx-auto">
                Learn about our cancellation and refund policies before making a purchase.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Content Section */}
      <section className="py-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-white rounded-xl p-8 shadow-sm">
            <div className="space-y-6 text-gray-700 leading-relaxed">
              <p dangerouslySetInnerHTML={{ __html: cancellationContent.intro.replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>') }} />

              <ul className="list-disc pl-6 space-y-2">
                {cancellationContent.points.map((point, index) => (
                  <li
                    key={index}
                    dangerouslySetInnerHTML={{
                      __html: point.replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>'),
                    }}
                  />
                ))}
              </ul>

              <p className="text-sm text-gray-500 pt-8 border-t border-gray-200">
                Last updated: {new Date().toLocaleDateString()}
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

export default CancellationPage;

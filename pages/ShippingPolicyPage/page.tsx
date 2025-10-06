import React from "react";

function ShippingPolicyPage() {
  return (
    <div className="min-h-screen bg-white">
      {/* Hero Section */}
      <section className="bg-black text-white py-16">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 mt-18 pb-10">
          <div className="grid grid-cols-1 items-center">
            <div className="text-center">
              <h1 className="text-4xl md:text-5xl font-bold mb-6">
                Shipping Policy
              </h1>
              <p className="text-xl text-gray-300 max-w-3xl mx-auto">
                Understand our shipping practices, delivery times, and policies
                for your electric vehicle purchases.
              </p>
            </div>
          </div>
        </div>
      </section>
      <section className="py-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-white rounded-xl p-8 shadow-sm">
            <div className="space-y-8">
              <div>
                    <h2 className="text-2xl font-bold text-gray-900 mb-4">
                         Shipping & Delivery
                    </h2>   
                    <p className="text-gray-600">
                       for international buyers, orders are shipped and delivered through registered international courier companies and/or International speed post only. For domestic buyers, orders are shipped through registered domestic courier companies and /or speed post only. Orders are shipped within 0-4 days or as per the delivery date agreed at the time of order confirmation and delivering of the shipment subject to Courier Company / post office norms. DENJI MOTORS PRIVATE LIMITED is not liable for any delay in delivery by the courier company / postal authorities and only guarantees to hand over the consignment to the courier company or postal authorities within 0-4 days from the date of the order and payment or as per the delivery date agreed at the time of order confirmation. Delivery of all orders will be to the address provided by the buyer. Delivery of our services will be confirmed on your mail ID as specified during registration. For any issues in utilizing our services you may contact our helpdesk on 9712914934 or Shishir.bhatia@diev.in
                    </p>
              </div>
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

export default ShippingPolicyPage;

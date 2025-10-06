import { SendHorizontal } from 'lucide-react'
import React from 'react'

const BlogCTASection = () => {
  return (
    <div>
         <section className="px-4 sm:px-6 lg:px-8 py-8">
        <div className="max-w-4xl mx-auto">
          <div className="bg-white rounded-3xl p-12 text-center border-2 border-gray-300 shadow-lg">
            <h3 className="text-3xl font-bold text-black mb-4">Stay Updated</h3>
            <p className="text-gray-600 mb-8 max-w-xl mx-auto text-lg">
              Subscribe to our newsletter and get the latest insights on
              electric mobility delivered to your inbox.
            </p>
            <div className="max-w-md mx-auto">
              <div className="relative">
                <input
                  type="email"
                  placeholder="Enter your email"
                  className="w-full pl-6 pr-16 py-4 bg-gray-50 border-2 border-gray-300 rounded-full focus:outline-none focus:ring-2 focus:ring-black focus:border-transparent text-gray-900 placeholder-gray-500"
                />
                <button className="absolute right-2 top-1/2 transform -translate-y-1/2 bg-black hover:bg-gray-800 text-white w-10 h-10 rounded-full flex items-center justify-center transition-all duration-300 shadow-sm hover:shadow-md">
                  <SendHorizontal />
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}

export default BlogCTASection
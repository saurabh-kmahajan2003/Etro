import React from 'react';
import { Link } from 'react-router-dom';

const ElegantFashionHero = () => {
  return (
    <div className="min-h-screen bg-white relative overflow-hidden">
      {/* Subtle Background Pattern */}
      <div className="absolute inset-0 bg-[linear-gradient(45deg,#fafafa_25%,transparent_25%),linear-gradient(-45deg,#fafafa_25%,transparent_25%),linear-gradient(45deg,transparent_75%,#fafafa_75%),linear-gradient(-45deg,transparent_75%,#fafafa_75%)] bg-[size:20px_20px] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_50%,black,transparent)]"></div>
      
      {/* Accent Gradients */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-gradient-to-br from-rose-50/40 to-amber-50/40 rounded-full blur-3xl"></div>
      <div className="absolute bottom-0 left-0 w-80 h-80 bg-gradient-to-tr from-stone-50/30 to-slate-50/30 rounded-full blur-3xl"></div>

      <div className="relative max-w-6xl mx-auto px-6 py-6">
        

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center min-h-[70vh]">
          
          {/* Text Content - Left Side */}
          <div className="lg:col-span-5 space-y-8">
            <div className="space-y-6">
              {/* Subtle Badge */}
              <div className="inline-flex items-center px-3 py-1.5 rounded-full bg-gray-100/80 backdrop-blur-sm border border-gray-200">
                <span className="text-xs text-gray-600 tracking-wider font-medium">SPRING '24 COLLECTION</span>
              </div>
              
              {/* Refined Headline */}
              <div className="space-y-4">
                <h1 className="text-4xl md:text-5xl font-light text-gray-900 leading-tight tracking-tight">
                  Timeless Elegance
                  <span className="block text-gray-700 mt-2">Reimagined</span>
              </h1>
              
                <p className="text-lg text-gray-600 leading-relaxed max-w-md font-light">
                  Curated pieces that celebrate feminine grace. Where quality craftsmanship meets modern sophistication.
              </p>
              </div>
            </div>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-3">
              <Link to="/shop" className="bg-gray-900 text-white px-8 py-3.5 rounded-sm font-medium text-sm tracking-wide hover:bg-gray-800 transition-all duration-300 transform hover:-translate-y-0.5 shadow-sm hover:shadow-md inline-block">
                DISCOVER COLLECTION
              </Link>
              
              <Link to="/category/new-arrivals" className="border border-gray-300 text-gray-700 px-8 py-3.5 rounded-sm font-medium text-sm tracking-wide hover:border-gray-400 hover:text-gray-900 transition-all duration-300 transform hover:-translate-y-0.5 inline-block">
                VIEW LOOKBOOK
              </Link>
            </div>

            {/* Refined Stats */}
            <div className="flex items-center space-x-8 pt-6 border-t border-gray-100">
              {[
                { number: '18K+', label: 'Styled' },
                { number: '4.8', label: 'Rating' },
                { number: '50+', label: 'Designers' },
                { number: '200+', label: 'Pieces' }
              ].map((stat, index) => (
                <div key={index} className="text-center">
                  <div className="text-base font-medium text-gray-900">{stat.number}</div>
                  <div className="text-xs text-gray-500 font-light tracking-wide mt-1">{stat.label}</div>
              </div>
              ))}
            </div>
          </div>

          {/* Visual Elements - Right Side */}
          <div className="lg:col-span-7 relative">
            {/* Main Visual Container */}
            <div className="relative grid grid-cols-2 gap-6">
              
              {/* Column 1 */}
              <div className="space-y-6">
                {/* Featured Product Card */}
                <div className="bg-white rounded-sm shadow-sm border border-gray-100 p-6 transform hover:-translate-y-1 transition-all duration-500">
                  <div className="aspect-[3/4] bg-gradient-to-br from-rose-50 to-amber-50 rounded-sm mb-4 flex items-center justify-center">
                    <div className="text-center">
                      <div className="w-16 h-16 bg-rose-200 rounded-full mx-auto mb-3"></div>
                      <span className="text-xs text-gray-600 font-light">ESSENTIAL DRESS</span>
                    </div>
                  </div>
                  <div className="text-center">
                    <h3 className="text-sm font-medium text-gray-900 mb-1">Linen Midi Dress</h3>
                    <p className="text-xs text-gray-500 font-light">$248</p>
                  </div>
                </div>

                {/* Style Tip */}
                <div className="bg-gradient-to-br from-gray-900 to-gray-800 text-white p-5 rounded-sm">
                  <h4 className="text-sm font-medium mb-2">Style Tip</h4>
                  <p className="text-xs text-gray-300 font-light leading-relaxed">
                    Layer delicate jewelry with structured pieces for balanced elegance.
                  </p>
                </div>
              </div>

              {/* Column 2 */}
              <div className="space-y-6 pt-12">
                {/* New Arrival Badge */}
                <div className="bg-white rounded-sm shadow-sm border border-gray-100 p-5">
                  <div className="flex items-center justify-between mb-4">
                    <span className="text-xs font-medium text-gray-900">NEW ARRIVALS</span>
                    <span className="text-xs text-rose-600 font-medium">-30%</span>
                  </div>
                  <div className="aspect-[4/3] bg-gradient-to-br from-stone-100 to-slate-100 rounded-sm flex items-center justify-center">
                    <span className="text-xs text-gray-500 font-light">Spring Collection</span>
                </div>
                </div>

                {/* Testimonial */}
                <div className="bg-white rounded-sm shadow-sm border border-gray-100 p-5">
                  <div className="flex items-center space-x-3 mb-3">
                    <div className="w-8 h-8 bg-gradient-to-br from-rose-200 to-amber-200 rounded-full"></div>
                    <div>
                      <div className="text-xs font-medium text-gray-900">Sarah M.</div>
                      <div className="flex space-x-1">
                        {[...Array(5)].map((_, i) => (
                          <svg key={i} className="w-3 h-3 text-amber-400" fill="currentColor" viewBox="0 0 20 20">
                            <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z"/>
                          </svg>
                        ))}
                      </div>
                    </div>
                  </div>
                  <p className="text-xs text-gray-600 font-light leading-relaxed">
                    "The quality and fit are exceptional. My go-to for elegant everyday wear."
                  </p>
                </div>
              </div>
            </div>

            {/* Floating Elements */}
            <div className="absolute -top-4 -right-4 bg-white/80 backdrop-blur-sm p-3 rounded-sm shadow-lg border border-white/20">
              <div className="text-xs font-medium text-gray-900">Free Shipping</div>
              <div className="text-xs text-gray-500">Over $200</div>
            </div>

            <div className="absolute -bottom-4 -left-4 bg-rose-500 text-white p-3 rounded-sm shadow-lg">
              <div className="text-xs font-medium">Sustainable</div>
              <div className="text-xs opacity-90">Ethically Made</div>
            </div>
        </div>
      </div>

        {/* Bottom Indicator */}
        <div className="text-center mt-12">
          <div className="inline-flex flex-col items-center space-y-2">
            <span className="text-xs text-gray-500 font-light tracking-widest">SCROLL</span>
            <div className="w-px h-8 bg-gray-300"></div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ElegantFashionHero;
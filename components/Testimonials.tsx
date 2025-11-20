
import React from 'react';

const Testimonials: React.FC = () => {
  return (
    <section className="py-16 md:py-24 bg-gradient-to-br from-pink-50 to-white">
      <div className="container mx-auto px-4 max-w-7xl">
        <div className="text-center mb-12 md:mb-16">
          <h2 className="text-4xl md:text-5xl font-extrabold text-gray-900 leading-tight">What Our Customers Say</h2>
          <p className="mt-4 text-xl text-gray-600 max-w-2xl mx-auto">Hear from the wonderful people who adore their Chic Boutique pieces.</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 md:gap-12 items-stretch">
          {/* Featured Testimonial (Larger, central) */}
          <div className="lg:col-span-2 bg-white p-8 md:p-10 rounded-3xl shadow-xl border border-gray-100 transform hover:scale-[1.01] transition-transform duration-300 ease-in-out relative flex flex-col justify-between h-full">
            <div className="absolute top-6 left-6 md:top-8 md:left-8 text-6xl md:text-7xl text-pink-200 font-serif opacity-70">“</div>
            <div className="flex-grow z-10 relative">
              <p className="text-xl md:text-2xl font-semibold text-gray-800 leading-relaxed mb-6 italic">
                "Chic Boutique has completely transformed my wardrobe! The quality is unmatched, and every piece feels so special and unique. I always receive compliments when I wear their designs. It’s more than just clothing; it’s an experience in elegance and confidence. Truly a gem!"
              </p>
            </div>
            <div className="flex items-center mt-6">
              <img className="w-20 h-20 md:w-24 md:h-24 rounded-full object-cover border-4 border-pink-100 shadow-md" src="https://i.pravatar.cc/150?img=49" alt="Sarah J. Avatar" />
              <div className="ml-6">
                <p className="text-lg md:text-xl font-bold text-gray-900">Sarah J.</p>
                <p className="text-md text-gray-600">Fashion Blogger & Stylist</p>
                <div className="flex text-yellow-500 mt-1">
                  ⭐⭐⭐⭐⭐
                </div>
              </div>
            </div>
          </div>

          {/* Supporting Testimonials (Stacked on small screens, beside on large) */}
          <div className="lg:col-span-1 grid grid-cols-1 gap-8 md:gap-12">
            {/* Testimonial 1 */}
            <div className="bg-white p-6 md:p-8 rounded-3xl shadow-lg border border-gray-100 transform hover:scale-[1.02] transition-transform duration-300 ease-in-out flex flex-col justify-between h-full">
              <p className="text-md md:text-lg text-gray-700 leading-relaxed mb-4 italic">
                "I absolutely adore my new dress from Chic Boutique! The fabric is luxurious, and the fit is simply perfect. Every detail screams quality. It's my new go-to for special occasions."
              </p>
              <div className="flex items-center mt-4">
                <img className="w-16 h-16 rounded-full object-cover border-3 border-purple-100 shadow-sm" src="https://i.pravatar.cc/150?img=22" alt="Emily R. Avatar" />
                <div className="ml-4">
                  <p className="text-md font-bold text-gray-900">Emily R.</p>
                  <p className="text-sm text-gray-500">Entrepreneur</p>
                  <div className="flex text-yellow-500 mt-1">
                    ⭐⭐⭐⭐⭐
                  </div>
                </div>
              </div>
            </div>

            {/* Testimonial 2 */}
            <div className="bg-white p-6 md:p-8 rounded-3xl shadow-lg border border-gray-100 transform hover:scale-[1.02] transition-transform duration-300 ease-in-out flex flex-col justify-between h-full">
              <p className="text-md md:text-lg text-gray-700 leading-relaxed mb-4 italic">
                "Finding unique, high-fashion pieces can be a challenge, but Chic Boutique always delivers. Their collection is thoughtfully curated, and I appreciate the sustainable practices. Highly recommended for sophisticated style!"
              </p>
              <div className="flex items-center mt-4">
                <img className="w-16 h-16 rounded-full object-cover border-3 border-teal-100 shadow-sm" src="https://i.pravatar.cc/150?img=35" alt="Olivia M. Avatar" />
                <div className="ml-4">
                  <p className="text-md font-bold text-gray-900">Olivia M.</p>
                  <p className="text-sm text-gray-500">Art Curator</p>
                  <div className="flex text-yellow-500 mt-1">
                    ⭐⭐⭐⭐⭐
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Testimonials;

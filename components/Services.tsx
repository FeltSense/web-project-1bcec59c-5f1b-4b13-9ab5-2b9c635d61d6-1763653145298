import Image from "next/image";
import { Shirt, Layers, GalleryHorizontal, UserCog } from "lucide-react";

export default function Services() {
  return (
    <section className="py-16 md:py-24 bg-gray-50">
      <div className="container mx-auto px-4">
        <h2 className="text-4xl md:text-5xl font-extrabold text-center text-gray-900 mb-12 md:mb-16 tracking-tight">
          Our Chic Boutique Experience
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8">
          {/* Featured Card: Seasonal Collection Showcase */}
          <div className="md:col-span-2 lg:col-span-2 row-span-2 bg-gradient-to-br from-purple-100 to-pink-100 rounded-3xl shadow-xl overflow-hidden transform transition-all duration-300 hover:scale-[1.01] hover:shadow-2xl flex flex-col justify-end p-8 relative">
            <Image
              src="https://images.unsplash.com/photo-1543163521-1bf539c55dd2?q=80&w=2900&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
              alt="New Seasonal Collection"
              width={1200}
              height={800}
              className="absolute inset-0 w-full h-full object-cover z-0 opacity-80 rounded-3xl"
            />
            <div className="relative z-10 text-white pt-20">
              <h3 className="text-3xl md:text-4xl font-bold mb-3 drop-shadow-lg leading-tight">
                Discover Our New Seasonal Collection
              </h3>
              <p className="text-lg mb-6 drop-shadow-md max-w-lg">
                Be the first to explore the latest trends and exclusive designs for the upcoming season.
              </p>
              <button className="inline-flex items-center px-6 py-3 bg-white text-gray-900 font-semibold rounded-full shadow-md hover:bg-gray-100 transition-colors duration-300 transform hover:-translate-y-0.5">
                Shop Now
                <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="ml-2"><path d="M5 12h14"/><path d="m12 5 7 7-7 7"/></svg>
              </button>
            </div>
          </div>

          {/* Product Categories Card */}
          <div className="col-span-1 bg-white rounded-3xl shadow-lg p-8 flex flex-col justify-between transform transition-all duration-300 hover:scale-[1.01] hover:shadow-xl">
            <div>
              <Layers className="text-purple-600 w-12 h-12 mb-6" />
              <h3 className="text-2xl font-bold text-gray-900 mb-3">
                Curated Product Categories
              </h3>
              <p className="text-gray-600 mb-6">
                Effortlessly browse our extensive range: Women's Wear, Accessories, Shoes, and Bags.
              </p>
            </div>
            <button className="inline-flex items-center self-start px-5 py-2.5 border border-purple-200 text-purple-700 font-medium rounded-full hover:bg-purple-50 transition-colors duration-300">
              Explore Categories
              <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="ml-2"><path d="M5 12h14"/><path d="m12 5 7 7-7 7"/></svg>
            </button>
          </div>

          {/* Lookbook Gallery Card */}
          <div className="col-span-1 bg-white rounded-3xl shadow-lg p-8 flex flex-col justify-between transform transition-all duration-300 hover:scale-[1.01] hover:shadow-xl">
            <Image
              src="https://images.unsplash.com/photo-1539109187364-77ae395b058c?q=80&w=2835&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
              alt="Lookbook Gallery"
              width={600}
              height={400}
              className="rounded-2xl mb-6 object-cover h-40 w-full"
            />
            <div>
              <h3 className="text-2xl font-bold text-gray-900 mb-3">
                Inspirational Lookbook Gallery
              </h3>
              <p className="text-gray-600 mb-6">
                Find your next style inspiration with our curated collection of styled outfits.
              </p>
            </div>
            <button className="inline-flex items-center self-start px-5 py-2.5 border border-pink-200 text-pink-700 font-medium rounded-full hover:bg-pink-50 transition-colors duration-300">
              View Lookbook
              <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="ml-2"><path d="M5 12h14"/><path d="m12 5 7 7-7 7"/></svg>
            </button>
          </div>

          {/* Customer Style Profiles Card */}
          <div className="col-span-1 lg:col-span-2 bg-gradient-to-r from-blue-50 to-indigo-50 rounded-3xl shadow-lg p-8 flex items-center justify-between transform transition-all duration-300 hover:scale-[1.01] hover:shadow-xl">
            <div className="flex items-start">
              <UserCog className="text-indigo-600 w-12 h-12 mr-6 flex-shrink-0" />
              <div>
                <h3 className="text-2xl font-bold text-gray-900 mb-3">
                  Personalized Style Recommendations
                </h3>
                <p className="text-gray-700 max-w-md">
                  Create your profile to receive tailored outfit suggestions and exclusive offers.
                </p>
              </div>
            </div>
            <button className="inline-flex items-center px-6 py-3 bg-indigo-600 text-white font-semibold rounded-full shadow-md hover:bg-indigo-700 transition-colors duration-300 transform hover:-translate-y-0.5 ml-4 flex-shrink-0">
              Get Started
              <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="ml-2"><path d="M5 12h14"/><path d="m12 5 7 7-7 7"/></svg>
            </button>
          </div>

        </div>
      </div>
    </section>
  );
}
import { Check } from 'lucide-react';

export default function Pricing() {
  const features = [
    "Unlimited Product Listings",
    "Advanced Analytics Dashboard",
    "Customizable Storefront Templates",
    "24/7 Priority Customer Support",
    "Secure Payment Processing",
    "Marketing & SEO Tools Suite",
    "Dedicated Account Manager",
  ];

  return (
    <section className="py-20 bg-gradient-to-br from-purple-50 to-pink-50 dark:from-gray-900 dark:to-gray-800">
      <div className="container mx-auto px-4 max-w-7xl">
        <h2 className="text-4xl md:text-5xl font-extrabold text-center text-gray-900 dark:text-white mb-12 leading-tight">
          Unlock Your Boutique's Full Potential
        </h2>

        {/* Centered Pricing Card */}
        <div className="max-w-md mx-auto bg-white dark:bg-gray-800 rounded-3xl shadow-2xl p-8 transform hover:scale-105 transition-transform duration-500 ease-in-out border-4 border-transparent hover:border-pink-400 relative overflow-hidden group">
          {/* Subtle gradient background for visual depth */}
          <div className="absolute inset-0 bg-gradient-to-br from-pink-500 to-purple-600 opacity-10 blur-xl group-hover:opacity-20 transition-opacity duration-500"></div>

          <div className="relative z-10">
            <h3 className="text-3xl font-bold text-gray-800 dark:text-white mb-4 text-center">
              Professional Plan
            </h3>
            <p className="text-6xl font-extrabold text-pink-600 dark:text-pink-400 text-center mb-6 leading-none">
              $29
              <span className="text-xl text-gray-500 dark:text-gray-400 font-medium">/month</span>
            </p>

            <ul className="space-y-4 mb-8">
              {features.map((feature, index) => (
                <li key={index} className="flex items-center text-lg text-gray-700 dark:text-gray-300">
                  <Check className="w-6 h-6 text-green-500 mr-3 flex-shrink-0" />
                  {feature}
                </li>
              ))}
            </ul>

            <a
              href="https://buy.stripe.com/test_00g5lq0OG2lG2pq144"
              target="_blank"
              rel="noopener noreferrer"
              className="block w-full text-center bg-gradient-to-r from-pink-500 to-purple-600 text-white py-4 px-6 rounded-xl text-xl font-semibold hover:from-pink-600 hover:to-purple-700 transition-all duration-300 ease-in-out shadow-lg transform hover:-translate-y-1 focus:outline-none focus:ring-4 focus:ring-pink-300 dark:focus:ring-pink-800"
            >
              Get Started - $29/month
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
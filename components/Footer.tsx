import { Facebook, Twitter, Instagram, Linkedin } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-gray-900 text-gray-300 py-12">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 md:gap-12">
          {/* About Section */}
          <div>
            <h3 className="font-bold text-xl text-white mb-4">Chic Boutique</h3>
            <p className="text-sm leading-relaxed">
              Discover timeless elegance and modern sophistication at Chic Boutique. Your destination for exclusive fashion and accessories.
            </p>
          </div>

          {/* Quick Links Section */}
          <div>
            <h3 className="font-semibold text-lg text-white mb-4">Quick Links</h3>
            <ul className="space-y-2">
              <li>
                <a href="#" className="text-sm text-gray-400 hover:text-blue-400 transition-colors duration-300 block">Services</a>
              </li>
              <li>
                <a href="#" className="text-sm text-gray-400 hover:text-blue-400 transition-colors duration-300 block">Products</a>
              </li>
              <li>
                <a href="#" className="text-sm text-gray-400 hover:text-blue-400 transition-colors duration-300 block">About Us</a>
              </li>
              <li>
                <a href="#" className="text-sm text-gray-400 hover:text-blue-400 transition-colors duration-300 block">Contact Us</a>
              </li>
            </ul>
          </div>

          {/* Contact Info Section */}
          <div>
            <h3 className="font-semibold text-lg text-white mb-4">Contact Info</h3>
            <address className="text-sm not-italic space-y-2">
              <p>123 Fashion Lane, Suite 456</p>
              <p>Style City, SC 78901</p>
              <p>Email: <a href="mailto:info@chicboutique.com" className="hover:text-blue-400 transition-colors duration-300">info@chicboutique.com</a></p>
              <p>Phone: <a href="tel:+1234567890" className="hover:text-blue-400 transition-colors duration-300">+1 (234) 567-890</a></p>
            </address>
          </div>

          {/* Social Media Section */}
          <div>
            <h3 className="font-semibold text-lg text-white mb-4">Follow Us</h3>
            <div className="flex space-x-4">
              <a href="#" aria-label="Facebook" className="text-gray-400 hover:text-blue-400 transition-colors duration-300">
                <Facebook className="w-6 h-6" />
              </a>
              <a href="#" aria-label="Twitter" className="text-gray-400 hover:text-blue-400 transition-colors duration-300">
                <Twitter className="w-6 h-6" />
              </a>
              <a href="#" aria-label="Instagram" className="text-gray-400 hover:text-blue-400 transition-colors duration-300">
                <Instagram className="w-6 h-6" />
              </a>
              <a href="#" aria-label="LinkedIn" className="text-gray-400 hover:text-blue-400 transition-colors duration-300">
                <Linkedin className="w-6 h-6" />
              </a>
            </div>
          </div>
        </div>

        {/* Copyright Section */}
        <div className="border-t border-gray-700 mt-12 pt-8 text-center text-sm text-gray-500">
          &copy; {new Date().getFullYear()} Chic Boutique. All rights reserved.
        </div>
      </div>
    </footer>
  );
}
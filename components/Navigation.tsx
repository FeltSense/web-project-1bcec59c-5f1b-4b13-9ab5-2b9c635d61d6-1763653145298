"use client";

import { useState } from 'react';
import Link from 'next/link';

export default function Navigation() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="relative bg-white shadow-lg py-4 md:py-6 z-50">
      <div className="container mx-auto px-4 flex justify-between items-center">
        {/* Logo */}
        <Link href="/" className="text-3xl font-extrabold text-blue-800 hover:text-blue-600 transition duration-300">
          Chic Boutique
        </Link>

        {/* Desktop Nav Links */}
        <div className="hidden md:flex space-x-8 items-center">
          <Link href="/shop" className="text-lg font-medium text-gray-700 hover:text-blue-600 transition duration-300">Shop</Link>
          <Link href="/collections" className="text-lg font-medium text-gray-700 hover:text-blue-600 transition duration-300">Collections</Link>
          <Link href="/about" className="text-lg font-medium text-gray-700 hover:text-blue-600 transition duration-300">About</Link>
          <Link href="/contact" className="text-lg font-medium text-gray-700 hover:text-blue-600 transition duration-300">Contact</Link>
          <Link href="/new-arrivals" className="px-6 py-3 bg-blue-700 text-white font-semibold rounded-full shadow-lg hover:bg-blue-600 transform hover:scale-105 transition duration-300 ease-in-out">
            New Arrivals
          </Link>
        </div>

        {/* Mobile Menu Button */}
        <div className="md:hidden">
          <button onClick={() => setIsOpen(!isOpen)} className="text-gray-700 hover:text-blue-600 focus:outline-none focus:text-blue-600 transition duration-300">
            <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d={isOpen ? "M6 18L18 6M6 6l12 12" : "M4 6h16M4 12h16M4 18h16"}></path>
            </svg>
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      <div className={`md:hidden absolute top-full left-0 w-full bg-white shadow-xl transform ${isOpen ? 'translate-y-0 opacity-100' : '-translate-y-full opacity-0'} transition-all duration-300 ease-in-out`}>
        <div className="flex flex-col items-center py-6 space-y-4">
          <Link onClick={() => setIsOpen(false)} href="/shop" className="block text-xl font-medium text-gray-700 hover:text-blue-600 transition duration-300">Shop</Link>
          <Link onClick={() => setIsOpen(false)} href="/collections" className="block text-xl font-medium text-gray-700 hover:text-blue-600 transition duration-300">Collections</Link>
          <Link onClick={() => setIsOpen(false)} href="/about" className="block text-xl font-medium text-gray-700 hover:text-blue-600 transition duration-300">About</Link>
          <Link onClick={() => setIsOpen(false)} href="/contact" className="block text-xl font-medium text-gray-700 hover:text-blue-600 transition duration-300">Contact</Link>
          <Link onClick={() => setIsOpen(false)} href="/new-arrivals" className="mt-4 px-8 py-4 bg-blue-700 text-white font-semibold rounded-full shadow-lg hover:bg-blue-600 transform hover:scale-105 transition duration-300 ease-in-out">
            New Arrivals
          </Link>
        </div>
      </div>
    </nav>
  );
}
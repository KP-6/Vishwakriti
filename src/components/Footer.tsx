import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Facebook, Instagram, Twitter } from 'lucide-react';

export const Footer: React.FC = () => {
  const [email, setEmail] = useState('');
  const [successMessage, setSuccessMessage] = useState('');

  const handleNewsletterSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    // Simulate an API call or backend submission
    if (email) {
      console.log(`Newsletter subscribed with email: ${email}`);
      setSuccessMessage('Thank you for subscribing!');
      setEmail(''); // Clear the input field
    }
  };

  return (
    <footer className="bg-amber-900 text-amber-50">
      <div className="max-w-7xl mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div>
            <h3 className="text-xl font-serif mb-4">About Vishwakriti</h3>
            <p className="text-amber-200">
              Empowering artisans across India by bringing their timeless craftsmanship to the modern
              marketplace.
            </p>
          </div>
          <div>
            <h3 className="text-xl font-serif mb-4">Quick Links</h3>
            <ul className="space-y-2">
              <li>
                <Link to="/about" className="text-amber-200 hover:text-amber-100">
                  About Us
                </Link>
              </li>
              <li>
                <Link to="/contact" className="text-amber-200 hover:text-amber-100">
                  Contact Us
                </Link>
              </li>
              <li>
                <Link to="/blog" className="text-amber-200 hover:text-amber-100">
                  Blog
                </Link>
              </li>
              <li>
                <Link to="/careers" className="text-amber-200 hover:text-amber-100">
                  Careers
                </Link>
              </li>
            </ul>
          </div>
          <div>
            <h3 className="text-xl font-serif mb-4">Customer Service</h3>
            <ul className="space-y-2">
              <li>
                <Link to="/shipping" className="text-amber-200 hover:text-amber-100">
                  Shipping Policy
                </Link>
              </li>
              <li>
                <Link to="/returns" className="text-amber-200 hover:text-amber-100">
                  Returns & Exchanges
                </Link>
              </li>
              <li>
                <Link to="/faq" className="text-amber-200 hover:text-amber-100">
                  FAQ
                </Link>
              </li>
              <li>
                <Link to="/privacy" className="text-amber-200 hover:text-amber-100">
                  Privacy Policy
                </Link>
              </li>
            </ul>
          </div>
          <div>
            <h3 className="text-xl font-serif mb-4">Connect With Us</h3>
            <div className="flex space-x-4 mb-4">
              <a
                href="https://facebook.com" // Replace with your Facebook URL
                className="text-amber-200 hover:text-amber-100"
                aria-label="Facebook"
                target="_blank"
                rel="noopener noreferrer"
              >
                <Facebook />
              </a>
              <a
                href="https://instagram.com" // Replace with your Instagram URL
                className="text-amber-200 hover:text-amber-100"
                aria-label="Instagram"
                target="_blank"
                rel="noopener noreferrer"
              >
                <Instagram />
              </a>
              <a
                href="https://twitter.com" // Replace with your Twitter URL
                className="text-amber-200 hover:text-amber-100"
                aria-label="Twitter"
                target="_blank"
                rel="noopener noreferrer"
              >
                <Twitter />
              </a>
            </div>
            <div>
              <h4 className="font-medium mb-2">Newsletter</h4>
              <form onSubmit={handleNewsletterSubmit} className="flex">
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Enter your email"
                  className="px-4 py-2 rounded-l-md bg-amber-800 text-amber-50 placeholder-amber-300 focus:outline-none focus:ring-2 focus:ring-amber-500"
                  required
                />
                <button
                  type="submit"
                  className="px-4 py-2 bg-amber-700 rounded-r-md hover:bg-amber-600"
                >
                  Subscribe
                </button>
              </form>
              {successMessage && (
                <p className="text-sm text-green-400 mt-2">{successMessage}</p>
              )}
            </div>
          </div>
        </div>
        <div className="border-t border-amber-800 mt-8 pt-8 text-center text-amber-200">
          <p>© 2024 Vishwakriti. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};

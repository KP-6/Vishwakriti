import React, { useState, useRef, useEffect } from 'react';
import { Search, ShoppingCart, User } from 'lucide-react';
import { Link } from 'react-router-dom';
import { Logo } from './Logo';
import { AuthModal } from './AuthModal';
import { SearchResults } from './SearchResults';
import { useAuthStore } from '../store/authStore';
import { useCartStore } from '../store/cartStore';
import { useSearchStore } from '../store/searchStore';

export const Navbar = () => {
  const [isAuthModalOpen, setIsAuthModalOpen] = useState(false);
  const [isSearchFocused, setIsSearchFocused] = useState(false);
  const searchRef = useRef<HTMLDivElement>(null);
  const { isAuthenticated } = useAuthStore();
  const cartItems = useCartStore((state) => state.items);
  const { query, setQuery } = useSearchStore();

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (searchRef.current && !searchRef.current.contains(event.target as Node)) {
        setIsSearchFocused(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  return (
    <nav className="bg-amber-900 text-amber-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <Logo />
          <div className="flex-1 max-w-lg mx-8" ref={searchRef}>
            <div className="relative">
              <input
                type="text"
                placeholder="Search artisan crafts..."
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                onFocus={() => setIsSearchFocused(true)}
                className="w-full bg-amber-800/50 rounded-full py-2 px-4 pl-10 focus:outline-none focus:ring-2 focus:ring-amber-500"
              />
              <Search className="absolute left-3 top-2.5 h-5 w-5 text-amber-300" />
              {isSearchFocused && query && <SearchResults />}
            </div>
          </div>
          <div className="flex items-center space-x-4">
            <Link to="/cart" className="p-2 rounded-full hover:bg-amber-800/50 relative">
              <ShoppingCart className="h-6 w-6" />
              {cartItems.length > 0 && (
                <span className="absolute -top-1 -right-1 bg-red-500 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center">
                  {cartItems.length}
                </span>
              )}
            </Link>
            {isAuthenticated ? (
              <Link to="/account" className="p-2 rounded-full hover:bg-amber-800/50">
                <User className="h-6 w-6" />
              </Link>
            ) : (
              <button
                onClick={() => setIsAuthModalOpen(true)}
                className="p-2 rounded-full hover:bg-amber-800/50"
              >
                <User className="h-6 w-6" />
              </button>
            )}
          </div>
        </div>
      </div>
      <AuthModal isOpen={isAuthModalOpen} onClose={() => setIsAuthModalOpen(false)} />
    </nav>
  );
};

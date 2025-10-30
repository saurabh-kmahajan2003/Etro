import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useCart } from './context/CartContext';
import { Search, User, ShoppingBag, Menu, X, Heart } from 'lucide-react';

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const { getCartItemsCount, wishlistItems } = useCart();
  const cartItemsCount = getCartItemsCount();
  const wishlistCount = wishlistItems.length;

  // Handle scroll effect for header
  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Close search when clicking outside
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (isSearchOpen && !event.target.closest('.search-container')) {
        setIsSearchOpen(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, [isSearchOpen]);

  const navLinks = [
    { name: 'Shop', href: '/shop' },
    { name: 'New Arrivals', href: '/category/new-arrivals', isNew: true },
    { name: 'Apparel', href: '/category/apparel' },
    { name: 'Bags', href: '/category/bags' },
    { name: 'Accessories', href: '/category/accessories' },
    { name: 'Sale', href: '/category/sale', isSale: true },
  ];

  const searchSuggestions = [
    'Summer Collection',
    'Leather Bags',
    'Silk Dresses',
    'Evening Gowns',
    'Accessories',
    'New Arrivals'
  ];

  // Enhanced Icon Button with better styling
  const IconButton = ({ icon: Icon, label, onClick, className = '', badgeCount = 0 }) => (
    <button
      aria-label={label}
      onClick={onClick}
      className={`
        relative p-2 text-gray-700 hover:text-rose-600 
        transition-all duration-300 ease-out
        focus:outline-none focus:ring-2 focus:ring-rose-300 focus:ring-opacity-50 
        rounded-lg hover:bg-rose-50 active:scale-95
        ${className}
      `}
    >
      <Icon size={20} strokeWidth={1.75} />
      {badgeCount > 0 && (
        <span className="absolute -top-1 -right-1 bg-rose-600 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center font-medium">
          {badgeCount}
        </span>
      )}
    </button>
  );

  return (
    <>
      {/* Enhanced Header with scroll effects */}
      <header 
        className={`
          sticky top-0 z-50 bg-white/95 backdrop-blur-md
          transition-all duration-500 ease-in-out
          ${isScrolled 
            ? 'shadow-lg border-b border-gray-100' 
            : 'shadow-sm border-b border-gray-50'
          }
        `}
      >
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl">
          <div className="flex justify-between items-center h-20">

            {/* Left: Mobile Menu Toggle */}
            <div className="flex items-center md:hidden">
              <IconButton 
                icon={isMenuOpen ? X : Menu} 
                label="Toggle Menu" 
                onClick={() => setIsMenuOpen(!isMenuOpen)} 
                className="mr-2"
              />
            </div>
            
            {/* Center/Left: Enhanced Logo */}
            <div className="flex-grow md:flex-grow-0 flex justify-center md:justify-start">
              <Link 
                to="/" 
                className="
                  text-3xl font-black tracking-tight text-gray-900 
                  hover:text-rose-600 transition-colors duration-300
                  transform hover:scale-105 transition-transform
                  uppercase whitespace-nowrap
                "
              >
                ETRO
                <span className="block w-4 h-0.5 bg-rose-600 mx-auto mt-1"></span>
              </Link>
            </div>

            {/* Desktop Navigation - Enhanced */}
            <nav className="hidden md:flex items-center space-x-8 mx-8 flex-grow justify-center">
              {navLinks.map((link) => (
                <Link
                  key={link.name}
                  to={link.href}
                  className="
                    relative text-sm font-semibold text-gray-700 
                    hover:text-rose-600 transition-colors duration-300
                    tracking-wide uppercase group py-2
                  "
                >
                  {link.name}
                  {link.isNew && (
                    <span className="absolute -top-2 -right-4 bg-green-500 text-white text-xs px-1 rounded">
                      NEW
                    </span>
                  )}
                  {link.isSale && (
                    <span className="absolute -top-2 -right-3 bg-red-500 text-white text-xs px-1 rounded">
                      SALE
                    </span>
                  )}
                </Link>
              ))}
            </nav>

            {/* Right: Enhanced Utility Icons */}
            <div className="flex items-center space-x-1 md:space-x-2">
              {/* Search Button */}
              <IconButton 
                icon={Search} 
                label="Search" 
                onClick={() => setIsSearchOpen(true)}
                className="search-container"
              />
              <IconButton 
                icon={User} 
                label="Account" 
              />
              <Link to="/wishlist" className="hidden sm:block">
                <IconButton 
                  icon={Heart} 
                  label="Wishlist" 
                  badgeCount={wishlistCount}
                />
              </Link>
              <Link to="/cart">
                <IconButton 
                  icon={ShoppingBag} 
                  label="Shopping Bag" 
                  badgeCount={cartItemsCount}
                />
              </Link>
            </div>
          </div>
        </div>

        {/* Search Overlay */}
        {isSearchOpen && (
          <div className="fixed inset-0 z-50 bg-white/95 backdrop-blur-md">
            <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-4xl pt-8">
              {/* Search Header */}
              <div className="flex items-center justify-between mb-8">
                <h2 className="text-2xl font-bold text-gray-900">Search</h2>
                <button
                  onClick={() => setIsSearchOpen(false)}
                  className="p-2 hover:bg-gray-100 rounded-full transition-colors"
                >
                  <X size={24} className="text-gray-600" />
                </button>
              </div>

              {/* Search Input */}
              <div className="relative mb-8">
                <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400" size={24} />
                <input
                  type="text"
                  placeholder="Search for products, collections, and more..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full pl-12 pr-4 py-4 text-lg border-b border-gray-200 focus:border-rose-600 focus:outline-none bg-transparent"
                  autoFocus
                />
              </div>

              {/* Search Suggestions */}
              {searchQuery === '' && (
                <div className="mb-8">
                  <h3 className="text-sm font-semibold text-gray-500 uppercase tracking-wider mb-4">
                    Popular Searches
                  </h3>
                  <div className="flex flex-wrap gap-3">
                    {searchSuggestions.map((suggestion, index) => (
                      <button
                        key={index}
                        onClick={() => setSearchQuery(suggestion)}
                        className="px-4 py-2 bg-gray-100 hover:bg-rose-50 text-gray-700 hover:text-rose-600 rounded-full transition-colors duration-200"
                      >
                        {suggestion}
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {/* Recent Searches */}
              <div>
                <h3 className="text-sm font-semibold text-gray-500 uppercase tracking-wider mb-4">
                  Recent Searches
                </h3>
                <div className="space-y-2">
                  <button className="flex items-center justify-between w-full py-3 text-left hover:text-rose-600 transition-colors">
                    <span>Winter Collection</span>
                    <X size={16} className="text-gray-400" />
                  </button>
                  <button className="flex items-center justify-between w-full py-3 text-left hover:text-rose-600 transition-colors">
                    <span>Evening Dresses</span>
                    <X size={16} className="text-gray-400" />
                  </button>
                </div>
              </div>

              {/* Quick Actions */}
              <div className="fixed bottom-8 left-1/2 transform -translate-x-1/2">
                <button 
                  onClick={() => setIsSearchOpen(false)}
                  className="px-6 py-3 bg-gray-900 text-white hover:bg-gray-800 rounded-full transition-colors duration-200"
                >
                  Close Search
                </button>
              </div>
            </div>
          </div>
        )}

        {/* Enhanced Mobile Menu */}
        <div 
          className={`
            md:hidden absolute top-full left-0 right-0 z-40 
            bg-white/98 backdrop-blur-md border-b border-gray-100
            transition-all duration-500 ease-in-out overflow-hidden
            ${isMenuOpen ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0'}
          `}
        >
          <nav className="flex flex-col items-stretch py-6 px-4 space-y-1">
            {navLinks.map((link) => (
              <Link
                key={link.name}
                to={link.href}
                className="
                  flex items-center justify-between py-4 px-6 
                  text-gray-700 hover:text-rose-600 hover:bg-rose-50
                  transition-all duration-300 ease-out
                  rounded-lg font-medium text-lg
                "
                onClick={() => setIsMenuOpen(false)}
              >
                <span>{link.name}</span>
                {link.isNew && (
                  <span className="bg-green-500 text-white text-xs px-2 py-1 rounded-full">
                    NEW
                  </span>
                )}
                {link.isSale && (
                  <span className="bg-red-500 text-white text-xs px-2 py-1 rounded-full">
                    SALE
                  </span>
                )}
              </Link>
            ))}
            
            {/* Mobile-only additional links */}
            <div className="border-t border-gray-100 mt-4 pt-4">
              <button
                onClick={() => {
                  setIsMenuOpen(false);
                  setIsSearchOpen(true);
                }}
                className="flex items-center w-full py-4 px-6 text-gray-700 hover:text-rose-600 transition-colors"
              >
                <Search size={18} className="mr-3" />
                Search
              </button>
              <Link
                to="/wishlist"
                className="flex items-center py-4 px-6 text-gray-700 hover:text-rose-600 transition-colors"
                onClick={() => setIsMenuOpen(false)}
              >
                <Heart size={18} className="mr-3" />
                Wishlist
                <span className="ml-auto bg-rose-600 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center">
                  {wishlistCount}
                </span>
              </Link>
            </div>
          </nav>
        </div>
      </header>

      {/* Optional: Progress bar for page scroll */}
      <div className="fixed top-0 left-0 right-0 z-50 h-1 bg-gradient-to-r from-rose-400 to-rose-600 origin-left transform scale-x-0 transition-transform duration-200 ease-out" 
           style={{ transform: `scaleX(${typeof window !== 'undefined' ? window.scrollY / (document.body.scrollHeight - window.innerHeight) : 0})` }}>
      </div>
    </>
  );
};

export default Header;
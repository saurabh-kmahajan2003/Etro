import React from 'react';
import { Link } from 'react-router-dom';
import { Mail, Phone, MapPin } from 'lucide-react';

// --- Color Palette ---
const COLORS = {
  BG_DARK: '#333333',         // Primary Dark Background (04)
  TEXT_LIGHT: '#F8F7F5',      // Light Off-White Text (03)
  ACCENT_DARK: '#A5646A',    // Dark Rose (01)
};

// Helper component for Footer Links
const FooterLink = ({ name, href }) => (
  <Link
    to={href}
    className={`text-sm text-[${COLORS.TEXT_LIGHT}]/80 hover:text-[${COLORS.ACCENT_DARK}] transition-colors duration-200 block mb-2`}
  >
    {name}
  </Link>
);

const FooterV4 = () => {
  const helpfulLinks = [
    { name: 'Shop', href: '/shop' },
    { name: 'New Arrivals', href: '/category/new-arrivals' },
    { name: 'Sale', href: '/category/sale' },
    { name: 'About Us', href: '/about' },
    { name: 'Contact Us', href: '/contact' },
  ];

  const categories = [
    { name: 'Apparel', href: '/category/apparel' },
    { name: 'Bags', href: '/category/bags' },
    { name: 'Accessories', href: '/category/accessories' },
    { name: 'New Arrivals', href: '/category/new-arrivals' },
  ];

  return (
    <footer className={`bg-[${COLORS.BG_DARK}] py-12 md:py-16 mt-12`}>
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl text-[${COLORS.TEXT_LIGHT}]">
        
        {/* Top Banner CTA */}
        <div className={`bg-gray-800 p-6 md:p-8 rounded-lg mb-10 flex flex-col md:flex-row justify-between items-center`}>
          <div className={`text-[${COLORS.TEXT_LIGHT}]`}>
            <p className="text-xl font-semibold mb-1">Stay updated on our latest drops and exclusive offers.</p>
            <p className="text-sm text-gray-400">Sign up for the Etro newsletter today.</p>
          </div>
          <button 
            className={`mt-4 md:mt-0 py-3 px-8 bg-[${COLORS.ACCENT_DARK}] text-white font-semibold rounded-lg hover:bg-[#8f4f53] transition-colors duration-200 active:scale-95`}
          >
            Subscribe Now
          </button>
        </div>

        {/* Main Columns Grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-8 md:gap-12 pb-10 border-b border-gray-700">
          
          {/* Column 1: Brand/Logo & Social */}
          <div className="col-span-2 md:col-span-1">
            <h4 className={`text-4xl font-extrabold tracking-widest text-[${COLORS.TEXT_LIGHT}] uppercase mb-4`}>
                ETRO
            </h4>
            <p className={`text-sm text-[${COLORS.TEXT_LIGHT}]/70 mb-4`}>
                Luxury fashion crafted with heritage and modern elegance since 1968.
            </p>
            <div className="flex space-x-4">
              {/* Placeholder for Social Icons (Instagram, Facebook, etc.) */}
              <a href="#" aria-label="Instagram" className={`text-[${COLORS.TEXT_LIGHT}]/80 hover:text-[${COLORS.ACCENT_DARK}]`}>
                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect><path d="M16 11.37A4 4 0 1112.63 8 4 4 0 0116 11.37z"></path><line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line></svg>
              </a>
              <a href="#" aria-label="Facebook" className={`text-[${COLORS.TEXT_LIGHT}]/80 hover:text-[${COLORS.ACCENT_DARK}]`}>
                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M18 2h-3a5 5 0 00-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 011-1h3z"></path></svg>
              </a>
            </div>
          </div>
          
          {/* Column 2: Helpful Links */}
          <div>
            <h4 className={`text-base font-bold text-[${COLORS.TEXT_LIGHT}] mb-4 uppercase tracking-wider`}>
              Helpful Links
            </h4>
            {helpfulLinks.map(link => <FooterLink key={link.name} {...link} />)}
          </div>
          
          {/* Column 3: Shop by Category */}
          <div className="md:col-span-1">
            <h4 className={`text-base font-bold text-[${COLORS.TEXT_LIGHT}] mb-4 uppercase tracking-wider`}>
              Shop by Category
            </h4>
            {categories.map(link => <FooterLink key={link.name} {...link} />)}
          </div>

          {/* Column 4: Contact Details */}
          <div className="col-span-2 md:col-span-1">
            <h4 className={`text-base font-bold text-[${COLORS.TEXT_LIGHT}] mb-4 uppercase tracking-wider`}>
              Contact Details
            </h4>
            <div className={`text-sm text-[${COLORS.TEXT_LIGHT}]/80 space-y-3`}>
                <p className="flex items-center">
                    <Phone size={16} className={`mr-3 text-[${COLORS.ACCENT_DARK}]`} />
                    (+1) 800 123 4567 (24/7 Support)
                </p>
                <p className="flex items-center">
                    <Mail size={16} className={`mr-3 text-[${COLORS.ACCENT_DARK}]`} />
                    customercare@etro.com
                </p>
                <p className="flex items-start">
                    <MapPin size={16} className={`mr-3 mt-0.5 text-[${COLORS.ACCENT_DARK}] flex-shrink-0`} />
                    Global Shipping Available
                </p>
            </div>
          </div>
        </div>

        {/* Bottom Bar: Copyright and Legal */}
        <div className="flex flex-col md:flex-row justify-between items-center pt-6">
          <p className={`text-xs text-[${COLORS.TEXT_LIGHT}]/60`}>
            © {new Date().getFullYear()} ETRO. All Rights Reserved.
          </p>
          <div className={`text-xs text-[${COLORS.TEXT_LIGHT}]/60 space-x-4 mt-3 md:mt-0`}>
            <a href="#" className="hover:text-[${COLORS.ACCENT_DARK}] transition-colors">Privacy</a>
            <span className="text-gray-700">|</span>
            <a href="#" className="hover:text-[${COLORS.ACCENT_DARK}] transition-colors">Terms</a>
            <span className="text-gray-700">|</span>
            <a href="#" className="hover:text-[${COLORS.ACCENT_DARK}] transition-colors">Sitemap</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default FooterV4;
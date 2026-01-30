import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, ChevronDown } from 'lucide-react';

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [isServicesOpen, setIsServicesOpen] = useState(false);
  const location = useLocation();
  const [scrolled, setScrolled] = useState(false);

  // Handle scroll effect for sticky navbar
  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const services = [
    { name: 'Management Consulting', path: '/management-consulting' },
    { name: 'Data Analytics and AI', path: '/data-analytics-and-ai' },
    { name: 'Website Development', path: '/website-development' },
    { name: 'Digital Marketing', path: '/digital-marketing' },
    { name: 'Graphic Solutions', path: '/graphic-solutions' },
  ];

  // Determine if we are on the home page or a service page where we want a transparent header initially
  const isDarkHeroPage = location.pathname === '/' || location.pathname.includes('/services/');

  return (
    <nav 
      className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${
        scrolled ? 'bg-secondary/95 backdrop-blur-sm shadow-lg py-2' : 'bg-transparent py-6'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <div className="flex items-center">
            <Link to="/" className="flex-shrink-0 flex items-center">
               <span className={`font-bold text-2xl tracking-tight ${scrolled || isDarkHeroPage ? 'text-white' : 'text-secondary'}`}>
                 Callister C&C
               </span>
            </Link>
          </div>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center space-x-8">
            <Link to="/" className={`${scrolled || isDarkHeroPage ? 'text-gray-200 hover:text-primary' : 'text-gray-600 hover:text-secondary'} px-3 py-2 rounded-md font-medium transition-colors`}>Home</Link>
            <Link to="/about" className={`${scrolled || isDarkHeroPage ? 'text-gray-200 hover:text-primary' : 'text-gray-600 hover:text-secondary'} px-3 py-2 rounded-md font-medium transition-colors`}>About</Link>
            
            <div className="relative group">
              <button 
                className={`${scrolled || isDarkHeroPage ? 'text-gray-200 group-hover:text-primary' : 'text-gray-600 group-hover:text-secondary'} px-3 py-2 rounded-md font-medium inline-flex items-center transition-colors`}
              >
                Services <ChevronDown className="ml-1 h-4 w-4" />
              </button>
              <div className="absolute left-0 mt-2 w-64 rounded-xl shadow-xl bg-white ring-1 ring-black ring-opacity-5 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 ease-in-out transform origin-top-left">
                <div className="py-2" role="menu" aria-orientation="vertical">
                  {services.map((service) => (
                    <Link
                      key={service.path}
                      to={service.path}
                      className="block px-4 py-3 text-sm text-gray-700 hover:bg-gray-50 hover:text-secondary font-medium"
                      role="menuitem"
                    >
                      {service.name}
                    </Link>
                  ))}
                </div>
              </div>
            </div>

            <Link to="/contact-us" className={`${scrolled || isDarkHeroPage ? 'text-gray-200 hover:text-primary' : 'text-gray-600 hover:text-secondary'} px-3 py-2 rounded-md font-medium transition-colors`}>Contact Us</Link>
            <Link to="/contact-us" className="btn-primary">
              Enquire Now
            </Link>
          </div>

          {/* Mobile menu button */}
          <div className="flex items-center md:hidden">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className={`inline-flex items-center justify-center p-2 rounded-md ${scrolled || isDarkHeroPage ? 'text-white hover:bg-white/10' : 'text-gray-600 hover:bg-gray-100'} focus:outline-none`}
            >
              <span className="sr-only">Open main menu</span>
              {isOpen ? <X className="block h-6 w-6" /> : <Menu className="block h-6 w-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="md:hidden bg-white shadow-xl absolute top-full left-0 w-full border-t border-gray-100">
          <div className="px-4 pt-4 pb-6 space-y-2">
            <Link 
              to="/" 
              className="block px-3 py-3 rounded-md text-base font-medium text-gray-800 hover:bg-gray-50"
              onClick={() => setIsOpen(false)}
            >
              Home
            </Link>
            <Link 
              to="/about" 
              className="block px-3 py-3 rounded-md text-base font-medium text-gray-800 hover:bg-gray-50"
              onClick={() => setIsOpen(false)}
            >
              About
            </Link>
            <div>
              <button
                onClick={() => setIsServicesOpen(!isServicesOpen)}
                className="w-full text-left flex justify-between items-center px-3 py-3 rounded-md text-base font-medium text-gray-800 hover:bg-gray-50"
              >
                Services <ChevronDown className={`h-4 w-4 transform transition-transform ${isServicesOpen ? 'rotate-180' : ''}`} />
              </button>
              {isServicesOpen && (
                <div className="pl-4 space-y-2 mt-2 border-l-2 border-gray-100 ml-3">
                  {services.map((service) => (
                    <Link
                      key={service.path}
                      to={service.path}
                      className="block px-3 py-2 rounded-md text-base font-medium text-gray-600 hover:text-secondary hover:bg-gray-50"
                      onClick={() => setIsOpen(false)}
                    >
                      {service.name}
                    </Link>
                  ))}
                </div>
              )}
            </div>
            <Link 
              to="/contact-us" 
              className="block px-3 py-3 rounded-md text-base font-medium text-gray-800 hover:bg-gray-50"
              onClick={() => setIsOpen(false)}
            >
              Contact Us
            </Link>
            <div className="pt-4">
              <Link 
                to="/contact-us" 
                className="block w-full text-center bg-primary text-secondary px-4 py-3 rounded-full font-bold hover:opacity-90 transition-opacity"
                onClick={() => setIsOpen(false)}
              >
                Enquire Now
              </Link>
            </div>
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
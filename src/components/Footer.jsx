import React from 'react';
import { Link } from 'react-router-dom';
import { Linkedin } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="bg-secondary text-white pt-24 pb-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          <div className="col-span-1 md:col-span-2 lg:col-span-1">
            <h3 className="text-2xl font-bold mb-6 text-white tracking-tight">Callister C&C</h3>
            <p className="text-gray-400 mb-8 leading-relaxed">
              Holistic Business Consulting to manage your business effectively. We help you transition, grow, and transform with confidence.
            </p>
            <div className="flex space-x-4">
              <a 
                href="https://www.linkedin.com/company/69738068/admin/" 
                target="_blank" 
                rel="noopener noreferrer"
                className="w-10 h-10 bg-white/10 rounded-full flex items-center justify-center text-white hover:bg-primary hover:text-secondary transition-all"
              >
                <Linkedin className="h-5 w-5" />
              </a>
            </div>
          </div>
          
          <div>
            <h3 className="text-lg font-bold mb-6 text-white">Company</h3>
            <ul className="space-y-4">
              <li><Link to="/" className="text-gray-400 hover:text-primary transition-colors">Home</Link></li>
              <li><Link to="/about" className="text-gray-400 hover:text-primary transition-colors">About Us</Link></li>
              <li><Link to="/contact-us" className="text-gray-400 hover:text-primary transition-colors">Contact</Link></li>
              <li><Link to="/contact-us" className="text-gray-400 hover:text-primary transition-colors">Careers</Link></li>
            </ul>
          </div>
          
          <div>
            <h3 className="text-lg font-bold mb-6 text-white">Services</h3>
            <ul className="space-y-4">
              <li><Link to="/management-consulting" className="text-gray-400 hover:text-primary transition-colors">Management Consulting</Link></li>
              <li><Link to="/data-analytics-and-ai" className="text-gray-400 hover:text-primary transition-colors">Data Analytics & AI</Link></li>
              <li><Link to="/website-development" className="text-gray-400 hover:text-primary transition-colors">Website Development</Link></li>
              <li><Link to="/digital-marketing" className="text-gray-400 hover:text-primary transition-colors">Digital Marketing</Link></li>
              <li><Link to="/graphic-solutions" className="text-gray-400 hover:text-primary transition-colors">Graphic Solutions</Link></li>
            </ul>
          </div>

          <div>
             <h3 className="text-lg font-bold mb-6 text-white">Get in Touch</h3>
             <p className="text-gray-400 mb-2">Australia</p>
             <p className="text-gray-400 mb-2">+61 0408 423 066</p>
             <a href="mailto:info@callister.com.au" className="text-primary hover:text-white transition-colors font-medium">info@callister.com.au</a>
             
             <div className="mt-8">
               <Link to="/contact-us" className="btn-primary text-sm py-2 px-5">
                 Enquire Now
               </Link>
             </div>
          </div>
        </div>
        
        <div className="border-t border-white/10 pt-8 flex flex-col md:flex-row justify-between items-center text-sm text-gray-500">
          <p>&copy; {new Date().getFullYear()} Callister Consulting & Contracting. All Rights Reserved.</p>
          <div className="mt-4 md:mt-0 space-x-6">
            <a href="https://policies.google.com/privacy" target="_blank" rel="noopener noreferrer" className="hover:text-white transition-colors">Privacy Policy</a>
            <a href="https://policies.google.com/terms" target="_blank" rel="noopener noreferrer" className="hover:text-white transition-colors">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
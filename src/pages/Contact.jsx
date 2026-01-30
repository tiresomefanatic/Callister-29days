import React from 'react';
import { Phone, Mail, MapPin } from 'lucide-react';

const Contact = () => {
  return (
    <div className="bg-background">
      <div className="relative bg-secondary text-white py-32 sm:py-40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
          <span className="inline-block py-1 px-3 rounded-full bg-white/10 text-primary text-sm font-medium mb-6 backdrop-blur-sm border border-white/10">
            Get in Touch
          </span>
          <h1 className="text-4xl font-bold tracking-tight sm:text-6xl mb-6 text-white">Contact Us</h1>
          <p className="mt-4 text-xl text-gray-300">
            We'd love to hear from you. Drop us a line!
          </p>
        </div>
        
        {/* Abstract Background Element */}
        <div className="absolute top-0 right-0 w-full h-full overflow-hidden pointer-events-none">
           <div className="absolute top-0 left-1/4 w-96 h-96 bg-primary opacity-5 rounded-full blur-3xl"></div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto py-24 px-4 sm:px-6 lg:px-8 -mt-20 relative z-20">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          
          {/* Contact Info Card */}
          <div className="bg-secondary text-white p-10 rounded-[2rem] shadow-xl flex flex-col justify-between h-full relative overflow-hidden">
            <div className="absolute top-0 right-0 w-64 h-64 bg-primary opacity-10 rounded-full transform translate-x-1/2 -translate-y-1/2"></div>
            
            <div>
              <h2 className="text-3xl font-bold mb-8 text-white">Contact Information</h2>
              <div className="space-y-8">
                <div className="flex items-start group">
                  <div className="flex-shrink-0 w-12 h-12 bg-white/10 rounded-xl flex items-center justify-center text-primary group-hover:bg-primary group-hover:text-secondary transition-colors">
                    <Phone className="h-6 w-6" />
                  </div>
                  <div className="ml-6">
                    <p className="font-medium text-gray-400 text-sm uppercase tracking-wide">Phone</p>
                    <p className="mt-1 text-xl font-semibold">+61 0408 423 066</p>
                  </div>
                </div>
                <div className="flex items-start group">
                  <div className="flex-shrink-0 w-12 h-12 bg-white/10 rounded-xl flex items-center justify-center text-primary group-hover:bg-primary group-hover:text-secondary transition-colors">
                    <Mail className="h-6 w-6" />
                  </div>
                  <div className="ml-6">
                    <p className="font-medium text-gray-400 text-sm uppercase tracking-wide">Email</p>
                    <p className="mt-1 text-xl font-semibold">info@callister.com.au</p>
                  </div>
                </div>
                <div className="flex items-start group">
                  <div className="flex-shrink-0 w-12 h-12 bg-white/10 rounded-xl flex items-center justify-center text-primary group-hover:bg-primary group-hover:text-secondary transition-colors">
                    <MapPin className="h-6 w-6" />
                  </div>
                  <div className="ml-6">
                    <p className="font-medium text-gray-400 text-sm uppercase tracking-wide">Location</p>
                    <p className="mt-1 text-xl font-semibold">Australia</p>
                  </div>
                </div>
              </div>
            </div>
            
            <div className="mt-12 pt-8 border-t border-white/10">
               <p className="text-gray-400">
                 Our team is available to assist you with any inquiries regarding our consulting services.
               </p>
            </div>
          </div>

          {/* Form Card */}
          <div className="bg-white p-10 rounded-[2rem] shadow-xl border border-gray-100">
            <h2 className="text-3xl font-bold text-secondary mb-8">Send us a message</h2>
            <form className="space-y-6">
              <div>
                <label htmlFor="name" className="block text-sm font-medium text-gray-700 mb-2">
                  Name
                </label>
                <div className="mt-1">
                  <input
                    type="text"
                    name="name"
                    id="name"
                    className="block w-full border-gray-200 rounded-xl shadow-sm focus:ring-primary focus:border-primary sm:text-sm p-4 bg-gray-50 border transition-all hover:bg-white"
                    placeholder="Your Name"
                  />
                </div>
              </div>
              <div>
                <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-2">
                  Email *
                </label>
                <div className="mt-1">
                  <input
                    type="email"
                    name="email"
                    id="email"
                    required
                    className="block w-full border-gray-200 rounded-xl shadow-sm focus:ring-primary focus:border-primary sm:text-sm p-4 bg-gray-50 border transition-all hover:bg-white"
                    placeholder="you@example.com"
                  />
                </div>
              </div>
              <div>
                <label htmlFor="phone" className="block text-sm font-medium text-gray-700 mb-2">
                  Phone
                </label>
                <div className="mt-1">
                  <input
                    type="tel"
                    name="phone"
                    id="phone"
                    className="block w-full border-gray-200 rounded-xl shadow-sm focus:ring-primary focus:border-primary sm:text-sm p-4 bg-gray-50 border transition-all hover:bg-white"
                    placeholder="+61 ..."
                  />
                </div>
              </div>
              <div>
                <label htmlFor="message" className="block text-sm font-medium text-gray-700 mb-2">
                  Message
                </label>
                <div className="mt-1">
                  <textarea
                    id="message"
                    name="message"
                    rows={4}
                    className="block w-full border-gray-200 rounded-xl shadow-sm focus:ring-primary focus:border-primary sm:text-sm p-4 bg-gray-50 border transition-all hover:bg-white resize-none"
                    placeholder="How can we help you?"
                  />
                </div>
              </div>
              <div className="pt-4">
                <button
                  type="submit"
                  className="w-full btn-primary justify-center text-center"
                >
                  Send Message
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Contact;
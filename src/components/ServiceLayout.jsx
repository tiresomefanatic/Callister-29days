import React from 'react';
import { Link } from 'react-router-dom';

const ServiceLayout = ({ 
  title, 
  description, 
  heroImage, 
  secondaryImage, 
  features,
  ctaText = "Enquire Now"
}) => {
  return (
    <div className="bg-background">
      {/* Hero Section */}
      <div className="relative bg-secondary text-white py-32 sm:py-48 flex items-center justify-center">
        <div className="absolute inset-0 overflow-hidden">
          <img
            src={heroImage}
            alt={title}
            className="w-full h-full object-cover opacity-20 mix-blend-overlay"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-secondary to-transparent"></div>
        </div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl font-bold tracking-tight sm:text-5xl lg:text-7xl mb-6 text-white">
            {title}
          </h1>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto py-24 px-4 sm:px-6 lg:px-8">
        <div className="lg:grid lg:grid-cols-2 lg:gap-16 items-center">
          <div>
            <h2 className="text-3xl font-bold text-secondary sm:text-4xl mb-8">
              Overview
            </h2>
            <div className="text-lg text-gray-600 space-y-6 leading-relaxed">
              {description}
            </div>
            <div className="mt-10">
               <Link
                to="/contact-us"
                className="btn-primary"
              >
                {ctaText}
              </Link>
            </div>
          </div>
          {secondaryImage && (
            <div className="mt-16 lg:mt-0 relative">
              <div className="absolute -inset-4 bg-primary rounded-[2rem] transform rotate-3 opacity-20"></div>
              <img
                className="relative rounded-[2rem] shadow-2xl w-full object-cover z-10"
                src={secondaryImage}
                alt="Service illustration"
              />
            </div>
          )}
        </div>

        {/* Features Grid */}
        {features && features.length > 0 && (
          <div className="mt-32">
             <div className="text-center mb-16">
               <span className="text-primary font-bold tracking-wider uppercase text-sm">Capabilities</span>
               <h3 className="text-3xl font-bold text-secondary mt-2">Our Services</h3>
             </div>
             
             <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
               {features.map((feature, index) => (
                 <div key={index} className="bg-white rounded-3xl p-8 shadow-sm hover:shadow-lg transition-all border border-gray-100 group">
                    {feature.icon && (
                      <div className="mb-6 w-12 h-12 bg-gray-100 rounded-xl flex items-center justify-center text-secondary group-hover:bg-primary group-hover:text-secondary transition-colors">
                        {feature.icon}
                      </div>
                    )}
                    <h4 className="text-xl font-bold text-secondary mb-3">{feature.title}</h4>
                    <p className="text-gray-500 leading-relaxed">{feature.description}</p>
                 </div>
               ))}
             </div>
          </div>
        )}
        
         <div className="mt-24 bg-secondary rounded-[3rem] p-12 sm:p-16 text-center relative overflow-hidden">
            <div className="absolute top-0 right-0 w-64 h-64 bg-primary opacity-10 rounded-full transform translate-x-1/2 -translate-y-1/2"></div>
            <div className="relative z-10">
              <h2 className="text-3xl font-bold text-white mb-6">Ready to transform your business?</h2>
              <p className="text-gray-300 max-w-2xl mx-auto mb-10 text-lg">
                Let's discuss how our holistic approach can help you achieve your goals.
              </p>
              <Link
                to="/contact-us"
                className="btn-primary"
              >
                Start Conversation
              </Link>
            </div>
         </div>
      </div>
    </div>
  );
};

export default ServiceLayout;
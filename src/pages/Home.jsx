import React from 'react';
import { Link } from 'react-router-dom';
import { Briefcase, Users, Rocket, RefreshCw, ArrowRight } from 'lucide-react';

const Home = () => {
  return (
    <div className="bg-background">
      {/* Hero Section */}
      <div className="relative bg-secondary text-white min-h-[90vh] flex items-center justify-center overflow-hidden">
        {/* Abstract shapes/gradient background */}
        <div className="absolute inset-0 bg-gradient-to-br from-secondary via-[#0D383C] to-black opacity-90"></div>
        <div className="absolute -top-24 -right-24 w-96 h-96 bg-primary opacity-20 rounded-full blur-3xl"></div>
        <div className="absolute bottom-0 left-0 w-full h-32 bg-gradient-to-t from-background to-transparent z-10"></div>
        
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center z-20">
          <span className="inline-block py-1 px-3 rounded-full bg-white/10 text-primary text-sm font-medium mb-6 backdrop-blur-sm border border-white/10">
            Holistic Business Consulting
          </span>
          <h1 className="text-5xl md:text-7xl font-bold tracking-tight mb-8 leading-tight text-white">
            Manage your business <br/>
            <span className="text-primary italic">holistically.</span>
          </h1>
          <p className="mt-4 text-xl md:text-2xl text-gray-300 max-w-3xl mx-auto font-light leading-relaxed">
            Increase your awareness of the complex ecosystem within your organisation.
          </p>
          <div className="mt-12 flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              to="/contact-us"
              className="btn-primary"
            >
              Enquire Now
            </Link>
            <Link
              to="/about"
              className="btn-secondary"
            >
              Learn More
            </Link>
          </div>
        </div>
      </div>

      {/* Why Choose Section */}
      <div className="py-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-20">
          <h2 className="text-3xl font-bold text-secondary sm:text-5xl mb-6">
            Why Choose Callister?
          </h2>
          <div className="w-24 h-1 bg-primary mx-auto rounded-full"></div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {/* Card 1 */}
          <div className="bg-white p-10 rounded-3xl shadow-sm hover:shadow-xl transition-all duration-300 border border-gray-100 group">
            <div className="w-14 h-14 bg-primary/20 rounded-2xl flex items-center justify-center text-secondary mb-8 group-hover:bg-primary group-hover:scale-110 transition-all">
              <Briefcase className="h-7 w-7" />
            </div>
            <h3 className="text-2xl font-bold text-secondary mb-4">Your Virtual COO</h3>
            <p className="text-gray-600 mb-6 text-lg font-medium">
              Do you dream of having more time to focus on what you are good at?
            </p>
            <p className="text-gray-500 leading-relaxed mb-6">
              Founders of a company are successful because of their vision, leadership, and expertise. As a business grows, the founder's time is increasingly diverted to administration. Engage a virtual COO on a part-time basis.
            </p>
            <Link to="/management-consulting" className="inline-flex items-center text-secondary font-semibold hover:text-primary transition-colors">
              Read more <ArrowRight className="ml-2 h-4 w-4" />
            </Link>
          </div>

          {/* Card 2 */}
          <div className="bg-white p-10 rounded-3xl shadow-sm hover:shadow-xl transition-all duration-300 border border-gray-100 group">
            <div className="w-14 h-14 bg-primary/20 rounded-2xl flex items-center justify-center text-secondary mb-8 group-hover:bg-primary group-hover:scale-110 transition-all">
              <Users className="h-7 w-7" />
            </div>
            <h3 className="text-2xl font-bold text-secondary mb-4">Strengthen Your Board</h3>
            <p className="text-gray-600 mb-6 text-lg font-medium">
              Looking for a board director that understands holistic complexity?
            </p>
            <p className="text-gray-500 leading-relaxed mb-6">
              A healthy board needs specialists, but seats are limited. Having a holistic director ensures issues are addressed in their entirety, not just based on their business unit of origin.
            </p>
            <Link to="/management-consulting" className="inline-flex items-center text-secondary font-semibold hover:text-primary transition-colors">
              Read more <ArrowRight className="ml-2 h-4 w-4" />
            </Link>
          </div>

          {/* Card 3 */}
          <div className="bg-white p-10 rounded-3xl shadow-sm hover:shadow-xl transition-all duration-300 border border-gray-100 group">
            <div className="w-14 h-14 bg-primary/20 rounded-2xl flex items-center justify-center text-secondary mb-8 group-hover:bg-primary group-hover:scale-110 transition-all">
              <Rocket className="h-7 w-7" />
            </div>
            <h3 className="text-2xl font-bold text-secondary mb-4">Business Growth Pilot</h3>
            <p className="text-gray-600 mb-6 text-lg font-medium">
              Do you need help transitioning your business to the next level?
            </p>
            <p className="text-gray-500 leading-relaxed mb-6">
              Transitioning to the next phase is metamorphic. Engaging a holistic consultant provides an understanding of the what, where, how, and why of positive change.
            </p>
            <Link to="/management-consulting" className="inline-flex items-center text-secondary font-semibold hover:text-primary transition-colors">
              Read more <ArrowRight className="ml-2 h-4 w-4" />
            </Link>
          </div>

          {/* Card 4 */}
          <div className="bg-white p-10 rounded-3xl shadow-sm hover:shadow-xl transition-all duration-300 border border-gray-100 group">
            <div className="w-14 h-14 bg-primary/20 rounded-2xl flex items-center justify-center text-secondary mb-8 group-hover:bg-primary group-hover:scale-110 transition-all">
              <RefreshCw className="h-7 w-7" />
            </div>
            <h3 className="text-2xl font-bold text-secondary mb-4">Transformation Pilot</h3>
            <p className="text-gray-600 mb-6 text-lg font-medium">
              Preparing for a major overhaul of one part of your business?
            </p>
            <p className="text-gray-500 leading-relaxed mb-6">
              Structural change is risky. Most transformation projects fail because they focus on the target change rather than seeing it holistically. Make sure all aspects of transformation are addressed.
            </p>
            <Link to="/management-consulting" className="inline-flex items-center text-secondary font-semibold hover:text-primary transition-colors">
              Read more <ArrowRight className="ml-2 h-4 w-4" />
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Home;
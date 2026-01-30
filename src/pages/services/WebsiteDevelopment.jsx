import React from 'react';
import ServiceLayout from '../../components/ServiceLayout';
import { Layout, Globe, ShoppingCart, Server } from 'lucide-react';

const WebsiteDevelopment = () => {
  const features = [
    {
      title: 'Static Websites',
      description: 'Customised and attractive HTML5 website designing that gives your business a beautiful online face.',
      icon: <Layout className="h-8 w-8" />
    },
    {
      title: 'Dynamic Websites',
      description: 'User-friendly, SEO-optimised CMS platforms that allow you to easily edit and manage your website content.',
      icon: <Globe className="h-8 w-8" />
    },
    {
      title: 'eCommerce Websites',
      description: 'Mission-critical eCommerce solutions to widen your customer base and compete in the online marketplace.',
      icon: <ShoppingCart className="h-8 w-8" />
    },
    {
      title: 'Domain & Web Hosting',
      description: 'Affordable and secured web hosting services assuring speed, reliability, and flawless customer service.',
      icon: <Server className="h-8 w-8" />
    }
  ];

  return (
    <ServiceLayout
      title="Website Development"
      description={
        <p>
          Your website is your online identity. We design attractive, informative and SEO friendly websites that create lasting impressions. Our designs are original and unique, powered by a team of creative thinkers and technical experts.
        </p>
      }
      heroImage="https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&q=80&w=2940"
      secondaryImage="https://images.unsplash.com/photo-1547658719-da2b51169166?auto=format&fit=crop&q=80&w=2940"
      features={features}
    />
  );
};

export default WebsiteDevelopment;

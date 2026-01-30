import React from 'react';
import ServiceLayout from '../../components/ServiceLayout';
import { Search, Share2, MousePointer, PenTool, Facebook, Linkedin } from 'lucide-react';

const DigitalMarketing = () => {
  const features = [
    {
      title: 'Search Engine Optimization (SEO)',
      description: 'Increase your website traffic and visibility online. Our proven process ensures your website ranks well.',
      icon: <Search className="h-8 w-8" />
    },
    {
      title: 'Social Media Marketing',
      description: 'Enhance your online presence and establish meaningful relationships with your followers using social media.',
      icon: <Share2 className="h-8 w-8" />
    },
    {
      title: 'Pay Per Click (PPC)',
      description: 'Quickly grow your business with high-quality campaigns focusing on correct keywords to generate leads.',
      icon: <MousePointer className="h-8 w-8" />
    },
    {
      title: 'Content Writing',
      description: 'SEO friendly, fresh, convincing and professional content to shape your online presence effectively.',
      icon: <PenTool className="h-8 w-8" />
    },
    {
      title: 'Meta, Facebook & Instagram',
      description: 'Reach a wider audience through viral marketing campaigns on the most popular social platforms.',
      icon: <Facebook className="h-8 w-8" />
    },
    {
      title: 'LinkedIn Campaigns',
      description: 'Leverage LinkedIn ads to promote your brand to an engaged professional audience.',
      icon: <Linkedin className="h-8 w-8" />
    }
  ];

  return (
    <ServiceLayout
      title="Digital Marketing"
      description={
        <p>
          Do you want to venture out into the world and reach a wider audience? We bring you closer to your potential customers with a committed team of SEO, Social Media, and PPC specialists. Empower your business with the best digital marketing techniques.
        </p>
      }
      heroImage="https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&q=80&w=2940"
      secondaryImage="https://images.unsplash.com/photo-1432888498266-38ffec3eaf0a?auto=format&fit=crop&q=80&w=2940"
      features={features}
    />
  );
};

export default DigitalMarketing;

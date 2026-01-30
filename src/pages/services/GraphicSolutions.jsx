import React from 'react';
import ServiceLayout from '../../components/ServiceLayout';
import { Palette, BookOpen, PenTool, Film, MonitorPlay, Video } from 'lucide-react';

const GraphicSolutions = () => {
  const features = [
    {
      title: 'Logo Design',
      description: 'Crafting logos that leave a lasting impression, contributing to your brand\'s identity and recognition.',
      icon: <Palette className="h-8 w-8" />
    },
    {
      title: 'Brochures',
      description: 'Transform your brand narrative into a captivating visual journey with bespoke brochure designs.',
      icon: <BookOpen className="h-8 w-8" />
    },
    {
      title: 'Business Stationery',
      description: 'Compelling design for business cards, letterheads, and more that highlights your services.',
      icon: <PenTool className="h-8 w-8" />
    },
    {
      title: '2D Animation',
      description: 'Premium animations to simplify complex ideas and captivate your audience, from explainer videos to social content.',
      icon: <Film className="h-8 w-8" />
    },
    {
      title: 'PowerPoint Presentations',
      description: 'Transform ideas into powerful narratives. Templates stylised to your brand for pitches and training.',
      icon: <MonitorPlay className="h-8 w-8" />
    },
    {
      title: 'Video Presentations',
      description: 'Sleek and visually appealing video presentations reflecting your brand identity for effective communication.',
      icon: <Video className="h-8 w-8" />
    }
  ];

  return (
    <ServiceLayout
      title="Graphic Solutions"
      description={
        <p>
          Express your business effectively in print and online media. We are your one-stop-shop for all graphic design work, from business stationery to captivating brochures and digital assets.
        </p>
      }
      heroImage="https://images.unsplash.com/photo-1626785774573-4b799314346d?auto=format&fit=crop&q=80&w=2940"
      secondaryImage="https://images.unsplash.com/photo-1561070791-2526d30994b5?auto=format&fit=crop&q=80&w=2940"
      features={features}
    />
  );
};

export default GraphicSolutions;

import React from 'react';
import ServiceLayout from '../../components/ServiceLayout';
import { BarChart2, Database, Trash2, FileText, Search, Cpu } from 'lucide-react';

const DataAnalyticsAI = () => {
  const features = [
    {
      title: 'Data Consultancy & Strategy',
      description: 'Refine your data strategy and establish a development plan that optimises your business operations with data.',
      icon: <BarChart2 className="h-8 w-8" />
    },
    {
      title: 'Data Modelling',
      description: 'Architect your data ecosystem for ease of use, scalability, integrity and interoperability.',
      icon: <Database className="h-8 w-8" />
    },
    {
      title: 'Data Cleansing',
      description: 'Meticulously eliminate inaccuracies ensuring you operate on clean and reliable data ("No Garbage In").',
      icon: <Trash2 className="h-8 w-8" />
    },
    {
      title: 'Data Synthesis / Reporting',
      description: 'Turn facts into actionable business insights with stylish reports and dashboard visualisations.',
      icon: <FileText className="h-8 w-8" />
    },
    {
      title: 'Big Data Mining',
      description: 'Unearth hidden value within vast datasets to reveal patterns and trends for market intelligence.',
      icon: <Search className="h-8 w-8" />
    },
    {
      title: 'AI Training / Automation',
      description: 'Adopt AI that knows your business. We bring AI to life using quality data and mining.',
      icon: <Cpu className="h-8 w-8" />
    }
  ];

  return (
    <ServiceLayout
      title="Data Analytics and AI"
      description={
        <p>
          In today’s fast-paced business environment, effective data management and utilisation stand as pivotal pillars for organisational success. Harnessing the power of company data drives informed decision-making and fosters innovation. We help you systematically collect, analyse, and strategically apply data insights.
        </p>
      }
      heroImage="https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&q=80&w=2940"
      secondaryImage="https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&q=80&w=2940"
      features={features}
    />
  );
};

export default DataAnalyticsAI;

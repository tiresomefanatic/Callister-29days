import React from 'react';
import ServiceLayout from '../../components/ServiceLayout';
import { Briefcase, Users, Rocket, RefreshCw, Database, UserCheck } from 'lucide-react';

const ManagementConsulting = () => {
  const features = [
    {
      title: 'Virtual COO',
      description: 'Engage a virtual COO on a part-time basis and stay focused on growing your business while we handle the operations.',
      icon: <Briefcase className="h-8 w-8" />
    },
    {
      title: 'Strengthening Your Board',
      description: 'Add holistic expertise to your board ensuring issues are addressed in their entirety and not just based on their unit of origin.',
      icon: <Users className="h-8 w-8" />
    },
    {
      title: 'Business Growth Pilot',
      description: 'Transitioning to the next phase needs a coordinated approach. We provide the understanding of positive change.',
      icon: <Rocket className="h-8 w-8" />
    },
    {
      title: 'Transformation Pilot',
      description: 'Manage structural change and transformation projects holistically to optimise chances of success.',
      icon: <RefreshCw className="h-8 w-8" />
    },
    {
      title: 'ARP and CRM',
      description: 'Consultation on implementation and optimisation of your resource planning and customer relationship management systems.',
      icon: <Database className="h-8 w-8" />
    },
    {
      title: 'HR Staff Management',
      description: 'Expert advice on managing your human resources effectively to build a strong and motivated team.',
      icon: <UserCheck className="h-8 w-8" />
    }
  ];

  return (
    <ServiceLayout
      title="Management Consulting"
      description={
        <>
          <p className="mb-4">
            Callister Consulting & Contracting is dedicated to helping you run and grow your business in Australia.
          </p>
          <p>
            Our expert, Brendon, has a holistic understanding of what business is. Backed by years of experience, Brendon also has the capability to transition your company from having 5 people to 50 and more.
          </p>
        </>
      }
      heroImage="https://images.unsplash.com/photo-1552664730-d307ca884978?auto=format&fit=crop&q=80&w=2940"
      secondaryImage="https://images.unsplash.com/photo-1542744173-8e7e53415bb0?auto=format&fit=crop&q=80&w=2940"
      features={features}
    />
  );
};

export default ManagementConsulting;

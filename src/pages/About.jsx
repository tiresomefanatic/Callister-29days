import React from 'react';

const About = () => {
  const team = [
    {
      name: 'Sahana Ramesh',
      role: 'Co-Founder & Leadership Team',
      bio: "Sahana has a strong passion for serving the community and delivering exceptional results in a global context, with a track record spanning start-ups, not-for-profits, consultancies, mature businesses, and government. She's active on company boards and leads marketing strategy & execution and company ESG community & social engagement.",
      image: 'https://img1.wsimg.com/isteam/ip/f75394fd-ede2-4d24-98e7-7341330b3707/Sahana%20Ramesh%20Photo.jpg/:/cr=t:0%25,l:16.63%25,w:66.75%25,h:100%25/rs=w:600,h:600,cg:true'
    },
    {
      name: 'Brendon Callister',
      role: 'Co-Founder & Leadership Team',
      bio: "Brendon Callister is an accomplished, empathetic business leader with decades of senior executive experience, excelling in the areas of management consulting and entrepreneurship. With a proven track record of guiding organisations through innovation, stability, business transformation, cost savings and process improvement, Brendon is able to lead your company and team to new heights.",
      image: 'https://ui-avatars.com/api/?name=Brendon+Callister&background=0D8ABC&color=fff&size=256'
    },
    {
      name: 'Alistair Toscano',
      role: 'Leadership Team',
      bio: "Alistair Toscano is a transformational professional with deep experience in product strategy, leading and building partner solutions to drive products, process and systems from inception to growth. As a change agent Alistair is able to guide your company and team through innovative business and technology transformation and life-cycle product evolution.",
      image: 'https://ui-avatars.com/api/?name=Alistair+Toscano&background=0D8ABC&color=fff&size=256'
    }
  ];

  return (
    <div className="bg-background">
      {/* Header */}
      <div className="relative bg-secondary text-white py-32 sm:py-48 flex items-center justify-center">
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-br from-secondary to-black opacity-90"></div>
          <div className="absolute bottom-0 right-0 w-96 h-96 bg-primary opacity-10 rounded-full blur-3xl transform translate-y-1/2 translate-x-1/2"></div>
        </div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl font-bold text-white sm:text-6xl mb-8">
            About Us
          </h1>
          <p className="mt-4 text-xl text-gray-300 max-w-3xl mx-auto leading-relaxed font-light">
            Callister Consulting was founded by Brendon Callister and Sahana Ramesh in 2020. Under their leadership, the firm has now grown to a team of business consultants that can service your needs in strategy, product development, marketing and operations.
          </p>
        </div>
      </div>

      {/* Team Grid */}
      <div className="max-w-7xl mx-auto py-24 px-4 sm:px-6 lg:px-8">
        <div className="space-y-16">
          <div className="text-center">
            <h2 className="text-3xl font-bold tracking-tight text-secondary sm:text-4xl">
              Meet our leadership team
            </h2>
            <div className="mt-4 w-20 h-1 bg-primary mx-auto rounded-full"></div>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
            {team.map((person) => (
              <div key={person.name} className="bg-white rounded-[2rem] overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 border border-gray-100 group">
                <div className="aspect-w-1 aspect-h-1 w-full overflow-hidden">
                   <img 
                    className="w-full h-80 object-cover object-top group-hover:scale-105 transition-transform duration-500" 
                    src={person.image} 
                    alt={person.name} 
                  />
                </div>
                <div className="p-8">
                  <h3 className="text-2xl font-bold text-secondary mb-1">{person.name}</h3>
                  <p className="text-primary font-medium mb-4">{person.role}</p>
                  <p className="text-gray-500 leading-relaxed text-sm">{person.bio}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default About;

import React from 'react';
import { TEAM_MEMBERS } from '../constants';
import { LinkedinIcon, ExternalLinkIcon } from '../components/IconComponents';

const TeamPage: React.FC = () => {
  return (
    <div className="bg-gray-900 text-white">
      <div className="container mx-auto px-6 py-16 md:py-24">
        
        <header className="text-center max-w-4xl mx-auto mb-16">
          <h1 className="text-4xl md:text-5xl font-extrabold text-blue-400">The Minds Behind MiyaziVision</h1>
          <p className="mt-4 text-xl text-gray-300">Meet Our Talented Team</p>
          <p className="mt-6 text-gray-400">
            At MiyaziVision, our strength lies in our passionate and skilled team. Each member brings unique expertise and a shared dedication to turning your digital dreams into reality. Get to know the individuals who drive our success.
          </p>
        </header>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 md:gap-12">
          {TEAM_MEMBERS.map((member, index) => (
            <div key={index} className="bg-gray-800 rounded-lg shadow-lg text-center p-6 transform hover:-translate-y-2 transition-transform duration-300 group">
              <div className="relative">
                <img 
                  src={member.imageUrl} 
                  alt={member.name} 
                  className="w-36 h-36 rounded-full mx-auto mb-4 border-4 border-gray-700 group-hover:border-blue-400 transition-colors duration-300"
                />
              </div>
              <h3 className="text-2xl font-bold text-white">{member.name}</h3>
              <p className="text-blue-400 font-semibold">{member.role}</p>
              <p className="text-gray-400 mt-4 text-sm leading-relaxed h-24 overflow-hidden">{member.bio}</p>
              {member.socials && (
                <div className="mt-4 flex justify-center space-x-4">
                  {member.socials.linkedin && (
                    <a href={member.socials.linkedin} target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-blue-400 transition-colors">
                      <LinkedinIcon className="w-6 h-6" />
                    </a>
                  )}
                  {member.socials.portfolio && (
                    <a href={member.socials.portfolio} target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-blue-400 transition-colors">
                      <ExternalLinkIcon className="w-6 h-6" />
                    </a>
                  )}
                </div>
              )}
            </div>
          ))}
        </div>
        
        <div className="mt-24 bg-gray-800 p-10 rounded-lg shadow-xl">
          <h2 className="text-3xl font-bold text-center mb-6">Our Collective Expertise</h2>
          <p className="text-lg text-gray-400 max-w-3xl mx-auto text-center">
            Collectively, our team boasts expertise in WordPress, Elementor, Figma, Canva, the full Adobe Creative Suite, and modern front-end technologies. This diverse skill set ensures we take a holistic and comprehensive approach to every project we undertake.
          </p>
        </div>
      </div>
    </div>
  );
};

export default TeamPage;


import React from 'react';
import { CheckCircleIcon } from '../components/IconComponents';

const AboutPage: React.FC = () => {
  const values = [
    { title: 'Integrity', description: 'Building trust through transparency and honesty.' },
    { title: 'Innovation', description: 'Constantly seeking new and better solutions.' },
    { title: 'Client Focus', description: 'Prioritizing your needs and goals.' },
    { title: 'Excellence', description: 'Delivering outstanding results.' },
    { title: 'Collaboration', description: 'Working together for shared success.' },
  ];

  return (
    <div className="bg-gray-900 text-white">
      <div className="container mx-auto px-6 py-16 md:py-24 space-y-20">
        
        <header className="text-center max-w-4xl mx-auto">
          <h1 className="text-4xl md:text-5xl font-extrabold text-blue-400">About MiyaziVision</h1>
          <p className="mt-4 text-xl text-gray-300">Our Story, Mission, and Values</p>
        </header>

        <div className="grid md:grid-cols-2 gap-16 items-center">
          <div>
            <img src="https://picsum.photos/seed/about/800/600" alt="MiyaziVision team collaborating" className="rounded-lg shadow-2xl"/>
          </div>
          <div>
            <h2 className="text-3xl font-bold mb-4">Our Story</h2>
            <p className="text-gray-400 leading-relaxed">
              MiyaziVision was founded with a singular purpose: to bridge the gap between creative ideas and digital reality. Our journey began from a passion for technology and design, seeing a need for a partner who truly listened to clients' visions. We've grown into a dynamic team committed to delivering exceptional digital solutions across web development, UI design, and independent publishing.
            </p>
          </div>
        </div>

        <div className="grid md:grid-cols-2 gap-16 items-center">
          <div className="md:order-2">
            <h2 className="text-3xl font-bold mb-4">Our Mission & Vision</h2>
            <div className="space-y-6">
              <div>
                <h3 className="text-2xl font-semibold text-blue-400 mb-2">Mission</h3>
                <p className="text-gray-400 leading-relaxed">
                  To empower individuals and businesses worldwide by providing innovative, high-quality digital services that foster growth, enhance user experience, and bring creative works to a global audience.
                </p>
              </div>
              <div>
                <h3 className="text-2xl font-semibold text-blue-400 mb-2">Vision</h3>
                <p className="text-gray-400 leading-relaxed">
                  To be recognized as a leading digital agency, celebrated for our creative solutions, technical excellence, and unwavering commitment to client success and satisfaction.
                </p>
              </div>
            </div>
          </div>
          <div className="md:order-1">
             <img src="https://picsum.photos/seed/mission/800/600" alt="Visionary landscape" className="rounded-lg shadow-2xl"/>
          </div>
        </div>

        <div className="text-center">
          <h2 className="text-3xl font-bold mb-12">Our Core Values</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-5 gap-8">
            {values.map((value, index) => (
              <div key={index} className="bg-gray-800 p-6 rounded-lg shadow-lg">
                <CheckCircleIcon className="w-10 h-10 text-blue-400 mx-auto mb-4" />
                <h3 className="text-xl font-bold mb-2">{value.title}</h3>
                <p className="text-gray-400 text-sm">{value.description}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default AboutPage;

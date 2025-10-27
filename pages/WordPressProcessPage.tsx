
import React from 'react';
import { Link } from 'react-router-dom';

const WordPressProcessPage: React.FC = () => {
  const processSteps = [
    { number: '01', title: 'Discovery & Strategy', description: 'In-depth consultation to define your goals, audience, and project scope.' },
    { number: '02', title: 'Design & Prototyping', description: 'Crafting intuitive wireframes and high-fidelity mockups for your approval.' },
    { number: '03', title: 'Development & Customization', description: 'Building with clean code, WordPress, and the power of Elementor Pro.' },
    { number: '04', title: 'Content Integration & SEO', description: 'Optimizing your content and implementing best SEO practices from the start.' },
    { number: '05', title: 'Testing & Launch', description: 'Rigorous testing across devices, final deployment, and performance checks.' },
    { number: '06', title: 'Post-Launch Support', description: 'Offering ongoing maintenance, updates, and optimization services.' },
  ];

  return (
    <div className="bg-gray-900 text-white">
      <div className="container mx-auto px-6 py-16 md:py-24 space-y-20">

        <header className="text-center max-w-4xl mx-auto">
          <h1 className="text-4xl md:text-5xl font-extrabold text-blue-400">MiyaziVision's Precision</h1>
          <p className="mt-4 text-xl text-gray-300">Our WordPress Development Process & Elementor Advantage</p>
        </header>

        <div>
          <h2 className="text-3xl font-bold text-center mb-12">Our Proven Process</h2>
          <div className="relative">
            <div className="hidden md:block absolute top-0 left-1/2 w-0.5 h-full bg-gray-700"></div>
            {processSteps.map((step, index) => (
              <div key={step.number} className="md:grid md:grid-cols-2 md:gap-8 items-center mb-12 relative">
                <div className={`md:flex ${index % 2 === 0 ? 'justify-end' : 'justify-start'}`}>
                   <div className={`md:w-5/6 ${index % 2 === 0 ? 'md:text-right' : 'md:text-left'}`}>
                      <div className="md:hidden bg-gray-700 h-0.5 w-10 mb-4"></div>
                      <p className="text-5xl font-black text-blue-500 opacity-30 mb-2">{step.number}</p>
                      <h3 className="text-2xl font-bold text-white mb-2">{step.title}</h3>
                      <p className="text-gray-400">{step.description}</p>
                   </div>
                </div>
                <div className={`hidden md:block absolute top-1/2 left-1/2 w-4 h-4 bg-blue-400 rounded-full transform -translate-x-1/2 -translate-y-1/2`}></div>
                <div className={`${index % 2 === 0 ? 'md:order-first' : ''}`}></div>
              </div>
            ))}
          </div>
        </div>

        <div className="grid md:grid-cols-2 gap-16 items-center bg-gray-800 p-10 rounded-lg">
           <div>
            <img src="https://picsum.photos/seed/elementor/800/600" alt="Elementor Interface" className="rounded-lg shadow-2xl"/>
          </div>
          <div>
            <h2 className="text-3xl font-bold mb-4">The Elementor Advantage</h2>
            <p className="text-gray-400 leading-relaxed mb-6">
              MiyaziVision leverages Elementor Pro to bring unparalleled design flexibility and efficiency to your WordPress site. This powerful page builder allows us to create custom layouts, dynamic content, and engaging animations, giving you pixel-perfect results and easier content management.
            </p>
             <Link to="/contact" className="bg-blue-600 hover:bg-blue-700 text-white font-bold py-3 px-6 rounded-full transition duration-300">
                Start Your Project
             </Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default WordPressProcessPage;

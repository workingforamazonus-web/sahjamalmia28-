
import React from 'react';

const CoverDesignProcessPage: React.FC = () => {
    const processSteps = [
    { title: 'Concept Briefing', description: 'Understanding your book\'s genre, themes, target audience, and your vision.' },
    { title: 'Visual Exploration', description: 'Developing mood boards and initial design concepts to establish a visual direction.' },
    { title: 'Design & Iteration', description: 'Crafting unique and compelling designs in Canva, incorporating your feedback.' },
    { title: 'KDP Compliance Check', description: 'Ensuring all dimensions and resolutions meet Amazon\'s precise requirements.' },
    { title: 'Final Delivery', description: 'Providing high-resolution, print-ready files for both eBook and paperback.' },
  ];

  return (
    <div className="bg-gray-900 text-white">
      <div className="container mx-auto px-6 py-16 md:py-24 space-y-20">

        <header className="text-center max-w-4xl mx-auto">
          <h1 className="text-4xl md:text-5xl font-extrabold text-blue-400">MiyaziVision's Creative Canvas</h1>
          <p className="mt-4 text-xl text-gray-300">Our Book Cover Design Process with Canva</p>
        </header>

         <div>
          <h2 className="text-3xl font-bold text-center mb-12">Our Design Process</h2>
          <div className="grid grid-cols-1 md:grid-cols-5 gap-8">
            {processSteps.map((step, index) => (
              <div key={index} className="text-center p-4">
                <div className="flex items-center justify-center w-16 h-16 mx-auto mb-4 bg-blue-500 rounded-full text-2xl font-bold">
                  {index + 1}
                </div>
                <h3 className="text-xl font-bold mb-2">{step.title}</h3>
                <p className="text-gray-400 text-sm">{step.description}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="grid md:grid-cols-2 gap-16 items-center bg-gray-800 p-10 rounded-lg">
           <div>
            <img src="https://picsum.photos/seed/cover-canva/800/600" alt="Canva book cover design" className="rounded-lg shadow-2xl"/>
          </div>
          <div>
            <h2 className="text-3xl font-bold mb-4">The Canva Advantage at MiyaziVision</h2>
            <p className="text-gray-400 leading-relaxed">
              MiyaziVision leverages Canva's intuitive power and extensive library to create professional-grade book covers efficiently and affordably. Our expertise ensures that even with a user-friendly tool, your cover stands out with a unique, custom feel, perfectly tailored to your book's genre and market.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CoverDesignProcessPage;

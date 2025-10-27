
import React from 'react';

const KDPProcessPage: React.FC = () => {
    const processSteps = [
    { title: 'Manuscript Review & Strategy', description: 'Assessing your manuscript, identifying your target audience, and planning for success.' },
    { title: 'Meticulous Formatting', description: 'Expert formatting for Kindle e-books (Mobi/EPUB) and print-ready paperbacks.' },
    { title: 'Compelling Cover Design', description: 'Partnering with you to create an irresistible, market-ready cover that sells.' },
    { title: 'Metadata Mastery', description: 'Crafting strategic titles, descriptions, keywords, and categories for optimal discovery.' },
    { title: 'Publication & Launch', description: 'Guiding you through the KDP platform upload and coordinating a smooth launch.' },
    { title: 'Post-Launch Strategy', description: 'Advising on KDP promotional tools and initial marketing efforts to build momentum.' },
  ];

  return (
    <div className="bg-gray-900 text-white">
      <div className="container mx-auto px-6 py-16 md:py-24 space-y-20">

        <header className="text-center max-w-4xl mx-auto">
          <h1 className="text-4xl md:text-5xl font-extrabold text-blue-400">MiyaziVision's KDP Blueprint</h1>
          <p className="mt-4 text-xl text-gray-300">From Manuscript to Bestseller</p>
        </header>

        <div className="max-w-4xl mx-auto">
            {processSteps.map((step, index) => (
                <div key={index} className="flex items-start mb-10">
                    <div className="flex flex-col items-center mr-6">
                        <div className="flex items-center justify-center w-12 h-12 bg-blue-500 rounded-full text-xl font-bold">
                            {index + 1}
                        </div>
                        {index < processSteps.length - 1 && <div className="w-0.5 h-16 bg-gray-700"></div>}
                    </div>
                    <div>
                        <h3 className="text-2xl font-bold text-white mb-2">{step.title}</h3>
                        <p className="text-gray-400">{step.description}</p>
                    </div>
                </div>
            ))}
        </div>

        <div className="bg-gray-800 p-10 rounded-lg">
          <div className="grid md:grid-cols-2 gap-16 items-center">
             <div>
              <h2 className="text-3xl font-bold mb-4">Optimization for Success</h2>
              <p className="text-gray-400 leading-relaxed">
                MiyaziVision ensures your book isn't just published, but positioned for success. Our metadata optimization strategies focus on deep keyword research and precise category selection, significantly boosting your book's visibility to the right readers on Amazon and driving organic sales.
              </p>
            </div>
            <div>
              <img src="https://picsum.photos/seed/kdp-process/800/600" alt="KDP Optimization chart" className="rounded-lg shadow-2xl"/>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default KDPProcessPage;

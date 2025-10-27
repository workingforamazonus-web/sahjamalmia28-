
import React from 'react';
import { Link } from 'react-router-dom';
import { CheckCircleIcon } from '../components/IconComponents';

const KDPIntroPage: React.FC = () => {
    const benefits = [
    { title: "Global Reach", description: "Access Amazon's vast international audience of millions of readers." },
    { title: "Full Creative Control", description: "Maintain complete ownership of your content and rights." },
    { title: "Higher Royalties", description: "Earn a significantly higher percentage from your book sales." },
    { title: "Speed to Market", description: "Go from manuscript to published book in a matter of days." },
    { title: "No Upfront Costs", description: "Publish your eBook and paperback for free on the platform." },
  ];

  return (
    <div className="bg-gray-900 text-white">
       <div className="container mx-auto px-6 py-16 md:py-24 space-y-20">
        <header className="text-center max-w-4xl mx-auto">
          <h1 className="text-4xl md:text-5xl font-extrabold text-blue-400">MiyaziVision KDP Services</h1>
          <p className="mt-4 text-xl text-gray-300">Your Path to Global Authorship</p>
        </header>

        <div className="grid md:grid-cols-2 gap-16 items-center">
          <div>
            <h2 className="text-3xl font-bold mb-4">What is Amazon KDP?</h2>
            <p className="text-gray-400 leading-relaxed mb-6">
              MiyaziVision empowers authors through Amazon Kindle Direct Publishing (KDP), the world's leading self-publishing platform. KDP offers a direct route to reaching millions of readers globally, transforming your manuscript into an e-book or paperback with professional guidance and strategic support.
            </p>
             <div className="space-x-4">
                <Link to="/services/kdp/process" className="bg-blue-600 hover:bg-blue-700 text-white font-bold py-3 px-6 rounded-full transition duration-300">
                    Our Process
                </Link>
                <Link to="/services/kdp/portfolio" className="bg-gray-700 hover:bg-gray-600 text-white font-bold py-3 px-6 rounded-full transition duration-300">
                    View Success Stories
                </Link>
             </div>
          </div>
          <div>
            <img src="https://picsum.photos/seed/kdp-intro/800/600" alt="Author with books" className="rounded-lg shadow-2xl"/>
          </div>
        </div>

        <div>
          <h2 className="text-3xl font-bold text-center mb-12">Why Self-Publish with MiyaziVision?</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {benefits.map(benefit => (
              <div key={benefit.title} className="bg-gray-800 p-6 rounded-lg shadow-lg">
                <CheckCircleIcon className="w-8 h-8 text-blue-400 mb-4"/>
                <h3 className="text-xl font-bold mb-2">{benefit.title}</h3>
                <p className="text-gray-400">{benefit.description}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default KDPIntroPage;

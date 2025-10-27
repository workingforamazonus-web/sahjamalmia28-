
import React from 'react';
import { Link } from 'react-router-dom';
import { CheckCircleIcon } from '../components/IconComponents';

const CoverDesignIntroPage: React.FC = () => {
   const elements = [
    { title: "Visual Impact", description: "Instantly captivates and stands out in a crowded market." },
    { title: "Clear Messaging", description: "Effectively communicates your book's genre and tone." },
    { title: "Professionalism", description: "Builds reader trust and signals a quality product." },
    { title: "Emotional Resonance", description: "Connects with the target reader's desires and expectations." },
    { title: "KDP Compliant", description: "Meets all technical specifications for eBook and print." },
  ];

  return (
    <div className="bg-gray-900 text-white">
       <div className="container mx-auto px-6 py-16 md:py-24 space-y-20">
        <header className="text-center max-w-4xl mx-auto">
          <h1 className="text-4xl md:text-5xl font-extrabold text-blue-400">MiyaziVision Book Covers</h1>
          <p className="mt-4 text-xl text-gray-300">Design That Sells Your Story</p>
        </header>

        <div className="grid md:grid-cols-2 gap-16 items-center">
          <div>
            <h2 className="text-3xl font-bold mb-4">The Power of the First Impression</h2>
            <p className="text-gray-400 leading-relaxed mb-6">
              Your book cover is more than just an image; it's your book's most vital marketing tool. At MiyaziVision, we design covers that grab attention, convey your book's genre, and compel readers to click, making that crucial first impression count.
            </p>
             <div className="space-x-4">
                <Link to="/services/cover-design/process" className="bg-blue-600 hover:bg-blue-700 text-white font-bold py-3 px-6 rounded-full transition duration-300">
                    Our Process
                </Link>
                <Link to="/services/cover-design/portfolio" className="bg-gray-700 hover:bg-gray-600 text-white font-bold py-3 px-6 rounded-full transition duration-300">
                    View Portfolio
                </Link>
             </div>
          </div>
          <div>
            <img src="https://picsum.photos/seed/cover-intro/800/600" alt="Collection of book covers" className="rounded-lg shadow-2xl"/>
          </div>
        </div>

        <div>
          <h2 className="text-3xl font-bold text-center mb-12">Elements of a Successful Cover</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {elements.map(item => (
              <div key={item.title} className="bg-gray-800 p-6 rounded-lg shadow-lg">
                <CheckCircleIcon className="w-8 h-8 text-blue-400 mb-4"/>
                <h3 className="text-xl font-bold mb-2">{item.title}</h3>
                <p className="text-gray-400">{item.description}</p>
              </div>
            ))}
          </div>
        </div>
        
         <div className="bg-gray-800 p-10 rounded-lg text-center">
            <h2 className="text-3xl font-bold mb-4">Our Design Philosophy</h2>
            <p className="text-lg text-gray-300 max-w-3xl mx-auto">
                We blend artistic creativity with deep market understanding to craft covers that not only look incredible but are strategically designed for the Amazon marketplace.
            </p>
        </div>
      </div>
    </div>
  );
};

export default CoverDesignIntroPage;

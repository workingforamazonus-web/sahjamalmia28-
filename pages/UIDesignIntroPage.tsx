
import React from 'react';
import { Link } from 'react-router-dom';
import { CheckCircleIcon } from '../components/IconComponents';

const UIDesignIntroPage: React.FC = () => {
  const benefits = [
    { title: "Strengthens Brand Identity", description: "Creates a consistent and memorable look and feel." },
    { title: "Boosts User Engagement", description: "Keeps users interacting longer and more meaningfully." },
    { title: "Increases Conversion Rates", description: "Guides users intuitively towards desired actions." },
    { title: "Builds Credibility & Trust", description: "A professional UI signals a trustworthy product." },
    { title: "Enhances User Satisfaction", description: "Creates positive, delightful experiences." },
  ];

  return (
    <div className="bg-gray-900 text-white">
       <div className="container mx-auto px-6 py-16 md:py-24 space-y-20">
        <header className="text-center max-w-4xl mx-auto">
          <h1 className="text-4xl md:text-5xl font-extrabold text-blue-400">MiyaziVision UI Design</h1>
          <p className="mt-4 text-xl text-gray-300">Crafting Intuitive & Engaging Digital Experiences</p>
        </header>

        <div className="grid md:grid-cols-2 gap-16 items-center">
          <div>
            <h2 className="text-3xl font-bold mb-4">What is UI Design?</h2>
            <p className="text-gray-400 leading-relaxed mb-6">
              At MiyaziVision, we understand that a brilliant User Interface (UI) is the bridge between your digital product and its users. It's about designing every visual and interactive element to be beautiful, intuitive, and ultimately, user-friendly, ensuring a delightful and seamless experience.
            </p>
             <div className="space-x-4">
                <Link to="/services/ui-design/process" className="bg-blue-600 hover:bg-blue-700 text-white font-bold py-3 px-6 rounded-full transition duration-300">
                    Our Process
                </Link>
                <Link to="/services/ui-design/portfolio" className="bg-gray-700 hover:bg-gray-600 text-white font-bold py-3 px-6 rounded-full transition duration-300">
                    View Portfolio
                </Link>
             </div>
          </div>
          <div>
            <img src="https://picsum.photos/seed/ui-intro/800/600" alt="UI Design Mockups" className="rounded-lg shadow-2xl"/>
          </div>
        </div>

        <div>
          <h2 className="text-3xl font-bold text-center mb-12">Why Exceptional UI Matters</h2>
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

export default UIDesignIntroPage;

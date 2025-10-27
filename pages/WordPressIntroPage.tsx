
import React from 'react';
import { Link } from 'react-router-dom';
import { CheckCircleIcon } from '../components/IconComponents';

const WordPressIntroPage: React.FC = () => {
  const benefits = [
    { title: "User-Friendly", description: "Easy content management for you and your team." },
    { title: "SEO Optimized", description: "Built from the ground up for search engine visibility." },
    { title: "Highly Scalable", description: "A platform that grows seamlessly with your business." },
    { title: "Robust Security", description: "Strong security measures to protect your digital asset." },
    { title: "Cost-Effective", description: "Efficient development and maintenance cycles." },
  ];

  return (
    <div className="bg-gray-900 text-white">
       <div className="container mx-auto px-6 py-16 md:py-24 space-y-20">
        <header className="text-center max-w-4xl mx-auto">
          <h1 className="text-4xl md:text-5xl font-extrabold text-blue-400">MiyaziVision Web Development</h1>
          <p className="mt-4 text-xl text-gray-300">Building Dynamic & Powerful WordPress Websites</p>
        </header>

        <div className="grid md:grid-cols-2 gap-16 items-center">
          <div>
            <h2 className="text-3xl font-bold mb-4">The Power of WordPress</h2>
            <p className="text-gray-400 leading-relaxed mb-6">
              At MiyaziVision, we harness the power of WordPress, the world's most popular CMS, to create robust, scalable, and secure websites. From captivating corporate sites to powerful e-commerce platforms, we build digital foundations that drive growth and deliver exceptional user experiences.
            </p>
             <div className="space-x-4">
                <Link to="/services/wordpress/process" className="bg-blue-600 hover:bg-blue-700 text-white font-bold py-3 px-6 rounded-full transition duration-300">
                    Our Process
                </Link>
                <Link to="/services/wordpress/portfolio" className="bg-gray-700 hover:bg-gray-600 text-white font-bold py-3 px-6 rounded-full transition duration-300">
                    View Portfolio
                </Link>
             </div>
          </div>
          <div>
            <img src="https://picsum.photos/seed/wp-intro/800/600" alt="Modern WordPress Website" className="rounded-lg shadow-2xl"/>
          </div>
        </div>

        <div>
          <h2 className="text-3xl font-bold text-center mb-12">Why WordPress with MiyaziVision?</h2>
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

        <div className="bg-gray-800 p-10 rounded-lg text-center">
            <h2 className="text-3xl font-bold mb-4">Our Promise</h2>
            <p className="text-lg text-gray-300 max-w-3xl mx-auto">
                We deliver websites that are not only visually stunning but also highly functional, responsive across all devices, and perfectly aligned with your brand's unique identity.
            </p>
        </div>

      </div>
    </div>
  );
};

export default WordPressIntroPage;

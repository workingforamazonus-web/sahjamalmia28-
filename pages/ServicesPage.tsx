
import React from 'react';
import { Link } from 'react-router-dom';
import { SERVICES } from '../constants';
import { ExternalLinkIcon } from '../components/IconComponents';

const ServicesPage: React.FC = () => {
  return (
    <div className="bg-gray-900 text-white">
      <div className="container mx-auto px-6 py-16 md:py-24">
        <header className="text-center max-w-4xl mx-auto mb-16">
          <h1 className="text-4xl md:text-5xl font-extrabold text-blue-400">MiyaziVision's Comprehensive Digital Services</h1>
          <p className="mt-4 text-xl text-gray-300">
            Explore how MiyaziVision can elevate your digital presence and publishing ventures. We offer a full spectrum of services designed to meet your specific needs and exceed your expectations.
          </p>
        </header>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
          {SERVICES.map((service, index) => (
            <div key={index} className="bg-gray-800 rounded-lg shadow-lg p-8 flex flex-col transform hover:shadow-blue-500/30 hover:-translate-y-2 transition-all duration-300">
              <div className="flex items-center mb-4">
                <service.icon className="w-12 h-12 text-blue-400 mr-4" />
                <h2 className="text-2xl font-bold text-white">{service.title}</h2>
              </div>
              <p className="text-gray-400 flex-grow">{service.description}</p>
              <div className="mt-6">
                <Link to={service.path} className="font-semibold text-blue-400 hover:text-blue-300 transition-colors inline-flex items-center">
                  Learn More <ExternalLinkIcon className="w-4 h-4 ml-2" />
                </Link>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default ServicesPage;

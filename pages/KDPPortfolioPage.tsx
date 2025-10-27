
import React from 'react';
import { Link } from 'react-router-dom';
import { PROJECTS } from '../constants';
import { ProjectCategory } from '../types';

const KDPPortfolioPage: React.FC = () => {
  const kdpProjects = PROJECTS.filter(p => p.category === ProjectCategory.KDP);

  return (
    <div className="bg-gray-900 text-white">
      <div className="container mx-auto px-6 py-16 md:py-24">
        <header className="text-center max-w-4xl mx-auto mb-16">
          <h1 className="text-4xl md:text-5xl font-extrabold text-blue-400">MiyaziVision KDP Success Stories</h1>
          <p className="mt-4 text-xl text-gray-300">Empowering Authors to Achieve Their Dreams</p>
        </header>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
          {kdpProjects.map((project) => (
            <div key={project.id} className="bg-gray-800 rounded-lg shadow-lg overflow-hidden group">
              <div className="overflow-hidden">
                <img src={project.imageUrl} alt={project.title} className="w-full h-96 object-cover group-hover:scale-105 transition-transform duration-300"/>
              </div>
              <div className="p-6">
                <span className="text-sm text-blue-400 font-semibold">{project.client}</span>
                <h3 className="text-2xl font-bold mt-2">{project.title}</h3>
                <p className="text-gray-400 mt-2">{project.description}</p>
                <div className="mt-4">
                  <a href="#" className="font-semibold text-blue-400 hover:text-blue-300 transition-colors">
                    View on Amazon &rarr;
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="text-center mt-20">
          <h2 className="text-3xl font-bold mb-4">Ready to Share Your Story with the World?</h2>
          <Link to="/contact" className="bg-blue-600 hover:bg-blue-700 text-white font-bold py-3 px-8 rounded-full transition duration-300 transform hover:scale-105">
            Partner with MiyaziVision for KDP!
          </Link>
        </div>
      </div>
    </div>
  );
};

export default KDPPortfolioPage;

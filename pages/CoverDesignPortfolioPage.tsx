
import React from 'react';
import { Link } from 'react-router-dom';
import { PROJECTS } from '../constants';
import { ProjectCategory } from '../types';

const CoverDesignPortfolioPage: React.FC = () => {
  const coverProjects = PROJECTS.filter(p => p.category === ProjectCategory.COVER_DESIGN);

  return (
    <div className="bg-gray-900 text-white">
      <div className="container mx-auto px-6 py-16 md:py-24">
        <header className="text-center max-w-4xl mx-auto mb-16">
          <h1 className="text-4xl md:text-5xl font-extrabold text-blue-400">MiyaziVision's Cover Art</h1>
          <p className="mt-4 text-xl text-gray-300">Designs That Tell a Story</p>
        </header>

        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-8">
          {coverProjects.map((project) => (
            <div key={project.id} className="group cursor-pointer">
              <img 
                src={project.imageUrl} 
                alt={project.title} 
                className="w-full h-auto object-cover rounded-lg shadow-lg transform group-hover:scale-105 group-hover:shadow-blue-500/50 transition-all duration-300"
              />
               <p className="text-center mt-2 text-sm text-gray-400 opacity-0 group-hover:opacity-100 transition-opacity">{project.title}</p>
            </div>
          ))}
           {coverProjects.map((project) => (
            <div key={project.id + 10} className="group cursor-pointer">
              <img 
                src={project.imageUrl.replace('/seed/', '/seed/v2-')} 
                alt={project.title} 
                className="w-full h-auto object-cover rounded-lg shadow-lg transform group-hover:scale-105 group-hover:shadow-blue-500/50 transition-all duration-300"
              />
               <p className="text-center mt-2 text-sm text-gray-400 opacity-0 group-hover:opacity-100 transition-opacity">{project.title}</p>
            </div>
          ))}
        </div>

        <div className="text-center mt-20">
          <h2 className="text-3xl font-bold mb-4">Ready for a Book Cover That Demands Attention?</h2>
          <Link to="/contact" className="bg-blue-600 hover:bg-blue-700 text-white font-bold py-3 px-8 rounded-full transition duration-300 transform hover:scale-105">
            Contact MiyaziVision Today!
          </Link>
        </div>
      </div>
    </div>
  );
};

export default CoverDesignPortfolioPage;

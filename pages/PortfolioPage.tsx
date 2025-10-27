
import React, { useState, useMemo } from 'react';
import { PROJECTS } from '../constants';
import { ProjectCategory } from '../types';

const PortfolioPage: React.FC = () => {
  const [filter, setFilter] = useState<ProjectCategory | 'All'>('All');

  const filters: (ProjectCategory | 'All')[] = ['All', ...Object.values(ProjectCategory)];

  const filteredProjects = useMemo(() => {
    if (filter === 'All') {
      return PROJECTS;
    }
    return PROJECTS.filter(p => p.category === filter);
  }, [filter]);

  return (
    <div className="bg-gray-900 text-white">
      <div className="container mx-auto px-6 py-16 md:py-24">
        <header className="text-center max-w-4xl mx-auto mb-16">
          <h1 className="text-4xl md:text-5xl font-extrabold text-blue-400">MiyaziVision's Work</h1>
          <p className="mt-4 text-xl text-gray-300">Where Vision Meets Execution</p>
          <p className="mt-6 text-gray-400">
            Explore a curated selection of our successful projects across web development, UI design, and Amazon KDP services. Each project at MiyaziVision reflects our commitment to excellence, innovation, and client satisfaction.
          </p>
        </header>

        <div className="flex justify-center flex-wrap gap-2 md:gap-4 mb-12">
          {filters.map(f => (
            <button
              key={f}
              onClick={() => setFilter(f)}
              className={`px-4 py-2 text-sm md:text-base font-semibold rounded-full transition-colors ${filter === f ? 'bg-blue-600 text-white' : 'bg-gray-700 text-gray-300 hover:bg-gray-600'}`}
            >
              {f}
            </button>
          ))}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredProjects.map(project => (
            <div key={project.id} className="bg-gray-800 rounded-lg shadow-lg overflow-hidden group">
              <div className="relative overflow-hidden">
                <img src={project.imageUrl} alt={project.title} className="w-full h-60 object-cover group-hover:scale-105 transition-transform duration-300"/>
                <div className="absolute inset-0 bg-black bg-opacity-50 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                  <span className="text-white font-bold border-2 border-white py-2 px-4 rounded">View Details</span>
                </div>
              </div>
              <div className="p-6">
                <span className="text-sm text-blue-400 font-semibold">{project.category}</span>
                <h3 className="text-2xl font-bold mt-2">{project.title}</h3>
                <p className="text-gray-400 mt-2 truncate">{project.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default PortfolioPage;

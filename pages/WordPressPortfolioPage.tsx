
import React from 'react';
import { Link } from 'react-router-dom';
import { PROJECTS } from '../constants';
import { ProjectCategory } from '../types';
import { ExternalLinkIcon } from '../components/IconComponents';

const WordPressPortfolioPage: React.FC = () => {
  const wpProjects = PROJECTS.filter(p => p.category === ProjectCategory.WEBSITE);

  return (
    <div className="bg-gray-900 text-white">
      <div className="container mx-auto px-6 py-16 md:py-24">
        <header className="text-center max-w-4xl mx-auto mb-16">
          <h1 className="text-4xl md:text-5xl font-extrabold text-blue-400">MiyaziVision's Web Creations</h1>
          <p className="mt-4 text-xl text-gray-300">Showcasing Our WordPress Projects</p>
        </header>

        <div className="space-y-20">
          {wpProjects.map((project, index) => (
            <div key={project.id} className={`grid md:grid-cols-2 gap-10 md:gap-16 items-center ${index % 2 !== 0 ? 'md:grid-flow-col-dense' : ''}`}>
              <div className={`${index % 2 !== 0 ? 'md:col-start-2' : ''}`}>
                <img src={project.imageUrl} alt={project.title} className="rounded-lg shadow-2xl w-full h-auto object-cover"/>
              </div>
              <div className={`${index % 2 !== 0 ? 'md:col-start-1' : ''}`}>
                <span className="text-blue-400 font-semibold">{project.client}</span>
                <h2 className="text-3xl font-bold my-2">{project.title}</h2>
                <p className="text-gray-400 mb-4">{project.description}</p>
                <p className="text-sm text-gray-500 mb-4"><strong>Technologies:</strong> {project.technologies}</p>
                {project.liveUrl && (
                  <a href={project.liveUrl} target="_blank" rel="noopener noreferrer" className="inline-flex items-center font-semibold text-white bg-blue-600 hover:bg-blue-700 py-2 px-4 rounded-full transition-colors">
                    Visit Live Site <ExternalLinkIcon className="w-4 h-4 ml-2" />
                  </a>
                )}
              </div>
            </div>
          ))}
        </div>

        <div className="text-center mt-20">
          <h2 className="text-3xl font-bold mb-4">Ready for a Website That Stands Out?</h2>
          <Link to="/contact" className="bg-blue-600 hover:bg-blue-700 text-white font-bold py-3 px-8 rounded-full transition duration-300 transform hover:scale-105">
            Partner with MiyaziVision!
          </Link>
        </div>
      </div>
    </div>
  );
};

export default WordPressPortfolioPage;

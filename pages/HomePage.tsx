
import React from 'react';
import { Link } from 'react-router-dom';
import { SERVICES, PROJECTS, TESTIMONIALS } from '../constants';
import { CheckCircleIcon } from '../components/IconComponents';

const HomePage: React.FC = () => {
  return (
    <div className="space-y-24 md:space-y-32">
      {/* Hero Section */}
      <section 
        className="relative text-center py-32 md:py-48 px-6 bg-cover bg-center"
        style={{ backgroundImage: `linear-gradient(rgba(17, 24, 39, 0.8), rgba(17, 24, 39, 0.8)), url(https://picsum.photos/seed/hero/1920/1080)` }}
      >
        <div className="relative z-10">
          <h1 className="text-4xl md:text-6xl font-extrabold tracking-tight">
            <span className="animate-glow">MiyaziVision:</span> Transforming Digital Visions into Reality
          </h1>
          <p className="mt-4 text-lg md:text-xl text-gray-300 max-w-3xl mx-auto">
            Your Premier Partner for Exceptional Web Development, UI Design, & Amazon KDP Success.
          </p>
          <div className="mt-8 flex justify-center gap-4">
            <Link to="/services" className="bg-blue-600 hover:bg-blue-700 text-white font-bold py-3 px-8 rounded-full transition duration-300 transform hover:scale-105 animate-pulse-slow">
              Explore Our Services
            </Link>
            <Link to="/contact" className="bg-gray-700 hover:bg-gray-600 text-white font-bold py-3 px-8 rounded-full transition duration-300 transform hover:scale-105">
              Get a Free Consultation
            </Link>
          </div>
        </div>
      </section>

      {/* Introduction */}
      <section className="container mx-auto px-6 text-center">
        <h2 className="text-3xl font-bold mb-4">Welcome to MiyaziVision</h2>
        <p className="text-lg text-gray-400 max-w-3xl mx-auto">
          At MiyaziVision, we are passionate about crafting compelling digital experiences. We blend innovative design with robust development and strategic publishing, empowering individuals and businesses to thrive in the online world.
        </p>
      </section>

      {/* Services Highlights */}
      <section className="container mx-auto px-6">
        <h2 className="text-3xl font-bold text-center mb-12">Our Core Services</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {SERVICES.map((service) => (
            <Link to={service.path} key={service.id} className="block bg-gray-800 p-8 rounded-lg shadow-lg hover:shadow-blue-500/30 hover:-translate-y-2 transition-all duration-300">
              <div className="flex justify-center mb-4">
                <service.icon className="w-12 h-12 text-blue-400" />
              </div>
              <h3 className="text-xl font-bold text-center text-white mb-2">{service.title}</h3>
              <p className="text-gray-400 text-center">{service.description}</p>
            </Link>
          ))}
        </div>
      </section>
      
      {/* Why Choose MiyaziVision */}
      <section className="bg-gray-800 py-20">
        <div className="container mx-auto px-6">
          <h2 className="text-3xl font-bold text-center mb-12">Why Partner With MiyaziVision?</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
            {[
              { title: 'Expertise', description: 'A skilled team dedicated to excellence.' },
              { title: 'Innovation', description: 'Cutting-edge solutions for modern challenges.' },
              { title: 'Client-Centric', description: 'Your vision, our priority.' },
              { title: 'Timely Delivery', description: 'Projects completed on schedule.' },
              { title: 'Quality Assurance', description: 'Meticulous attention to detail.' },
              { title: 'Transparent Communication', description: 'Keeping you informed every step of the way.' }
            ].map(item => (
              <div key={item.title} className="flex items-start space-x-4">
                <CheckCircleIcon className="w-8 h-8 text-blue-400 flex-shrink-0 mt-1" />
                <div>
                  <h3 className="text-xl font-bold">{item.title}</h3>
                  <p className="text-gray-400">{item.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
      
      {/* Featured Projects */}
      <section className="container mx-auto px-6">
        <h2 className="text-3xl font-bold text-center mb-12">Featured Projects</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {PROJECTS.slice(0, 2).map((project) => (
            <div key={project.id} className="bg-gray-800 rounded-lg shadow-lg overflow-hidden group">
              <img src={project.imageUrl} alt={project.title} className="w-full h-64 object-cover group-hover:scale-105 transition-transform duration-300" />
              <div className="p-6">
                <span className="text-sm text-blue-400 font-semibold">{project.category}</span>
                <h3 className="text-2xl font-bold mt-2">{project.title}</h3>
                <p className="text-gray-400 mt-2">{project.description}</p>
                <Link to={`/portfolio`} className="text-blue-400 hover:text-blue-300 font-semibold mt-4 inline-block">View Project &rarr;</Link>
              </div>
            </div>
          ))}
        </div>
         <div className="text-center mt-12">
            <Link to="/portfolio" className="bg-blue-600 hover:bg-blue-700 text-white font-bold py-3 px-8 rounded-full transition duration-300">
              See All Projects
            </Link>
          </div>
      </section>

       {/* Testimonials */}
      <section className="container mx-auto px-6">
        <h2 className="text-3xl font-bold text-center mb-12">What Our Clients Say</h2>
        <div className="max-w-4xl mx-auto">
            {TESTIMONIALS.slice(0, 1).map((testimonial, index) => (
              <div key={index} className="bg-gray-800 p-8 rounded-lg shadow-lg text-center">
                 <img src={testimonial.imageUrl} alt={testimonial.name} className="w-24 h-24 rounded-full mx-auto mb-4 border-4 border-blue-400"/>
                <p className="text-lg italic text-gray-300">"{testimonial.quote}"</p>
                <p className="mt-4 font-bold text-white">{testimonial.name}</p>
                <p className="text-sm text-blue-400">{testimonial.company}</p>
              </div>
            ))}
        </div>
      </section>

      {/* Final CTA */}
      <section className="bg-blue-600 py-20 text-center text-white">
        <div className="container mx-auto px-6">
          <h2 className="text-4xl font-extrabold mb-4">Ready to Transform Your Digital Presence?</h2>
          <p className="text-lg mb-8">Let's connect and bring your vision to life with MiyaziVision.</p>
          <Link to="/contact" className="bg-white hover:bg-gray-200 text-blue-600 font-bold py-3 px-8 rounded-full transition duration-300 transform hover:scale-105">
            Let's Connect!
          </Link>
        </div>
      </section>
    </div>
  );
};

export default HomePage;

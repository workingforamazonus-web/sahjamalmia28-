
import React from 'react';
import { TESTIMONIALS } from '../constants';

const TestimonialsPage: React.FC = () => {
  return (
    <div className="bg-gray-900 text-white">
      <div className="container mx-auto px-6 py-16 md:py-24">
        <header className="text-center max-w-4xl mx-auto mb-16">
          <h1 className="text-4xl md:text-5xl font-extrabold text-blue-400">What Our Clients Say</h1>
          <p className="mt-4 text-xl text-gray-300">Success Stories with MiyaziVision</p>
           <p className="mt-6 text-gray-400">
            At MiyaziVision, client satisfaction is our ultimate measure of success. Read what our valued clients have to say about their experience partnering with us.
          </p>
        </header>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {TESTIMONIALS.map((testimonial, index) => (
            <div key={index} className="bg-gray-800 p-8 rounded-lg shadow-lg flex flex-col items-center text-center">
              <img src={testimonial.imageUrl} alt={testimonial.name} className="w-24 h-24 rounded-full mb-6 border-4 border-blue-400"/>
              <p className="text-lg italic text-gray-300 flex-grow">"{testimonial.quote}"</p>
              <div className="mt-6">
                <p className="font-bold text-white text-xl">{testimonial.name}</p>
                <p className="text-blue-400">{testimonial.company}</p>
                <p className="text-sm text-gray-500 mt-1">Service: {testimonial.service}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default TestimonialsPage;

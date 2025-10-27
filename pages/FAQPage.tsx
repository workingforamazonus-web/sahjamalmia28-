
import React, { useState } from 'react';
import { FAQS } from '../constants';
import { ChevronDownIcon } from '../components/IconComponents';

const FAQAccordion: React.FC<{ faq: typeof FAQS[0] }> = ({ faq }) => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="border-b border-gray-700">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="w-full flex justify-between items-center text-left py-5 px-2"
      >
        <h3 className="text-lg font-semibold text-white">{faq.question}</h3>
        <ChevronDownIcon className={`w-6 h-6 text-blue-400 transition-transform duration-300 ${isOpen ? 'transform rotate-180' : ''}`} />
      </button>
      <div
        className={`overflow-hidden transition-all duration-300 ease-in-out ${isOpen ? 'max-h-96' : 'max-h-0'}`}
      >
        <div className="p-5 pt-0">
          <p className="text-gray-400">{faq.answer}</p>
        </div>
      </div>
    </div>
  );
};

const FAQPage: React.FC = () => {
  return (
    <div className="bg-gray-900 text-white">
      <div className="container mx-auto px-6 py-16 md:py-24">
        <header className="text-center max-w-4xl mx-auto mb-16">
          <h1 className="text-4xl md:text-5xl font-extrabold text-blue-400">Your Questions, Answered</h1>
          <p className="mt-4 text-xl text-gray-300">Comprehensive FAQs about MiyaziVision</p>
        </header>

        <div className="max-w-3xl mx-auto">
          {FAQS.map((faq, index) => (
            <FAQAccordion key={index} faq={faq} />
          ))}
        </div>
      </div>
    </div>
  );
};

export default FAQPage;

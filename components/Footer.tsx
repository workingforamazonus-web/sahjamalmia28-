
import React from 'react';
import { Link } from 'react-router-dom';
import { LinkedinIcon } from './IconComponents';

const Footer: React.FC = () => {
  return (
    <footer className="bg-gray-800 text-gray-300 mt-20">
      <div className="container mx-auto px-6 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div>
            <h3 className="text-2xl font-bold text-white mb-4">
              Miyazi<span className="text-blue-400">Vision</span>
            </h3>
            <p className="text-sm">Transforming Digital Visions into Reality.</p>
            <div className="flex mt-4 space-x-4">
              <a href="#" className="hover:text-blue-400 transition-colors">
                <LinkedinIcon className="w-6 h-6" />
              </a>
            </div>
          </div>
          <div>
            <h4 className="font-bold text-white mb-4">Quick Links</h4>
            <ul className="space-y-2">
              <li><Link to="/about" className="hover:text-blue-400 transition-colors">About Us</Link></li>
              <li><Link to="/services" className="hover:text-blue-400 transition-colors">Services</Link></li>
              <li><Link to="/portfolio" className="hover:text-blue-400 transition-colors">Portfolio</Link></li>
              <li><Link to="/contact" className="hover:text-blue-400 transition-colors">Contact</Link></li>
            </ul>
          </div>
          <div>
            <h4 className="font-bold text-white mb-4">Services</h4>
            <ul className="space-y-2">
              <li><Link to="/services/wordpress" className="hover:text-blue-400 transition-colors">WordPress Development</Link></li>
              <li><Link to="/services/ui-design" className="hover:text-blue-400 transition-colors">UI Design</Link></li>
              <li><Link to="/services/kdp" className="hover:text-blue-400 transition-colors">Amazon KDP</Link></li>
              <li><Link to="/services/cover-design" className="hover:text-blue-400 transition-colors">Book Cover Design</Link></li>
            </ul>
          </div>
           <div>
            <h4 className="font-bold text-white mb-4">Legal</h4>
            <ul className="space-y-2">
              <li><a href="#" className="hover:text-blue-400 transition-colors">Privacy Policy</a></li>
              <li><a href="#" className="hover:text-blue-400 transition-colors">Terms of Service</a></li>
            </ul>
          </div>
        </div>
        <div className="border-t border-gray-700 mt-8 pt-6 text-center text-sm">
          <p>&copy; {new Date().getFullYear()} MiyaziVision. All Rights Reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;

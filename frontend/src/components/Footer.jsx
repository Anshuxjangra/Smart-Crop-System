import React from 'react';
import { Sprout } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="bg-white border-t border-green-100 mt-auto">
      <div className="container mx-auto px-4 py-8 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row justify-between items-center gap-4">
          <div className="flex items-center gap-2">
            <Sprout className="text-green-600" size={20} />
            <span className="font-semibold text-gray-800 tracking-tight">AgriSmart AI</span>
            <span className="text-gray-400 text-sm ml-2">© {new Date().getFullYear()} All rights reserved.</span>
          </div>
          
          <div className="flex items-center gap-4 text-gray-400 text-sm">
            <a href="#" className="hover:text-green-600 transition-colors">Twitter</a>
            <a href="#" className="hover:text-green-600 transition-colors">LinkedIn</a>
            <a href="#" className="hover:text-green-600 transition-colors">Contact</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;

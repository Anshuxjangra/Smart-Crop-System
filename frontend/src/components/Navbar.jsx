import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Sprout, Home, LayoutDashboard, Calculator } from 'lucide-react';
import { motion } from 'framer-motion';

const Navbar = () => {
  const location = useLocation();

  const navLinks = [
    { name: 'Home', path: '/', icon: <Home size={18} /> },
    { name: 'Predict Yield', path: '/predict', icon: <Calculator size={18} /> },
    { name: 'History Dashboard', path: '/dashboard', icon: <LayoutDashboard size={18} /> },
  ];

  return (
    <nav className="bg-white/80 backdrop-blur-md sticky top-0 z-50 border-b border-green-100 shadow-sm">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16 items-center">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-2 group">
            <div className="bg-green-600 text-white p-2 rounded-xl group-hover:bg-green-700 transition-colors">
              <Sprout size={24} />
            </div>
            <span className="font-bold text-xl tracking-tight text-gray-800 group-hover:text-green-700 transition-colors">
              AgriSmart AI
            </span>
          </Link>

          {/* Desktop Nav */}
          <div className="hidden md:flex space-x-8">
            {navLinks.map((link) => {
              const isActive = location.pathname === link.path;
              return (
                <Link
                  key={link.name}
                  to={link.path}
                  className={`relative flex items-center gap-2 text-sm font-medium transition-colors hover:text-green-600 ${
                    isActive ? 'text-green-600' : 'text-gray-600'
                  }`}
                >
                  {link.icon}
                  {link.name}
                  {isActive && (
                    <motion.div
                      layoutId="navbar-indicator"
                      className="absolute -bottom-[21px] left-0 right-0 h-[3px] bg-green-600 rounded-t-md"
                      initial={false}
                      transition={{ type: "spring", stiffness: 500, damping: 30 }}
                    />
                  )}
                </Link>
              );
            })}
          </div>

          {/* Mobile Nav Toggle placeholder (can be expanded if needed) */}
          <div className="md:hidden flex items-center">
             <div className="bg-green-100 text-green-700 px-3 py-1 text-xs rounded-full font-semibold">Beta</div>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;

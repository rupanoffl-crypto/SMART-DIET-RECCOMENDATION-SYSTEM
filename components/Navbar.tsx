
import React from 'react';
import { Section } from '../types';

interface NavbarProps {
  activeSection: Section;
}

const Navbar: React.FC<NavbarProps> = ({ activeSection }) => {
  const navItems = [
    { name: 'Home', id: Section.Home },
    { name: 'About', id: Section.About },
    { name: 'Features', id: Section.Features },
    { name: 'How It Works', id: Section.HowItWorks },
    { name: 'Analytics', id: Section.Analytics },
    { name: 'Validation', id: Section.Validation },
    { name: 'Diet Plan', id: Section.Recommendations },
    { name: 'Contact', id: Section.Contact },
  ];

  const scrollTo = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      window.scrollTo({
        top: element.offsetTop - 80,
        behavior: 'smooth',
      });
    }
  };

  return (
    <nav className="fixed top-0 left-0 right-0 bg-white/80 backdrop-blur-md shadow-sm z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <div className="flex items-center space-x-2">
            <div className="w-8 h-8 bg-emerald-600 rounded-lg flex items-center justify-center">
              <span className="text-white font-bold text-xl">+</span>
            </div>
            <span className="font-bold text-lg text-emerald-900 hidden md:block">SmartDiet AI</span>
          </div>
          
          <div className="hidden md:flex space-x-8">
            {navItems.map((item) => (
              <button
                key={item.id}
                onClick={() => scrollTo(item.id)}
                className={`text-sm font-medium transition-colors ${
                  activeSection === item.id ? 'text-emerald-600' : 'text-slate-600 hover:text-emerald-500'
                }`}
              >
                {item.name}
              </button>
            ))}
          </div>

          <button 
            onClick={() => scrollTo(Section.Recommendations)}
            className="bg-emerald-600 text-white px-4 py-2 rounded-full text-sm font-semibold hover:bg-emerald-700 transition-all shadow-md"
          >
            Get Your Plan
          </button>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;

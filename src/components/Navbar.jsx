import React, { useState } from 'react';
import { Menu, X } from 'lucide-react';
import { socialLinks } from '../data/portfolioData';

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const links = ['About', 'Skills', 'Projects', 'Experience', 'Education', 'Achievements', 'Contact'];

  const scrollToSection = (id) => {
    const element = document.getElementById(id.toLowerCase());
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
      setIsOpen(false);
    }
  };

  return (
    <nav className="sticky top-0 z-50 bg-background/80 backdrop-blur-md border-b border-border">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16 items-center">
          <div className="flex-shrink-0 cursor-pointer" onClick={() => window.scrollTo(0,0)}>
            <span className="font-bold text-xl tracking-tight">KIRITH MALINI</span>
          </div>
          
          <div className="hidden lg:flex items-center space-x-8">
            <div className="flex items-center space-x-8">
              {links.map((link) => (
                <button
                  key={link}
                  onClick={() => scrollToSection(link)}
                  className="text-secondary hover:text-primary transition-colors text-sm font-medium"
                >
                  {link}
                </button>
              ))}
            </div>
            
            <div className="h-5 w-px bg-border/80 mx-2"></div>
            
            <div className="flex items-center space-x-6">
              <a href={socialLinks.linkedin} target="_blank" rel="noopener noreferrer" className="text-primary hover:text-accent transition-colors text-sm font-bold">
                LinkedIn
              </a>
              <a href={socialLinks.github} target="_blank" rel="noopener noreferrer" className="text-primary hover:text-accent transition-colors text-sm font-bold">
                GitHub
              </a>
            </div>
          </div>

          <div className="md:hidden flex items-center">
            <button onClick={() => setIsOpen(!isOpen)} className="text-primary p-2">
              {isOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>
      </div>

      {isOpen && (
        <div className="md:hidden bg-background border-b border-border">
          <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3">
            {links.map((link) => (
              <button
                key={link}
                onClick={() => scrollToSection(link)}
                className="block w-full text-left px-3 py-2 text-base font-medium text-secondary hover:text-primary hover:bg-gray-50"
              >
                {link}
              </button>
            ))}
            <div className="px-3 py-4 flex space-x-6 mt-2 border-t-2 border-border/60 pt-4">
              <a href={socialLinks.linkedin} target="_blank" rel="noopener noreferrer" className="text-secondary hover:text-accent text-sm font-bold">
                LinkedIn
              </a>
              <a href={socialLinks.github} target="_blank" rel="noopener noreferrer" className="text-secondary hover:text-accent text-sm font-bold">
                GitHub
              </a>
            </div>
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;

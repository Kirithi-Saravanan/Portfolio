import React from 'react';
import { personalInfo, socialLinks } from '../data/portfolioData';
import { Mail } from 'lucide-react';

const Contact = () => {
  return (
    <section id="contact" className="py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto border-t border-border">
      <div className="flex items-center gap-4 mb-10 max-w-2xl mx-auto">
        <span className="text-sm font-bold text-accent">09</span>
        <h2 className="text-3xl font-bold text-primary">Let's connect.</h2>
        <div className="h-px bg-border flex-grow ml-4"></div>
      </div>

      <div className="max-w-2xl mx-auto text-center bg-gray-50/50 p-8 md:p-12 rounded-2xl border border-border">
        <p className="text-lg md:text-xl text-primary font-medium mb-10 leading-relaxed">
          I'm currently looking for software engineering and full-stack development opportunities.
        </p>
        
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <a 
            href={`mailto:${personalInfo.email}`}
            className="flex items-center gap-2.5 px-8 py-3.5 bg-accent text-white rounded-lg font-bold hover:bg-blue-700 transition-colors w-full sm:w-auto justify-center shadow-sm"
          >
            <Mail className="w-5 h-5" />
            Email Me
          </a>
          
          <div className="flex items-center gap-4 justify-center w-full sm:w-auto">
            <a 
              href={socialLinks.linkedin} 
              target="_blank" 
              rel="noopener noreferrer"
              className="flex-1 sm:flex-none px-6 py-3.5 border border-border rounded-lg font-bold text-secondary hover:text-accent hover:border-accent transition-colors text-center shadow-sm bg-white"
            >
              LinkedIn
            </a>
            
            <a 
              href={socialLinks.github} 
              target="_blank" 
              rel="noopener noreferrer"
              className="flex-1 sm:flex-none px-6 py-3.5 border border-border rounded-lg font-bold text-secondary hover:text-accent hover:border-accent transition-colors text-center shadow-sm bg-white"
            >
              GitHub
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;

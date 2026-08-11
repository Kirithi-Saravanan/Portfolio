import React from 'react';
import { education } from '../data/portfolioData';

const Education = () => {
  return (
    <section id="education" className="py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto border-t border-border">
      <div className="flex items-center gap-4 mb-10">
        <span className="text-sm font-bold text-accent">05</span>
        <h2 className="text-3xl font-bold text-primary">Education</h2>
        <div className="h-px bg-border flex-grow ml-4"></div>
      </div>
      
      <div className="max-w-2xl mx-auto relative border-l-2 border-border/50 space-y-8">
        {education.map((edu, index) => {
          const isCollege = index === 0;
          return (
            <div key={index} className="relative pl-8 md:pl-10">
              <span className={`absolute -left-[11px] top-2 w-5 h-5 rounded-full bg-white border-4 ${isCollege ? 'border-accent shadow-sm' : 'border-gray-300'}`}></span>
              
              <div className={`bg-white p-5 md:p-6 rounded-xl border border-border shadow-sm hover:border-accent/30 transition-colors ${isCollege ? '' : 'opacity-90'}`}>
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-2 mb-2 border-b border-border/50 pb-3">
                  <h3 className={`${isCollege ? 'text-2xl font-bold text-primary' : 'text-xl font-bold text-primary'}`}>
                    {edu.institution}
                  </h3>
                  <span className={`text-xs font-bold tracking-widest uppercase ${isCollege ? 'text-accent bg-accent/5 px-2 py-1 rounded border border-accent/10' : 'text-secondary'}`}>
                    {edu.duration}
                  </span>
                </div>
                
                <h4 className={`text-base md:text-lg font-medium text-secondary mb-4`}>
                  {edu.degree}
                </h4>
                
                <div className="inline-flex">
                  <p className={`text-sm font-bold px-3 py-1.5 rounded-md ${isCollege ? 'bg-accent/10 text-accent border border-accent/20' : 'bg-gray-100 text-primary'}`}>
                    Score: {edu.score}
                  </p>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
};

export default Education;

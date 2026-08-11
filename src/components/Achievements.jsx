import React from 'react';
import { achievements } from '../data/portfolioData';

const Achievements = () => {
  return (
    <section id="achievements" className="py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto border-t border-border bg-gray-50/30">
      <div className="flex items-center gap-4 mb-10">
        <span className="text-sm font-bold text-accent">06</span>
        <h2 className="text-3xl font-bold text-primary">Achievements</h2>
        <div className="h-px bg-border flex-grow ml-4"></div>
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
        {achievements.map((ach, index) => (
          <div 
            key={index} 
            className="bg-white p-6 rounded-xl border border-border shadow-sm hover:border-accent/30 hover:shadow-md flex flex-col h-full transition-all group"
          >
            <h3 className="text-lg font-bold text-primary mb-3 flex-grow leading-snug group-hover:text-accent transition-colors">
              {ach.title}
            </h3>
            {ach.details && <p className="text-sm font-medium text-secondary mb-6">{ach.details}</p>}
            
            <div className="mt-auto">
              <span className="text-[11px] font-bold text-primary uppercase tracking-widest bg-gray-50 px-3 py-1 rounded-md border border-border/60">
                {ach.year}
              </span>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Achievements;

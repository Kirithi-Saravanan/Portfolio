import React from 'react';
import { certifications } from '../data/portfolioData';

const Certifications = () => {
  return (
    <section id="certifications" className="py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto border-t border-border bg-gray-50/30">
      <div className="flex items-center gap-4 mb-10">
        <span className="text-sm font-bold text-accent">08</span>
        <h2 className="text-3xl font-bold text-primary">Certifications</h2>
        <div className="h-px bg-border flex-grow ml-4"></div>
      </div>
      
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
        {certifications.map((cert, index) => (
          <div key={index} className="bg-white p-5 rounded-xl border border-border shadow-sm flex flex-col hover:border-accent/30 transition-colors">
            <h3 className="text-base font-bold text-primary leading-snug mb-4">{cert.name}</h3>
            <div className="flex items-center justify-between mt-auto pt-3 border-t border-border/50">
              <p className="text-xs font-bold text-secondary uppercase tracking-wider">{cert.issuer}</p>
              <p className="text-[11px] font-bold text-accent bg-accent/10 px-2.5 py-1 rounded-md">{cert.year}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Certifications;

import React from 'react';
import { codingProfiles } from '../data/portfolioData';
import { ArrowRight } from 'lucide-react';

const CodingProfiles = () => {
  return (
    <section id="coding-profiles" className="py-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto border-t border-border">
      <div className="flex items-center gap-4 mb-16">
        <span className="text-sm font-bold text-accent">07</span>
        <h2 className="text-3xl md:text-4xl font-bold text-primary">Coding Profiles</h2>
        <div className="h-px bg-border flex-grow ml-4"></div>
      </div>
      
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {codingProfiles.map((profile) => {
          // Extract just the number for massive display
          const statsMatch = profile.stats.match(/^(\d+\+)/);
          const bigNumber = statsMatch ? statsMatch[1] : profile.stats;
          const remainingText = statsMatch ? profile.stats.replace(statsMatch[1], '').trim() : '';

          return (
            <a 
              key={profile.name}
              href={profile.url} 
              target="_blank" 
              rel="noopener noreferrer" 
              className="bg-white p-10 rounded-3xl border border-border shadow-sm flex flex-col hover:border-accent hover:shadow-md transition-all group cursor-pointer block relative overflow-hidden"
            >
              <div className="absolute -right-6 -top-6 w-32 h-32 bg-gray-50 rounded-full blur-2xl group-hover:bg-accent/10 transition-colors -z-10"></div>
              
              <div className="flex items-center justify-between mb-10">
                <h3 className="text-xl font-bold text-secondary uppercase tracking-widest">{profile.name}</h3>
                <ArrowRight className="w-6 h-6 text-gray-300 group-hover:text-accent group-hover:translate-x-1 transition-all" />
              </div>
              
              <div className="mb-3">
                <span className="text-6xl md:text-7xl font-bold text-primary tracking-tighter">{bigNumber}</span>
              </div>
              
              <p className="text-xl font-medium text-secondary mb-8">{remainingText || 'Problems Solved'}</p>
              
              {profile.extra && (
                <div className="mt-auto pt-8 border-t border-border/60">
                  <p className="text-sm font-bold text-primary">{profile.extra}</p>
                </div>
              )}
              {!profile.extra && <div className="mt-auto pt-8 border-t border-border/60 opacity-0"><p className="text-sm">&nbsp;</p></div>}
              
              <div className="mt-8 flex items-center text-sm font-bold text-accent uppercase tracking-widest">
                View Profile
              </div>
            </a>
          );
        })}
      </div>
    </section>
  );
};

export default CodingProfiles;

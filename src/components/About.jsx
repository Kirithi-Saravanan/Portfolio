import React from 'react';
import { personalInfo } from '../data/portfolioData';

const About = () => {
  return (
    <section id="about" className="py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto border-t border-border">
      <div className="flex items-center gap-4 mb-10">
        <span className="text-sm font-bold text-accent">01</span>
        <h2 className="text-3xl font-bold text-primary">About Me</h2>
        <div className="h-px bg-border flex-grow ml-4"></div>
      </div>
      
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-12 items-start">
        <div className="text-lg text-secondary leading-relaxed whitespace-pre-wrap">
          {personalInfo.about}
        </div>
        
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-4">
          <div className="bg-white p-5 rounded-xl border border-border flex flex-col sm:flex-row lg:flex-col xl:flex-row items-start gap-4 hover:border-accent/30 transition-colors shadow-sm">
            <span className="text-accent font-mono font-bold text-lg opacity-50 pt-0.5">01</span>
            <div>
              <h3 className="text-base font-bold text-primary mb-1 uppercase tracking-wider">Build</h3>
              <p className="text-sm text-secondary font-medium">Full-stack applications</p>
            </div>
          </div>
          
          <div className="bg-white p-5 rounded-xl border border-border flex flex-col sm:flex-row lg:flex-col xl:flex-row items-start gap-4 hover:border-accent/30 transition-colors shadow-sm">
            <span className="text-accent font-mono font-bold text-lg opacity-50 pt-0.5">02</span>
            <div>
              <h3 className="text-base font-bold text-primary mb-1 uppercase tracking-wider">Solve</h3>
              <p className="text-sm text-secondary font-medium">130+ LeetCode<br/>1100+ SkillRack</p>
            </div>
          </div>
          
          <div className="bg-white p-5 rounded-xl border border-border flex flex-col sm:flex-row lg:flex-col xl:flex-row items-start gap-4 hover:border-accent/30 transition-colors shadow-sm sm:col-span-2 lg:col-span-1">
            <span className="text-accent font-mono font-bold text-lg opacity-50 pt-0.5">03</span>
            <div>
              <h3 className="text-base font-bold text-primary mb-1 uppercase tracking-wider">Grow</h3>
              <p className="text-sm text-secondary font-medium">Projects • Internship • Hackathons</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;

import React from 'react';
import { experience } from '../data/portfolioData';

const Experience = () => {
  return (
    <section id="experience" className="py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto border-t border-border bg-gray-50/30">
      <div className="flex items-center gap-4 mb-10">
        <span className="text-sm font-bold text-accent">04</span>
        <h2 className="text-3xl font-bold text-primary">Experience</h2>
        <div className="h-px bg-border flex-grow ml-4"></div>
      </div>
      
      <div className="max-w-5xl mx-auto relative space-y-8">
        {experience.map((exp, index) => (
          <div key={index} className="bg-white p-8 md:p-10 rounded-2xl border border-border shadow-sm hover:border-accent/30 transition-colors">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6 border-b border-border/50 pb-6">
              <div>
                <h3 className="text-2xl font-bold text-primary mb-1">{exp.position}</h3>
                <h4 className="text-lg font-medium text-secondary">{exp.company}</h4>
              </div>
              <span className="text-xs font-bold tracking-widest text-accent uppercase bg-accent/5 px-3 py-1.5 rounded-full border border-accent/10 whitespace-nowrap">
                {exp.date}
              </span>
            </div>
            
            <p 
              className="text-secondary text-base md:text-lg leading-relaxed mb-8 font-medium"
              dangerouslySetInnerHTML={{ __html: exp.description }}
            ></p>
            
            <div>
              <h5 className="text-xs font-bold text-primary mb-4 uppercase tracking-widest">Skills Acquired</h5>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
                {Object.entries(exp.skillsAcquired).map(([category, skills]) => (
                  <div key={category}>
                    <span className="text-xs font-bold text-secondary uppercase tracking-widest border-b border-border/60 pb-1.5 block mb-3">{category}</span>
                    <ul className="space-y-2">
                      {skills.map(skill => (
                        <li key={skill} className="text-base font-bold text-primary flex items-start">
                          <span className="w-1.5 h-1.5 bg-accent rounded-full mr-2.5 mt-2 shrink-0"></span>
                          {skill}
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Experience;

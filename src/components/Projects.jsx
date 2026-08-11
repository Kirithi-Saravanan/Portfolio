import React from 'react';
import { projects } from '../data/portfolioData';

const Projects = () => {
  return (
    <section id="projects" className="py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto border-t border-border">
      <div className="flex items-center gap-4 mb-10">
        <span className="text-sm font-bold text-accent">03</span>
        <h2 className="text-3xl font-bold text-primary">Featured Projects</h2>
        <div className="h-px bg-border flex-grow ml-4"></div>
      </div>
      
      <div className="space-y-8">
        {projects.map((project) => {
          const isFeatured = project.name === "MediGuard AI";
          
          return (
            <div 
              key={project.name} 
              className={`relative p-5 md:p-6 rounded-2xl bg-white border border-border shadow-sm overflow-hidden transition-colors ${isFeatured ? 'hover:border-accent/50' : 'hover:border-accent/30'}`}
            >
              {isFeatured && <div className="absolute top-0 left-0 w-full h-1 bg-accent"></div>}
              
              <div className="flex flex-col">
                <div className="flex flex-wrap items-center justify-between gap-4 border-b border-border/60 pb-5 mb-6">
                  <div>
                    {isFeatured && <span className="text-xs font-bold tracking-widest text-accent uppercase mb-1.5 block">Featured Project</span>}
                    <h3 className={`font-bold text-primary ${isFeatured ? 'text-2xl md:text-3xl' : 'text-xl md:text-2xl'}`}>
                      {project.name}
                    </h3>
                  </div>
                  <div className="flex items-center gap-3">
                    {project.type && (
                      <span className="px-3 py-1 bg-blue-50 text-accent rounded-full text-xs font-bold hidden sm:inline-block">
                        {project.type}
                      </span>
                    )}
                    <span className="px-3 py-1 bg-gray-50 border border-border rounded-full text-xs font-bold text-secondary">
                      {project.year}
                    </span>
                  </div>
                </div>
                
                <p className={`text-secondary leading-relaxed font-medium mb-8 text-base md:text-lg`}>
                  {project.description}
                </p>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-10">
                  <div>
                    <h4 className="text-xs font-bold text-secondary uppercase tracking-widest mb-4">Key Features</h4>
                    <ul className="flex flex-col gap-2.5">
                      {project.features.map((feature, i) => (
                        <li key={i} className="flex items-start text-secondary">
                          <span className="text-accent mr-3 mt-0.5 leading-none font-bold text-lg">•</span>
                          <span className="font-medium text-base">{feature}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                  
                  {project.technologies.length > 0 && (
                    <div>
                      <h4 className="text-xs font-bold text-secondary uppercase tracking-widest mb-4">Technologies</h4>
                      <div className="flex flex-wrap gap-2">
                        {project.technologies.map(tech => (
                          <span 
                            key={tech} 
                            className="text-sm font-bold text-accent bg-accent/5 px-3 py-1.5 rounded border border-accent/10"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
};

export default Projects;

import React from 'react';
import { skills } from '../data/portfolioData';

const SkillCategory = ({ title, items }) => (
  <div className="bg-white p-4 md:p-5 rounded-xl border border-border shadow-sm flex flex-col hover:border-accent/30 transition-colors">
    <h3 className="text-sm font-bold text-primary uppercase tracking-widest mb-3.5 border-l-2 border-accent pl-2.5">{title}</h3>
    <div className="flex flex-wrap gap-2.5">
      {items.map((skill) => (
        <span key={skill} className="px-3 py-1.5 bg-white border border-gray-200 rounded text-sm font-bold text-secondary hover:text-primary hover:border-gray-300 transition-colors shadow-sm">
          {skill}
        </span>
      ))}
    </div>
  </div>
);

const Skills = () => {
  const reorganizedSkills = {
    languages: ["Java", "JavaScript", "HTML", "CSS"],
    frontend: ["ReactJS", "Tailwind CSS"],
    backend: ["Node.js", "ExpressJS"],
    database: ["SQL", "MongoDB"],
    tools: ["GitHub", "VS Code", "Figma", "Canva"],
    coreConcepts: ["DSA", "OOPS", "DBMS"]
  };

  return (
    <section id="skills" className="py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto border-t border-border bg-gray-50/30">
      <div className="flex items-center gap-4 mb-10">
        <span className="text-sm font-bold text-accent">02</span>
        <h2 className="text-3xl font-bold text-primary">Technical Skills</h2>
        <div className="h-px bg-border flex-grow ml-4"></div>
      </div>
      
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
        <SkillCategory title="Languages" items={reorganizedSkills.languages} />
        <SkillCategory title="Frontend" items={reorganizedSkills.frontend} />
        <SkillCategory title="Backend" items={reorganizedSkills.backend} />
        <SkillCategory title="Database" items={reorganizedSkills.database} />
        <SkillCategory title="Tools" items={reorganizedSkills.tools} />
        <SkillCategory title="Core Concepts" items={reorganizedSkills.coreConcepts} />
      </div>
    </section>
  );
};

export default Skills;

import React from 'react';
import { personalInfo, socialLinks } from '../data/portfolioData';

const Footer = () => {
  return (
    <footer className="bg-white border-t border-border py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row items-center justify-between gap-6">
        <div className="text-center md:text-left">
          <p className="text-primary font-medium">© 2026 {personalInfo.name}</p>
          <p className="text-sm text-secondary mt-1">{personalInfo.title}</p>
        </div>
        
        <div className="flex flex-wrap justify-center gap-6">
          <a href={socialLinks.linkedin} target="_blank" rel="noopener noreferrer" className="text-sm text-secondary hover:text-accent transition-colors">LinkedIn</a>
          <a href={socialLinks.github} target="_blank" rel="noopener noreferrer" className="text-sm text-secondary hover:text-accent transition-colors">GitHub</a>
          <a href={socialLinks.leetcode} target="_blank" rel="noopener noreferrer" className="text-sm text-secondary hover:text-accent transition-colors">LeetCode</a>
          <a href={socialLinks.skillrack} target="_blank" rel="noopener noreferrer" className="text-sm text-secondary hover:text-accent transition-colors">SkillRack</a>
          <a href={socialLinks.codechef} target="_blank" rel="noopener noreferrer" className="text-sm text-secondary hover:text-accent transition-colors">CodeChef</a>
        </div>
      </div>
    </footer>
  );
};

export default Footer;

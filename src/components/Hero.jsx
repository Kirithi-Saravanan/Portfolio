import React from 'react';
import { personalInfo, codingProfiles, education } from '../data/portfolioData';

const Hero = () => {
  // Extracting stats for the metrics strip
  const leetcodeStat = codingProfiles.find(p => p.name === "LeetCode")?.stats.match(/^(\d+\+)/)?.[1] || "130+";
  const skillrackStat = codingProfiles.find(p => p.name === "SkillRack")?.stats.match(/^(\d+\+)/)?.[1] || "1100+";
  const cgpaStat = education[0]?.score.match(/([\d.]+\sCGPA)/)?.[1] || "8.45 CGPA";

  return (
    <section id="hero" className="flex items-center pt-20 pb-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center w-full">
        {/* Left Side: Text content */}
        <div className="lg:col-span-7 relative z-10">
          <div className="hidden md:flex items-center gap-4 mb-6">
            <span className="w-12 h-px bg-accent"></span>
            <span className="text-sm font-semibold tracking-widest text-accent uppercase">Portfolio</span>
          </div>
          
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight text-primary mb-6 leading-[1.1]">
            <span className="text-2xl md:text-3xl block text-secondary mb-3 font-medium">Hi, I'm</span>
            <span className="inline-block">KIRITH MALINI D S.</span>
          </h1>
          <h2 className="text-xl md:text-2xl text-secondary font-medium mb-6 leading-relaxed">
            {personalInfo.title}
          </h2>
          <p className="text-base md:text-lg text-secondary mb-10 leading-relaxed max-w-xl">
            {personalInfo.description}
          </p>
          
          <div className="flex flex-wrap gap-4 items-center mb-10">
            <button 
              onClick={() => {
                document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' });
              }}
              className="bg-accent text-white px-8 py-4 rounded-md font-semibold hover:bg-blue-700 shadow-sm transition-all hover:-translate-y-0.5"
            >
              View My Work
            </button>
            <a 
              href="/resume.pdf"
              download
              className="border border-border text-primary px-8 py-4 rounded-md font-medium hover:bg-gray-50 transition-colors bg-white shadow-sm"
            >
              Download Resume
            </a>
          </div>
          
          {/* Subtle metrics strip */}
          <div className="flex flex-wrap items-center gap-4 md:gap-6 text-sm font-bold text-secondary bg-gray-50/50 py-3 px-5 rounded-lg border border-border/60 w-fit">
            <div className="flex items-center gap-2">
              <span className="text-primary">{leetcodeStat}</span>
              <span>LeetCode</span>
            </div>
            <span className="text-border hidden sm:block">•</span>
            <div className="flex items-center gap-2">
              <span className="text-primary">{skillrackStat}</span>
              <span>SkillRack</span>
            </div>
            <span className="text-border hidden sm:block">•</span>
            <div className="flex items-center gap-2">
              <span className="text-primary">{cgpaStat}</span>
            </div>
          </div>
        </div>

        {/* Right Side: Portrait Photo */}
        <div className="lg:col-span-5 flex justify-center lg:justify-end mt-12 lg:mt-0 lg:-translate-y-2">
          <div className="flex flex-col w-full max-w-[300px] sm:max-w-[320px] lg:max-w-[340px]">
            {/* Photo Container */}
            <div className="relative w-full aspect-[4/5] rounded-2xl overflow-hidden bg-gray-50 border border-border/80 shadow-sm mb-4">
              <img 
                src="/profile.jpeg" 
                alt="Kirith Malini D S" 
                className="w-full h-full object-cover object-[center_15%] scale-[1.5] origin-[center_15%]"
              />
            </div>
            
            {/* Identity Label */}
            <div className="flex flex-col items-center text-center">
              <div className="w-8 h-0.5 bg-accent mb-3 rounded-full"></div>
              <h3 className="text-sm font-bold text-primary tracking-widest uppercase mb-1">
                Kirith Malini D S.
              </h3>
              <p className="text-xs font-semibold text-secondary tracking-widest uppercase">
                CSE • FULL-STACK
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;


import React from 'react';
import { Section } from '../types';

const Hero: React.FC = () => {
  return (
    <section id={Section.Home} className="relative pt-32 pb-20 overflow-hidden bg-gradient-to-br from-white via-emerald-50 to-sky-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col lg:flex-row items-center">
        <div className="flex-1 text-center lg:text-left z-10">
          <h1 className="text-4xl md:text-6xl font-extrabold text-slate-900 leading-tight mb-6">
            Smart Diet Recommendation <br />
            <span className="text-emerald-600">Using Data Analytics</span>
          </h1>
          <p className="text-lg text-slate-600 mb-8 max-w-2xl mx-auto lg:mx-0">
            A final-year engineering project focused on integrating clinical nutrition models with advanced data analytics to generate personalized, AI-driven diet plans for better health outcomes.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
            <button 
              onClick={() => document.getElementById(Section.Recommendations)?.scrollIntoView({ behavior: 'smooth' })}
              className="px-8 py-3 bg-emerald-600 text-white font-bold rounded-xl shadow-lg hover:bg-emerald-700 transform transition-all hover:scale-105"
            >
              Analyze My Health
            </button>
            <button 
              onClick={() => document.getElementById(Section.Analytics)?.scrollIntoView({ behavior: 'smooth' })}
              className="px-8 py-3 bg-white text-emerald-600 border border-emerald-100 font-bold rounded-xl shadow-md hover:bg-emerald-50 transition-all"
            >
              View Research Data
            </button>
          </div>
        </div>
        <div className="flex-1 mt-12 lg:mt-0 relative">
          <img 
            src="https://picsum.photos/seed/health-tech/800/600" 
            alt="Data Analytics Visualization" 
            className="rounded-3xl shadow-2xl border-8 border-white object-cover"
          />
          <div className="absolute -bottom-6 -left-6 bg-white p-4 rounded-2xl shadow-xl flex items-center space-x-3">
            <div className="bg-emerald-100 p-2 rounded-lg">
              <div className="w-8 h-8 text-emerald-600">📊</div>
            </div>
            <div>
              <p className="text-xs text-slate-400 font-semibold uppercase">Accuracy Rate</p>
              <p className="text-xl font-bold text-slate-800">94.8%</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;


import React from 'react';
import { Section } from '../types';

const HowItWorks: React.FC = () => {
  const steps = [
    { title: 'Input Data', desc: 'User submits metrics like age, weight, and health conditions via interactive forms.' },
    { title: 'Data Processing', desc: 'Our engine applies Mifflin-St Jeor formula to calculate basal metabolic rate (BMR).' },
    { title: 'AI Recommendation', desc: 'Gemini AI analyzes constraints and creates a scientifically valid diet plan.' },
    { title: 'Visual Analysis', desc: 'Results are rendered through charts for easy understanding of nutrient distribution.' }
  ];

  return (
    <section id={Section.HowItWorks} className="py-24 bg-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl font-bold text-slate-900 uppercase tracking-wide">System Workflow</h2>
          <div className="w-20 h-1 bg-emerald-500 mx-auto mt-4 rounded-full"></div>
        </div>
        <div className="relative">
          <div className="hidden lg:block absolute top-1/2 left-0 right-0 h-0.5 bg-emerald-100 -translate-y-1/2 z-0"></div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 relative z-10">
            {steps.map((step, i) => (
              <div key={i} className="bg-white flex flex-col items-center text-center">
                <div className="w-16 h-16 bg-emerald-600 text-white rounded-full flex items-center justify-center font-bold text-xl mb-6 border-4 border-white shadow-lg">
                  {i + 1}
                </div>
                <h3 className="font-bold text-xl text-slate-800 mb-2">{step.title}</h3>
                <p className="text-slate-500 text-sm max-w-[200px]">{step.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default HowItWorks;

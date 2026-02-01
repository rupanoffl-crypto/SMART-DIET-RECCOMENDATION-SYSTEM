
import React from 'react';
import { Section } from '../types';

const About: React.FC = () => {
  return (
    <section id={Section.About} className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <div>
            <span className="text-emerald-600 font-bold tracking-widest uppercase text-sm">Our Mission</span>
            <h2 className="text-3xl font-bold text-slate-900 mt-2 mb-6">Bridging Nutrition & Technology</h2>
            <p className="text-slate-600 mb-6 leading-relaxed text-lg">
              This system is designed as a part of an academic initiative to explore the potential of Data Analytics in the healthcare sector. By analyzing thousands of data points including BMR, TDEE, and specific nutrient requirements, our algorithm delivers precision-based meal planning.
            </p>
            <div className="space-y-4">
              <div className="flex items-start space-x-4">
                <div className="w-10 h-10 bg-emerald-50 rounded-full flex-shrink-0 flex items-center justify-center text-emerald-600">✓</div>
                <div>
                  <h4 className="font-bold text-slate-800">Personalized Analytics</h4>
                  <p className="text-slate-500 text-sm">Every plan is tailored to individual metabolic rates and lifestyle patterns.</p>
                </div>
              </div>
              <div className="flex items-start space-x-4">
                <div className="w-10 h-10 bg-emerald-50 rounded-full flex-shrink-0 flex items-center justify-center text-emerald-600">✓</div>
                <div>
                  <h4 className="font-bold text-slate-800">Scientific Foundation</h4>
                  <p className="text-slate-500 text-sm">Based on standardized formulas like Mifflin-St Jeor and WHO nutritional guidelines.</p>
                </div>
              </div>
            </div>
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-4 pt-8">
              <img src="https://picsum.photos/seed/food1/400/500" className="rounded-2xl shadow-lg h-64 w-full object-cover" alt="Health 1" />
              <img src="https://picsum.photos/seed/food2/400/400" className="rounded-2xl shadow-lg h-48 w-full object-cover" alt="Health 2" />
            </div>
            <div className="space-y-4">
              <img src="https://picsum.photos/seed/food3/400/400" className="rounded-2xl shadow-lg h-48 w-full object-cover" alt="Health 3" />
              <img src="https://picsum.photos/seed/food4/400/500" className="rounded-2xl shadow-lg h-64 w-full object-cover" alt="Health 4" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;


import React from 'react';
import { Section } from '../types';

const Features: React.FC = () => {
  const features = [
    {
      title: 'Nutrient Analytics',
      desc: 'Real-time breakdown of proteins, carbs, and fats tailored to your physiological needs.',
      icon: '🥗',
      color: 'bg-green-100 text-green-600'
    },
    {
      title: 'Goal Mapping',
      desc: 'Smart algorithms that adjust calorie intake for weight loss, maintenance, or muscle gain.',
      icon: '🎯',
      color: 'bg-blue-100 text-blue-600'
    },
    {
      title: 'Condition Aware',
      desc: 'Filters ingredients based on health conditions like diabetes, hypertension, or allergies.',
      icon: '🩺',
      color: 'bg-red-100 text-red-600'
    },
    {
      title: 'Visual Progress',
      desc: 'Insightful charts and graphs to visualize your nutritional journey and balance.',
      icon: '📈',
      color: 'bg-purple-100 text-purple-600'
    }
  ];

  return (
    <section id={Section.Features} className="py-24 bg-slate-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl font-bold text-slate-900">Project Key Features</h2>
          <p className="text-slate-500 mt-4 max-w-2xl mx-auto">
            Our system leverages the latest in AI and data science to provide a comprehensive nutritional framework.
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {features.map((f, i) => (
            <div key={i} className="bg-white p-8 rounded-3xl shadow-sm hover:shadow-xl transition-all hover:-translate-y-2 border border-slate-100">
              <div className={`w-14 h-14 ${f.color} rounded-2xl flex items-center justify-center text-2xl mb-6 shadow-inner`}>
                {f.icon}
              </div>
              <h3 className="text-xl font-bold text-slate-800 mb-4">{f.title}</h3>
              <p className="text-slate-500 leading-relaxed text-sm">
                {f.desc}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Features;

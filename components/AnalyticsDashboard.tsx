
import React from 'react';
import { PieChart, Pie, Cell, ResponsiveContainer, BarChart, Bar, XAxis, YAxis, Tooltip, Legend } from 'recharts';
import { Section } from '../types';

const AnalyticsDashboard: React.FC = () => {
  const populationData = [
    { name: 'Underweight', value: 12, color: '#94a3b8' },
    { name: 'Normal', value: 45, color: '#10b981' },
    { name: 'Overweight', value: 30, color: '#f59e0b' },
    { name: 'Obese', value: 13, color: '#ef4444' },
  ];

  const nutrientTrends = [
    { month: 'Jan', protein: 20, carbs: 50, fats: 30 },
    { month: 'Feb', protein: 25, carbs: 45, fats: 30 },
    { month: 'Mar', protein: 30, carbs: 40, fats: 30 },
    { month: 'Apr', protein: 28, carbs: 42, fats: 30 },
  ];

  return (
    <section id={Section.Analytics} className="py-24 bg-slate-900 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row justify-between items-end mb-16 gap-8">
          <div>
            <span className="text-emerald-400 font-bold text-sm uppercase">Research Insights</span>
            <h2 className="text-3xl md:text-4xl font-bold mt-2">Data Analytics & Metrics</h2>
            <p className="text-slate-400 mt-4 max-w-xl">
              An analysis of our project's reference dataset of 5,000+ anonymous profiles used to train the recommendation accuracy.
            </p>
          </div>
          <div className="bg-slate-800 p-6 rounded-2xl border border-slate-700 flex items-center space-x-6">
            <div className="text-center">
              <p className="text-2xl font-bold text-emerald-400">5k+</p>
              <p className="text-xs text-slate-500">Profiles Analyzed</p>
            </div>
            <div className="w-px h-10 bg-slate-700"></div>
            <div className="text-center">
              <p className="text-2xl font-bold text-emerald-400">98%</p>
              <p className="text-xs text-slate-500">User Satisfaction</p>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <div className="bg-slate-800/50 p-8 rounded-3xl border border-slate-700">
            <h3 className="text-xl font-bold mb-6">BMI Population Distribution</h3>
            <div className="h-[300px]">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={populationData}
                    cx="50%"
                    cy="50%"
                    innerRadius={60}
                    outerRadius={80}
                    paddingAngle={5}
                    dataKey="value"
                  >
                    {populationData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} />
                    ))}
                  </Pie>
                  <Tooltip 
                    contentStyle={{ backgroundColor: '#1e293b', border: 'none', borderRadius: '8px', color: '#fff' }}
                    itemStyle={{ color: '#fff' }}
                  />
                  <Legend />
                </PieChart>
              </ResponsiveContainer>
            </div>
          </div>

          <div className="bg-slate-800/50 p-8 rounded-3xl border border-slate-700">
            <h3 className="text-xl font-bold mb-6">Macro Balance Trends (Trained Dataset)</h3>
            <div className="h-[300px]">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={nutrientTrends}>
                  <XAxis dataKey="month" stroke="#64748b" />
                  <YAxis stroke="#64748b" />
                  <Tooltip 
                    contentStyle={{ backgroundColor: '#1e293b', border: 'none', borderRadius: '8px' }}
                  />
                  <Legend />
                  <Bar dataKey="protein" stackId="a" fill="#10b981" radius={[0, 0, 0, 0]} />
                  <Bar dataKey="carbs" stackId="a" fill="#3b82f6" />
                  <Bar dataKey="fats" stackId="a" fill="#f59e0b" radius={[4, 4, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AnalyticsDashboard;

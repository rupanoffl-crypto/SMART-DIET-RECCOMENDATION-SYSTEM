
import React from 'react';
import { DietPlan, Meal } from '../types';
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip } from 'recharts';

interface Props {
  plan: DietPlan;
}

const RecommendationResult: React.FC<Props> = ({ plan }) => {
  const macroData = [
    { name: 'Protein', value: plan.macros.protein, color: '#10b981' },
    { name: 'Carbs', value: plan.macros.carbs, color: '#3b82f6' },
    { name: 'Fats', value: plan.macros.fats, color: '#f59e0b' },
  ];

  return (
    <div className="mt-16 space-y-12 animate-in fade-in duration-1000">
      <div className="bg-emerald-600 p-8 rounded-3xl text-white shadow-xl relative overflow-hidden">
        <div className="absolute top-0 right-0 p-8 opacity-10">
          <div className="text-8xl font-bold">CAL</div>
        </div>
        <div className="relative z-10">
          <h3 className="text-xl font-medium opacity-80 mb-2">Total Daily Target</h3>
          <p className="text-5xl font-black">{plan.dailyCalories} <span className="text-2xl font-normal opacity-70">kcal/day</span></p>
          <div className="mt-6 flex flex-wrap gap-4">
            <div className="bg-white/20 px-4 py-2 rounded-full text-sm font-semibold">Protein: {plan.macros.protein}g</div>
            <div className="bg-white/20 px-4 py-2 rounded-full text-sm font-semibold">Carbs: {plan.macros.carbs}g</div>
            <div className="bg-white/20 px-4 py-2 rounded-full text-sm font-semibold">Fats: {plan.macros.fats}g</div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <div className="bg-white p-8 rounded-3xl border border-slate-100 shadow-lg">
          <h4 className="text-xl font-bold mb-6 text-slate-800">Nutrient Distribution</h4>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={macroData}
                  cx="50%"
                  cy="50%"
                  innerRadius={60}
                  outerRadius={80}
                  paddingAngle={5}
                  dataKey="value"
                >
                  {macroData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
          </div>
          <div className="mt-4 flex justify-center space-x-6">
            {macroData.map(m => (
              <div key={m.name} className="flex items-center space-x-2">
                <div className="w-3 h-3 rounded-full" style={{ backgroundColor: m.color }}></div>
                <span className="text-sm font-medium text-slate-600">{m.name}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-slate-50 p-8 rounded-3xl border border-slate-200">
          <h4 className="text-xl font-bold mb-4 text-slate-800">Analytical Summary</h4>
          <p className="text-slate-600 italic leading-relaxed">
            "{plan.analyticalSummary}"
          </p>
          <div className="mt-6 p-4 bg-emerald-50 rounded-2xl border border-emerald-100">
            <p className="text-sm text-emerald-800 font-semibold">Data Science Note:</p>
            <p className="text-xs text-emerald-600 mt-1">This recommendation utilizes a neural heuristic model to balance macro targets based on the user's specific BMR/TDEE calculations.</p>
          </div>
        </div>
      </div>

      <div>
        <h4 className="text-2xl font-bold mb-8 text-slate-900">Meal Timeline</h4>
        <div className="space-y-6">
          {/* Fix: Cast Object.entries to ensure 'meal' is typed as Meal to resolve property access errors */}
          {(Object.entries(plan.meals) as [string, Meal][]).map(([type, meal]) => (
            <div key={type} className="flex flex-col md:flex-row gap-6 bg-white p-6 rounded-3xl border border-slate-100 shadow-md hover:shadow-lg transition-shadow">
              <div className="w-full md:w-32 flex-shrink-0 flex items-center justify-center bg-slate-50 rounded-2xl p-4">
                <span className="capitalize font-bold text-slate-400 text-sm tracking-widest">{type}</span>
              </div>
              <div className="flex-1">
                <div className="flex justify-between items-start mb-4">
                  <h5 className="text-xl font-bold text-slate-800">{meal.name}</h5>
                  <span className="bg-slate-100 px-3 py-1 rounded-full text-xs font-bold text-slate-500">{meal.calories} kcal</span>
                </div>
                <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  {meal.items.map((item, idx) => (
                    <li key={idx} className="flex items-center space-x-2 text-slate-600 text-sm">
                      <span className="w-1.5 h-1.5 bg-emerald-400 rounded-full"></span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="bg-sky-50 p-8 rounded-3xl border border-sky-100">
        <h4 className="text-xl font-bold mb-6 text-sky-900">Health Professional Recommendations</h4>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {plan.recommendations.map((rec, i) => (
            <div key={i} className="flex items-start space-x-3 bg-white p-4 rounded-2xl border border-sky-100">
              <span className="text-sky-500">🛡️</span>
              <p className="text-sm text-slate-600 leading-snug">{rec}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default RecommendationResult;

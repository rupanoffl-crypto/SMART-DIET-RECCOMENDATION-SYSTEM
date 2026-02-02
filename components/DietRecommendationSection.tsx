
import React, { useState, useEffect } from 'react';
import { UserStats, DietPlan, Section } from '../types';
import { generateDietPlan } from '../services/geminiService';
import RecommendationResult from './RecommendationResult';

const DietRecommendationSection: React.FC = () => {
  const [loading, setLoading] = useState(false);
  const [loadingMessageIndex, setLoadingMessageIndex] = useState(0);
  const [result, setResult] = useState<DietPlan | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [isEditing, setIsEditing] = useState(true);

  const [form, setForm] = useState<UserStats>({
    age: 25,
    gender: 'male',
    weight: 70,
    height: 175,
    activityLevel: 'moderate',
    healthConditions: [],
    goal: 'maintenance'
  });

  const loadingMessages = [
    "Initializing metabolic analysis engine...",
    "Applying Mifflin-St Jeor formulas for BMR...",
    "Scanning clinical constraints and health conditions...",
    "Optimizing macronutrient distribution via data analytics...",
    "Finalizing personalized meal schedule...",
    "Validating nutritional density scores..."
  ];

  useEffect(() => {
    let interval: any;
    if (loading) {
      interval = setInterval(() => {
        setLoadingMessageIndex((prev) => (prev + 1) % loadingMessages.length);
      }, 2500);
    } else {
      setLoadingMessageIndex(0);
    }
    return () => clearInterval(interval);
  }, [loading]);

  const conditionsList = [
    "Diabetes", 
    "Hypertension", 
    "Lactose Intolerance", 
    "PCOS", 
    "Gluten Allergy", 
    "Asthma", 
    "Kidney Disease", 
    "Peanut Allergy", 
    "Thyroid Issues"
  ];

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError(null);
    setResult(null); // Clear previous result to show loading clearly
    try {
      const plan = await generateDietPlan(form);
      setResult(plan);
      setIsEditing(false);
      // Auto scroll to results
      setTimeout(() => {
        document.getElementById('plan-results')?.scrollIntoView({ behavior: 'smooth' });
      }, 300);
    } catch (err: any) {
      setError(err.message || "Failed to generate plan. Please try again later.");
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleConditionToggle = (c: string) => {
    setForm(prev => {
      const isAlreadySelected = prev.healthConditions.includes(c);
      if (isAlreadySelected) {
        return {
          ...prev,
          healthConditions: prev.healthConditions.filter(item => item !== c)
        };
      } else {
        return {
          ...prev,
          healthConditions: [...prev.healthConditions, c]
        };
      }
    });
  };

  const clearConditions = () => {
    setForm(prev => ({ ...prev, healthConditions: [] }));
  };

  const removeCondition = (c: string) => {
    setForm(prev => ({
      ...prev,
      healthConditions: prev.healthConditions.filter(item => item !== c)
    }));
  };

  return (
    <section id={Section.Recommendations} className="py-24 bg-white scroll-mt-16">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-slate-900">Personalized Diet Planner</h2>
          <p className="text-slate-500 mt-4">Provide your metrics below to generate a data-driven nutritional plan.</p>
        </div>

        {isEditing && !loading ? (
          <div className="bg-white rounded-3xl shadow-2xl border border-slate-100 overflow-hidden animate-in fade-in slide-in-from-bottom duration-500">
            <div className="p-8 lg:p-12">
              <form onSubmit={handleSubmit} className="space-y-8">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  <div>
                    <label className="block text-sm font-semibold text-slate-700 mb-2">Age</label>
                    <input 
                      type="number" 
                      value={form.age}
                      onChange={e => setForm({...form, age: parseInt(e.target.value) || 0})}
                      className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:ring-2 focus:ring-emerald-500 focus:border-transparent outline-none transition-all"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-semibold text-slate-700 mb-2">Weight (kg)</label>
                    <input 
                      type="number" 
                      value={form.weight}
                      onChange={e => setForm({...form, weight: parseInt(e.target.value) || 0})}
                      className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:ring-2 focus:ring-emerald-500 outline-none transition-all"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-semibold text-slate-700 mb-2">Height (cm)</label>
                    <input 
                      type="number" 
                      value={form.height}
                      onChange={e => setForm({...form, height: parseInt(e.target.value) || 0})}
                      className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:ring-2 focus:ring-emerald-500 outline-none transition-all"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-semibold text-slate-700 mb-2">Gender</label>
                    <div className="flex space-x-4">
                      {['male', 'female', 'other'].map(g => (
                        <button
                          key={g}
                          type="button"
                          onClick={() => setForm({...form, gender: g as any})}
                          className={`flex-1 py-3 px-4 rounded-xl text-sm font-medium border capitalize transition-all ${
                            form.gender === g ? 'bg-emerald-600 text-white border-emerald-600 shadow-md' : 'bg-white text-slate-600 border-slate-200 hover:bg-slate-50'
                          }`}
                        >
                          {g}
                        </button>
                      ))}
                    </div>
                  </div>
                  <div>
                    <label className="block text-sm font-semibold text-slate-700 mb-2">Goal</label>
                    <select 
                      value={form.goal}
                      onChange={e => setForm({...form, goal: e.target.value as any})}
                      className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:ring-2 focus:ring-emerald-500 outline-none"
                    >
                      <option value="weight-loss">Weight Loss</option>
                      <option value="maintenance">Maintenance</option>
                      <option value="muscle-gain">Muscle Gain</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-semibold text-slate-700 mb-4">Health Conditions & Allergies</label>
                  <div className="flex flex-wrap gap-2 mb-4">
                    <button
                      type="button"
                      onClick={clearConditions}
                      className={`px-4 py-2 rounded-full text-xs font-semibold transition-all border ${
                        form.healthConditions.length === 0
                          ? 'bg-emerald-100 text-emerald-700 border-emerald-200 shadow-sm' 
                          : 'bg-white text-slate-500 border-slate-200 hover:bg-slate-50'
                      }`}
                    >
                      None
                    </button>
                    {conditionsList.map(c => (
                      <button
                        key={c}
                        type="button"
                        onClick={() => handleConditionToggle(c)}
                        className={`px-4 py-2 rounded-full text-xs font-semibold transition-all border ${
                          form.healthConditions.includes(c)
                            ? 'bg-emerald-600 text-white border-emerald-600 shadow-sm' 
                            : 'bg-white text-slate-500 border-slate-200 hover:bg-slate-50'
                        }`}
                      >
                        {c}
                      </button>
                    ))}
                  </div>
                  
                  {form.healthConditions.length > 0 && (
                    <div className="mt-4 p-4 bg-slate-50 rounded-2xl border border-dashed border-slate-200">
                      <p className="text-xs font-bold text-slate-400 uppercase mb-2">Selected Constraints:</p>
                      <div className="flex flex-wrap gap-2">
                        {form.healthConditions.map(c => (
                          <div key={c} className="bg-white border border-slate-200 pl-3 pr-1 py-1 rounded-lg flex items-center space-x-2 text-sm text-slate-700">
                            <span>{c}</span>
                            <button 
                              type="button"
                              onClick={() => removeCondition(c)}
                              className="w-6 h-6 flex items-center justify-center rounded-md hover:bg-red-50 hover:text-red-500 transition-colors"
                            >
                              ✕
                            </button>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}
                </div>

                <div>
                  <label className="block text-sm font-semibold text-slate-700 mb-2">Activity Level</label>
                  <div className="grid grid-cols-1 sm:grid-cols-5 gap-3">
                    {[
                      { id: 'sedentary', label: 'Sedentary' },
                      { id: 'light', label: 'Light' },
                      { id: 'moderate', label: 'Moderate' },
                      { id: 'active', label: 'Active' },
                      { id: 'extra', label: 'Extra' },
                    ].map(lvl => (
                      <button
                        key={lvl.id}
                        type="button"
                        onClick={() => setForm({...form, activityLevel: lvl.id as any})}
                        className={`py-3 rounded-xl text-xs font-bold border transition-all ${
                          form.activityLevel === lvl.id ? 'bg-emerald-600 text-white border-emerald-600 shadow-md' : 'bg-white text-slate-600 border-slate-200'
                        }`}
                      >
                        {lvl.label}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="pt-4 flex gap-4">
                  <button 
                    disabled={loading}
                    type="submit"
                    className="flex-1 py-4 rounded-2xl text-white font-bold text-lg shadow-xl transition-all flex items-center justify-center space-x-2 bg-emerald-600 hover:bg-emerald-700"
                  >
                    <span>{result ? 'Update & Regenerate Plan' : 'Generate Diet Plan'}</span>
                  </button>
                  {result && (
                    <button 
                      type="button"
                      onClick={() => setIsEditing(false)}
                      className="px-8 py-4 bg-slate-100 text-slate-600 font-bold rounded-2xl hover:bg-slate-200 transition-all"
                    >
                      View Current Plan
                    </button>
                  )}
                </div>
              </form>
            </div>
          </div>
        ) : loading ? (
          <div className="bg-white rounded-3xl shadow-xl border border-slate-100 p-12 text-center animate-in zoom-in duration-300 min-h-[400px] flex flex-col items-center justify-center">
            <div className="relative mb-8">
              <div className="w-24 h-24 border-8 border-emerald-100 border-t-emerald-600 rounded-full animate-spin"></div>
              <div className="absolute inset-0 flex items-center justify-center">
                <span className="text-2xl">🥗</span>
              </div>
            </div>
            <h3 className="text-2xl font-bold text-slate-800 mb-3">AI Analytics in Progress</h3>
            <p className="text-emerald-600 font-medium h-6 animate-pulse transition-all">
              {loadingMessages[loadingMessageIndex]}
            </p>
            <div className="w-full max-w-md bg-slate-100 h-2 rounded-full mt-8 overflow-hidden">
              <div 
                className="bg-emerald-500 h-full transition-all duration-700 ease-in-out" 
                style={{ width: `${((loadingMessageIndex + 1) / loadingMessages.length) * 100}%` }}
              ></div>
            </div>
            <p className="text-slate-400 text-sm mt-4">This usually takes between 10-20 seconds for high-precision modeling.</p>
          </div>
        ) : (
          <div className="animate-in fade-in duration-700">
            <div className="bg-emerald-50 border border-emerald-100 p-6 rounded-3xl mb-8 flex flex-col md:flex-row justify-between items-center gap-6">
              <div className="flex flex-wrap gap-4 items-center">
                <div className="flex flex-col">
                  <span className="text-[10px] font-bold text-emerald-600 uppercase tracking-wider">Metrics Profile</span>
                  <div className="flex gap-3 text-sm font-bold text-slate-700 mt-1">
                    <span className="bg-white px-3 py-1 rounded-lg border border-emerald-100">{form.age} yrs</span>
                    <span className="bg-white px-3 py-1 rounded-lg border border-emerald-100">{form.weight}kg / {form.height}cm</span>
                    <span className="bg-white px-3 py-1 rounded-lg border border-emerald-100 capitalize">{form.goal.replace('-', ' ')}</span>
                  </div>
                </div>
                {form.healthConditions.length > 0 && (
                  <div className="flex flex-col border-l border-emerald-200 pl-4">
                    <span className="text-[10px] font-bold text-emerald-600 uppercase tracking-wider">Conditions</span>
                    <div className="flex flex-wrap gap-1 mt-1">
                      {form.healthConditions.map(c => (
                        <span key={c} className="bg-white px-2 py-0.5 rounded-md border border-emerald-100 text-[11px] font-semibold text-slate-600">{c}</span>
                      ))}
                    </div>
                  </div>
                )}
              </div>
              <button 
                onClick={() => setIsEditing(true)}
                className="flex items-center space-x-2 bg-emerald-600 text-white px-6 py-3 rounded-2xl font-bold hover:bg-emerald-700 transition-all shadow-md active:scale-95"
              >
                <span>✏️</span> 
                <span>Edit & Regenerate</span>
              </button>
            </div>
            
            <div id="plan-results">
              {result && <RecommendationResult plan={result} />}
            </div>
          </div>
        )}

        {error && (
          <div className="mt-8 p-6 bg-red-50 border border-red-200 rounded-2xl text-red-700 flex items-center space-x-3 animate-in fade-in">
            <span className="text-2xl">⚠️</span>
            <span className="font-medium">{error}</span>
          </div>
        )}
      </div>
    </section>
  );
};

export default DietRecommendationSection;

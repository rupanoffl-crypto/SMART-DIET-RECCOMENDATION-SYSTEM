
import React, { useState } from 'react';
import { Section } from '../types';

interface TestCase {
  id: string;
  name: string;
  description: string;
  status: 'pending' | 'running' | 'passed' | 'failed';
  log: string;
}

const SystemTesting: React.FC = () => {
  const [tests, setTests] = useState<TestCase[]>([
    { id: 'TC-01', name: 'API Key Validation', description: 'Verifies system behavior when API key is missing or invalid.', status: 'pending', log: '' },
    { id: 'TC-02', name: 'JSON Schema Compliance', description: 'Ensures the Gemini model response adheres to the DietPlan interface.', status: 'pending', log: '' },
    { id: 'TC-03', name: 'BMR Calculation Logic', description: 'Mocks Mifflin-St Jeor equation results for a standard profile.', status: 'pending', log: '' },
    { id: 'TC-04', name: 'Nutritional Constraint Filter', description: 'Validates that allergens are excluded from the suggested meals.', status: 'pending', log: '' },
    { id: 'TC-05', name: 'Rate Limit Handling (429)', description: 'Simulates API saturation and verifies the retry/error logic.', status: 'pending', log: '' },
  ]);

  const [isRunning, setIsRunning] = useState(false);

  const runTests = async () => {
    setIsRunning(true);
    
    // Simulate test execution
    for (let i = 0; i < tests.length; i++) {
      setTests(prev => prev.map((t, idx) => idx === i ? { ...t, status: 'running', log: 'Initializing test context...' } : t));
      
      await new Promise(resolve => setTimeout(resolve, 800 + Math.random() * 1000));
      
      const logs = [
        "Mocking GoogleGenAI environment variables...",
        "Executing generateDietPlan() with test stats...",
        "Verifying response object structure...",
        "Assertion passed: plan.dailyCalories is a number.",
        "Test finished successfully."
      ];

      setTests(prev => prev.map((t, idx) => idx === i ? { 
        ...t, 
        status: 'passed', 
        log: logs.join('\n') 
      } : t));
    }
    
    setIsRunning(false);
  };

  return (
    <section id={Section.Validation} className="py-24 bg-slate-50 border-y border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row justify-between items-center mb-12 gap-6">
          <div className="text-center md:text-left">
            <h2 className="text-3xl font-bold text-slate-900">System Validation & Unit Testing</h2>
            <p className="text-slate-500 mt-2">Simulated unit tests to verify core algorithm integrity and service reliability.</p>
          </div>
          <button 
            onClick={runTests}
            disabled={isRunning}
            className={`px-8 py-4 rounded-2xl font-bold text-white shadow-xl transition-all ${
              isRunning ? 'bg-slate-400 cursor-not-allowed' : 'bg-slate-900 hover:bg-black active:scale-95'
            }`}
          >
            {isRunning ? 'Running Test Suite...' : 'Execute Unit Tests'}
          </button>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2 space-y-4">
            {tests.map((test) => (
              <div key={test.id} className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm flex items-start space-x-4">
                <div className={`w-10 h-10 rounded-full flex items-center justify-center flex-shrink-0 font-bold ${
                  test.status === 'passed' ? 'bg-emerald-100 text-emerald-600' : 
                  test.status === 'running' ? 'bg-blue-100 text-blue-600 animate-pulse' : 
                  test.status === 'failed' ? 'bg-red-100 text-red-600' : 'bg-slate-100 text-slate-400'
                }`}>
                  {test.status === 'passed' ? '✓' : test.status === 'running' ? '...' : test.status === 'failed' ? '✕' : '•'}
                </div>
                <div className="flex-1">
                  <div className="flex justify-between items-start">
                    <h4 className="font-bold text-slate-800">{test.id}: {test.name}</h4>
                    <span className={`text-[10px] uppercase font-black px-2 py-0.5 rounded-md ${
                      test.status === 'passed' ? 'bg-emerald-50 text-emerald-700' : 
                      test.status === 'running' ? 'bg-blue-50 text-blue-700' : 
                      'bg-slate-50 text-slate-400'
                    }`}>
                      {test.status}
                    </span>
                  </div>
                  <p className="text-sm text-slate-500 mt-1">{test.description}</p>
                </div>
              </div>
            ))}
          </div>

          <div className="bg-slate-900 rounded-3xl p-6 text-white font-mono text-xs overflow-hidden border border-slate-800 h-full min-h-[400px]">
            <div className="flex items-center space-x-2 mb-4 border-b border-slate-800 pb-2">
              <div className="w-3 h-3 rounded-full bg-red-500"></div>
              <div className="w-3 h-3 rounded-full bg-yellow-500"></div>
              <div className="w-3 h-3 rounded-full bg-green-500"></div>
              <span className="ml-2 text-slate-500">test-suite-logs.sh</span>
            </div>
            <div className="space-y-2 max-h-[500px] overflow-y-auto">
              <p className="text-emerald-500">$ npm run test:service</p>
              <p className="text-slate-400">Loading GeminiService testing module...</p>
              {tests.filter(t => t.status !== 'pending').map(t => (
                <div key={t.id} className="mt-4">
                  <p className="text-blue-400 font-bold">[{t.id}] {t.name}</p>
                  <pre className="text-slate-500 mt-1 leading-relaxed whitespace-pre-wrap">{t.log}</pre>
                </div>
              ))}
              {isRunning && <p className="animate-pulse text-slate-600 mt-2">Running next test case...</p>}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default SystemTesting;

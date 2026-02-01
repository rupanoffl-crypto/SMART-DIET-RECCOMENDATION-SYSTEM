
export interface UserStats {
  age: number;
  gender: 'male' | 'female' | 'other';
  weight: number; // in kg
  height: number; // in cm
  activityLevel: 'sedentary' | 'light' | 'moderate' | 'active' | 'extra';
  healthConditions: string[];
  goal: 'weight-loss' | 'maintenance' | 'muscle-gain';
}

export interface MacroBreakdown {
  protein: number;
  carbs: number;
  fats: number;
}

export interface Meal {
  name: string;
  items: string[];
  calories: number;
}

export interface DietPlan {
  dailyCalories: number;
  macros: MacroBreakdown;
  meals: {
    breakfast: Meal;
    lunch: Meal;
    dinner: Meal;
    snacks: Meal;
  };
  recommendations: string[];
  analyticalSummary: string;
}

export enum Section {
  Home = 'home',
  About = 'about',
  Features = 'features',
  HowItWorks = 'how-it-works',
  Analytics = 'analytics',
  Validation = 'validation',
  Recommendations = 'recommendations',
  Contact = 'contact'
}

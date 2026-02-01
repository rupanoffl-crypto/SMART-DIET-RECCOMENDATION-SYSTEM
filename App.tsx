
import React, { useState, useEffect } from 'react';
import { Section } from './types';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Features from './components/Features';
import HowItWorks from './components/HowItWorks';
import AnalyticsDashboard from './components/AnalyticsDashboard';
import SystemTesting from './components/SystemTesting';
import DietRecommendationSection from './components/DietRecommendationSection';
import Contact from './components/Contact';
import Footer from './components/Footer';

const App: React.FC = () => {
  const [activeSection, setActiveSection] = useState<Section>(Section.Home);

  useEffect(() => {
    const handleScroll = () => {
      const sections = Object.values(Section);
      const scrollPosition = window.scrollY + 100;

      for (const section of sections) {
        const element = document.getElementById(section);
        if (element) {
          const offsetTop = element.offsetTop;
          const height = element.offsetHeight;
          if (scrollPosition >= offsetTop && scrollPosition < offsetTop + height) {
            setActiveSection(section);
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className="min-h-screen">
      <Navbar activeSection={activeSection} />
      <main>
        <Hero />
        <About />
        <Features />
        <HowItWorks />
        <AnalyticsDashboard />
        <SystemTesting />
        <DietRecommendationSection />
        <Contact />
      </main>
      <Footer />
    </div>
  );
};

export default App;

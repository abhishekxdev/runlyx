
import React from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import FeaturesGrid from './components/FeaturesGrid';
import AutomationSection from './components/AutomationSection';
import FAQ from './components/FAQ';
import Footer from './components/Footer';

const App: React.FC = () => {
  return (
    <div className="min-h-screen bg-[#030303] text-white selection:bg-blue-500/30">
      <div className="relative overflow-hidden">
        {/* Background Ambient Glows */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[1200px] h-[600px] bg-blue-600/10 blur-[120px] rounded-full -z-10 pointer-events-none" />
        <div className="absolute top-[800px] right-0 w-[600px] h-[600px] bg-purple-600/5 blur-[120px] rounded-full -z-10 pointer-events-none" />
        <div className="absolute bottom-[400px] left-0 w-[600px] h-[600px] bg-blue-600/5 blur-[120px] rounded-full -z-10 pointer-events-none" />

        <Navbar />
        <main>
          <Hero />
          <FeaturesGrid />
          <AutomationSection />
          <FAQ />
        </main>
        <Footer />
      </div>
    </div>
  );
};

export default App;

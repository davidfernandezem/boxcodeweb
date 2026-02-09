
import React from 'react';
import LandingContent from './components/LandingContent';

const App: React.FC = () => {
  return (
    <div className="relative min-h-screen w-full bg-[#050505] overflow-hidden flex items-center justify-center">
      {/* Background Ambience */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-[#1a1a1a] via-black to-black opacity-60"></div>
      <div className="grain"></div>

      <LandingContent />
    </div>
  );
};

export default App;

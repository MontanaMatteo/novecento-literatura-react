import { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Biography from './components/Biography';
import Poetics from './components/Poetics';
import Works from './components/Works';
import Analysis from './components/Analysis';
import Conclusion from './components/Conclusion';

const sections = ['hero', 'biografia', 'poetica', 'opere', 'analisi', 'conclusione'];

function App() {
  const [activeSection, setActiveSection] = useState('hero');

  useEffect(() => {
    const handleScroll = () => {
      const scrollY = window.scrollY + window.innerHeight / 3;
      for (const id of sections) {
        const el = document.getElementById(id);
        if (el && el.offsetTop <= scrollY && el.offsetTop + el.offsetHeight > scrollY) {
          setActiveSection(id);
          break;
        }
      }
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollDots = sections.map((id) => (
    <a
      key={id}
      href={`#${id}`}
      className={`block w-3 h-3 rounded-full border transition-all duration-300 ${
        activeSection === id
          ? 'bg-amber-400 border-amber-400 scale-150'
          : 'bg-transparent border-gray-500 hover:border-amber-400'
      }`}
    />
  ));

  return (
    <div className="relative">
      <Navbar activeSection={activeSection} />
      <main>
        <Hero />
        <Biography />
        <Poetics />
        <Works />
        <Analysis />
        <Conclusion />
      </main>
      <div className="hidden lg:flex fixed right-6 top-1/2 -translate-y-1/2 flex-col gap-4 z-40">
        {scrollDots}
      </div>
    </div>
  );
}

export default App;

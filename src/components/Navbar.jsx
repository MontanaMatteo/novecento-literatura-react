import { useState, useEffect } from 'react';

const Navbar = ({ activeSection }) => {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const links = [
    { id: 'hero', label: 'Home' },
    { id: 'biografia', label: 'Biografia' },
    { id: 'poetica', label: 'Poetica' },
    { id: 'opere', label: 'Opere' },
    { id: 'analisi', label: 'Approfondimento' },
    { id: 'conclusione', label: 'Conclusione' },
  ];

  return (
    <nav
      className={`fixed top-0 w-full z-50 transition-all duration-500 ${
        scrolled
          ? 'backdrop-blur-xl bg-black/70 py-4 border-b border-white/5 shadow-lg'
          : 'bg-transparent py-6'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 flex justify-between items-center">
        <span className="text-amber-400 font-bold text-xl tracking-wider">PPP</span>
        <div className="hidden md:flex gap-8">
          {links.map((link) => (
            <a
              key={link.id}
              href={`#${link.id}`}
              className={`text-sm uppercase tracking-wider transition-colors duration-300 ${
                activeSection === link.id
                  ? 'text-amber-400 font-semibold'
                  : 'text-gray-300 hover:text-amber-200'
              }`}
            >
              {link.label}
            </a>
          ))}
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
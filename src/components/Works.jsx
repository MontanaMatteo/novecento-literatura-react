import { works } from '../data/pasoliniData';

const Works = () => (
  <section id="opere" className="py-24 px-4 max-w-6xl mx-auto">
    <h2 className="text-4xl font-bold text-amber-400 mb-12 text-center">Opere principali</h2>
    <div className="grid md:grid-cols-3 gap-8">
      {works.map((work, index) => (
        <div
          key={index}
          className="group relative bg-white/5 backdrop-blur-sm rounded-2xl border border-white/10 overflow-hidden hover:-translate-y-2 transition-all duration-500 hover:shadow-2xl hover:shadow-amber-400/20"
        >
          <div className="absolute inset-0 bg-gradient-to-b from-amber-400/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-700" />
          <div className="p-8 relative z-10 flex flex-col h-full">
            <span className="text-sm text-amber-400/70">{work.year}</span>
            <h3 className="text-2xl font-bold text-white mt-2 mb-4">{work.title}</h3>
            <p className="text-gray-400 flex-1 mb-6">{work.description}</p>
            <div className="flex flex-wrap gap-2">
              {work.themes.map((t, i) => (
                <span
                  key={i}
                  className="text-xs bg-amber-400/10 text-amber-300 px-3 py-1 rounded-full border border-amber-400/20"
                >
                  {t}
                </span>
              ))}
            </div>
          </div>
        </div>
      ))}
    </div>
  </section>
);

export default Works;
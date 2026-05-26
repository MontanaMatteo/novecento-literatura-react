import { poeticsData } from '../data/pasoliniData';

const Poetics = () => (
  <section id="poetica" className="py-24 px-4 bg-black/30">
    <div className="max-w-5xl mx-auto">
      <h2 className="text-4xl font-bold text-amber-400 mb-12 text-center">Poetica</h2>
      <div className="grid md:grid-cols-3 gap-8">
        <div className="space-y-6">
          <h3 className="text-2xl font-semibold text-white border-b border-amber-400/30 pb-2">Temi principali</h3>
          <ul className="space-y-3 text-gray-300">
            {poeticsData.themes.map((t, i) => (
              <li key={i} className="flex items-start gap-2">
                <span className="text-amber-400 mt-1">▹</span> {t}
              </li>
            ))}
          </ul>
        </div>
        <div className="space-y-6">
          <h3 className="text-2xl font-semibold text-white border-b border-amber-400/30 pb-2">Stile</h3>
          <ul className="space-y-3 text-gray-300">
            {poeticsData.style.map((s, i) => (
              <li key={i} className="flex items-start gap-2">
                <span className="text-amber-400 mt-1">▹</span> {s}
              </li>
            ))}
          </ul>
          <p className="text-sm text-gray-400 mt-4">
            <span className="font-semibold text-amber-200">Corrente:</span> {poeticsData.movement}
          </p>
        </div>
        <div className="space-y-6">
          <h3 className="text-2xl font-semibold text-white border-b border-amber-400/30 pb-2">Citazioni</h3>
          <div className="space-y-4">
            {poeticsData.quotes.map((q, i) => (
              <blockquote
                key={i}
                className="border-l-2 border-amber-400 pl-4 text-gray-300 italic text-sm"
              >
                {q}
              </blockquote>
            ))}
          </div>
        </div>
      </div>
    </div>
  </section>
);

export default Poetics;
import { conclusionText } from '../data/pasoliniData';

const Conclusion = () => (
  <section id="conclusione" className="py-24 px-4 max-w-4xl mx-auto">
    <h2 className="text-4xl font-bold text-amber-400 mb-12 text-center">
      Perché Pasolini è ancora attuale
    </h2>
    <div className="bg-white/5 backdrop-blur-sm p-8 rounded-2xl border border-white/10 mb-8">
      <p className="text-gray-300 text-lg leading-relaxed">{conclusionText.importance}</p>
    </div>
    <div>
      <h3 className="text-2xl font-semibold text-white mb-6 border-b border-amber-400/30 pb-2">Fonti</h3>
      <ul className="space-y-3 text-gray-400 list-disc list-inside">
        {conclusionText.sources.map((s, i) => (
          <li key={i}>{s}</li>
        ))}
      </ul>
    </div>
  </section>
);

export default Conclusion;
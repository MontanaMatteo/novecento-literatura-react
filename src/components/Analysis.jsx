import { analysis } from '../data/pasoliniData';

const Analysis = () => (
  <section id="analisi" className="py-24 px-4 bg-black/30">
    <div className="max-w-4xl mx-auto">
      <h2 className="text-4xl font-bold text-amber-400 mb-12 text-center">
        Approfondimento & Analisi
      </h2>
      <div className="space-y-12">
        <div className="bg-white/5 backdrop-blur-sm p-8 rounded-2xl border border-white/10">
          <h3 className="text-xl font-semibold text-amber-200 mb-4">{analysis.poemTitle}</h3>
          <blockquote className="border-l-4 border-amber-400 pl-6 text-gray-300 italic text-lg mb-6">
            {analysis.excerpt}
          </blockquote>
          <p className="text-gray-400 leading-relaxed">{analysis.commentary}</p>
        </div>
        <div className="bg-white/5 backdrop-blur-sm p-8 rounded-2xl border border-white/10">
          <h3 className="text-xl font-semibold text-amber-200 mb-4">Riflessione personale</h3>
          <p className="text-gray-300 leading-relaxed">{analysis.reflection}</p>
        </div>
      </div>
    </div>
  </section>
);

export default Analysis;
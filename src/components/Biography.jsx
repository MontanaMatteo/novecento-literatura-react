import { biographyEvents } from '../data/pasoliniData';

const Biography = () => (
  <section id="biografia" className="py-24 px-4 max-w-5xl mx-auto">
    <h2 className="text-4xl font-bold text-amber-400 mb-12 text-center">Biografia</h2>
    <div className="grid md:grid-cols-2 gap-8">
      {biographyEvents.map((event, index) => (
        <div
          key={index}
          className="group relative bg-white/5 backdrop-blur-sm p-6 rounded-2xl border border-white/10 hover:-translate-y-2 transition-all duration-500 hover:shadow-2xl hover:shadow-amber-400/10"
        >
          <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-amber-400/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-700" />
          <div className="relative z-10">
            <span className="text-3xl font-bold text-amber-400/30">{event.year}</span>
            <p className="mt-3 text-gray-300 leading-relaxed">{event.text}</p>
          </div>
        </div>
      ))}
    </div>
  </section>
);

export default Biography;
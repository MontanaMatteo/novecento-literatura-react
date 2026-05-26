import { studentData } from '../data/pasoliniData';

const Hero = () => (
  <section
    id="hero"
    className="relative h-screen flex items-center justify-center overflow-hidden"
  >
    <div
      className="absolute inset-0 bg-cover bg-center"
      style={{
        backgroundImage: "url('/pasolini.jpg')",
      }}
    >
      <div className="absolute inset-0 bg-gradient-to-r from-black via-black/80 to-transparent" />
      <div className="absolute inset-0 bg-gradient-to-t from-[#0a0a0a] via-transparent to-black/50" />
    </div>

    <div className="relative z-10 max-w-3xl text-center px-4">
      <h1 className="text-5xl md:text-7xl font-extrabold text-white mb-4 tracking-tight">
        Pier Paolo <span className="text-amber-400">Pasolini</span>
      </h1>
      <p className="text-xl text-gray-300 mb-8 max-w-xl mx-auto">
        Approfondimento su vita, poetica e opere di un intellettuale scomodo e profetico
      </p>
      <div className="text-sm text-gray-400 space-y-1">
        <p>{studentData.name}</p>
        <p>{studentData.class} – {studentData.year}</p>
      </div>
    </div>
  </section>
);

export default Hero;
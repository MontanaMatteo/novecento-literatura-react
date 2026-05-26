import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));

const files = {
  'src/data/pasoliniData.js': `export const biographyEvents = [
  {
    year: "1922",
    text: "Nasce a Bologna il 5 marzo. Trascorre l'infanzia tra diverse città italiane seguendo il padre ufficiale.",
  },
  {
    year: "1942",
    text: "Pubblica la prima raccolta di poesie in friulano, 'Poesie a Casarsa', dando voce a un mondo contadino e arcaico.",
  },
  {
    year: "1949",
    text: "Si trasferisce a Roma con la madre. Entra in contatto con le borgate, che diventeranno l'universo narrativo centrale della sua opera.",
  },
  {
    year: "1955-1959",
    text: "Pubblica 'Ragazzi di vita' e 'Una vita violenta', romanzi che scandalizzano per la lingua e la rappresentazione nuda del sottoproletariato romano.",
  },
  {
    year: "1961",
    text: "Esordisce al cinema con 'Accattone', portando sullo schermo la stessa umanità delle borgate con uno stile crudo e sacro.",
  },
  {
    year: "1975",
    text: "Il 2 novembre viene assassinato all'Idroscalo di Ostia. La sua morte segna la fine tragica di un intellettuale scomodo.",
  },
];

export const poeticsData = {
  themes: [
    "Il sacro e il mito",
    "La vita delle borgate",
    "La critica alla società dei consumi",
    "Il corpo e la sessualità",
    "L'omologazione culturale",
  ],
  style: [
    "Plurilinguismo: italiano, dialetto, citazioni colte",
    "Contaminazione tra generi (poesia, cinema, saggistica)",
    "Realismo crudo e lirismo visionario",
    "Uso del discorso indiretto libero",
  ],
  movement: "Neorealismo, poi superamento verso una poetica personale del 'sacro tecnico'.",
  quotes: [
    "'Lo scandalo del sottosviluppo è la vera rivoluzione.' (Scritti corsari)",
    "'Il pianto della scavatrice' è un atto d'amore per un mondo che scompare.",
    "'Io so, ma non ho le prove.' (da 'Che cos'è questo golpe?' )",
  ],
};

export const works = [
  {
    title: "Ragazzi di vita",
    year: "1955",
    description: "Il romanzo segue le avventure di alcuni ragazzi nelle borgate romane, tra furti, espedienti e una vitalità disperata. Il protagonista, il Riccetto, incarna l'innocenza corrotta di un'umanità ai margini.",
    themes: ["Emarginazione", "Innocenza e violenza", "Linguaggio gergale"],
  },
  {
    title: "Una vita violenta",
    year: "1959",
    description: "Tommaso Puzzilli, giovane di Pietralata, cerca di riscattarsi dalla miseria attraverso il lavoro e l'impegno politico, ma la società lo respinge. Una parabola tragica sulla possibilità di redenzione.",
    themes: ["Riscatto sociale", "Morte e speranza", "Critica alla borghesia"],
  },
  {
    title: "Le ceneri di Gramsci",
    year: "1957",
    description: "Poemetto che fonde lirica e impegno civile. Pasolini dialoga idealmente con Gramsci tra le borgate, mescolando la passione ideologica e lo strazio per la perdita del mondo contadino.",
    themes: ["Ideologia e tradimento", "Contraddizioni della storia", "Sacralità del popolo"],
  },
];

export const analysis = {
  poemTitle: "Da 'Le ceneri di Gramsci' (strofa finale)",
  excerpt: "Lo scandalo del sottosviluppo / è la vera rivoluzione. / Io so, / ma non ho le prove.",
  commentary: "In questi versi Pasolini rovescia la prospettiva marxista tradizionale: la spinta rivoluzionaria non viene dallo sviluppo industriale, ma dall'arretratezza del sottoproletariato, che conserva ancora un'autenticità estranea al consumismo. La poesia diventa testimonianza di una verità intuita, non dimostrabile, che anticipa la sua polemica contro la mutazione antropologica degli italiani.",
  reflection: "Rileggere Pasolini oggi significa confrontarsi con un pensiero che, pur nelle sue contraddizioni, ha saputo cogliere le derive dell'omologazione globale. La sua voce rimane un richiamo a difendere la diversità e la ricchezza delle culture marginali.",
};

export const conclusionText = {
  importance: "Pier Paolo Pasolini è stato poeta, romanziere, regista, giornalista: un intellettuale totale capace di leggere le trasformazioni del suo tempo con uno sguardo profetico. Il suo rifiuto del conformismo e la sua attenzione agli ultimi lo rendono ancora oggi una figura indispensabile per comprendere l'Italia contemporanea.",
  sources: [
    "Pier Paolo Pasolini, 'Ragazzi di vita', Garzanti, 1955.",
    "Pier Paolo Pasolini, 'Le ceneri di Gramsci', Garzanti, 1957.",
    "Pier Paolo Pasolini, 'Scritti corsari', Garzanti, 1975.",
    "Sitografia: www.treccani.it, www.pasolini.net (accesso effettuato a maggio 2026).",
  ],
};

export const studentData = {
  name: "Mario Rossi",
  class: "V Liceo Scientifico",
  year: "A.S. 2025/2026",
};`,
  'src/components/Navbar.jsx': `import { useState, useEffect } from 'react';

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
      className={\`fixed top-0 w-full z-50 transition-all duration-500 \${
        scrolled
          ? 'backdrop-blur-xl bg-black/70 py-4 border-b border-white/5 shadow-lg'
          : 'bg-transparent py-6'
      }\`}
    >
      <div className="max-w-7xl mx-auto px-4 flex justify-between items-center">
        <span className="text-amber-400 font-bold text-xl tracking-wider">PPP</span>
        <div className="hidden md:flex gap-8">
          {links.map((link) => (
            <a
              key={link.id}
              href={\`#\${link.id}\`}
              className={\`text-sm uppercase tracking-wider transition-colors duration-300 \${
                activeSection === link.id
                  ? 'text-amber-400 font-semibold'
                  : 'text-gray-300 hover:text-amber-200'
              }\`}
            >
              {link.label}
            </a>
          ))}
        </div>
      </div>
    </nav>
  );
};

export default Navbar;`,
  'src/components/Hero.jsx': `import { studentData } from '../data/pasoliniData';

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

export default Hero;`,
  'src/components/Biography.jsx': `import { biographyEvents } from '../data/pasoliniData';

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

export default Biography;`,
  'src/components/Poetics.jsx': `import { poeticsData } from '../data/pasoliniData';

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

export default Poetics;`,
  'src/components/Works.jsx': `import { works } from '../data/pasoliniData';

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

export default Works;`,
  'src/components/Analysis.jsx': `import { analysis } from '../data/pasoliniData';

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

export default Analysis;`,
  'src/components/Conclusion.jsx': `import { conclusionText } from '../data/pasoliniData';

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

export default Conclusion;`,
};

Object.entries(files).forEach(([filePath, content]) => {
  const fullPath = path.join(__dirname, filePath);
  const dir = path.dirname(fullPath);
  
  if (!fs.existsSync(dir)) {
    fs.mkdirSync(dir, { recursive: true });
  }
  
  fs.writeFileSync(fullPath, content, 'utf8');
  console.log(`✓ Created: ${filePath}`);
});

console.log('\n✓ Setup complete!');

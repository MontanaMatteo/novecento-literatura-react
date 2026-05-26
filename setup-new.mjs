#!/usr/bin/env node

import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));

const files = {
  'src/data/pasoliniData.js': `export const biographyEvents = [
  {
    year: "1922-1945",
    title: "Un'infanzia inquieta",
    text: "Pier Paolo Pasolini nacque a Bologna il 5 marzo 1922, primogenito di Carlo Alberto, ufficiale dell'esercito, e di Susanna Colussi, maestra elementare friulana. L'infanzia fu segnata da continui trasferimenti al seguito del padre, un'esperienza che lo rese un osservatore attento delle diverse realtà regionali italiane. Nel 1937 fece ritorno a Bologna per gli studi superiori, ma fu durante la guerra, rifugiato a Casarsa della Delizia (Friuli), che scoprì il mondo contadino 'primitivo e incontaminato', fonte d'ispirazione per i suoi primi componimenti in dialetto friulano.",
    icon: "🏚️"
  },
  {
    year: "1945-1950",
    title: "Dalla tragedia della guerra a Roma",
    text: "La Seconda Guerra Mondiale lasciò ferite profonde: suo fratello Guido, partigiano, fu ucciso nel 1945. Dopo la guerra, Pasolini si iscrisse al PCI, ma nel 1949 fu denunciato per 'atti osceni in luogo pubblico', uno scandalo che lo costrinse a lasciare l'insegnamento e il Friuli con la madre, per ricominciare a Roma.",
    icon: "⚰️"
  },
  {
    year: "1950-1960",
    title: "Il poeta delle borgate",
    text: "A Roma, inizialmente disoccupato, Pasolini scoprì il mondo del sottoproletariato urbano e delle borgate romane. Questa nuova realtà, fatta di povertà e vitalità, divenne la linfa vitale della sua arte e la grande protagonista dei suoi romanzi e film successivi.",
    icon: "🏙️"
  },
  {
    year: "1960-1975",
    title: "L'intellettuale corsaro",
    text: "Negli anni '60 e '70 si affermò come uno degli intellettuali più poliedrici (poeta, romanziere, saggista, regista) e controversi d'Italia. La sua lucida e feroce critica nei confronti della società borghese e del consumismo gli valse continui attacchi e incomprensioni, ma non ne scalfì mai la coerenza e la passione civile.",
    icon: "⚔️"
  },
];

export const poeticsSections = [
  {
    title: "Alla ricerca dell'autentico",
    subtitle: "I due miti fondativi",
    content: [
      "Il mito del mondo contadino: il Friuli e la sua gente rappresentavano un universo di valori autentici, puri e pre-moderni, contrapposto alla modernità alienante.",
      "Il mito del sottoproletariato: a Roma, Pasolini idealizzò il mondo ruvido e aggressivo delle borgate, ultimo baluardo di una vita 'non omologata', capace di esprimere ancora energia vitale e senso del sacro."
    ],
    quote: "La censura del mondo borghese e il bisogno dell'autentico, fatto di gente povera e vera. (Intervista, 1975)"
  },
  {
    title: "Stile e strumenti",
    subtitle: "Una lingua come arma",
    content: [
      "Plurilinguismo stilistico: mescolava registri aulici con il gergo popolare più crudo, creando straniamento e tensione espressiva.",
      "Il dialetto come scelta politica: il friulano per le poesie e il romanesco per i romanzi non erano folklore, ma recupero del 'valore semantico e mitico della parola orale'.",
      "Ibridazione dei generi: dialogo continuo tra cinema, letteratura, poesia e saggistica. 'Tutto scrive' cercando forme nuove per raccontare la realtà."
    ],
    quote: "Non illuderti: la passione non ottiene mai perdono. Non ti perdono neanch'io, che vivo di passione. (A Chiaramonte)"
  },
  {
    title: "Temi e visione del mondo",
    subtitle: "Sacro, critica, diversità",
    content: [
      "L'abisso tra sacro e profano: la sua opera è attraversata da una tensione religiosa continua. Il cristianesimo di Pasolini era eretico e profondamente umano.",
      "La critica alla borghesia: il vero nemico era la 'mutazione antropologica' indotta dal consumismo, che stava omologando persino il sottoproletariato.",
      "Diversità e solitudine: la sua omosessualità fu al centro della sua esperienza esistenziale, rendendolo un eterno outsider ma anche fonte della sua indipendenza intellettuale."
    ],
    quote: "La mia indipendenza, che è la mia forza, implica la solitudine, che è la mia debolezza."
  }
];

export const works = [
  {
    title: "Ragazzi di vita",
    year: "1955",
    description: "Ambientato nelle borgate romane del secondo dopoguerra, segue le vicende del Riccetto e dei suoi amici, adolescenti che sopravvivono con espedienti, furti e violenze. Non c'è una vera trama, ma una serie di episodi che descrivono la loro esistenza disperata e vitale. Pasolini non giudica i suoi ragazzi, ma ne osserva la crudeltà e l'energia con uno sguardo che mescola pietà e ammirazione, vedendo in loro l'ultima scintilla di autenticità.",
    themes: ["Emarginazione", "Vitalità disperata", "Roma underground"],
    quote: "La morte non è nel non potere più comunicare, ma nel non potere più essere compresi."
  },
  {
    title: "Teorema",
    year: "1968",
    description: "Opera multimediale (film e romanzo) che rappresenta il culmine della fase più astratta e filosofica di Pasolini. Un misterioso e bellissimo ospite seduce tutti i componenti di una famiglia borghese milanese. Dopo la sua partenza, la cameriera diventa santa, mentre i borghesi vanno incontro a diverse forme di alienazione e distruzione.",
    themes: ["Crisi della borghesia", "Sacro e profano", "Alienazione"],
    quote: "L'incapacità dell'uomo moderno di percepire, ascoltare e vivere il verbo sacro."
  },
  {
    title: "Salò o le 120 giornate di Sodoma",
    year: "1975",
    description: "Ultimo film, uscito postumo, trasposizione di De Sade nell'Italia della Repubblica di Salò. Quattro gerarchi fascisti rapiscono un gruppo di ragazzi per sottoporli a un atroce ciclo di violenze e torture. Un 'film-saggio' sulla natura del Potere come puro arbitrio, sadismo e feticismo della merce, metafora della violenza di ogni ideologia totalitaria.",
    themes: ["Potere totalitario", "Corpo come merce", "Discesa agli inferi"],
    quote: "Non è cattivo. Solo gli dispiace la sua vita piccola e borghese. (La nuova gioventù)"
  },
];

export const analysis = {
  title: "La Preveggenza di un Corsaro Solitario",
  historicalContext: "Pasolini fu testimone e interprete impietoso della trasformazione dell'Italia: dal dopoguerra povero ma solidale, al boom economico, fino alla strategia della tensione degli anni di piombo. Ma il suo sguardo, a differenza della sinistra ortodossa, non vedeva nell'avanzata del progresso una liberazione.",
  critique: "La sua grandezza sta nell'aver intuito, già alla fine degli anni '60, che la vera e più devastante rivoluzione non sarebbe stata politica, ma antropologica: la 'società dei consumi' aveva vinto omologando tutti a una falsa libertà. Questo pensiero lo isolò: attaccato dalla destra per la sua omosessualità e il suo ideale egualitario, e dalla sinistra per la sua visione anti-modernista, quasi 'reazionaria'.",
  reflection: "Oggi, in un mondo completamente omologato dai social media e dal mercato, la voce di Pasolini risuona come quella di un profeta del deserto. La sua analisi della scomparsa delle 'culture subalterne' e della violenza silenziosa del potere che annienta le differenze appare più attuale che mai. Leggere o guardare Pasolini significa accettare di essere messi in discussione, di percorrere sentieri scomodi, ma di farlo con la potenza di una poesia che sa ancora illuminare il buio."
};

export const conclusionText = {
  importance: [
    {
      title: "L'intellettuale totale",
      text: "Incarna l'idea di un artista che non si separa mai dalla sua responsabilità civile, capace di usare tutti i mezzi espressivi (poesia, prosa, cinema) per intervenire nel dibattito pubblico."
    },
    {
      title: "Uno sguardo unico",
      text: "La sua condizione di 'diverso' (omosessuale, anticonformista) gli ha permesso di vedere e raccontare l'Italia da una prospettiva laterale, smascherando ipocrisie che altri non vedevano."
    },
    {
      title: "La lucidità profetica",
      text: "La sua analisi della società dei consumi e della perdita di autenticità è un monito potentissimo ancora oggi, in un'epoca di totale omologazione culturale."
    }
  ],
  sources: [
    "Pier Paolo Pasolini, 'Ragazzi di vita', Garzanti, 1955.",
    "Pier Paolo Pasolini, 'Teorema', Garzanti, 1968.",
    "Pier Paolo Pasolini, 'Salò o le 120 giornate di Sodoma', 1975.",
    "Pier Paolo Pasolini, 'Scritti corsari', Garzanti, 1975.",
    "Sitografia: www.treccani.it, www.pasolini.net (accesso maggio 2026).",
  ],
};

export const studentData = {
  name: "Mario Rossi",
  class: "V Liceo Scientifico",
  year: "A.S. 2025/2026",
};`,

  'src/components/Hero.jsx': `import { studentData } from '../data/pasoliniData';

const Hero = () => (
  <section
    id="hero"
    className="relative h-screen flex items-center justify-center overflow-hidden"
  >
    <div
      className="absolute inset-0 bg-cover bg-center"
      style={{
        backgroundImage: "url('https://upload.wikimedia.org/wikipedia/commons/4/4e/Pier_Paolo_Pasolini_1961.jpg')",
      }}
    >
      <div className="absolute inset-0 bg-gradient-to-r from-black via-black/80 to-transparent" />
      <div className="absolute inset-0 bg-gradient-to-t from-[#0a0a0a] via-transparent to-black/50" />
    </div>

    <div className="relative z-10 max-w-3xl text-center px-4">
      <h1 className="text-5xl md:text-7xl font-extrabold text-white mb-4 tracking-tight leading-tight">
        Pier Paolo Pasolini:<br />
        <span className="text-amber-400">Poeta, Corsaro e Profeta Inascoltato</span>
      </h1>
      <p className="text-xl text-gray-300 mb-8 max-w-xl mx-auto">
        L'intellettuale che osò sfidare il conformismo dell'Italia moderna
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
  <section id="biografia" className="py-24 px-4 max-w-6xl mx-auto">
    <div className="text-center mb-16">
      <h2 className="text-4xl font-bold text-amber-400 mb-3">Biografia</h2>
      <p className="text-gray-400 max-w-2xl mx-auto">Un percorso di trasformazioni: dal Friuli rurale alle borgate romane</p>
    </div>
    
    <div className="grid md:grid-cols-2 gap-8">
      {biographyEvents.map((event, index) => (
        <div
          key={index}
          className="group relative bg-white/5 backdrop-blur-sm p-8 rounded-2xl border border-white/10 hover:-translate-y-2 transition-all duration-500 hover:shadow-2xl hover:shadow-amber-400/10"
        >
          <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-amber-400/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-700" />
          <div className="relative z-10">
            <div className="flex items-start gap-4 mb-4">
              <span className="text-4xl">{event.icon}</span>
              <div>
                <span className="text-sm font-semibold text-amber-400">{event.year}</span>
                <h3 className="text-2xl font-bold text-white mt-1">{event.title}</h3>
              </div>
            </div>
            <p className="text-gray-300 leading-relaxed">{event.text}</p>
          </div>
        </div>
      ))}
    </div>
  </section>
);

export default Biography;`,

  'src/components/Poetics.jsx': `import { poeticsSections } from '../data/pasoliniData';

const Poetics = () => (
  <section id="poetica" className="py-24 px-4 bg-black/30">
    <div className="max-w-5xl mx-auto">
      <div className="text-center mb-16">
        <h2 className="text-4xl font-bold text-amber-400 mb-3">Poetica</h2>
        <p className="text-gray-400">La visione di un intellettuale contro-corrente</p>
      </div>
      
      <div className="space-y-12">
        {poeticsSections.map((section, idx) => (
          <div key={idx} className="bg-white/5 backdrop-blur-sm p-8 rounded-2xl border border-white/10 hover:border-amber-400/30 transition-all">
            <h3 className="text-3xl font-bold text-amber-400 mb-2">{section.title}</h3>
            <p className="text-lg text-amber-200 mb-6">{section.subtitle}</p>
            
            <ul className="space-y-4 mb-8">
              {section.content.map((item, i) => (
                <li key={i} className="flex gap-3 text-gray-300">
                  <span className="text-amber-400 mt-1 flex-shrink-0">•</span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
            
            <blockquote className="border-l-4 border-amber-400 pl-6 text-gray-200 italic text-base bg-black/30 py-4 rounded-r-lg">
              "{section.quote}"
            </blockquote>
          </div>
        ))}
      </div>
    </div>
  </section>
);

export default Poetics;`,

  'src/components/Works.jsx': `import { works } from '../data/pasoliniData';

const Works = () => (
  <section id="opere" className="py-24 px-4 max-w-6xl mx-auto">
    <div className="text-center mb-16">
      <h2 className="text-4xl font-bold text-amber-400 mb-3">Opere principali</h2>
      <p className="text-gray-400">Tre capolavori che definirono un'epoca</p>
    </div>
    
    <div className="grid md:grid-cols-1 gap-8">
      {works.map((work, index) => (
        <div
          key={index}
          className="group relative bg-white/5 backdrop-blur-sm rounded-2xl border border-white/10 overflow-hidden hover:border-amber-400/30 transition-all duration-500"
        >
          <div className="absolute inset-0 bg-gradient-to-b from-amber-400/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-700" />
          <div className="p-8 relative z-10">
            <div className="flex items-baseline gap-4 mb-4">
              <span className="text-sm text-amber-400/70 font-semibold">{work.year}</span>
              <h3 className="text-3xl font-bold text-white">{work.title}</h3>
            </div>
            
            <p className="text-gray-300 mb-6 leading-relaxed">{work.description}</p>
            
            <blockquote className="border-l-4 border-amber-400 pl-6 text-gray-200 italic text-base mb-6 bg-black/30 py-3 rounded-r-lg">
              "{work.quote}"
            </blockquote>
            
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
      <div className="text-center mb-16">
        <h2 className="text-4xl font-bold text-amber-400 mb-3">{analysis.title}</h2>
      </div>
      
      <div className="space-y-8">
        <div className="bg-white/5 backdrop-blur-sm p-8 rounded-2xl border border-white/10">
          <h3 className="text-2xl font-semibold text-amber-200 mb-4">Contesto storico</h3>
          <p className="text-gray-300 leading-relaxed">{analysis.historicalContext}</p>
        </div>
        
        <div className="bg-white/5 backdrop-blur-sm p-8 rounded-2xl border border-white/10">
          <h3 className="text-2xl font-semibold text-amber-200 mb-4">La critica</h3>
          <p className="text-gray-300 leading-relaxed">{analysis.critique}</p>
        </div>
        
        <div className="bg-white/5 backdrop-blur-sm p-8 rounded-2xl border border-white/10">
          <h3 className="text-2xl font-semibold text-amber-200 mb-4">Riflessione contemporanea</h3>
          <p className="text-gray-300 leading-relaxed">{analysis.reflection}</p>
        </div>
      </div>
    </div>
  </section>
);

export default Analysis;`,

  'src/components/Conclusion.jsx': `import { conclusionText } from '../data/pasoliniData';

const Conclusion = () => (
  <section id="conclusione" className="py-24 px-4 max-w-6xl mx-auto">
    <div className="text-center mb-16">
      <h2 className="text-4xl font-bold text-amber-400 mb-3">Perché Pasolini è ancora attuale</h2>
    </div>
    
    <div className="grid md:grid-cols-3 gap-8 mb-16">
      {conclusionText.importance.map((item, idx) => (
        <div key={idx} className="bg-white/5 backdrop-blur-sm p-8 rounded-2xl border border-white/10 hover:-translate-y-2 transition-all">
          <h3 className="text-2xl font-bold text-amber-400 mb-4">{item.title}</h3>
          <p className="text-gray-300 leading-relaxed">{item.text}</p>
        </div>
      ))}
    </div>
    
    <div className="bg-white/5 backdrop-blur-sm p-8 rounded-2xl border border-white/10">
      <h3 className="text-2xl font-semibold text-white mb-6">Fonti</h3>
      <ul className="space-y-3 text-gray-400 list-disc list-inside">
        {conclusionText.sources.map((s, i) => (
          <li key={i} className="text-sm">{s}</li>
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
  console.log(\`✓ Updated: \${filePath}\`);
});

console.log('\n✅ Setup completo! Componenti e dati aggiornati.');

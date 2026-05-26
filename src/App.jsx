import React, { useEffect, useState } from "react";
import pierPaolo from './Assets/PierPaoloPasolini.jpeg';
import ragazziDiVita from './Assets/Ragazzi_di_vita_cover.jpg';
import unaVitaViolenta from './Assets/una_vita_violenta.jpg';
import gramunciPasolini from './Assets/Gramsci_Pasolini.jpg';


import nascitaFormazioneImg from "./Assets/nascitaformazione.jpeg";
import dopoguerraImg from "./Assets/dopoguerrapasolini.jpg";
import borgateImg from "./Assets/borgatepasolini.jpg";
import morteImg from "./Assets/mortepasolini.jpg";

export default function PasoliniExperience() {
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState("hero");
  const [expandedWorks, setExpandedWorks] = useState({});


  // Gestione dinamica dell'effetto Navbar allo scroll
  useEffect(() => { 
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);

      // Rilevamento della sezione attiva per i pallini laterali
      const sections = ["hero", "biografia", "poetica", "opere", "finale"];
      const scrollPosition = window.scrollY + 200;

      for (const section of sections) {
        const el = document.getElementById(section);
        if (el && scrollPosition >= el.offsetTop && scrollPosition < el.offsetTop + el.offsetHeight) {
          setActiveSection(section);
          break;
        }
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  
  const biography = [
  {
    title: "Nascita e formazione",
    year: "1922–1942",
    text: "Pier Paolo Pasolini nasce il 5 marzo 1922 a Bologna in una famiglia della piccola borghesia italiana. Il padre, Carlo Alberto Pasolini, era un ufficiale dell’esercito, mentre la madre, Susanna Colussi, proveniva dal Friuli. Proprio il legame con la madre e con il mondo friulano influenzò profondamente la sensibilità culturale e poetica di Pasolini. Durante l’infanzia e l’adolescenza la famiglia si trasferì spesso a causa del lavoro del padre, ma il Friuli rimase per lui un luogo fondamentale, associato alla semplicità del mondo contadino e alle tradizioni popolari.Fin da giovane Pasolini mostrò un grande interesse per la letteratura, la pittura e la poesia. Studiò all’Università di Bologna, dove si laureò in Lettere e iniziò a frequentare ambienti culturali e intellettuali. Gli anni della sua formazione coincisero con il periodo del Fascismo e della Seconda guerra mondiale, eventi che influenzarono profondamente il suo pensiero politico e sociale.",
    color: "from-amber-500/20 to-zinc-900",
    image: nascitaFormazioneImg,
  },
  {
    title: "Il dopoguerra",
    year: "1943–1955",
    text: "La fine della guerra rappresentò per Pasolini un momento di grande cambiamento personale e culturale. Dopo il conflitto visse per alcuni anni in Friuli, dove insegnò e iniziò a dedicarsi con maggiore continuità alla scrittura. In questo periodo si avvicinò al marxismo e partecipò attivamente alla vita politica e culturale locale, convinto che la cultura dovesse avere anche una funzione civile e sociale. Il dopoguerra italiano era caratterizzato da profonde difficoltà economiche e sociali, ma anche da un forte desiderio di ricostruzione. Pasolini osservò con attenzione queste trasformazioni, sviluppando un interesse particolare per il mondo popolare e contadino, che considerava autentico e non ancora corrotto dalla modernità e dal consumismo.",
    color: "from-blue-500/20 to-zinc-900",
    image: dopoguerraImg,
  },
  {
    title: "Roma e le borgate",
    year: "1955–1970",
    text: "Negli anni Cinquanta Pasolini si trasferì insieme alla madre a Roma. Qui entrò in contatto con le periferie urbane e con il mondo delle borgate romane, ambienti segnati dalla povertà, dall’emarginazione e dalla mancanza di prospettive sociali. Questo universo umano lo colpì profondamente e divenne il centro della sua narrativa e del suo cinema. Pasolini vedeva nei ragazzi delle borgate una forma di autenticità e vitalità che, secondo lui, la società borghese stava perdendo. Attraverso opere come Ragazzi di vita e Una vita violenta raccontò la quotidianità difficile di questi giovani, utilizzando un linguaggio realistico e vicino al parlato popolare.",
    color: "from-red-500/20 to-zinc-900",
    image: borgateImg,
  },
  {
    title: "Morte",
    year: "1975",
    text: "La morte di Pier Paolo Pasolini avvenne nella notte tra l’1 e il 2 novembre 1975 a Ostia, in circostanze che ancora oggi suscitano dubbi e discussioni. Il suo corpo venne ritrovato in una zona periferica della città e l’episodio fu inizialmente attribuito a un’aggressione compiuta da un giovane, Giuseppe Pelosi, che confessò l’omicidio.",
    color: "from-zinc-500/20 to-zinc-900",
    image: morteImg,
  },
];
  const works = [
    {
      title: "Ragazzi di vita",
      year: "1955",
      desc: "Romanzo che racconta la vita difficile dei giovani delle borgate romane.",
      themes: "Povertà, emarginazione, realtà sociale",
      cover: ragazziDiVita,
      fullText: "Il romanzo Ragazzi di vita rappresenta uno dei testi più importanti della narrativa italiana del dopoguerra. Ambientato nelle periferie romane, racconta la vita di giovani sottoproletari che vivono ai margini della società, tra povertà, espedienti e mancanza di prospettive.\n\nL'opera non ha una trama tradizionale, ma è costruita attraverso episodi che mostrano la quotidianità dura e frammentata dei protagonisti. Pasolini non giudica i personaggi, ma li osserva con uno sguardo insieme realistico e partecipe.\n\nIl linguaggio è uno degli elementi più innovativi: l'uso del dialetto romanesco e del parlato popolare rompe con la tradizione letteraria precedente e conferisce autenticità al racconto. Il romanzo è anche una denuncia sociale della marginalità e dell'abbandono delle periferie."
    },
    {
      title: "Una vita violenta",
      year: "1959",
      desc: "Opera che mostra il degrado sociale e morale dell'Italia del dopoguerra.",
      themes: "Violenza, società, trasformazione urbana",
      cover: unaVitaViolenta,
      fullText: "In Una vita violenta Pasolini approfondisce ulteriormente il tema del sottoproletariato romano. Il protagonista vive un percorso di crescita che lo porta a confrontarsi con la propria condizione sociale e con la possibilità di un riscatto.\n\nRispetto al romanzo precedente, qui emerge con maggiore forza una dimensione ideologica: Pasolini analizza le dinamiche sociali e politiche che determinano la vita degli individui, mostrando come la povertà influenzi profondamente le scelte personali.\n\nIl romanzo mette in evidenza il conflitto tra desiderio di cambiamento e determinismo sociale, sottolineando la difficoltà di uscire da condizioni di marginalità."
    },
    {
      title: "Le ceneri di Gramsci",
      year: "1957",
      desc: "Raccolta poetica che riflette sul rapporto tra intellettuale, popolo e politica.",
      themes: "Impegno civile, crisi ideologica, poesia",
      cover: gramunciPasolini,
      fullText: "Il Vangelo secondo Matteo rappresenta una delle opere cinematografiche più significative di Pasolini. Il regista sceglie di trasporre fedelmente il testo evangelico, ma lo fa attraverso una rappresentazione essenziale, priva di spettacolarizzazione.\n\nLa figura di Cristo è interpretata come quella di un rivoluzionario umano e spirituale, vicino ai poveri e agli oppressi. Questo approccio rende il film profondamente innovativo rispetto alla tradizione cinematografica religiosa.\n\nL'opera unisce realismo e spiritualità, mostrando il sacro attraverso volti e ambienti concreti. Il risultato è un film che supera la dimensione religiosa tradizionale per diventare una riflessione universale sulla giustizia e sull'umanità."
    }, 
  ];

  return (
    <div className="bg-[#0a0a0a] text-zinc-100 min-h-screen overflow-x-hidden font-serif antialiased selection:bg-amber-500 selection:text-black">
      
      {/* NAVBAR DINAMICA */}
      <header className={`fixed top-0 left-0 w-full z-50 transition-all duration-500 ${scrolled ? "backdrop-blur-xl bg-black/70 py-4 border-b border-white/5" : "bg-transparent py-6"}`}>
        <div className="max-w-7xl mx-auto px-8 flex justify-between items-center">
          <h1 className="text-2xl font-light tracking-widest text-zinc-100 hover:text-amber-400 transition duration-300 cursor-pointer">
            P. P. Pasolini
          </h1>

          <nav className="hidden md:flex gap-8 text-xs uppercase tracking-[0.25em] text-zinc-400">
            {["hero", "biografia", "poetica", "opere", "finale"].map((item) => (
              <a 
                key={item} 
                href={`#${item}`} 
                className={`hover:text-amber-400 transition-colors duration-300 relative py-1 ${activeSection === item ? "text-amber-400" : ""}`}
              >
                {item === "finale" ? "Conclusione" : item}
                {activeSection === item && (
                  <span className="absolute bottom-0 left-0 w-full h-[1px] bg-amber-400 animate-pulse" />
                )}
              </a>
            ))}
          </nav>
        </div>
      </header>

      {/* HERO SECTION CON IMMAGINE E SFUMATURE */}
      <section
        id="hero"
        className="relative min-h-screen flex items-center justify-start overflow-hidden bg-black"
        style={{
          backgroundImage: "url('/PierPaoloPasolini.jpeg')",
          backgroundSize: 'cover',
          backgroundPosition: 'center 20%',
          backgroundAttachment: 'fixed'
        }}
      >
        {/* Overlay a gradiente per simulare la profondità del mockup */}
        <div className="absolute inset-0 bg-gradient-to-r from-black via-black/70 to-transparent z-10" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#0a0a0a] via-transparent to-black/50 z-10" />

        <div className="relative z-20 max-w-7xl mx-auto px-8 w-full py-32 flex items-center justify-between gap-12">
          <div className="max-w-3xl animate-fadeIn flex-shrink-0">
            <p className="uppercase tracking-[0.5em] text-amber-500/80 mb-6 text-xs md:text-sm font-sans font-medium">
              Poeta, scrittore, regista, intellettuale
            </p>

            <h1 className="text-6xl md:text-[7.5rem] leading-[0.85] font-light tracking-tighter text-zinc-100">
              Pier Paolo
              <br />
              <span className="font-normal text-white">Pasolini</span>
            </h1>

            <div className="w-20 h-[1px] bg-amber-500/60 my-10" />

            <p className="text-zinc-400 text-lg md:text-xl leading-relaxed max-w-xl font-sans font-light">
              Una delle voci più lucide e scomode del Novecento italiano. Un artista che ha saputo raccontare il mondo con poesia, cinema e impegno civile.
            </p>

            <blockquote className="mt-12 border-l border-amber-500/40 pl-6 italic text-zinc-300 text-xl md:text-2xl font-light max-w-lg">
              “Io so. Ma non ho le prove.”
              <span className="block text-xs uppercase tracking-widest text-zinc-500 mt-4 not-italic font-sans">
                — Romanzo delle stragi, 1974
              </span>
            </blockquote>
          </div>

          {/* IMMAGINE CIRCOLARE A DESTRA */}
          <div className="hidden lg:flex items-center justify-center flex-1">
            <img 
              src={pierPaolo} 
              alt="Pier Paolo Pasolini" 
              className="w-80 h-80 rounded-full object-cover border-4 border-amber-500/40 shadow-2xl hover:border-amber-400 transition-colors duration-300 flex-shrink-0"
            />
          </div>
        </div>
        <div className="absolute right-8 top-1/2 -translate-y-1/2 z-30 hidden lg:flex flex-col gap-4">
          {["hero", "biografia", "poetica", "opere", "analisi", "finale"].map((item) => (
            <a 
              key={item}
              href={`#${item}`} 
              className={`w-2 h-2 rounded-full transition-all duration-500 border ${activeSection === item ? "bg-amber-400 border-amber-400 scale-125" : "border-white/20 bg-transparent hover:border-white/60"}`}
            />
          ))}
        </div>
      </section>

{/* BIOGRAFIA CON CARDS ESPANDIBILI */}
<div className="grid md:grid-cols-2 xl:grid-cols-4 gap-8">
  {biography.map((item, i) => (
    <div
      key={i}
      onClick={() =>
        setExpandedWorks(prev => ({
          ...prev,
          [`bio-${i}`]: !prev[`bio-${i}`],
        }))
      }
      className="group relative overflow-hidden rounded-3xl border border-white/[0.06] bg-zinc-900/30 backdrop-blur-xl transition-all duration-500 hover:-translate-y-3 hover:border-amber-500/30 cursor-pointer min-h-[340px]"
    >

      {/* ===================== */}
      {/* CARD CHIUSA */}
      {/* ===================== */}
      {!expandedWorks[`bio-${i}`] && (
        <div className="absolute inset-0">

          {/* IMMAGINE */}
          <img
            src={item.image}
            alt={item.title}
            className="absolute inset-0 w-full h-full object-cover"
          />

          {/* OVERLAY GRADIENT */}
          <div className={`absolute inset-0 bg-gradient-to-br ${item.color}`} />

          {/* OVERLAY NERO */}
          <div className="absolute inset-0 bg-black/65 group-hover:bg-black/55 transition-all duration-500" />

          {/* TESTO */}
          <div className="relative z-10 h-full p-8 flex flex-col justify-end">
            <span className="text-amber-500/70 text-xs tracking-[0.3em] uppercase font-sans">
              {item.year}
            </span>

            <h3 className="text-3xl font-light text-white mt-3 leading-tight group-hover:text-amber-400 transition-colors duration-300">
              {item.title}
            </h3>
          </div>
        </div>
      )}

      {/* ===================== */}
      {/* CARD APERTA */}
      {/* ===================== */}
      {expandedWorks[`bio-${i}`] && (
        <div className="relative z-10 p-8 flex flex-col justify-between min-h-[340px]">

          <div>
            <span className="text-amber-500/70 text-xs tracking-[0.3em] uppercase font-sans">
              {item.year}
            </span>

            <h3 className="text-3xl font-light text-white mt-3 mb-6 leading-tight">
              {item.title}
            </h3>

            <div className="w-12 h-[1px] bg-amber-500/40 mb-6" />

            <p className="text-zinc-400 font-sans font-light leading-relaxed text-sm">
              {item.text}
            </p>
          </div>

          <div className="mt-10 pt-5 border-t border-white/[0.05]">
            <span className="text-[10px] uppercase tracking-[0.25em] text-zinc-600 font-sans">
              Pier Paolo Pasolini
            </span>
          </div>

        </div>
      )}

    </div>
  ))}
</div>
      {/* POETICA */}
      <section id="poetica" className="relative py-36 bg-zinc-950 border-t border-white/5">
        <div className="max-w-7xl mx-auto px-8 grid md:grid-cols-2 gap-16 items-center">
          <div>
            <p className="uppercase tracking-[0.3em] text-amber-500/80 mb-4 text-xs font-sans font-medium">
              Visione
            </p>
            <h2 className="text-4xl md:text-5xl leading-tight font-light text-white">
              Una scrittura <br />
              <span className="italic text-amber-400 font-normal">controcorrente</span>
            </h2>
            <p className="mt-8 text-zinc-400 font-sans font-light leading-relaxed">
              Pasolini non ha mai cercato il consenso. Ha usato la parola e l'immagine filmica come bisturi per analizzare le mutazioni antropologiche dell'Italia.
            </p>
          </div>

          <div className="space-y-8 font-sans font-light">
            <div className="p-6 rounded-xl border border-white/[0.04] bg-white/[0.01] hover:bg-white/[0.03] transition">
              <h3 className="text-lg font-normal text-amber-400 font-serif mb-2">Temi principali</h3>
              <p className="text-zinc-400 text-sm leading-relaxed">
                Il degrado delle periferie storiche, la scomparsa della cultura contadina rimpiazzata dall'omologazione consumistica.
              </p>
            </div>

            <div className="p-6 rounded-xl border border-white/[0.04] bg-white/[0.01] hover:bg-white/[0.03] transition">
              <h3 className="text-lg font-normal text-amber-400 font-serif mb-2">Lo Stile</h3>
              <p className="text-zinc-400 text-sm leading-relaxed">
                Un raffinato plurilinguismo che intreccia il dialetto friulano o il romanesco delle borgate alla lingua letteraria più elevata.
              </p>
            </div>

            <blockquote className="border-l border-red-500/50 pl-6 italic text-red-200/80 font-serif text-lg py-2 bg-red-950/10 rounded-r-lg">
              “Io sono una forza del passato. Solo nella tradizione è il mio amore.”
            </blockquote>
          </div>
        </div>
      </section>

      {/* OPERE (LE CARD DEL MOCKUP) */}
      <section id="opere" className="py-36 bg-[#0a0a0a] border-t border-white/5">
        <div className="max-w-7xl mx-auto px-8">
          <div className="mb-20">
            <p className="uppercase tracking-[0.3em] text-amber-500/80 mb-3 text-xs font-sans font-medium">
              Produzione
            </p>
            <h2 className="text-4xl md:text-5xl font-light text-white tracking-tight">
              Le opere fondamentali
            </h2>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            {works.map((work, i) => (
              <div
                key={i}
                onClick={() => setExpandedWorks(prev => ({ ...prev, [i]: !prev[i] }))}
                className="group rounded-2xl bg-zinc-900/30 border border-white/[0.05] p-8 hover:bg-zinc-900/60 hover:border-amber-500/20 transition-all duration-500 hover:-translate-y-2 flex flex-col justify-between min-h-[380px] cursor-pointer relative overflow-hidden"
                style={{
                  backgroundImage: !expandedWorks[i] ? `url(${work.cover})` : 'none',
                  backgroundSize: 'cover',
                  backgroundPosition: 'center'
                }}
              >
                {/* Overlay scuro solo quando la copertina è visibile */}
                {!expandedWorks[i] && (
                  <div className="absolute inset-0 bg-black/70 group-hover:bg-black/80 transition-colors duration-300 z-0" />
                )}

                {/* Titolo sempre visibile */}
                <div className="relative z-10">
                  {!expandedWorks[i] && (
                    <h3 className="text-2xl font-light text-white group-hover:text-amber-400 transition-colors duration-300">
                      {work.title}
                    </h3>
                  )}
                </div>

                {/* Testo completo visibile solo quando la card è espansa */}
                {expandedWorks[i] && (
                  <div className="relative z-10 space-y-4">
                    <span className="text-zinc-500 font-sans text-xs tracking-widest block">
                      {work.year} — ROMANZO
                    </span>
                    <h3 className="text-2xl font-light text-white">
                      {work.title}
                    </h3>
                    <div className="space-y-4 text-zinc-400 font-sans font-light text-sm leading-relaxed">
                      {work.fullText.split('\n\n').map((paragraph, idx) => (
                        <p key={idx}>{paragraph}</p>
                      ))}
                    </div>
                  </div>
                )}

                {expandedWorks[i] && (
                  <div className="relative z-10 mt-8 border-t border-white/[0.06] pt-5 font-sans">
                    <p className="text-amber-500/60 text-xs uppercase tracking-widest mb-1 font-medium">
                      Focus
                    </p>
                    <p className="text-zinc-500 text-xs font-light">
                      {work.themes}
                    </p>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

    

      {/* RIFLESSIONE PERSONALE */}
      <section className="py-36 bg-black border-t border-white/5">
        <div className="max-w-4xl mx-auto px-8">
          <div className="mb-16 text-center">
            <p className="uppercase tracking-[0.3em] text-amber-500/80 mb-3 text-xs font-sans font-medium">
              Significato e Attualità
            </p>
            <h2 className="text-4xl md:text-5xl font-light tracking-tight text-white">
              Perché Pasolini <br />
              <span className="text-amber-400 italic font-normal">rimane ancora moderno</span>
            </h2>
          </div>

          <div className="space-y-8 text-zinc-300 font-sans font-light">
            <p className="text-lg leading-relaxed">
              Studiare Pasolini significa comprendere non solo un autore, ma anche una parte importante della storia italiana del Novecento. Le sue opere mostrano una società piena di contraddizioni e invitano il lettore a riflettere sui problemi sociali, culturali e morali che permeano il nostro mondo.
            </p>

            <div className="grid md:grid-cols-3 gap-6">
              <div className="p-6 rounded-xl border border-amber-500/20 bg-amber-950/10">
                <h3 className="text-amber-400 font-serif text-lg mb-3">Coraggio civile</h3>
                <p className="text-zinc-400 text-sm leading-relaxed">
                  Ciò che rende Pasolini moderno è il suo coraggio nel dire ciò che pensava, anche quando le sue idee erano scomode o impopolari.
                </p>
              </div>

              <div className="p-6 rounded-xl border border-amber-500/20 bg-amber-950/10">
                <h3 className="text-amber-400 font-serif text-lg mb-3">Pensiero critico</h3>
                <p className="text-zinc-400 text-sm leading-relaxed">
                  Attraverso i suoi libri e film ci insegna l'importanza del pensiero critico e della libertà di espressione in una società complessa.
                </p>
              </div>

              <div className="p-6 rounded-xl border border-amber-500/20 bg-amber-950/10">
                <h3 className="text-amber-400 font-serif text-lg mb-3">Attenzione agli emarginati</h3>
                <p className="text-zinc-400 text-sm leading-relaxed">
                  La sua attenzione verso gli emarginati e la critica alla società consumistica rendono le sue opere significative ancora oggi.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SEZIONE FONTI */}
      <section className="py-36 bg-zinc-950 border-t border-white/5">
        <div className="max-w-4xl mx-auto px-8">
          <div className="mb-16">
            <p className="uppercase tracking-[0.3em] text-amber-500/80 mb-3 text-xs font-sans font-medium">
              Riferimenti
            </p>
            <h2 className="text-4xl md:text-5xl font-light tracking-tight text-white">
              Fonti e risorse
            </h2>
            <div className="w-12 h-[1px] bg-amber-500/40 mt-6" />
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            <div className="space-y-4">
              <div className="p-6 rounded-xl border border-white/[0.05] bg-white/[0.01] hover:bg-white/[0.03] transition">
                <h3 className="text-amber-400 font-serif text-lg mb-2">Studi e Biografie</h3>
                <ul className="text-zinc-400 font-sans font-light text-sm space-y-2 leading-relaxed">
                  <li>• Libri di letteratura italiana contemporanea</li>
                  <li>• Biografie e saggi critici su Pasolini</li>
                  <li>• Materiali didattici online dedicati alla letteratura del Novecento</li>
                </ul>
              </div>

              <div className="p-6 rounded-xl border border-white/[0.05] bg-white/[0.01] hover:bg-white/[0.03] transition">
                <h3 className="text-amber-400 font-serif text-lg mb-2">Documentazione</h3>
                <ul className="text-zinc-400 font-sans font-light text-sm space-y-2 leading-relaxed">
                  <li>• Enciclopedia Treccani</li>
                  <li>• Appunti scolastici universitari</li>
                  <li>• Archivi digitali di letteratura</li>
                </ul>
              </div>
            </div>

            <div className="p-6 rounded-xl border border-white/[0.05] bg-white/[0.01] hover:bg-white/[0.03] transition h-fit">
              <h3 className="text-amber-400 font-serif text-lg mb-4">Per approfondire</h3>
              <p className="text-zinc-400 font-sans font-light text-sm leading-relaxed mb-4">
                Questo sito rappresenta un'analisi storico-letteraria di Pier Paolo Pasolini, uno dei maggiori intellettuali italiani. Le informazioni presenti provengono da fonti accademiche e critiche affidabili.
              </p>
              <p className="text-zinc-500 font-sans font-light text-xs italic">
                Per una ricerca approfondita, consigliamo di consultare le monografie dedicate all'autore e gli studi specialistici sulla letteratura e il cinema italiano del Novecento.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CONCLUSIONE / FOOTER ELGANTE */}
      <section id="finale" className="relative py-32 overflow-hidden border-t border-white/5">
        <div className="absolute inset-0 bg-gradient-to-b from-black to-zinc-950 z-0" />

        <div className="relative z-10 max-w-4xl mx-auto text-center px-8">
          <span className="text-5xl text-amber-500/30 block mb-6 font-serif">“</span>

          <h2 className="text-2xl md:text-4xl font-light leading-relaxed text-zinc-200 tracking-tight">
            Pasolini resta un testimone ineludibile, capace di proiettare la sua luce critica sulle contraddizioni del nostro tempo.
          </h2>

          <div className="w-8 h-[1px] bg-zinc-800 mx-auto my-12" />

          <div className="font-sans text-xs text-zinc-600 uppercase tracking-[0.25em] space-y-3 font-light">
            <p>Archivio Digitale • React + Tailwind CSS Platform</p>
            <p className="text-zinc-700">© {new Date().getFullYear()} — Analisi Storico-Letteraria</p>
          </div>
        </div>
      </section>
    </div>
  );
}
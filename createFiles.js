const fs = require('fs');
const path = require('path');

// Crea struttura di directory e file
const createProjectStructure = () => {
  const baseDir = __dirname;
  
  // Array di file da creare con il loro contenuto
  const files = [
    {
      path: 'src/data/pasoliniData.js',
      content: `export const biographyEvents = [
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
};`
    }
  ];

  files.forEach(file => {
    const filePath = path.join(baseDir, file.path);
    const fileDir = path.dirname(filePath);
    
    // Crea directory se non esiste
    if (!fs.existsSync(fileDir)) {
      fs.mkdirSync(fileDir, { recursive: true });
    }
    
    // Scrivi il file
    fs.writeFileSync(filePath, file.content, 'utf8');
    console.log(`Created: ${file.path}`);
  });
};

createProjectStructure();

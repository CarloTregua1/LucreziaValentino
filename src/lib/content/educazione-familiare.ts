// Content of the "Percorso di educazione finanziaria e autonomia economica
// familiare" page, from Lucrezia's prototype (December 2026).
//
// Prices are NOT here: each percorso is a servizio in Firestore, and the page
// reads priceCents from it so what it shows is what Stripe charges.
// scripts/seed-educazione-familiare.mjs creates those servizi and repeats the
// program as HTML in their descriptions; keep the two in step.

export const PERCORSI_PAGE_PATH = "/educazione-finanziaria-familiare";

/** Guest checkout for a percorso; cancelling returns to this page. */
export function buyHref(slug: string, gift = false): string {
  const q = new URLSearchParams({ da: PERCORSI_PAGE_PATH });
  if (gift) q.set("regalo", "1");
  return `/acquista/${slug}?${q}`;
}

export interface Percorso {
  slug: string;
  name: string;
  subtitle: string;
  /** "5 incontri · 7,5 ore" */
  hours: string;
  desc: string;
  /** Meeting length and materials, shown above the program. */
  intro: string;
  /** The full, ordered program. */
  program: string[];
  /** The four bullets on the card. */
  highlights: string[];
  badge: string;
  featured?: boolean;
  image: string;
}

const ESSENZA_PROGRAM = [
  "Fotografia iniziale e obiettivi",
  "Bilancio e registro delle spese",
  "Mappatura degli impegni e scadenze",
  "Priorità e pianificazione",
  "Verifica e piano operativo di sintesi",
];

const ARMONIA_PROGRAM = [
  "Situazione iniziale e obiettivi",
  "Bilancio e diario delle spese",
  "Impegni e scadenze",
  "Priorità e responsabilità condivise",
  "Pianificazione di cassa e scenari",
  "Verifica finale e piano operativo a 90 giorni",
];

const EVOLUZIONE_PROGRAM = [
  ...ARMONIA_PROGRAM,
  "Verifica a 30 giorni (1 ora)",
  "Revisione a 60 giorni (1 ora)",
];

const ORIZZONTE_PROGRAM = [...EVOLUZIONE_PROGRAM, "Verifica conclusiva a 90 giorni (1 ora)"];

const COMPLETO_INTRO =
  "Incontri iniziali da 2 ore. Kit operativo completo, esercitazioni e piano personalizzato.";

export const PERCORSI: Percorso[] = [
  {
    slug: "percorso-essenza",
    name: "Essenza",
    subtitle: "Conoscere per scegliere",
    hours: "5 incontri · 7,5 ore",
    desc: "Costruisci le basi della gestione economica familiare.",
    intro: "Incontri da 90 minuti. Materiali essenziali e bilancio.",
    program: ESSENZA_PROGRAM,
    highlights: ESSENZA_PROGRAM.slice(0, 4),
    badge: "Percorso personalizzato",
    image: "/images/servizi/percorso-essenza.jpeg",
  },
  {
    slug: "percorso-armonia",
    name: "Armonia",
    subtitle: "Organizzare per pianificare",
    hours: "6 incontri · 12 ore",
    desc: "Costruisci un metodo personalizzato per la tua famiglia.",
    intro: COMPLETO_INTRO,
    program: ARMONIA_PROGRAM,
    highlights: ARMONIA_PROGRAM.slice(0, 4),
    badge: "Formula completa",
    featured: true,
    image: "/images/servizi/percorso-armonia.jpeg",
  },
  {
    slug: "percorso-evoluzione",
    name: "Evoluzione",
    subtitle: "Crescere con metodo",
    hours: "8 incontri · 14 ore",
    desc: "Consolida i cambiamenti con due verifiche successive.",
    intro: COMPLETO_INTRO,
    program: EVOLUZIONE_PROGRAM,
    highlights: [
      "Tutto il percorso completo",
      "Verifiche a 30 e 60 giorni",
      "Aggiornamento del piano operativo",
    ],
    badge: "Percorso personalizzato",
    image: "/images/servizi/percorso-evoluzione.jpeg",
  },
  {
    slug: "percorso-orizzonte",
    name: "Orizzonte",
    subtitle: "Progettare per il futuro",
    hours: "9 incontri · 15 ore",
    desc: "Mantieni un accompagnamento programmato nel trimestre.",
    intro: COMPLETO_INTRO,
    program: ORIZZONTE_PROGRAM,
    highlights: [
      "Tutto il percorso completo",
      "Verifiche a 30 e 60 giorni",
      "Verifica a 90 giorni",
      "Aggiornamento del piano operativo",
    ],
    badge: "Percorso personalizzato",
    image: "/images/servizi/percorso-orizzonte.jpeg",
  },
];

export function percorsoBySlug(slug: string): Percorso | undefined {
  return PERCORSI.find((p) => p.slug === slug);
}

/**
 * Lucrezia's rule (December 2026): the percorsi are paid only by card through
 * Stripe or in three instalments with Klarna. Every other servizio keeps the
 * Dashboard's payment method configuration (PayPal included), so a percorso
 * session lists its methods explicitly instead. Card wallets (Apple Pay,
 * Google Pay) ride on "card".
 */
export const PERCORSO_PAYMENT_METHODS = ["card", "klarna"] as const;

export function isPercorsoSlug(slug: string): boolean {
  return PERCORSI.some((p) => p.slug === slug);
}

export const CONFRONTO: Array<{ label: string; values: [string, string, string, string] }> = [
  { label: "Incontri", values: ["5", "6", "8", "9"] },
  { label: "Ore", values: ["7,5", "12", "14", "15"] },
  { label: "Bilancio familiare", values: ["Sì", "Sì", "Sì", "Sì"] },
  { label: "Kit completo", values: ["Materiali essenziali", "Sì", "Sì", "Sì"] },
  { label: "Monitoraggio", values: ["—", "—", "30, 60 giorni", "30, 60, 90 giorni"] },
];

export const ADATTO_SE = [
  "Volete organizzare il bilancio e le spese quotidiane.",
  "Avete impegni finanziari da comprendere e pianificare.",
  "Desiderate condividere le responsabilità economiche.",
  "Volete ridurre la dipendenza dagli aiuti familiari, ove possibile.",
  "Desiderate prevenire difficoltà e preparare il futuro.",
];

export const FASI = [
  { title: "Conoscere", text: "Ricostruire la situazione economica e individuare priorità." },
  {
    title: "Organizzare",
    text: "Costruire il bilancio, pianificare scadenze e sperimentare nuove abitudini.",
  },
  {
    title: "Consolidare",
    text: "Elaborare un piano operativo e, ove previsto, monitorare i progressi.",
  },
];

export const FAQ: Array<{ id?: string; q: string; a: string }> = [
  {
    q: "Il prezzo è per persona o per coppia?",
    a: "Il prezzo si riferisce all'intera coppia.",
  },
  {
    id: "faq-incontri",
    q: "Come si svolgono gli incontri?",
    a: "Online, in diretta tramite Google Meet, con un calendario concordato. Gli incontri non vengono registrati. Il colloquio gratuito permette di valutare la formula più adatta.",
  },
  {
    q: "Il servizio risolve i debiti?",
    a: "No. È un percorso educativo, non sostituisce consulenza legale, fiscale, psicologica o in materia di investimenti. Se necessario, orienta verso professionisti competenti.",
  },
  {
    q: "Posso regalare il percorso?",
    a: "Sì, tramite voucher personalizzato. L'attivazione richiede l'adesione volontaria dei beneficiari; validità e condizioni vengono concordate al momento dell'attivazione.",
  },
  {
    q: "Posso pagare a rate?",
    a: "Sì, in tre rate con Klarna, subordinatamente alla disponibilità del servizio e all'approvazione del gestore. In alternativa puoi pagare in un'unica soluzione con carta tramite Stripe.",
  },
  {
    id: "faq-riservatezza",
    q: "Le informazioni personali sono riservate?",
    a: "Sì. Le informazioni condivise durante gli incontri non vengono comunicate ad altri, nemmeno a chi ha acquistato il percorso, senza il consenso degli interessati, fatti salvi gli obblighi di legge.",
  },
];

export interface HighlightDialog {
  label: string;
  subtitle: string;
  /** Paragraphs before the list. */
  intro: string[];
  bullets?: string[];
  /** Paragraphs after the list. */
  outro?: string[];
  /** Closing sentences linking the general and the percorsi privacy notices (Riservatezza only). */
  privacyLink?: boolean;
}

/**
 * The strip under the hero: each item opens a dialog with Lucrezia's text
 * (email of 12 December 2026), kept word for word.
 */
export const HIGHLIGHTS_STRIP: HighlightDialog[] = [
  {
    label: "Incontri online",
    subtitle: "Flessibilità e accompagnamento personalizzato",
    intro: [
      "Gli incontri si svolgono online, in diretta, attraverso appuntamenti riservati alla coppia, programmati in funzione delle esigenze lavorative e familiari dei partecipanti.",
      "Ogni sessione integra momenti di confronto, approfondimenti, esercitazioni pratiche e strumenti di pianificazione, con un approccio personalizzato finalizzato allo sviluppo di competenze concrete e di una progressiva autonomia economica.",
    ],
  },
  {
    label: "Prezzi per coppia",
    subtitle: "Trasparenza e chiarezza",
    intro: [
      "Tutti gli importi indicati si riferiscono all'intera coppia e comprendono gli incontri, le attività e i materiali operativi previsti dal programma selezionato.",
      "Le formule Evoluzione e Orizzonte includono anche incontri di verifica programmati, finalizzati a consolidare le competenze acquisite e a favorire la continuità del percorso.",
      "È possibile effettuare il pagamento in un'unica soluzione tramite Stripe oppure in tre rate tramite Klarna, subordinatamente alla disponibilità del servizio e all'approvazione del gestore.",
    ],
  },
  {
    label: "Materiali operativi",
    subtitle: "Dalla conoscenza all'autonomia",
    intro: [
      "Il percorso è accompagnato da strumenti didattici e operativi progettati per tradurre le conoscenze acquisite in comportamenti concreti e applicabili nella vita quotidiana.",
      "In funzione del programma selezionato, vengono messi a disposizione:",
    ],
    bullets: [
      "Modelli di bilancio familiare.",
      "Registri delle entrate e delle uscite.",
      "Schede di analisi delle abitudini di spesa.",
      "Prospetti degli impegni finanziari e delle scadenze.",
      "Strumenti per la pianificazione economica e il risparmio.",
      "Schede per la definizione degli obiettivi familiari.",
      "Piani d'azione personalizzati.",
      "Schede di verifica dei progressi, ove previste.",
    ],
    outro: [
      "I materiali rimangono a disposizione dei partecipanti anche al termine del percorso, per favorire la continuità e l'applicazione autonoma del metodo acquisito.",
    ],
  },
  {
    label: "Riservatezza",
    subtitle: "Fiducia, rispetto e tutela della persona",
    intro: [
      "Ogni percorso si sviluppa in un contesto professionale, riservato, accogliente e non giudicante, nel pieno rispetto delle esperienze personali e delle specificità di ciascuna famiglia.",
      "Le informazioni di natura personale, economica e familiare condivise durante gli incontri sono trattate nel rispetto della riservatezza professionale e della normativa applicabile in materia di protezione dei dati personali.",
      "Anche qualora il percorso venga acquistato da un familiare o da una terza persona, le informazioni condivise durante gli incontri non saranno comunicate all'acquirente senza il consenso degli interessati, fatti salvi gli obblighi di legge.",
      "L'ascolto, la fiducia reciproca, il rispetto e l'autonomia decisionale rappresentano i principi fondamentali dell'accompagnamento.",
    ],
    privacyLink: true,
  },
];

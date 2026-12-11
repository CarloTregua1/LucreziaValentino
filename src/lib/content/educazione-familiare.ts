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
    a: "Online, in diretta, con un calendario concordato. Il colloquio gratuito permette di valutare la formula più adatta.",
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
    a: "Sì, con Klarna, quando disponibile e secondo le condizioni del gestore. Puoi pagare in un'unica soluzione con carta o PayPal.",
  },
  {
    id: "faq-riservatezza",
    q: "Le informazioni personali sono riservate?",
    a: "Sì; eventuali informazioni a familiari richiedono il consenso dei partecipanti.",
  },
];

/** The strip under the hero: each item jumps to where the page explains it. */
export const HIGHLIGHTS_STRIP = [
  { label: "Incontri online", target: "faq-incontri" },
  { label: "Prezzi per coppia", target: "percorsi" },
  { label: "Materiali operativi", target: "confronto" },
  { label: "Riservatezza", target: "faq-riservatezza" },
];

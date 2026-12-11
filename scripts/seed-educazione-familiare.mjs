// Seed the four percorsi of "Educazione finanziaria familiare" into Firestore.
// Usage: node --env-file=.env scripts/seed-educazione-familiare.mjs [--draft]
//
// Four separate servizi sharing one category, because a servizio carries
// exactly one priceCents. The page /educazione-finanziaria-familiare reads
// their prices; its copy and the program live in
// src/lib/content/educazione-familiare.ts — keep the descriptions below in
// step with it. Re-running upserts by slug and keeps createdAt.
//
// --draft creates/updates them unpublished (not buyable, not listed).
//
// Falls back to .env.local if the environment isn't already populated.

import { initializeApp, cert, getApps } from "firebase-admin/app";
import { getFirestore } from "firebase-admin/firestore";
import { readFileSync } from "fs";
import { resolve, dirname } from "path";
import { fileURLToPath } from "url";

const __dirname = dirname(fileURLToPath(import.meta.url));

if (!process.env.FIREBASE_ADMIN_PROJECT_ID) {
  const envPath = resolve(__dirname, "../.env.local");
  const env = readFileSync(envPath, "utf8");
  for (const line of env.split("\n")) {
    const eqIdx = line.indexOf("=");
    if (eqIdx === -1) continue;
    const key = line.slice(0, eqIdx).trim();
    let val = line.slice(eqIdx + 1).trim();
    if ((val.startsWith('"') && val.endsWith('"')) || (val.startsWith("'") && val.endsWith("'"))) {
      val = val.slice(1, -1);
    }
    val = val.replace(/\\n/g, "\n");
    if (key) process.env[key] = val;
  }
}

if (!getApps().length) {
  initializeApp({
    credential: cert({
      projectId: process.env.FIREBASE_ADMIN_PROJECT_ID,
      clientEmail: process.env.FIREBASE_ADMIN_CLIENT_EMAIL,
      privateKey: process.env.FIREBASE_ADMIN_PRIVATE_KEY?.replace(/\\n/g, "\n"),
    }),
  });
}

const db = getFirestore();


const STATUS = process.argv.includes("--draft") ? "draft" : "published";
const CATEGORY = "Educazione finanziaria familiare";
const PAGE = "/educazione-finanziaria-familiare";

const list = (items) => "<ol>" + items.map((i) => `<li>${i}</li>`).join("") + "</ol>";

const ESSENZA = [
  "Fotografia iniziale e obiettivi",
  "Bilancio e registro delle spese",
  "Mappatura degli impegni e scadenze",
  "Priorità e pianificazione",
  "Verifica e piano operativo di sintesi",
];
const ARMONIA = [
  "Situazione iniziale e obiettivi",
  "Bilancio e diario delle spese",
  "Impegni e scadenze",
  "Priorità e responsabilità condivise",
  "Pianificazione di cassa e scenari",
  "Verifica finale e piano operativo a 90 giorni",
];
const EVOLUZIONE = [...ARMONIA, "Verifica a 30 giorni (1 ora)", "Revisione a 60 giorni (1 ora)"];
const ORIZZONTE = [...EVOLUZIONE, "Verifica conclusiva a 90 giorni (1 ora)"];

const COMMON_INTRO =
  "<p>Fa parte del <strong>Percorso di educazione finanziaria e autonomia economica familiare</strong>: " +
  "un accompagnamento online, pratico e non giudicante, per imparare a gestire insieme le risorse economiche della famiglia. " +
  `<a href="${PAGE}">Confronta le quattro formule</a>.</p>`;

const COMMON_OUTRO =
  "<h3>Come funziona</h3>" +
  "<p>Incontri online in diretta, con un calendario concordato con la coppia. " +
  "Prima di iniziare puoi prenotare un colloquio conoscitivo gratuito. È disponibile anche come voucher regalo personalizzato, senza indicazione del prezzo.</p>" +
  "<p>Il percorso è educativo: non sostituisce consulenza legale, fiscale, psicologica o in materia di investimenti.</p>";

function servizio({ slug, name, subtitle, priceCents, hours, intro, program, short }) {
  const euro = (priceCents / 100).toLocaleString("it-IT");
  return {
    slug,
    name: `Percorso ${name} – ${subtitle}`,
    category: CATEGORY,
    type: "consulenza",
    priceCents,
    externalUrl: "",
    shortDescription: short,
    description:
      COMMON_INTRO +
      `<h3>${hours}</h3>` +
      `<p>${intro}</p>` +
      "<h3>Programma</h3>" +
      list(program) +
      COMMON_OUTRO +
      "<h3>Costo</h3>" +
      `<p><strong>Percorso ${name} — € ${euro} per coppia</strong></p>`,
    images: [{ url: `/images/servizi/${slug}.jpeg`, alt: `Percorso ${name} – ${subtitle}`, order: 0 }],
    status: STATUS,
    seo: {
      title: `Percorso ${name} – ${subtitle} | Educazione finanziaria familiare`,
      description: short,
    },
  };
}

const COMPLETO = "Incontri iniziali da 2 ore. Kit operativo completo, esercitazioni e piano personalizzato.";

const PERCORSI = [
  servizio({
    slug: "percorso-essenza",
    name: "Essenza",
    subtitle: "Conoscere per scegliere",
    priceCents: 35000,
    hours: "5 incontri · 7,5 ore",
    intro: "Incontri da 90 minuti. Materiali essenziali e bilancio.",
    program: ESSENZA,
    short: "Costruisci le basi della gestione economica familiare: 5 incontri online (7,5 ore) su bilancio, spese, scadenze e priorità. Prezzo per coppia.",
  }),
  servizio({
    slug: "percorso-armonia",
    name: "Armonia",
    subtitle: "Organizzare per pianificare",
    priceCents: 55000,
    hours: "6 incontri · 12 ore",
    intro: COMPLETO,
    program: ARMONIA,
    short: "Costruisci un metodo personalizzato per la tua famiglia: 6 incontri online (12 ore), kit operativo completo e piano a 90 giorni. Prezzo per coppia.",
  }),
  servizio({
    slug: "percorso-evoluzione",
    name: "Evoluzione",
    subtitle: "Crescere con metodo",
    priceCents: 65000,
    hours: "8 incontri · 14 ore",
    intro: COMPLETO,
    program: EVOLUZIONE,
    short: "Il percorso completo più due verifiche a 30 e 60 giorni per consolidare i cambiamenti: 8 incontri online (14 ore). Prezzo per coppia.",
  }),
  servizio({
    slug: "percorso-orizzonte",
    name: "Orizzonte",
    subtitle: "Progettare per il futuro",
    priceCents: 69000,
    hours: "9 incontri · 15 ore",
    intro: COMPLETO,
    program: ORIZZONTE,
    short: "Il percorso completo con un accompagnamento programmato nel trimestre: verifiche a 30, 60 e 90 giorni, 9 incontri online (15 ore). Prezzo per coppia.",
  }),
];

const now = new Date().toISOString();

for (const p of PERCORSI) {
  const existing = await db.collection("servizi").where("slug", "==", p.slug).limit(1).get();
  if (existing.empty) {
    const ref = db.collection("servizi").doc();
    await ref.set({ ...p, id: ref.id, createdAt: now, updatedAt: now });
    console.log(`created  ${p.slug}  € ${(p.priceCents / 100).toFixed(2)}  [${p.status}]`);
  } else {
    await existing.docs[0].ref.update({ ...p, updatedAt: now });
    console.log(`updated  ${p.slug}  € ${(p.priceCents / 100).toFixed(2)}  [${p.status}]`);
  }
}

console.log(`\n${PERCORSI.length} percorsi seeded under "${CATEGORY}". Run scripts/reorder-servizi.mjs next.`);
process.exit(0);

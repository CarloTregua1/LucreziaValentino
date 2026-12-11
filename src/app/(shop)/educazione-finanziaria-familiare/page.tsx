import type { Metadata } from "next";
import Image from "next/image";
import { getServizioBySlug } from "@/lib/actions/servizi";
import {
  ADATTO_SE,
  buyHref,
  CONFRONTO,
  FAQ,
  FASI,
  HIGHLIGHTS_STRIP,
  PERCORSI,
} from "@/lib/content/educazione-familiare";
import { ColloquioButton, JumpLink, ProgramButton, VoucherButton } from "./dialogs";

// Prices come from Firestore on every request, like the servizi pages, so the
// page always shows what Checkout will charge.
export const dynamic = "force-dynamic";

const DEV_PREVIEW = process.env.NODE_ENV === "development";

const TITLE = "Percorso di educazione finanziaria e autonomia economica familiare";
const DESCRIPTION =
  "Un percorso online per coppie e famiglie: bilancio familiare, spese, scadenze e un piano operativo personalizzato. Quattro formule da 350 €, colloquio conoscitivo gratuito e voucher regalo.";

export const metadata: Metadata = {
  title: "Educazione finanziaria familiare",
  description: DESCRIPTION,
  openGraph: {
    title: TITLE,
    description: DESCRIPTION,
    images: [{ url: "/images/educazione-familiare/locandina-2.jpeg", width: 1536, height: 1024 }],
  },
};

const BTN =
  "inline-block bg-[var(--color-foreground)] px-6 py-3 text-center text-sm tracking-wide text-[var(--color-background)] transition-colors hover:bg-[var(--color-accent)]";
const BTN_OUTLINE =
  "inline-block border border-[var(--color-foreground)] px-6 py-3 text-center text-sm tracking-wide text-[var(--color-foreground)] transition-colors hover:bg-[var(--color-foreground)] hover:text-[var(--color-background)]";
// On the navy hero and voucher box.
const BTN_LIGHT =
  "inline-block bg-[var(--color-background)] px-6 py-3 text-center text-sm font-medium tracking-wide text-[var(--color-foreground)] transition-colors hover:bg-[var(--color-accent-light)]";
const BTN_LIGHT_OUTLINE =
  "inline-block border border-white/50 px-6 py-3 text-center text-sm tracking-wide text-[var(--color-background)] transition-colors hover:bg-white/10";

function formatPrice(cents: number): string {
  const euros = cents / 100;
  return `${new Intl.NumberFormat("it-IT", {
    minimumFractionDigits: Number.isInteger(euros) ? 0 : 2,
  }).format(euros)} €`;
}

export default async function EducazioneFamiliarePage() {
  const servizi = await Promise.all(PERCORSI.map((p) => getServizioBySlug(p.slug)));
  // A percorso whose servizio is missing or unpublished shows no price and
  // no buy button, rather than a link that bounces to /servizi.
  const percorsi = PERCORSI.map((percorso, i) => {
    const s = servizi[i];
    // Under `next dev` a draft still shows its price, so the page can be
    // reviewed before the servizi are published. Its buy link won't work.
    const visible = s?.status === "published" || (DEV_PREVIEW && s?.status === "draft");
    const buyable = !!s && visible && !s.externalUrl;
    return { percorso, priceCents: buyable ? s.priceCents : null };
  });
  const giftable = percorsi.filter(
    (p): p is { percorso: (typeof PERCORSI)[number]; priceCents: number } => p.priceCents !== null,
  );

  return (
    <div>
      {/* ── Hero ── */}
      <section className="bg-[var(--color-foreground)] text-[var(--color-background)]">
        <div className="container-xl grid items-center gap-12 py-16 sm:py-24 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <p className="eyebrow !text-[var(--color-accent-light)]">
              Educazione finanziaria per coppie e famiglie
            </p>
            <h1 className="mt-5 font-serif text-4xl leading-[1.08] sm:text-5xl lg:text-6xl">
              Percorso di educazione finanziaria e{" "}
              <span className="serif-italic text-[var(--color-accent-light)]">
                autonomia economica familiare
              </span>
            </h1>
            <p className="mt-6 max-w-2xl text-lg leading-relaxed text-white/85">
              Più consapevolezza, maggiore autonomia e un futuro da costruire insieme. Un
              accompagnamento pratico, personalizzato e non giudicante.
            </p>
            <div className="mt-9 flex flex-wrap gap-3">
              <ColloquioButton label="Prenota il colloquio gratuito" className={BTN_LIGHT} />
              <a href="#percorsi" className={BTN_LIGHT_OUTLINE}>
                Scopri i percorsi
              </a>
            </div>
          </div>
          <div className="lg:col-span-5">
            {/* The prototype's illustration: a house, a rising chart and a coin. */}
            <svg
              viewBox="0 0 420 400"
              role="img"
              aria-label="Illustrazione di una casa con un grafico in crescita e una moneta"
              className="mx-auto w-full max-w-[240px] sm:max-w-[400px]"
            >
              <rect x="30" y="30" width="360" height="340" rx="180" fill="#ffffff" fillOpacity="0.07" />
              <circle cx="210" cy="200" r="151" fill="none" stroke="var(--color-accent-light)" strokeOpacity="0.5" />
              <path
                d="M75 186 L210 85 L345 186 M108 168 V309 H312 V168"
                fill="none"
                stroke="var(--color-background)"
                strokeWidth="8"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              <rect x="140" y="237" width="28" height="52" rx="3" fill="var(--color-accent)" />
              <rect x="194" y="207" width="28" height="82" rx="3" fill="#d08a71" />
              <rect x="248" y="178" width="28" height="111" rx="3" fill="var(--color-accent-light)" />
              <path d="M142 217L208 172L265 137" stroke="var(--color-accent-light)" strokeWidth="4" fill="none" />
              <circle cx="325" cy="305" r="40" fill="var(--color-accent)" />
              <text x="325" y="321" textAnchor="middle" fill="var(--color-background)" fontFamily="Georgia, serif" fontSize="46">
                €
              </text>
            </svg>
          </div>
        </div>
      </section>

      <div className="border-b border-[var(--color-border)] bg-[var(--color-cream-deep)]">
        <ul className="container-xl flex flex-col items-center justify-center gap-x-10 gap-y-2 py-5 text-center text-sm font-semibold tracking-wide text-[var(--color-foreground)] sm:flex-row">
          {HIGHLIGHTS_STRIP.map((h) => (
            <li key={h.label}>
              <JumpLink
                target={h.target}
                className="link-underline transition-colors hover:text-[var(--color-accent)]"
              >
                {h.label}
              </JumpLink>
            </li>
          ))}
        </ul>
      </div>

      {/* ── Locandina ── */}
      <section className="section-spacing bg-[var(--color-card-subtle)]">
        <div className="container-xl grid items-center gap-10 lg:grid-cols-12 lg:gap-16">
          <a
            href="/images/educazione-familiare/locandina-2.jpeg"
            target="_blank"
            rel="noopener noreferrer"
            className="block border border-[var(--color-border)] bg-[var(--color-card)] shadow-sm transition-colors hover:border-[var(--color-accent)] lg:col-span-7"
          >
            <Image
              src="/images/educazione-familiare/locandina-2.jpeg"
              alt="Locandina del percorso di educazione finanziaria familiare: quattro formule (Essenza 350 €, Armonia 550 €, Evoluzione 650 €, Orizzonte 690 €), pagamento in unica soluzione con Stripe o in tre rate con Klarna, e voucher regalo personalizzato."
              width={1536}
              height={1024}
              sizes="(max-width: 1024px) 100vw, 55vw"
              className="h-auto w-full"
            />
          </a>
          <div className="lg:col-span-5">
            <p className="eyebrow">Educazione finanziaria familiare</p>
            <h2 className="mt-4 font-serif text-3xl leading-tight text-[var(--color-foreground)] sm:text-4xl">
              Un futuro da costruire insieme
            </h2>
            <p className="mt-5 leading-relaxed text-[var(--color-foreground-soft)]">
              Un percorso su misura per imparare a gestire le risorse economiche della famiglia,
              con strumenti da utilizzare nella quotidianità. Scopri la formula più adatta alle
              vostre esigenze.
            </p>
            <a href="#percorsi" className={`${BTN} mt-8`}>
              Confronta le quattro formule
            </a>
          </div>
        </div>
      </section>

      {/* ── Metodo ── */}
      <section id="metodo" className="section-spacing scroll-mt-24">
        <div className="container-xl">
          <div className="grid gap-12 lg:grid-cols-2 lg:gap-16">
            <div>
              <p className="eyebrow">Un metodo concreto</p>
              <h2 className="mt-4 font-serif text-3xl leading-tight text-[var(--color-foreground)] sm:text-4xl">
                Il denaro, una{" "}
                <span className="serif-italic text-[var(--color-accent)]">
                  responsabilità condivisa.
                </span>
              </h2>
              <p className="mt-5 leading-relaxed text-[var(--color-foreground-soft)]">
                Imparare a organizzare entrate, uscite e scadenze aiuta a prendere decisioni più
                consapevoli. Lavoreremo sulla vostra situazione e sulle vostre priorità, senza
                giudizi.
              </p>
            </div>
            <div>
              <h3 className="font-serif text-2xl text-[var(--color-foreground)]">
                È adatto a voi se…
              </h3>
              <ul className="mt-5 space-y-3 leading-relaxed text-[var(--color-foreground-soft)]">
                {ADATTO_SE.map((t) => (
                  <li key={t} className="flex gap-3">
                    <span aria-hidden className="mt-[0.6em] h-1.5 w-1.5 shrink-0 bg-[var(--color-accent)]" />
                    {t}
                  </li>
                ))}
              </ul>
            </div>
          </div>
          <ol className="mt-14 grid gap-8 sm:grid-cols-3">
            {FASI.map((f, i) => (
              <li key={f.title} className="border-t-2 border-[var(--color-accent)] pt-5">
                <p className="section-index">0{i + 1}</p>
                <h3 className="mt-2 font-serif text-2xl text-[var(--color-foreground)]">{f.title}</h3>
                <p className="mt-2 leading-relaxed text-[var(--color-foreground-soft)]">{f.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* ── Percorsi ── */}
      <section id="percorsi" className="section-spacing scroll-mt-24 bg-[var(--color-card-subtle)]">
        <div className="container-xl">
          <p className="eyebrow">Quattro formule</p>
          <h2 className="mt-4 font-serif text-3xl leading-tight text-[var(--color-foreground)] sm:text-4xl">
            Scegli il percorso più adatto
          </h2>
          <p className="mt-5 max-w-3xl leading-relaxed text-[var(--color-foreground-soft)]">
            Ogni formula prevede incontri online concordati con la coppia. Puoi approfondire i
            programmi e acquistare direttamente il percorso. Il colloquio preliminare è gratuito
            e senza impegno.
          </p>

          <div className="mt-10 grid gap-5 sm:grid-cols-2 xl:grid-cols-4">
            {percorsi.map(({ percorso, priceCents }) => (
              <article
                key={percorso.slug}
                className={`flex min-w-0 flex-col bg-[var(--color-card)] p-5 ${
                  percorso.featured
                    ? "border-2 border-[var(--color-accent)]"
                    : "border border-[var(--color-border-strong)]"
                }`}
              >
                <Image
                  src={percorso.image}
                  alt=""
                  width={1536}
                  height={1024}
                  sizes="(max-width: 640px) 100vw, (max-width: 1280px) 50vw, 25vw"
                  className="aspect-[7/4] w-full object-cover"
                />
                <p className="mt-5 text-xs font-bold uppercase tracking-widest text-[var(--color-accent-deep)]">
                  {percorso.badge}
                </p>
                <h3 className="mt-2 font-serif text-3xl text-[var(--color-foreground)]">
                  {percorso.name}
                </h3>
                <p className="serif-italic mt-1 text-lg text-[var(--color-accent)]">
                  {percorso.subtitle}
                </p>
                {priceCents !== null && (
                  <p className="mt-4 font-serif text-4xl text-[var(--color-foreground)]">
                    {formatPrice(priceCents)}
                  </p>
                )}
                <p className="mt-1 text-sm text-[var(--color-muted)]">{percorso.hours}</p>
                <p className="mt-4 leading-relaxed text-[var(--color-foreground-soft)]">
                  {percorso.desc}
                </p>
                <ul className="mb-6 mt-4 space-y-2 text-sm leading-relaxed text-[var(--color-foreground-soft)]">
                  {percorso.highlights.map((h) => (
                    <li key={h} className="flex gap-2.5">
                      <span aria-hidden className="text-[var(--color-accent)]">✓</span>
                      {h}
                    </li>
                  ))}
                </ul>
                <div className="mt-auto grid gap-2.5">
                  <ProgramButton
                    percorso={percorso}
                    priceCents={priceCents}
                    className={`${BTN_OUTLINE} w-full`}
                  />
                  {priceCents !== null ? (
                    <a href={buyHref(percorso.slug)} className={`${BTN} w-full`}>
                      Acquista
                    </a>
                  ) : (
                    <ColloquioButton label="Richiedi informazioni" className={`${BTN} w-full`} />
                  )}
                </div>
              </article>
            ))}
          </div>
          <p className="mt-5 text-sm text-[var(--color-muted)]">
            I prezzi si riferiscono all&apos;intera coppia.
          </p>

          <div id="confronto" className="mt-12 scroll-mt-28 overflow-x-auto">
            <table className="w-full min-w-[640px] border-collapse bg-[var(--color-card)] text-center text-sm">
              <thead>
                <tr className="bg-[var(--color-foreground)] text-[var(--color-background)]">
                  <th scope="col" className="px-4 py-4 text-left font-semibold">
                    Confronta le formule
                  </th>
                  {PERCORSI.map((p) => (
                    <th key={p.slug} scope="col" className="px-4 py-4 font-semibold">
                      {p.name}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {CONFRONTO.map((row) => (
                  <tr key={row.label} className="border-b border-[var(--color-border)]">
                    <th scope="row" className="px-4 py-4 text-left font-medium text-[var(--color-foreground)]">
                      {row.label}
                    </th>
                    {row.values.map((v, i) => (
                      <td key={i} className="px-4 py-4 text-[var(--color-foreground-soft)]">
                        {v}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* ── Pagamento + voucher ── */}
      <section className="section-spacing">
        <div className="container-xl grid gap-12 lg:grid-cols-2 lg:gap-16">
          <div>
            <p className="eyebrow">Flessibilità</p>
            <h2 className="mt-4 font-serif text-3xl leading-tight text-[var(--color-foreground)] sm:text-4xl">
              Modalità di pagamento
            </h2>
            <dl className="mt-6 space-y-4 leading-relaxed text-[var(--color-foreground-soft)]">
              <div>
                <dt className="inline font-semibold text-[var(--color-foreground)]">Carta · </dt>
                <dd className="inline">in un&apos;unica soluzione, tramite Stripe</dd>
              </div>
              <div>
                <dt className="inline font-semibold text-[var(--color-foreground)]">PayPal · </dt>
                <dd className="inline">in un&apos;unica soluzione</dd>
              </div>
              <div>
                <dt className="inline font-semibold text-[var(--color-foreground)]">Klarna · </dt>
                <dd className="inline">pagamento a rate</dd>
              </div>
            </dl>
            <p className="mt-5 text-sm leading-relaxed text-[var(--color-muted)]">
              Il pagamento avviene sulla pagina sicura di Stripe; non serve registrarsi. Le
              modalità a rate dipendono dall&apos;approvazione e dalle condizioni del gestore.
            </p>
          </div>

          <div
            id="voucher"
            className="scroll-mt-24 bg-[var(--color-foreground)] p-8 text-[var(--color-background)] sm:p-10"
          >
            <p className="eyebrow !text-[var(--color-accent-light)]">Un regalo di valore</p>
            <h2 className="mt-4 font-serif text-3xl leading-tight sm:text-4xl">
              Regala consapevolezza finanziaria
            </h2>
            <p className="mt-5 leading-relaxed text-white/85">
              Un voucher nominativo e personalizzato, senza indicazione del prezzo, da stampare o
              inviare in PDF subito dopo l&apos;acquisto. La partecipazione dei beneficiari resta
              volontaria.
            </p>
            {giftable.length > 0 && (
              <div className="mt-8">
                <VoucherButton options={giftable} className={BTN_LIGHT} />
              </div>
            )}
          </div>
        </div>
      </section>

      {/* ── La professionista ── */}
      <section className="section-spacing bg-[var(--color-card-subtle)]">
        <div className="container-xl grid items-center gap-10 md:grid-cols-[minmax(210px,330px)_1fr] md:gap-14">
          <Image
            src="/images/lucrezia.jpg"
            alt="Lucrezia Valentino"
            width={1254}
            height={1254}
            sizes="(max-width: 768px) 100vw, 330px"
            className="aspect-square w-full max-w-[330px] border-4 border-white object-cover shadow-[0_0_0_1px_var(--color-border-strong)]"
          />
          <div>
            <p className="eyebrow">La professionista</p>
            <h2 className="mt-4 font-serif text-3xl text-[var(--color-foreground)] sm:text-4xl">
              Lucrezia Valentino
            </h2>
            <p className="mt-4 font-medium text-[var(--color-foreground)]">
              Educatrice Finanziaria AIEF · Formatrice AIF · Orientatrice ASNOR · Professionista
              OAM – Credito e Microcredito.
            </p>
            <div className="mt-6 border-l-2 border-[var(--color-accent)] pl-6">
              <p className="leading-relaxed text-[var(--color-foreground-soft)]">
                Accompagno persone e famiglie nello sviluppo di competenze utili per prendere
                decisioni economiche più consapevoli. Il mio lavoro è orientato
                all&apos;autonomia, attraverso un approccio pratico, riservato e personalizzato.
              </p>
              <ColloquioButton className={`${BTN} mt-6`} />
            </div>
          </div>
        </div>
      </section>

      {/* ── FAQ ── */}
      <section id="faq" className="section-spacing scroll-mt-24">
        <div className="container-md">
          <p className="eyebrow">Domande frequenti</p>
          <h2 className="mt-4 font-serif text-3xl text-[var(--color-foreground)] sm:text-4xl">
            Prima di iniziare
          </h2>
          <div className="mt-8 border-t border-[var(--color-border)]">
            {FAQ.map((f) => (
              <details
                key={f.q}
                id={f.id}
                className="group scroll-mt-28 border-b border-[var(--color-border)] py-5"
              >
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-semibold text-[var(--color-foreground)] [&::-webkit-details-marker]:hidden">
                  {f.q}
                  <span
                    aria-hidden
                    className="text-2xl leading-none text-[var(--color-accent)] transition-transform group-open:rotate-45"
                  >
                    +
                  </span>
                </summary>
                <p className="mt-3 leading-relaxed text-[var(--color-foreground-soft)]">{f.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}

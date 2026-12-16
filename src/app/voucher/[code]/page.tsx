import type { Metadata } from "next";
import Link from "next/link";
import { getVoucherOrder, isVoucherCode } from "@/lib/voucher";
import { getServizioBySlug } from "@/lib/actions/servizi";
import { percorsoBySlug, PERCORSI_PAGE_PATH } from "@/lib/content/educazione-familiare";
import { PrintButton, RefreshUntilReady } from "./voucher-actions";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Voucher regalo",
  robots: { index: false, follow: false },
};

interface Props {
  params: Promise<{ code: string }>;
}

function formatDate(iso: string): string {
  return new Intl.DateTimeFormat("it-IT", { dateStyle: "long" }).format(new Date(iso));
}

export default async function VoucherPage({ params }: Props) {
  const { code } = await params;
  const order = await getVoucherOrder(code);

  if (!order?.gift) {
    // A well-formed code with no order yet is most likely a payment whose
    // webhook hasn't arrived: wait for it rather than call it invalid.
    const pending = isVoucherCode(code);
    return (
      <main className="flex min-h-screen items-center justify-center bg-[var(--color-background)] px-6">
        {pending && <RefreshUntilReady />}
        <div className="max-w-md text-center">
          <p className="eyebrow">Voucher regalo</p>
          <h1 className="mt-4 font-serif text-3xl text-[var(--color-foreground)]">
            {pending ? "Stiamo preparando il voucher" : "Voucher non trovato"}
          </h1>
          <p className="mt-4 leading-relaxed text-[var(--color-foreground-soft)]">
            {pending
              ? "Il pagamento è in fase di conferma: questa pagina si aggiorna da sola tra qualche secondo. Se non compare entro qualche minuto, scrivimi indicando il codice."
              : "Controlla il codice del voucher o scrivimi per ricevere assistenza."}
          </p>
          {pending && <p className="mt-6 font-mono text-sm text-[var(--color-muted)]">{code}</p>}
          <Link
            href="/account/messaggi"
            className="link-underline mt-8 inline-block text-sm text-[var(--color-foreground)]"
          >
            Contattami →
          </Link>
        </div>
      </main>
    );
  }

  const { gift } = order;
  const invalid = order.status === "refunded" || order.status === "cancelled";
  const percorso = percorsoBySlug(gift.slug);
  const servizio = percorso ? null : await getServizioBySlug(gift.slug);
  const title = percorso ? `Percorso ${percorso.name}` : (servizio?.name ?? "Servizio");

  return (
    <main className="min-h-screen bg-[var(--color-card-subtle)] px-4 py-10 print:bg-white print:p-0">
      <div className="mx-auto max-w-3xl">
        <article className="voucher-sheet relative border border-[var(--color-border-strong)] bg-[var(--color-card)] p-3 shadow-sm print:border-0 print:shadow-none">
          <div className="border-2 border-[var(--color-foreground)] px-6 py-12 text-center sm:px-14">
            <p className="font-serif text-2xl tracking-wide text-[var(--color-foreground)]">
              LUCREZIA VALENTINO
            </p>
            <p className="mt-1 text-[0.7rem] tracking-[0.3em] text-[var(--color-muted)]">
              CONSULENZA · FORMAZIONE · ORIENTAMENTO
            </p>

            <div className="mx-auto mt-10 h-px w-24 bg-[var(--color-accent)]" />
            <p className="eyebrow mt-10">Voucher regalo</p>
            <h1 className="mt-4 font-serif text-4xl leading-tight text-[var(--color-foreground)] sm:text-5xl">
              {title}
            </h1>
            {percorso && (
              <p className="serif-italic mt-3 text-xl text-[var(--color-accent)]">
                {percorso.subtitle}
              </p>
            )}
            {percorso && (
              <p className="mt-4 text-sm leading-relaxed text-[var(--color-foreground-soft)]">
                Percorso di educazione finanziaria e autonomia economica familiare
                <br />
                {percorso.hours} · incontri online
              </p>
            )}

            <dl className="mx-auto mt-10 max-w-md space-y-5 text-left">
              <div>
                <dt className="eyebrow-muted">Per</dt>
                <dd className="mt-1 text-xl text-[var(--color-foreground)]">{gift.recipients || "—"}</dd>
              </div>
              <div>
                <dt className="eyebrow-muted">Da parte di</dt>
                <dd className="mt-1 text-xl text-[var(--color-foreground)]">{gift.from || "—"}</dd>
              </div>
              {gift.message && (
                <div>
                  <dt className="eyebrow-muted">Dedica</dt>
                  <dd className="serif-italic mt-1 text-lg leading-relaxed text-[var(--color-foreground-soft)]">
                    “{gift.message}”
                  </dd>
                </div>
              )}
            </dl>

            <div className="mx-auto mt-10 h-px w-24 bg-[var(--color-accent)]" />
            <p className="mt-8 text-xs uppercase tracking-[0.25em] text-[var(--color-muted)]">
              Codice voucher
            </p>
            <p className="mt-2 font-mono text-lg tracking-wider text-[var(--color-foreground)]">
              {gift.code}
            </p>
            <p className="mt-2 text-xs text-[var(--color-muted)]">Emesso il {formatDate(order.createdAt)}</p>

            {invalid && (
              <p className="mt-6 font-semibold text-[var(--color-error)]">
                Questo voucher non è più valido.
              </p>
            )}

            <p className="mx-auto mt-10 max-w-md text-sm leading-relaxed text-[var(--color-foreground-soft)]">
              Per attivarlo, i beneficiari contattano Lucrezia Valentino indicando il codice:
              insieme concorderete il calendario degli incontri. L&apos;attivazione richiede
              l&apos;adesione volontaria dei beneficiari.
            </p>
            <p className="mt-3 text-sm text-[var(--color-foreground)]">
              lucreziavalentino.com · +39 350 850 2846
            </p>

            {/* Art. 14 GDPR: the recipients' names came from the buyer, so the
                voucher itself, on screen and on paper, carries their notice. */}
            <div className="mx-auto mt-10 max-w-lg border-t border-[var(--color-border)] pt-6 text-left text-[0.7rem] leading-relaxed text-[var(--color-muted)]">
              <p className="font-semibold uppercase tracking-widest">
                Informativa per i beneficiari (art. 14 GDPR)
              </p>
              <p className="mt-2">
                Titolare del trattamento: Salvatrice Lucrezia Valentino,
                s.lucreziavalentino@gmail.com. I nominativi riportati su questo voucher e
                l&apos;eventuale dedica sono stati forniti dalla persona che lo ha acquistato e
                sono trattati soltanto per predisporre, gestire e consentire l&apos;attivazione del
                voucher (legittimo interesse, art. 6.1.f GDPR), per il tempo necessario al suo
                utilizzo, alla scadenza e alla gestione amministrativa. Non sono comunicati a terzi
                se non ai fornitori tecnici del sito. L&apos;acquirente non ha accesso alle
                informazioni che condividerete durante gli incontri. Potete esercitare i diritti
                previsti dagli artt. 15–22 GDPR scrivendo al titolare. Informativa completa:{" "}
                <a href="/privacy#voucher" className="underline underline-offset-2">
                  lucreziavalentino.com/privacy
                </a>{" "}
                e{" "}
                <a href="/privacy/percorsi-familiari" className="underline underline-offset-2">
                  lucreziavalentino.com/privacy/percorsi-familiari
                </a>
                .
              </p>
            </div>
          </div>
        </article>

        <div className="mt-8 flex flex-wrap items-center justify-center gap-6 print:hidden">
          <PrintButton />
          <Link
            href={percorso ? PERCORSI_PAGE_PATH : "/servizi"}
            className="link-underline text-sm text-[var(--color-foreground)]"
          >
            Torna al sito
          </Link>
        </div>
      </div>
    </main>
  );
}

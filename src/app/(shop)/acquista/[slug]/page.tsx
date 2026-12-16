import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { redirect } from "next/navigation";
import { getServizioBySlug } from "@/lib/actions/servizi";
import { isLinkPurchasable } from "@/lib/stripe/link-checkout";
import { isPercorsoSlug } from "@/lib/content/educazione-familiare";
import {
  ConsentCheckbox,
  PrivacyAck,
  TermsAcceptText,
} from "@/components/shared/consent-checkbox";
import { PaymentMethods } from "@/components/shared/payment-methods";
import type { ServizioDoc } from "@/types";
import { startLinkCheckout } from "./actions";

// The price comes from Firestore on every request, like the servizi pages.
export const dynamic = "force-dynamic";

type Props = {
  params: Promise<{ slug: string }>;
  searchParams: Promise<Record<string, string | string[] | undefined>>;
};

function formatEur(cents: number): string {
  return new Intl.NumberFormat("it-IT", { style: "currency", currency: "EUR" }).format(
    cents / 100,
  );
}

function one(v: string | string[] | undefined): string {
  return Array.isArray(v) ? (v[0] ?? "") : (v ?? "");
}

// Chat apps fetch a pasted link to draw a preview: the OpenGraph card is all
// they need. Opening the page creates nothing; only the form does.
export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const servizio = await getServizioBySlug(slug);
  if (!isLinkPurchasable(servizio)) return { robots: { index: false, follow: false } };
  const title = `${servizio.name} — ${formatEur(servizio.priceCents)}`;
  const description =
    servizio.shortDescription || "Acquista in pochi secondi, senza registrazione.";
  const image = servizio.images[0]?.url;
  return {
    title,
    description,
    robots: { index: false, follow: false },
    openGraph: { title, description, images: image ? [{ url: image }] : undefined },
  };
}

export default async function AcquistaPage({ params, searchParams }: Props) {
  const { slug } = await params;
  const sp = await searchParams;
  const servizio = await getServizioBySlug(slug);

  if (!isLinkPurchasable(servizio)) {
    // Drafts and unknown slugs go to the listing; external-platform servizi
    // to their own page, which links out.
    const published = (servizio as ServizioDoc | null)?.status === "published";
    redirect(published ? `/servizi/${slug}` : "/servizi");
  }

  const gift = one(sp.regalo) === "1";
  const da = one(sp.da);
  const consentMissing = one(sp.errore) === "consenso";
  const percorso = isPercorsoSlug(servizio.slug);
  const image = servizio.images[0]?.url;
  const back = da.startsWith("/") && !da.startsWith("//") ? da : `/servizi/${servizio.slug}`;

  return (
    <section className="section-spacing">
      <div className="container-md">
        <p className="eyebrow">{gift ? "Voucher regalo" : "Acquisto"}</p>
        <h1 className="mt-4 font-serif text-3xl leading-tight text-[var(--color-foreground)] sm:text-4xl">
          {gift ? `Voucher regalo – ${servizio.name}` : servizio.name}
        </h1>

        <div className="mt-8 grid gap-8 border border-[var(--color-border)] bg-[var(--color-card)] p-6 sm:grid-cols-[200px_1fr] sm:p-8">
          {image ? (
            <Image
              src={image}
              alt=""
              width={600}
              height={400}
              sizes="200px"
              className="aspect-[3/2] w-full object-cover"
            />
          ) : null}
          <div className={image ? "" : "sm:col-span-2"}>
            {servizio.shortDescription ? (
              <p className="leading-relaxed text-[var(--color-foreground-soft)]">
                {servizio.shortDescription}
              </p>
            ) : null}
            <p className="mt-4 font-serif text-4xl text-[var(--color-foreground)]">
              {formatEur(servizio.priceCents)}
            </p>
            {percorso ? (
              <p className="mt-3 text-sm leading-relaxed text-[var(--color-muted)]">
                Prezzo per l&apos;intera coppia. Pagamento in un&apos;unica soluzione con carta
                tramite Stripe oppure in tre rate con Klarna, subordinatamente alla disponibilità
                del servizio e all&apos;approvazione del gestore.
              </p>
            ) : (
              <PaymentMethods detail className="mt-4" />
            )}
          </div>
        </div>

        {gift ? (
          <div className="mt-6 border-l-2 border-[var(--color-accent)] pl-5 text-sm leading-relaxed text-[var(--color-foreground-soft)]">
            Nella pagina di pagamento ti chiederò il nome dei beneficiari, il tuo nome e una
            dedica facoltativa: servono solo a predisporre il voucher e a consentirne
            l&apos;attivazione. Il voucher riporta per i beneficiari le{" "}
            <Link href="/privacy#voucher" target="_blank" className="underline underline-offset-4">
              informazioni sul trattamento dei loro dati
            </Link>
            . L&apos;acquisto non dà accesso alle informazioni che i beneficiari condivideranno
            durante gli incontri.
          </div>
        ) : null}

        <form action={startLinkCheckout} className="mt-8 space-y-4">
          <input type="hidden" name="slug" value={servizio.slug} />
          {gift ? <input type="hidden" name="regalo" value="1" /> : null}
          {da ? <input type="hidden" name="da" value={da} /> : null}

          <ConsentCheckbox name="privacy">
            <PrivacyAck percorsi={percorso} />
          </ConsentCheckbox>
          <ConsentCheckbox name="termini">
            <TermsAcceptText />
          </ConsentCheckbox>

          {consentMissing ? (
            <p className="text-sm text-[var(--color-error)]">
              Per procedere spunta entrambe le caselle.
            </p>
          ) : null}

          <div className="flex flex-wrap items-center gap-5 pt-4">
            <button
              type="submit"
              className="bg-[var(--color-foreground)] px-8 py-4 text-sm tracking-wide text-[var(--color-background)] transition-colors hover:bg-[var(--color-accent)]"
            >
              Procedi al pagamento
            </button>
            <Link
              href={back}
              className="link-underline text-sm text-[var(--color-foreground-soft)]"
            >
              Torna indietro
            </Link>
          </div>
          <p className="text-xs leading-relaxed text-[var(--color-muted)]">
            Il pagamento avviene sulla pagina sicura di Stripe; non serve registrarsi. I dati
            della carta sono gestiti direttamente dal fornitore di pagamento.
          </p>
        </form>
      </div>
    </section>
  );
}

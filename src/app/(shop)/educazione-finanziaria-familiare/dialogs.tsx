"use client";

import { useId, useRef, useState, type ReactNode } from "react";
import { useRouter } from "next/navigation";
import { MESSAGE_DRAFT_KEY, MESSAGE_PERCORSI_KEY } from "@/lib/message-draft";
import { buyHref, type HighlightDialog, type Percorso } from "@/lib/content/educazione-familiare";

const BTN =
  "inline-block bg-[var(--color-foreground)] px-6 py-3 text-center text-sm tracking-wide text-[var(--color-background)] transition-colors hover:bg-[var(--color-accent)]";
const BTN_OUTLINE =
  "inline-block border border-[var(--color-foreground)] px-6 py-3 text-center text-sm tracking-wide text-[var(--color-foreground)] transition-colors hover:bg-[var(--color-foreground)] hover:text-[var(--color-background)]";

function formatEur(cents: number): string {
  return new Intl.NumberFormat("it-IT", { style: "currency", currency: "EUR" }).format(cents / 100);
}

/** A button that opens a native modal <dialog> (focus trap, Esc, backdrop for free). */
function DialogButton({
  label,
  className,
  children,
}: {
  label: ReactNode;
  className: string;
  children: (close: () => void) => ReactNode;
}) {
  const ref = useRef<HTMLDialogElement>(null);
  const close = () => ref.current?.close();
  return (
    <>
      <button type="button" className={className} onClick={() => ref.current?.showModal()}>
        {label}
      </button>
      <dialog
        ref={ref}
        // Click on the backdrop closes it.
        onClick={(e) => {
          if (e.target === e.currentTarget) close();
        }}
        className="m-auto max-h-[88vh] w-[calc(100%-1.75rem)] max-w-2xl overflow-auto bg-[var(--color-card)] p-0 text-[var(--color-foreground)] shadow-2xl backdrop:bg-[rgba(10,36,99,0.7)]"
      >
        <div className="relative p-7 sm:p-10">
          <button
            type="button"
            onClick={close}
            aria-label="Chiudi"
            className="absolute right-4 top-3 text-3xl leading-none text-[var(--color-foreground)] hover:text-[var(--color-accent)]"
          >
            ×
          </button>
          {children(close)}
        </div>
      </dialog>
    </>
  );
}

export function ProgramButton({
  percorso,
  priceCents,
  className = BTN_OUTLINE,
}: {
  percorso: Percorso;
  priceCents: number | null;
  className?: string;
}) {
  return (
    <DialogButton label="Scopri il programma" className={className}>
      {() => (
        <>
          <p className="eyebrow">Programma dettagliato</p>
          <h2 className="mt-3 font-serif text-4xl text-[var(--color-foreground)]">{percorso.name}</h2>
          <p className="serif-italic mt-1 text-xl text-[var(--color-accent)]">{percorso.subtitle}</p>
          <p className="mt-4 font-medium">
            {percorso.hours}
            {priceCents !== null && ` · ${formatEur(priceCents)} per coppia`}
          </p>
          <p className="mt-2 leading-relaxed text-[var(--color-foreground-soft)]">{percorso.intro}</p>
          <ol className="mt-6 list-decimal space-y-3 pl-6 leading-relaxed marker:text-[var(--color-accent)]">
            {percorso.program.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ol>
          <div className="mt-8 flex flex-wrap gap-3">
            {priceCents !== null && (
              <a href={buyHref(percorso.slug)} className={BTN}>
                Acquista
              </a>
            )}
            <ColloquioButton className={BTN_OUTLINE} />
          </div>
        </>
      )}
    </DialogButton>
  );
}

const FASCE = ["Mattina", "Pomeriggio", "Sera"] as const;

/**
 * Free introductory call: asks a time preference, then hands a pre-written
 * request to the Contatti thread the same way the Simulatore does. The draft
 * sits in sessionStorage, so it survives the login detour.
 */
export function ColloquioButton({
  label = "Colloquio conoscitivo gratuito",
  className = BTN,
}: {
  label?: string;
  className?: string;
}) {
  const router = useRouter();
  const [fascia, setFascia] = useState<(typeof FASCE)[number]>("Mattina");
  // The page renders several of these; radios sharing a name outside a form
  // would form one group across all of them.
  const radioName = useId();

  function invia() {
    const testo =
      "Buongiorno Lucrezia, vorrei prenotare il colloquio conoscitivo gratuito per il " +
      "Percorso di educazione finanziaria e autonomia economica familiare.\n" +
      `Preferenza oraria: ${fascia.toLowerCase()}.`;
    try {
      sessionStorage.setItem(MESSAGE_DRAFT_KEY, testo);
      sessionStorage.setItem(MESSAGE_PERCORSI_KEY, "1");
    } catch {
      // Storage blocked: the visitor lands on an empty box, which still works.
    }
    router.push("/account/messaggi");
  }

  return (
    <DialogButton label={label} className={className}>
      {() => (
        <>
          <p className="eyebrow">Primo incontro · gratuito</p>
          <h2 className="mt-3 font-serif text-4xl text-[var(--color-foreground)]">Conosciamoci</h2>
          <p className="mt-4 leading-relaxed text-[var(--color-foreground-soft)]">
            Un colloquio online di circa 20–30 minuti, senza impegno, per comprendere le
            aspettative e scegliere il percorso.
          </p>
          <fieldset className="mt-6">
            <legend className="text-sm font-medium">Preferenza oraria</legend>
            <div className="mt-3 flex flex-wrap gap-3">
              {FASCE.map((f) => (
                <label
                  key={f}
                  className={`cursor-pointer border px-4 py-2 text-sm transition-colors ${
                    fascia === f
                      ? "border-[var(--color-foreground)] bg-[var(--color-foreground)] text-[var(--color-background)]"
                      : "border-[var(--color-border-strong)] hover:border-[var(--color-foreground)]"
                  }`}
                >
                  <input
                    type="radio"
                    name={radioName}
                    value={f}
                    checked={fascia === f}
                    onChange={() => setFascia(f)}
                    className="sr-only"
                  />
                  {f}
                </label>
              ))}
            </div>
          </fieldset>
          <p className="mt-6 text-sm leading-relaxed text-[var(--color-muted)]">
            Ti porto alla pagina Contatti con la richiesta già scritta: se non hai ancora un
            account, ti chiederò di accedere o registrarti.
          </p>
          <button type="button" onClick={invia} className={`${BTN} mt-6`}>
            Invia la richiesta
          </button>
        </>
      )}
    </DialogButton>
  );
}

export function VoucherButton({
  options,
  className,
}: {
  options: Array<{ percorso: Percorso; priceCents: number }>;
  className: string;
}) {
  return (
    <DialogButton label="Regala un percorso" className={className}>
      {() => (
        <>
          <p className="eyebrow">Voucher regalo</p>
          <h2 className="mt-3 font-serif text-4xl text-[var(--color-foreground)]">
            Scegli cosa regalare
          </h2>
          <p className="mt-4 leading-relaxed text-[var(--color-foreground-soft)]">
            Al pagamento ti chiederò il nome dei beneficiari, il tuo nome e una dedica. Subito
            dopo potrai stampare o salvare in PDF il voucher nominativo, senza indicazione del
            prezzo.
          </p>
          <ul className="mt-6 space-y-3">
            {options.map(({ percorso, priceCents }) => (
              <li key={percorso.slug}>
                <a
                  href={buyHref(percorso.slug, true)}
                  className="flex items-baseline justify-between gap-4 border border-[var(--color-border-strong)] px-5 py-4 transition-colors hover:border-[var(--color-foreground)] hover:bg-[var(--color-card-subtle)]"
                >
                  <span>
                    <span className="font-serif text-xl">{percorso.name}</span>
                    <span className="serif-italic ml-2 text-[var(--color-accent)]">
                      {percorso.subtitle}
                    </span>
                  </span>
                  <span className="whitespace-nowrap font-medium">{formatEur(priceCents)}</span>
                </a>
              </li>
            ))}
          </ul>
        </>
      )}
    </DialogButton>
  );
}

/** An item of the strip under the hero: opens Lucrezia's text about it. */
export function HighlightButton({
  item,
  className,
}: {
  item: HighlightDialog;
  className?: string;
}) {
  const P = "mt-4 leading-relaxed text-[var(--color-foreground-soft)]";
  return (
    <DialogButton label={item.label} className={className ?? ""}>
      {() => (
        // The dialog sits inside the strip's centred, bold list: reset that.
        <div className="text-left font-normal tracking-normal">
          <p className="eyebrow">{item.subtitle}</p>
          <h2 className="mt-3 font-serif text-4xl text-[var(--color-foreground)]">{item.label}</h2>
          {item.intro.map((t) => (
            <p key={t} className={P}>
              {t}
            </p>
          ))}
          {item.bullets && (
            <ul className="mt-4 space-y-2 leading-relaxed text-[var(--color-foreground-soft)]">
              {item.bullets.map((b) => (
                <li key={b} className="flex gap-3">
                  <span aria-hidden className="mt-[0.6em] h-1.5 w-1.5 shrink-0 bg-[var(--color-accent)]" />
                  {b}
                </li>
              ))}
            </ul>
          )}
          {item.outro?.map((t) => (
            <p key={t} className={P}>
              {t}
            </p>
          ))}
          {item.privacyLink && (
            <p className={P}>
              Per ulteriori informazioni, consultare l&apos;
              <a
                href="/privacy#percorsi-familiari"
                className="font-medium text-[var(--color-foreground)] underline underline-offset-4 hover:text-[var(--color-accent)]"
              >
                informativa sulla privacy
              </a>
              .{" "}
              <a
                href="/privacy/percorsi-familiari"
                className="font-medium text-[var(--color-foreground)] underline underline-offset-4 hover:text-[var(--color-accent)]"
              >
                Consulta l&apos;informativa privacy specifica dei percorsi di educazione finanziaria
                e autonomia economica familiare
              </a>
              .
            </p>
          )}
        </div>
      )}
    </DialogButton>
  );
}

import Link from "next/link";
import { PaymentMethods } from "./payment-methods";
import { CookiePreferencesButton } from "./cookie-preferences-button";

const COLUMNS = [
  {
    title: "Studio",
    links: [
      { href: "/servizi", label: "Aree di competenza" },
      { href: "/educazione-finanziaria-familiare", label: "Educazione familiare" },
      { href: "/convenzioni", label: "Convenzioni" },
      { href: "/calcolatore", label: "Simulatore finanziario" },
      { href: "/blog", label: "Blog" },
      { href: "/chi-siamo", label: "Chi sono" },
    ],
  },
  {
    title: "Assistenza",
    links: [
      { href: "/account/messaggi", label: "Contattami" },
      { href: "/account/ordini", label: "I miei ordini" },
      { href: "/account", label: "Area riservata" },
    ],
  },
  {
    title: "Legale",
    links: [
      { href: "/privacy", label: "Privacy" },
      { href: "/cookie-policy", label: "Cookie policy" },
      { href: "/termini", label: "Termini" },
    ],
  },
];

export function Footer() {
  return (
    <footer className="mt-auto bg-[var(--color-foreground)] text-[var(--color-background)]">
      {/* CTA strip */}
      <div className="border-b border-white/10">
        <div className="container-xl flex flex-col items-start justify-between gap-6 py-12 md:flex-row md:items-center">
          <div>
            <p
              className="eyebrow"
              style={{ color: "var(--color-accent-light)" }}
            >
              Pronto a fare il punto?
            </p>
            <p className="mt-3 font-serif text-3xl leading-tight text-[var(--color-background)] sm:text-4xl">
              Troviamo insieme la soluzione più adatta alle tue esigenze.
            </p>
            <p className="mt-4 max-w-xl text-sm leading-relaxed text-[var(--color-muted-light)]">
              Consulenza, formazione e orientamento professionale per persone,
              professionisti, imprese ed enti di formazione.
            </p>
          </div>
          <Link
            href="/account/messaggi"
            className="inline-block border border-[var(--color-background)] px-8 py-3 text-sm tracking-widest uppercase text-[var(--color-background)] transition-colors hover:bg-[var(--color-background)] hover:text-[var(--color-foreground)]"
          >
            Invia un messaggio
          </Link>
        </div>
      </div>

      {/* Main grid */}
      <div className="container-xl py-14">
        <div className="grid gap-12 md:grid-cols-12">
          <div className="md:col-span-5">
            <p className="font-serif text-3xl leading-none text-[var(--color-background)]">
              Lucrezia
              <span className="ml-2 font-serif text-[var(--color-accent-light)]">
                Valentino
              </span>
            </p>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-[var(--color-muted-light)]">
              Educatrice finanziaria, formatrice e consulente in credito, fisco,
              previdenza, formazione e orientamento.
            </p>
          </div>

          {COLUMNS.map((col) => (
            <div key={col.title} className="md:col-span-2">
              <p
                className="eyebrow"
                style={{ color: "var(--color-accent-light)" }}
              >
                {col.title}
              </p>
              <ul className="mt-4 space-y-2">
                {col.links.map((link) => (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      className="link-underline text-sm text-[var(--color-background)]/90 hover:text-[var(--color-background)]"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
                {col.title === "Legale" && (
                  <li>
                    <CookiePreferencesButton tone="dark" />
                  </li>
                )}
              </ul>
            </div>
          ))}

          <div className="md:col-span-3">
            <p
              className="eyebrow"
              style={{ color: "var(--color-accent-light)" }}
            >
              Contatti
            </p>
            <ul className="mt-4 space-y-2 text-sm text-[var(--color-background)]/90">
              <li>🕘 Lunedì – Venerdì | 9:00 – 19:00</li>
              <li>📍 Catania e Milano, con operatività nazionale</li>
              <li>
                💻 Consulenze e attività in presenza e online, su tutto il
                territorio nazionale
              </li>
              <li>
                📞{" "}
                <a href="tel:+393508502846" className="link-underline">
                  +39 350 850 2846
                </a>
              </li>
              <li>
                ✉️{" "}
                <a
                  href="mailto:s.lucreziavalentino@gmail.com"
                  className="link-underline"
                >
                  s.lucreziavalentino@gmail.com
                </a>
              </li>
              <li>
                💬{" "}
                <a
                  href="https://whatsapp.com/channel/0029VbDBqHD89inkTkGaaj1M"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="link-underline"
                >
                  Canale WhatsApp
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-14 border-t border-white/10 pt-6">
          <PaymentMethods tone="dark" />
        </div>

        <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-xs tracking-widest uppercase text-[var(--color-muted-light)]">
            © {new Date().getFullYear()} Lucrezia · Tutti i diritti riservati
          </p>
          <p className="text-xs tracking-widest uppercase text-[var(--color-muted-light)]">
            Powered by Ing. Carlo Tregua
          </p>
        </div>
      </div>
    </footer>
  );
}

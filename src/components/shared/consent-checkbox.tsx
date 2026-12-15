import Link from "next/link";
import type { ReactNode } from "react";

/**
 * A required acknowledgement checkbox (privacy notice, terms). Works both
 * controlled (checked + onChange, in client forms) and uncontrolled (name +
 * required, in a server-action form). Links inside the label open in a new
 * tab so ticking the box never loses what the visitor has typed.
 */
export function ConsentCheckbox({
  name,
  checked,
  onChange,
  required = true,
  error,
  tone = "light",
  children,
}: {
  name?: string;
  checked?: boolean;
  onChange?: (checked: boolean) => void;
  required?: boolean;
  error?: string | null;
  tone?: "light" | "dark";
  children: ReactNode;
}) {
  const text = tone === "dark" ? "text-white/85" : "text-[var(--color-foreground-soft)]";
  return (
    <div>
      <label className={`flex cursor-pointer items-start gap-3 text-sm leading-relaxed ${text}`}>
        <input
          type="checkbox"
          name={name}
          value={name ? "1" : undefined}
          required={required}
          checked={checked}
          onChange={onChange ? (e) => onChange(e.target.checked) : undefined}
          className="mt-1 h-4 w-4 shrink-0 accent-[var(--color-foreground)]"
        />
        <span>{children}</span>
      </label>
      {error ? <p className="mt-1.5 pl-7 text-sm text-[var(--color-error)]">{error}</p> : null}
    </div>
  );
}

const LINK = "underline underline-offset-4 hover:text-[var(--color-accent)]";

/** «Dichiaro di aver preso visione dell'Informativa…», the wording Lucrezia asked for. */
export function PrivacyAckText() {
  return (
    <>
      Dichiaro di aver preso visione dell&apos;
      <Link href="/privacy" target="_blank" className={LINK}>
        Informativa sul trattamento dei dati personali
      </Link>
      .
    </>
  );
}

export function TermsAcceptText() {
  return (
    <>
      Accetto i{" "}
      <Link href="/termini" target="_blank" className={LINK}>
        Termini e Condizioni di vendita
      </Link>
      .
    </>
  );
}

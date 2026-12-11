"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";

export function PrintButton() {
  return (
    <button
      type="button"
      onClick={() => window.print()}
      className="bg-[var(--color-foreground)] px-8 py-3 text-sm tracking-wide text-[var(--color-background)] transition-colors hover:bg-[var(--color-accent)] print:hidden"
    >
      Stampa o salva in PDF
    </button>
  );
}

/**
 * The success page links here as soon as Stripe redirects, which can be a few
 * seconds before the webhook has written the order. Re-ask the server for a
 * short while instead of making the buyer reload by hand.
 */
export function RefreshUntilReady({ tries = 10, everyMs = 3000 }: { tries?: number; everyMs?: number }) {
  const router = useRouter();
  useEffect(() => {
    let n = 0;
    const id = setInterval(() => {
      n += 1;
      if (n > tries) clearInterval(id);
      else router.refresh();
    }, everyMs);
    return () => clearInterval(id);
  }, [router, tries, everyMs]);
  return null;
}

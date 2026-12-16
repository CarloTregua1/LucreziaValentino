"use client";

import { useState, useTransition } from "react";
import Link from "next/link";
import Image from "next/image";
import { useCartStore } from "@/lib/store/cart";
import { formatCents } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { useAuth } from "@/components/providers/firebase-provider";
import { createCheckoutSession } from "@/lib/actions/checkout";
import { PaymentMethods } from "@/components/shared/payment-methods";
import {
  ConsentCheckbox,
  PrivacyAck,
  TermsAcceptText,
} from "@/components/shared/consent-checkbox";
import { isPercorsoSlug } from "@/lib/content/educazione-familiare";

export function CartContents() {
  const { items, removeItem, updateQuantity, totalCents } = useCartStore();
  const { user, loading: authLoading } = useAuth();
  const [pending, startTransition] = useTransition();
  const [error, setError] = useState<string | null>(null);
  const [privacyAck, setPrivacyAck] = useState(false);
  const [termsAccepted, setTermsAccepted] = useState(false);
  const consented = privacyAck && termsAccepted;
  const hasPercorso = items.some((i) => isPercorsoSlug(i.productId));

  function handleCheckout() {
    setError(null);
    if (!consented) return;
    startTransition(async () => {
      const result = await createCheckoutSession({
        items: items.map((i) => ({
          productId: i.productId,
          quantity: i.quantity,
        })),
        privacyAck: true,
        termsAccepted: true,
      });
      if (result.ok) {
        window.location.href = result.url;
      } else {
        setError(result.error);
      }
    });
  }

  if (items.length === 0) {
    return (
      <div className="mt-20 flex flex-col items-center text-center">
        <div
          aria-hidden
          className="flex h-20 w-20 items-center justify-center rounded-full border border-[var(--color-border)] bg-[var(--color-card-subtle)] font-serif text-3xl text-[var(--color-accent)]"
        >
          ∅
        </div>
        <p className="mt-8 font-serif text-3xl text-[var(--color-foreground)]">
          Il carrello è{" "}
          <span className="serif-italic text-[var(--color-accent)]">vuoto</span>
        </p>
        <p className="mt-4 max-w-sm text-[var(--color-foreground-soft)]">
          Scopri i servizi e aggiungi quelli che fanno al caso tuo. Ti aspetto
          dall&apos;altra parte.
        </p>
        <Link
          href="/servizi"
          className="mt-10 inline-block bg-[var(--color-foreground)] px-9 py-3 text-sm tracking-wide text-[var(--color-background)] transition-colors hover:bg-[var(--color-accent)]"
        >
          Sfoglia i servizi
        </Link>
      </div>
    );
  }

  return (
    <div className="mt-12 grid gap-10 lg:grid-cols-[1fr_360px] lg:gap-12">
      {/* Items */}
      <div className="min-w-0 divide-y divide-[var(--color-border)] border-y border-[var(--color-border)]">
        {items.map((item) => (
          <div
            key={`${item.productId}-${item.variantId}`}
            className="flex gap-4 py-6 sm:gap-8"
          >
            <div className="relative h-20 w-20 shrink-0 overflow-hidden bg-[var(--color-card-subtle)] sm:h-32 sm:w-32">
              {item.image ? (
                <Image
                  src={item.image}
                  alt={item.name}
                  fill
                  className="object-cover"
                  sizes="(max-width: 640px) 80px, 128px"
                />
              ) : null}
            </div>
            {/* min-w-0 lets these flex children shrink below their content width;
                without it `min-width: auto` makes long service names overflow. */}
            <div className="flex min-w-0 flex-1 flex-col justify-between">
              <div className="flex items-start justify-between gap-3 sm:gap-4">
                <div className="min-w-0">
                  <p className="font-serif text-lg break-words text-[var(--color-foreground)] sm:text-xl">
                    {item.name}
                  </p>
                  {item.variantId && (
                    <p className="mt-0.5 text-sm text-[var(--color-muted)]">
                      {item.variantId}
                    </p>
                  )}
                  <p className="mt-1 text-xs uppercase tracking-widest text-[var(--color-muted)]">
                    {formatCents(item.priceCents)} cad.
                  </p>
                </div>
                <p className="shrink-0 font-serif text-lg whitespace-nowrap text-[var(--color-foreground)] sm:text-xl">
                  {formatCents(item.priceCents * item.quantity)}
                </p>
              </div>

              <div className="mt-4 flex flex-wrap items-center justify-between gap-x-4 gap-y-3">
                <div className="flex items-center border border-[var(--color-border)]">
                  <button
                    aria-label="Diminuisci quantità"
                    className="px-3 py-1.5 text-[var(--color-muted)] hover:text-[var(--color-foreground)]"
                    onClick={() =>
                      updateQuantity(
                        item.productId,
                        item.variantId,
                        item.quantity - 1,
                      )
                    }
                  >
                    −
                  </button>
                  <span className="min-w-[2.5ch] border-x border-[var(--color-border)] px-3 py-1.5 text-center text-sm">
                    {item.quantity}
                  </span>
                  <button
                    aria-label="Aumenta quantità"
                    className="px-3 py-1.5 text-[var(--color-muted)] hover:text-[var(--color-foreground)]"
                    onClick={() =>
                      updateQuantity(
                        item.productId,
                        item.variantId,
                        item.quantity + 1,
                      )
                    }
                  >
                    +
                  </button>
                </div>
                <button
                  className="link-underline text-xs uppercase tracking-widest text-[var(--color-muted)] hover:text-[var(--color-error)]"
                  onClick={() => removeItem(item.productId, item.variantId)}
                >
                  Rimuovi
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Summary */}
      <aside className="min-w-0 lg:sticky lg:top-24 lg:self-start">
        <div className="bg-[var(--color-card-subtle)] p-6 sm:p-8">
          <p className="eyebrow">Riepilogo</p>
          <div className="mt-6 space-y-3 text-sm">
            <div className="flex justify-between text-[var(--color-foreground-soft)]">
              <span>Subtotale</span>
              <span>{formatCents(totalCents())}</span>
            </div>
            <div className="flex justify-between text-[var(--color-foreground-soft)]">
              <span>IVA inclusa</span>
              <span>—</span>
            </div>
          </div>
          <div className="mt-5 flex flex-wrap items-baseline justify-between gap-x-3 gap-y-1 border-t border-[var(--color-border)] pt-5">
            <span className="text-xs uppercase tracking-widest text-[var(--color-muted)]">
              Totale
            </span>
            <span className="font-serif text-2xl whitespace-nowrap text-[var(--color-foreground)] sm:text-3xl">
              {formatCents(totalCents())}
            </span>
          </div>

          {user ? (
            <div className="mt-6 space-y-3">
              <ConsentCheckbox checked={privacyAck} onChange={setPrivacyAck}>
                <PrivacyAck percorsi={hasPercorso} />
              </ConsentCheckbox>
              <ConsentCheckbox checked={termsAccepted} onChange={setTermsAccepted}>
                <TermsAcceptText />
              </ConsentCheckbox>
            </div>
          ) : null}

          {user ? (
            <Button
              className="mt-6 w-full"
              onClick={handleCheckout}
              isLoading={pending}
              disabled={pending || items.length === 0 || !consented}
            >
              {pending ? "Reindirizzamento…" : "Procedi al pagamento"}
            </Button>
          ) : authLoading ? (
            <Button className="mt-6 w-full" disabled>
              Verifico accesso…
            </Button>
          ) : (
            <Link
              href="/login?from=/carrello"
              className="mt-6 block w-full bg-[var(--color-foreground)] py-4 text-center text-sm tracking-wide text-[var(--color-background)] transition-colors hover:bg-[var(--color-accent)]"
            >
              Accedi per acquistare
            </Link>
          )}

          {error && (
            <p className="mt-3 text-sm text-[var(--color-error)]">{error}</p>
          )}

          <Link
            href="/servizi"
            className="link-underline mt-5 block text-center text-sm text-[var(--color-foreground-soft)]"
          >
            Continua a sfogliare
          </Link>
        </div>
        <PaymentMethods detail noPaypal={hasPercorso} className="mt-6" />
      </aside>
    </div>
  );
}

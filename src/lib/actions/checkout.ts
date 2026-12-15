"use server";

import { cookies } from "next/headers";
import { stripe } from "@/lib/stripe/client";
import { adminDb } from "@/lib/firebase/admin";
import { verifySessionCookie } from "@/lib/firebase/auth";
import {
  createCheckoutSessionSchema,
  type CreateCheckoutSessionInput,
} from "@/lib/schemas/order";
import { appUrl } from "@/lib/app-url";
import { servizioLineItem } from "@/lib/stripe/line-items";
import { consentMetadata } from "@/lib/stripe/link-checkout";
import { isPercorsoSlug, PERCORSO_PAYMENT_METHODS } from "@/lib/content/educazione-familiare";
import type { ServizioDoc } from "@/types";

type Result =
  | { ok: true; url: string }
  | { ok: false; error: string; code?: "auth_required" };

const APP_URL = appUrl("http://localhost:3000");

export async function createCheckoutSession(
  input: CreateCheckoutSessionInput,
): Promise<Result> {
  const parsed = createCheckoutSessionSchema.safeParse(input);
  if (!parsed.success) {
    const consent = parsed.error.issues.some(
      (i) => i.path[0] === "privacyAck" || i.path[0] === "termsAccepted",
    );
    return {
      ok: false,
      error: consent
        ? "Per procedere conferma di aver letto l'informativa e di accettare i Termini."
        : "Carrello non valido.",
    };
  }

  const cookieStore = await cookies();
  const sessionCookie = cookieStore.get("session")?.value;
  if (!sessionCookie) {
    return { ok: false, error: "Devi accedere per completare l'acquisto.", code: "auth_required" };
  }

  const user = await verifySessionCookie(sessionCookie);
  if (!user) {
    return { ok: false, error: "Sessione scaduta. Effettua di nuovo l'accesso.", code: "auth_required" };
  }

  // Authoritative price lookup — never trust client cart prices
  const productIds = Array.from(new Set(parsed.data.items.map((i) => i.productId)));
  const snaps = await Promise.all(
    productIds.map((id) =>
      adminDb.collection("servizi").where("slug", "==", id).limit(1).get(),
    ),
  );

  const servizi = new Map<string, ServizioDoc>();
  for (const snap of snaps) {
    if (!snap.empty) {
      const doc = snap.docs[0].data() as ServizioDoc;
      servizi.set(doc.slug, doc);
    }
  }

  const lineItems: Array<ReturnType<typeof servizioLineItem>> = [];

  for (const item of parsed.data.items) {
    const servizio = servizi.get(item.productId);
    if (!servizio) {
      return { ok: false, error: `Servizio non trovato: ${item.productId}` };
    }
    if (servizio.status !== "published") {
      return { ok: false, error: `Servizio non disponibile: ${servizio.name}` };
    }
    lineItems.push(servizioLineItem(servizio, item.quantity));
  }

  try {
    const session = await stripe.checkout.sessions.create({
      mode: "payment",
      line_items: lineItems,
      customer_email: user.email,
      client_reference_id: user.uid,
      success_url: `${APP_URL}/checkout/successo?session_id={CHECKOUT_SESSION_ID}`,
      cancel_url: `${APP_URL}/carrello`,
      locale: "it",
      billing_address_collection: "auto",
      // A cart holding any percorso: card or Klarna only (see the constant).
      payment_method_types: parsed.data.items.some((i) => isPercorsoSlug(i.productId))
        ? [...PERCORSO_PAYMENT_METHODS]
        : undefined,
      metadata: {
        userId: user.uid,
        source: "cart",
        ...consentMetadata(),
      },
      payment_intent_data: {
        // In live mode a receipt is sent whenever receipt_email is set, without
        // depending on the Dashboard's "Successful payments" toggle — which is
        // per-mode and easy to enable on the wrong one. This is the app's only
        // customer email, so it shouldn't hinge on a setting we can't see.
        receipt_email: user.email,
        metadata: {
          userId: user.uid,
        },
      },
    });

    if (!session.url) {
      return { ok: false, error: "Impossibile creare la sessione di pagamento." };
    }

    return { ok: true, url: session.url };
  } catch (e) {
    console.error("Stripe checkout error", e);
    return {
      ok: false,
      error: e instanceof Error ? e.message : "Errore Stripe imprevisto.",
    };
  }
}

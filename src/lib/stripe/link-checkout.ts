import { randomBytes } from "crypto";
import { stripe } from "@/lib/stripe/client";
import { servizioLineItem } from "@/lib/stripe/line-items";
import { isPercorsoSlug, PERCORSO_PAYMENT_METHODS } from "@/lib/content/educazione-familiare";
import { LEGAL_UPDATED_AT_ISO } from "@/lib/legal/dates";
import type { ServizioDoc } from "@/types";

// Deliberately not in a "use server" file: every export of one is a Server
// Action, callable by direct POST with arbitrary arguments. This trusts the
// servizio it's given, which the /acquista route has just read from Firestore.

/** True when a servizio can be paid on-site through a direct link. */
export function isLinkPurchasable(servizio: ServizioDoc | null): servizio is ServizioDoc {
  return !!servizio && servizio.status === "published" && !servizio.externalUrl;
}

/**
 * A guest Checkout Session for one servizio, used by the direct buy links
 * (/acquista/[slug]) that the admin sends to new customers, once the
 * customer has ticked the privacy and terms boxes on that page. No account is
 * needed: Stripe collects the email, and the webhook links the order to an
 * existing account with that email, if there is one.
 *
 * `origin` is the host the customer opened the link on. Return URLs use it
 * rather than NEXT_PUBLIC_APP_URL so a customer who scanned a QR for the
 * custom domain (or a demo tunnel) comes back to that same host — the env
 * value is still the vercel.app host in production, and localhost in dev,
 * which a phone can't reach.
 */
export interface LinkCheckoutOptions {
  /** Buy as a gift voucher: Checkout asks for the recipients, the sender and a dedication. */
  gift?: boolean;
  /** Site path the customer returns to on cancel. Defaults to the servizio page. */
  cancelPath?: string;
}

/**
 * Proof of the two separate acknowledgements ticked on the site before
 * Checkout: when, and against which version of the legal pages.
 */
export function consentMetadata(): Record<string, string> {
  const at = new Date().toISOString();
  return { privacyAck: at, termsAccepted: at, legalVersion: LEGAL_UPDATED_AT_ISO };
}

/** Stripe Checkout custom field keys for a gift voucher, read back by the webhook. */
export const GIFT_FIELDS = {
  recipients: "beneficiari",
  from: "mittente",
  message: "dedica",
} as const;

/** A random, unguessable code; the voucher page is found by it. */
export function newVoucherCode(): string {
  const raw = randomBytes(8).toString("hex").toUpperCase();
  return `LV-${raw.slice(0, 4)}-${raw.slice(4, 8)}-${raw.slice(8, 12)}-${raw.slice(12)}`;
}

export async function createLinkCheckoutSession(
  servizio: ServizioDoc,
  origin: string,
  { gift = false, cancelPath }: LinkCheckoutOptions = {},
): Promise<string> {
  const base = origin.replace(/\/+$/, "");
  const metadata: Record<string, string> = {
    source: "link",
    slug: servizio.slug,
    ...consentMetadata(),
  };
  if (gift) {
    metadata.gift = "1";
    // Chosen now, not in the webhook, so the success page can link to the
    // voucher even if the webhook hasn't landed yet.
    metadata.voucherCode = newVoucherCode();
  }

  const lineItem = servizioLineItem(servizio, 1, base);
  if (gift) {
    lineItem.price_data.product_data.name = `Voucher regalo – ${servizio.name}`;
  }

  const session = await stripe.checkout.sessions.create({
    mode: "payment",
    line_items: [lineItem],
    success_url: `${base}/checkout/successo?session_id={CHECKOUT_SESSION_ID}`,
    cancel_url: `${base}${cancelPath ?? `/servizi/${servizio.slug}`}`,
    locale: "it",
    billing_address_collection: "auto",
    payment_method_types: isPercorsoSlug(servizio.slug)
      ? [...PERCORSO_PAYMENT_METHODS]
      : undefined,
    metadata,
    custom_fields: gift
      ? [
          {
            key: GIFT_FIELDS.recipients,
            label: { type: "custom", custom: "Nome dei beneficiari del voucher" },
            type: "text",
            text: { maximum_length: 120 },
          },
          {
            key: GIFT_FIELDS.from,
            label: { type: "custom", custom: "Da parte di" },
            type: "text",
            text: { maximum_length: 120 },
          },
          {
            key: GIFT_FIELDS.message,
            label: { type: "custom", custom: "Aggiungi una dedica" },
            type: "text",
            text: { maximum_length: 255 },
            optional: true,
          },
        ]
      : undefined,
    // receipt_email can't be set yet — the email is only known once the
    // customer types it into Checkout. The webhook sets it afterwards, which
    // is what makes Stripe send the receipt (see sendGuestReceipt).
    payment_intent_data: { metadata },
  });

  if (!session.url) throw new Error("Stripe returned a session without a URL");
  return session.url;
}

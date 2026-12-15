"use server";

import { headers } from "next/headers";
import { redirect } from "next/navigation";
import { getServizioBySlug } from "@/lib/actions/servizi";
import { createLinkCheckoutSession, isLinkPurchasable } from "@/lib/stripe/link-checkout";
import { PERCORSI_PAGE_PATH } from "@/lib/content/educazione-familiare";

// Pages a buy button may ask Checkout to return to on cancel (?da=…). An
// allowlist, so the link can't be turned into a redirect to anywhere else.
const CANCEL_PATHS = new Set([PERCORSI_PAGE_PATH]);

/**
 * The host the visitor actually used. Behind Vercel or a tunnel the request
 * URL can name an internal host, so prefer the forwarded headers. Only the
 * visitor's own Checkout return URLs depend on it, so a forged Host header
 * can only misdirect the forger.
 */
async function publicOrigin(): Promise<string> {
  const h = await headers();
  const host = h.get("x-forwarded-host") ?? h.get("host") ?? "localhost:3000";
  const proto =
    h.get("x-forwarded-proto")?.split(",")[0]?.trim() ||
    (/^(localhost|127\.|\[::1\])/.test(host) ? "http" : "https");
  return `${proto}://${host}`;
}

/**
 * Submitted by the confirm form on /acquista/[slug]. Everything is re-read
 * here: a Server Action is a public endpoint, so the form's fields are only
 * hints. The checkboxes are `required` in the browser and checked again here.
 */
export async function startLinkCheckout(formData: FormData): Promise<void> {
  const slug = String(formData.get("slug") ?? "");
  const gift = formData.get("regalo") === "1";
  const da = String(formData.get("da") ?? "");

  const servizio = await getServizioBySlug(slug);
  if (!isLinkPurchasable(servizio)) redirect("/servizi");

  if (formData.get("privacy") !== "1" || formData.get("termini") !== "1") {
    const q = new URLSearchParams({ errore: "consenso" });
    if (gift) q.set("regalo", "1");
    if (CANCEL_PATHS.has(da)) q.set("da", da);
    redirect(`/acquista/${servizio.slug}?${q}`);
  }

  let checkoutUrl: string;
  try {
    checkoutUrl = await createLinkCheckoutSession(servizio, await publicOrigin(), {
      gift,
      cancelPath: CANCEL_PATHS.has(da) ? da : undefined,
    });
  } catch (e) {
    console.error("Direct-link checkout failed", e);
    // Fall back to the normal page, where the cart still works.
    redirect(`/servizi/${servizio.slug}`);
  }
  // Outside the try: redirect() works by throwing.
  redirect(checkoutUrl);
}

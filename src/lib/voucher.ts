import { adminDb } from "@/lib/firebase/admin";
import type { OrderDoc } from "@/types";

const CODE_RE = /^LV-[0-9A-F]{4}-[0-9A-F]{4}-[0-9A-F]{4}-[0-9A-F]{4}$/;

export function isVoucherCode(code: string): boolean {
  return CODE_RE.test(code);
}

/**
 * The gift order behind a voucher code, or null. The code itself is the only
 * credential (16 random hex digits), the same way a printed voucher works:
 * whoever holds it can see it, and the page never shows the price or the
 * buyer's email.
 */
export async function getVoucherOrder(code: string): Promise<OrderDoc | null> {
  if (!isVoucherCode(code)) return null;
  const snap = await adminDb
    .collection("ordini")
    .where("gift.code", "==", code)
    .limit(1)
    .get();
  return snap.empty ? null : (snap.docs[0].data() as OrderDoc);
}

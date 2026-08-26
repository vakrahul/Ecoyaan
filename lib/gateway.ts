/**
 * Agent Commerce Gateway client for Ecoyaan.
 *
 * One integration point: this store talks to OUR gateway for
 * ML-ranked cross-sells, campaign offers, and server-authoritative quotes.
 * The gateway (not the UI) computes every price — same discipline as TrailKit.
 */
import type { CartItem } from "./types";

export const GATEWAY = process.env.NEXT_PUBLIC_GATEWAY_URL ?? "http://127.0.0.1:8123";
export const MERCHANT_SLUG = "ecoyaan";

/** Map Ecoyaan product ids to gateway SKUs. */
export function skuFor(productId: number): string {
  return `eco-${productId}`;
}

export interface Suggestion {
  sku: string;
  name: string;
  price_paise: number;
  p_accept?: number;
  expected_incremental_paise?: number;
  reason?: string;
}

interface Offer {
  campaign_id: string;
  title: string;
  base_sku: string;
  companion_sku: string | null;
  discount_pct: number;
}

/**
 * Ask the gateway what to upsell for this cart.
 * Falls back gracefully — if the gateway is down, Ecoyaan keeps working.
 */
export async function fetchUpsell(cart: CartItem[]): Promise<Suggestion[]> {
  if (cart.length === 0) return [];
  try {
    // score_recommendations against the first cart item's base SKU family;
    // for the demo we use the merchant preview endpoint per base item.
    const baseSku = skuFor(cart[0].product_id);
    const inCart = new Set(cart.map((i) => skuFor(i.product_id)));
    const res = await fetch(`${GATEWAY}/merchant/recommendations/preview`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ base_sku: baseSku, session_id: `ecoyaan-${Date.now()}` }),
      signal: AbortSignal.timeout(4000),
    });
    if (!res.ok) return [];
    const data = await res.json();
    const recs: Suggestion[] = (data.recommendations ?? [])
      .filter((r: { sku: string }) => !inCart.has(r.sku))
      .slice(0, 2)
      .map((r: { sku: string; name: string; price_paise: number; p_accept: number; expected_incremental_paise: number }) => ({
        sku: r.sku, name: r.name, price_paise: r.price_paise,
        p_accept: r.p_accept, expected_incremental_paise: r.expected_incremental_paise,
      }));
    if (recs.length > 0) return recs;

    // no scored companions? fall back to active campaign pairing within Ecoyaan
    const offers = await fetchOffers();
    const match = offers.find((o) => o.base_sku === baseSku && o.companion_sku && !inCart.has(o.companion_sku));
    if (match?.companion_sku) {
      const prod = await fetchProduct(match.companion_sku);
      if (prod) return [{ ...prod, reason: `${match.discount_pct}% off in ${match.title}` }];
    }
    return [];
  } catch {
    return [];   // gateway offline → silent degradation, cart still works
  }
}

export async function fetchOffers(): Promise<Offer[]> {
  try {
    const res = await fetch(`${GATEWAY}/campaigns/active`, { signal: AbortSignal.timeout(3000) });
    if (!res.ok) return [];
    const data = await res.json();
    return (data.offers ?? []).filter((o: Offer) =>
      o.base_sku.startsWith("eco-") || (o.companion_sku ?? "").startsWith("eco-"));
  } catch {
    return [];
  }
}

export async function fetchProduct(sku: string): Promise<Suggestion | null> {
  try {
    const res = await fetch(`${GATEWAY}/api/catalog/inventory/${sku}`, { signal: AbortSignal.timeout(3000) });
    if (!res.ok) return null;
    void res; // availability confirmed; details come from catalog search below
    const sr = await fetch(`${GATEWAY}/api/catalog/search?query=${encodeURIComponent(sku)}&limit=1`,
      { signal: AbortSignal.timeout(3000) });
    const sd = await sr.json();
    const hit = (sd.results ?? []).find((x: { sku: string }) => x.sku === sku);
    return hit ? { sku: hit.sku, name: hit.name, price_paise: hit.price_paise } : null;
  } catch {
    return null;
  }
}

/** Server-authoritative quote: the ONLY price we trust for checkout totals. */
export async function fetchGatewayQuote(cart: CartItem[]): Promise<{ quote_id: string; total_rupees: number } | null> {
  try {
    const res = await fetch(`${GATEWAY}/api/commerce/quote`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        items: cart.map((i) => ({ sku: skuFor(i.product_id), qty: i.quantity })),
        merchant_slug: MERCHANT_SLUG,
      }),
      signal: AbortSignal.timeout(5000),
    });
    if (!res.ok) return null;
    const q = await res.json();
    return { quote_id: q.quote_id, total_rupees: q.total_paise / 100 };
  } catch {
    return null;
  }
}

"use client";

/**
 * AI Upsell Strip — powered by the Agent Commerce Gateway.
 *
 * Shows ML-ranked "frequently bought together" companions for the current
 * cart. Prices come from the gateway (server truth). If the gateway is
 * unreachable, this component renders NOTHING — Ecoyaan degrades gracefully.
 */
import { useEffect, useState } from "react";
import { Sparkles, Plus, TrendingUp } from "lucide-react";
import { useCart } from "@/context/CartContext";
import { fetchUpsell, skuFor, type Suggestion } from "@/lib/gateway";

export function GatewayUpsellStrip() {
  const { state, addItem } = useCart();
  const [suggestions, setSuggestions] = useState<Suggestion[]>([]);
  const [addedSku, setAddedSku] = useState<string | null>(null);

  useEffect(() => {
    let alive = true;
    const t = setTimeout(async () => {
      const recs = await fetchUpsell(state.cartItems);
      if (alive) setSuggestions(recs);
    }, 400);   // debounce cart churn
    return () => { alive = false; clearTimeout(t); };
  }, [state.cartItems]);

  if (suggestions.length === 0) return null;

  function handleAdd(s: Suggestion) {
    const productId = parseInt(s.sku.replace("eco-", ""), 10);
    addItem({
      product_id: Number.isFinite(productId) ? productId : 999,
      product_name: s.name,
      product_price: Math.round(s.price_paise / 100),
      quantity: 1,
      image: "/images/cotton-bag.png",
    });
    setAddedSku(s.sku);
    setTimeout(() => setAddedSku(null), 1600);
  }

  return (
    <div className="rounded-2xl border border-[#E2540A]/20 bg-gradient-to-br from-orange-50 to-amber-50 p-4 animate-fade-up">
      <div className="flex items-center gap-2 mb-3">
        <Sparkles className="w-4 h-4 text-[#E2540A]" aria-hidden />
        <h2 className="font-semibold text-gray-900 text-sm">Frequently bought together</h2>
        <span className="ml-auto text-[10px] uppercase tracking-wider text-gray-400 font-bold">
          AI · Agent Commerce Gateway
        </span>
      </div>

      <div className="space-y-2.5">
        {suggestions.map((s) => (
          <div key={s.sku}
            className="flex items-center gap-3 bg-white rounded-xl border border-gray-100 p-3">
            <div className="w-10 h-10 rounded-lg bg-emerald-50 border border-emerald-100 flex items-center justify-center text-lg shrink-0">
              🌿
            </div>
            <div className="min-w-0 flex-1">
              <p className="text-sm font-medium text-gray-900 truncate">{s.name}</p>
              <div className="flex items-center gap-2 mt-0.5">
                <span className="text-xs text-gray-500">₹{Math.round(s.price_paise / 100)}</span>
                {typeof s.p_accept === "number" && s.p_accept > 0 && (
                  <span className="inline-flex items-center gap-1 text-[10px] text-[#E2540A] font-semibold">
                    <TrendingUp className="w-3 h-3" aria-hidden />
                    {Math.round(s.p_accept * 100)}% match
                  </span>
                )}
                {s.reason && (
                  <span className="text-[10px] px-1.5 py-0.5 rounded bg-green-100 text-green-700 font-semibold">
                    {s.reason}
                  </span>
                )}
              </div>
            </div>
            <button
              onClick={() => handleAdd(s)}
              disabled={addedSku === s.sku}
              className="shrink-0 inline-flex items-center gap-1 bg-[#E2540A] text-white rounded-full px-3 py-1.5 text-xs font-semibold hover:bg-[#c9490a] active:scale-[0.98] transition-all disabled:opacity-60"
              aria-label={`Add ${s.name} to cart`}
            >
              <Plus className="w-3.5 h-3.5" aria-hidden />
              {addedSku === s.sku ? "Added!" : "Add"}
            </button>
          </div>
        ))}
      </div>

      <p className="text-[10px] text-gray-400 mt-2.5 leading-relaxed">
        Ranked by XGBoost acceptance model · prices verified server-side by the
        Agent Commerce Gateway before checkout.
      </p>
    </div>
  );
}

/** Helper re-export so other components can resolve SKUs consistently. */
export { skuFor };

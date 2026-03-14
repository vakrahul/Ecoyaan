import type { CartItem } from "@/lib/types";
import { formatPrice, getSubtotal, getTotal } from "@/lib/cartCalculations";

interface OrderSummaryProps {
  items: CartItem[];
  shippingFee: number;
  discount: number;
  compact?: boolean;
}

export function OrderSummary({ items, shippingFee, discount, compact = false }: OrderSummaryProps) {
  const subtotal = getSubtotal(items);
  const total = getTotal(items, shippingFee, discount);

  return (
    <div className="bg-white rounded-2xl border border-gray-100 overflow-hidden">
      {!compact && (
        <div className="px-5 py-4 border-b border-gray-50">
          <h2 className="font-display font-bold text-gray-900 text-lg">Order Summary</h2>
        </div>
      )}
      <div className="px-5 py-4 space-y-2.5">
        <Row label="Subtotal" value={formatPrice(subtotal)} />
        <Row label="Shipping" value={shippingFee === 0 ? "Free" : formatPrice(shippingFee)} />
        {discount > 0 && (
          <Row label="Discount" value={`−${formatPrice(discount)}`} valueClass="text-green-600" />
        )}
        <div className="h-px bg-gray-100 my-1" />
        <div className="flex items-center justify-between">
          <span className="font-bold text-gray-900 text-base">Total</span>
          <span className="font-bold text-[#E2540A] text-xl">{formatPrice(total)}</span>
        </div>
        <p className="text-xs text-gray-400">Inclusive of all taxes</p>
      </div>
    </div>
  );
}

function Row({
  label,
  value,
  valueClass = "text-gray-700",
}: {
  label: string;
  value: string;
  valueClass?: string;
}) {
  return (
    <div className="flex items-center justify-between text-sm">
      <span className="text-gray-500">{label}</span>
      <span className={`font-medium ${valueClass}`}>{value}</span>
    </div>
  );
}

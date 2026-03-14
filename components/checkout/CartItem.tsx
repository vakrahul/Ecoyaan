import type { CartItem as CartItemType } from "@/lib/types";
import { formatPrice } from "@/lib/cartCalculations";
import { Minus, Plus, Trash2 } from "lucide-react";
import Image from "next/image";

interface CartItemProps {
  item: CartItemType;
  index?: number;
  onUpdateQty?: (productId: number, qty: number) => void;
  onRemove?: (productId: number) => void;
}

export function CartItem({ item, index = 0, onUpdateQty, onRemove }: CartItemProps) {
  const delayClass = ["stagger-1", "stagger-2", "stagger-3", "stagger-4"][index] ?? "";
  return (
    <article
      className={`bg-white rounded-2xl border border-gray-100 p-4 flex gap-4 hover:border-gray-200 hover:shadow-sm transition-all duration-200 animate-fade-up ${delayClass}`}
    >
      <div className="relative w-20 h-20 flex-shrink-0 rounded-xl overflow-hidden bg-gray-50">
        <Image
          src={item.image}
          alt={item.product_name}
          className="object-cover w-full h-full"
          width={80}
          height={80}
        />
      </div>

      <div className="flex-1 min-w-0 flex flex-col justify-between">
        <div>
          <p className="font-semibold text-gray-900 text-sm leading-snug line-clamp-2">
            {item.product_name}
          </p>
        </div>

        <div className="flex items-center justify-between mt-2">
          <span className="text-base font-bold text-[#E2540A]">
            {formatPrice(item.product_price * item.quantity)}
          </span>

          {/* Quantity controls */}
          {onUpdateQty && onRemove ? (
            <div className="flex items-center gap-1">
              {item.quantity === 1 ? (
                <button
                  onClick={() => onRemove(item.product_id)}
                  className="w-7 h-7 rounded-lg bg-red-50 hover:bg-red-100 flex items-center justify-center transition-colors"
                  aria-label={`Remove ${item.product_name}`}
                >
                  <Trash2 className="w-3.5 h-3.5 text-red-500" />
                </button>
              ) : (
                <button
                  onClick={() => onUpdateQty(item.product_id, item.quantity - 1)}
                  className="w-7 h-7 rounded-lg bg-gray-100 hover:bg-gray-200 flex items-center justify-center transition-colors"
                  aria-label="Decrease quantity"
                >
                  <Minus className="w-3.5 h-3.5 text-gray-600" />
                </button>
              )}
              <span className="w-8 text-center text-sm font-semibold text-gray-900">
                {item.quantity}
              </span>
              <button
                onClick={() => onUpdateQty(item.product_id, item.quantity + 1)}
                className="w-7 h-7 rounded-lg bg-[#E2540A]/10 hover:bg-[#E2540A]/20 flex items-center justify-center transition-colors"
                aria-label="Increase quantity"
              >
                <Plus className="w-3.5 h-3.5 text-[#E2540A]" />
              </button>
            </div>
          ) : (
            <span className="text-xs text-gray-400">
              Qty: {item.quantity} · {formatPrice(item.product_price)} each
            </span>
          )}
        </div>
      </div>
    </article>
  );
}

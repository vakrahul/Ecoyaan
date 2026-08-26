"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { useCart } from "@/context/CartContext";
import { CartItem } from "@/components/checkout/CartItem";
import { OrderSummary } from "@/components/checkout/OrderSummary";
import { GatewayUpsellStrip } from "@/components/checkout/GatewayUpsellStrip";
import { Button } from "@/components/ui/Button";
import { Leaf, ShieldCheck, Truck, Tag, X } from "lucide-react";
import Link from "next/link";

export function CartClient() {
  const router = useRouter();
  const { state, updateQty, removeItem, applyCoupon } = useCart();

  // Coupon code state
  const [couponInput, setCouponInput] = useState("");
  const [couponMsg, setCouponMsg] = useState<{ text: string; ok: boolean } | null>(null);

  function handleApplyCoupon() {
    if (!couponInput.trim()) return;
    const result = applyCoupon(couponInput);
    setCouponMsg({ text: result.message, ok: result.success });
    if (result.success) setCouponInput("");
  }

  function handleRemoveCoupon() {
    applyCoupon(""); // passing empty removes it
    setCouponMsg(null);
    setCouponInput("");
  }

  if (state.cartItems.length === 0) {
    return (
      <div className="text-center py-20 animate-fade-up">
        <p className="text-5xl mb-4">🛒</p>
        <h1 className="font-display font-bold text-2xl text-gray-900 mb-2">Your cart is empty</h1>
        <p className="text-gray-500 text-sm mb-6">Add some eco-friendly products to get started.</p>
        <Link
          href="/"
          className="inline-flex items-center gap-2 bg-[#E2540A] text-white rounded-full px-6 py-3 text-sm font-semibold hover:bg-[#c9490a] hover:scale-105 transition-all duration-200 shadow-md"
        >
          Browse Products
        </Link>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      {/* Heading */}
      <div className="animate-fade-up">
        <h1 className="font-display font-bold text-2xl text-gray-900">Your Cart</h1>
        <p className="text-sm text-gray-500 mt-0.5">{state.cartItems.length} item{state.cartItems.length !== 1 ? "s" : ""}</p>
      </div>

      {/* Cart items with quantity controls */}
      <div className="space-y-3">
        {state.cartItems.map((item, idx) => (
          <CartItem
            key={item.product_id}
            item={item}
            index={idx}
            onUpdateQty={updateQty}
            onRemove={removeItem}
          />
        ))}
      </div>

      {/* AI upsell — powered by Agent Commerce Gateway */}
      <GatewayUpsellStrip />

      {/* Coupon code section */}
      <div className="bg-white rounded-2xl border border-gray-100 p-4 animate-fade-up stagger-2">
        <div className="flex items-center gap-2 mb-3">
          <Tag className="w-4 h-4 text-[#E2540A]" aria-hidden />
          <h2 className="font-semibold text-gray-900 text-sm">Discount Code</h2>
        </div>

        {state.couponCode ? (
          <div className="flex items-center justify-between p-3 rounded-xl bg-green-50 border border-green-200">
            <div className="flex items-center gap-2">
              <span className="text-xs font-semibold text-green-700 bg-green-100 px-2 py-0.5 rounded">{state.couponCode}</span>
              <span className="text-xs text-green-600">Applied!</span>
            </div>
            <button onClick={handleRemoveCoupon} className="text-gray-400 hover:text-red-500 transition-colors" aria-label="Remove coupon">
              <X className="w-4 h-4" />
            </button>
          </div>
        ) : (
          <div className="flex gap-2">
            <input
              type="text"
              value={couponInput}
              onChange={(e) => { setCouponInput(e.target.value.toUpperCase()); setCouponMsg(null); }}
              placeholder="Enter code (e.g. ECO10)"
              className="flex-1 px-3 py-2.5 text-sm border border-gray-200 rounded-xl focus:outline-none focus:border-[#E2540A] focus:ring-1 focus:ring-[#E2540A]/20 transition-all placeholder:text-gray-300"
              aria-label="Discount code"
              onKeyDown={(e) => e.key === "Enter" && handleApplyCoupon()}
            />
            <button
              onClick={handleApplyCoupon}
              className="px-4 py-2.5 bg-[#E2540A] text-white rounded-xl text-sm font-semibold hover:bg-[#c9490a] transition-colors shrink-0"
            >
              Apply
            </button>
          </div>
        )}

        {couponMsg && (
          <p className={`text-xs mt-2 ${couponMsg.ok ? "text-green-600" : "text-red-500"}`} role="alert">
            {couponMsg.text}
          </p>
        )}

        <p className="text-xs text-gray-400 mt-2">Try: <span className="font-mono text-gray-500">ECO10</span> (10% off) or <span className="font-mono text-gray-500">GREEN50</span> (₹50 off)</p>
      </div>

      {/* Order summary */}
      <div className="animate-fade-up stagger-3">
        <OrderSummary
          items={state.cartItems}
          shippingFee={state.shippingFee}
          discount={state.discount}
        />
      </div>

      {/* Trust badges */}
      <div className="grid grid-cols-3 gap-2 animate-fade-up stagger-4">
        {[
          { icon: ShieldCheck, label: "Secure payment" },
          { icon: Truck, label: "Fast delivery" },
          { icon: Leaf, label: "Eco-friendly" },
        ].map(({ icon: Icon, label }) => (
          <div
            key={label}
            className="bg-white rounded-xl border border-gray-100 p-3 flex flex-col items-center gap-1 text-center"
          >
            <Icon className="w-4 h-4 text-[#E2540A]" aria-hidden />
            <span className="text-xs text-gray-500 leading-tight">{label}</span>
          </div>
        ))}
      </div>

      {/* CTA */}
      <div className="animate-fade-up stagger-4 pt-2">
        <Button
          size="lg"
          fullWidth
          onClick={() => router.push("/checkout")}
        >
          Proceed to Checkout →
        </Button>
      </div>
    </div>
  );
}

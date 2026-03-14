"use client";

import { useEffect, useRef } from "react";
import { useRouter } from "next/navigation";
import { useCart } from "@/context/CartContext";
import { Navbar } from "@/components/checkout/Navbar";
import { Button } from "@/components/ui/Button";
import { generateOrderId } from "@/lib/utils";
import { formatPrice, getTotal } from "@/lib/cartCalculations";
import { Leaf, Package } from "lucide-react";

// Generate a stable order ID per session
let ORDER_ID = "";

export default function SuccessPage() {
  const router = useRouter();
  const { state, clearCart } = useCart();
  const clearedRef = useRef(false);
  const emailSentRef = useRef(false);

  // Guard — must have placed order
  useEffect(() => {
    if (!state.orderPlaced && state.cartItems.length === 0) {
      router.replace("/cart");
    }
  }, [state.orderPlaced, state.cartItems.length, router]);

  // Generate stable order ID
  if (!ORDER_ID) ORDER_ID = generateOrderId();

  // Clear cart after a short delay so we can still read state
  useEffect(() => {
    if (state.orderPlaced && !clearedRef.current) {
      clearedRef.current = true;
      const t = setTimeout(() => clearCart(), 4000);
      return () => clearTimeout(t);
    }
  }, [state.orderPlaced, clearCart]);

  // Send confirmation email once
  useEffect(() => {
    if (state.orderPlaced && !emailSentRef.current && state.address && state.cartItems.length > 0) {
      emailSentRef.current = true;
      
      fetch("/api/send-confirmation", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          orderId: ORDER_ID,
          email: state.address.email,
          fullName: state.address.fullName,
          items: state.cartItems,
          total: getTotal(state.cartItems, state.shippingFee, state.discount),
          address: `${state.address.city}, ${state.address.state} — ${state.address.pinCode}`,
          paymentMethod: "Secured Payment"
        })
      }).catch(err => console.error("Failed to trigger email:", err));
    }
  }, [state.orderPlaced, state.address, state.cartItems, state.shippingFee, state.discount]);

  const total = getTotal(state.cartItems, state.shippingFee, state.discount);

  return (
    <div className="mesh-bg min-h-screen">
      <Navbar step={4} />
      <main className="max-w-lg mx-auto px-4 py-10 pb-20 flex flex-col items-center text-center">

        {/* Animated success icon */}
        <div className="relative mb-8 animate-scale-in">
          {/* Outer ring pulse */}
          <span className="absolute inset-0 rounded-full bg-green-100 animate-ping opacity-50" aria-hidden />
          <div className="relative w-24 h-24 rounded-full bg-green-50 border-4 border-green-200 flex items-center justify-center">
            <svg
              className="w-12 h-12 text-green-500"
              viewBox="0 0 52 52"
              fill="none"
              aria-hidden
            >
              <circle cx="26" cy="26" r="25" stroke="currentColor" strokeWidth="2" opacity="0.2" />
              <path
                d="M14 27l8 8 16-16"
                stroke="currentColor"
                strokeWidth="3"
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeDasharray="50"
                strokeDashoffset="0"
                className="animate-check-draw"
              />
            </svg>
          </div>
        </div>

        {/* Heading */}
        <div className="animate-fade-up space-y-1 mb-6">
          <h1 className="font-display font-bold text-3xl text-gray-900">
            Order Confirmed! 🎉
          </h1>
          <p className="text-gray-500 text-base">
            Thank you for your eco-friendly purchase
          </p>
        </div>

        {/* Order card */}
        <div className="w-full bg-white rounded-2xl border border-gray-100 p-5 space-y-4 animate-fade-up stagger-1 mb-6 text-left">
          <div className="flex items-center justify-between">
            <span className="text-sm text-gray-500">Order ID</span>
            <span className="font-mono font-semibold text-gray-900 text-sm">{ORDER_ID}</span>
          </div>
          <div className="h-px bg-gray-100" />

          {state.address && (
            <div>
              <p className="text-xs text-gray-400 uppercase tracking-wider mb-1">Delivering to</p>
              <p className="font-semibold text-gray-900 text-sm">{state.address.fullName}</p>
              <p className="text-sm text-gray-500">{state.address.city}, {state.address.state}</p>
            </div>
          )}

          <div className="h-px bg-gray-100" />

          <div className="flex items-center justify-between">
            <span className="text-sm text-gray-500">Amount paid</span>
            <span className="font-bold text-[#E2540A] text-lg">
              {total > 0 ? formatPrice(total) : "₹1,097"}
            </span>
          </div>

          {/* Eco impact */}
          <div className="bg-green-50 rounded-xl p-3 flex items-start gap-3 border border-green-100">
            <Leaf className="w-4 h-4 text-green-600 mt-0.5 flex-shrink-0" aria-hidden />
            <div>
              <p className="text-xs font-semibold text-green-800">You made an eco-impact!</p>
              <p className="text-xs text-green-600 mt-0.5">
                Your purchase supports sustainable farming and reduces plastic waste.
              </p>
            </div>
          </div>
        </div>

        {/* Delivery timeline */}
        <div className="w-full bg-white rounded-2xl border border-gray-100 p-5 animate-fade-up stagger-2 mb-8">
          <div className="flex items-center gap-2 mb-3">
            <Package className="w-4 h-4 text-[#E2540A]" aria-hidden />
            <h2 className="font-semibold text-gray-900 text-sm">Estimated delivery</h2>
          </div>
          <div className="flex items-center gap-2">
            {["Confirmed", "Packed", "Shipped", "Delivered"].map((stage, i, arr) => (
              <div key={stage} className="flex items-center flex-1 last:flex-none">
                <div className="flex flex-col items-center gap-1 flex-1">
                  <div className={`w-3 h-3 rounded-full ${i === 0 ? "bg-[#E2540A]" : "bg-gray-200"}`} aria-hidden />
                  <span className={`text-xs ${i === 0 ? "text-[#E2540A] font-semibold" : "text-gray-400"} whitespace-nowrap`}>
                    {stage}
                  </span>
                </div>
                {i < arr.length - 1 && (
                  <div className="h-0.5 flex-1 bg-gray-200 mb-3" aria-hidden />
                )}
              </div>
            ))}
          </div>
          <p className="text-xs text-gray-400 text-center mt-2">Estimated 3–5 business days</p>
        </div>

        {/* CTA */}
        <div className="w-full animate-fade-up stagger-3">
          <Button
            size="lg"
            fullWidth
            onClick={() => {
              ORDER_ID = "";
              router.push("/cart");
            }}
          >
            Continue Shopping
          </Button>
          <p className="text-xs text-gray-400 mt-3">
            A confirmation email has been sent to{" "}
            <span className="text-gray-600">{state.address?.email ?? "your inbox"}</span>
          </p>
        </div>
      </main>
    </div>
  );
}

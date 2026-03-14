"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { useCart } from "@/context/CartContext";
import { Navbar } from "@/components/checkout/Navbar";
import { AddressForm } from "@/components/checkout/AddressForm";
import { OrderSummary } from "@/components/checkout/OrderSummary";
import { MapPin } from "lucide-react";

export default function CheckoutPage() {
  const router = useRouter();
  const { state } = useCart();

  // Navigation guard — cart must have items
  useEffect(() => {
    if (state.cartItems.length === 0) {
      router.replace("/cart");
    }
  }, [state.cartItems.length, router]);

  if (state.cartItems.length === 0) return null;

  return (
    <div className="mesh-bg min-h-screen">
      <Navbar step={2} />
      <main className="max-w-3xl mx-auto px-4 py-6 pb-20">
        <div className="grid grid-cols-1 lg:grid-cols-5 gap-6">

          {/* Left — form */}
          <div className="lg:col-span-3 space-y-5 animate-fade-up">
            <div className="flex items-center gap-3">
              <span className="w-9 h-9 rounded-xl bg-[#E2540A]/10 flex items-center justify-center">
                <MapPin className="w-5 h-5 text-[#E2540A]" aria-hidden />
              </span>
              <div>
                <h1 className="font-display font-bold text-xl text-gray-900">Shipping Address</h1>
                <p className="text-xs text-gray-400">Where should we deliver?</p>
              </div>
            </div>

            <div className="bg-white rounded-2xl border border-gray-100 p-5">
              <AddressForm />
            </div>
          </div>

          {/* Right — summary (desktop) */}
          <div className="lg:col-span-2 hidden lg:block animate-fade-up stagger-2">
            <div className="sticky top-28 space-y-3">
              <h2 className="font-semibold text-sm text-gray-500 uppercase tracking-wider px-1">
                Order Summary
              </h2>
              <OrderSummary
                items={state.cartItems}
                shippingFee={state.shippingFee}
                discount={state.discount}
                compact
              />
            </div>
          </div>
        </div>

        {/* Mobile summary */}
        <div className="lg:hidden mt-5 animate-fade-up stagger-3">
          <OrderSummary
            items={state.cartItems}
            shippingFee={state.shippingFee}
            discount={state.discount}
          />
        </div>
      </main>
    </div>
  );
}

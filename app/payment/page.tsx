"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { useCart } from "@/context/CartContext";
import { Navbar } from "@/components/checkout/Navbar";
import { OrderSummary } from "@/components/checkout/OrderSummary";
import { Button } from "@/components/ui/Button";
import { CartItem } from "@/components/checkout/CartItem";
import { formatPrice, getTotal } from "@/lib/cartCalculations";
import { generateOrderId } from "@/lib/utils";
import { CreditCard, Lock, MapPin, ShieldCheck, Smartphone, Banknote } from "lucide-react";

type PaymentMethod = "upi" | "card" | "cod";

export default function PaymentPage() {
  const router = useRouter();
  const { state, placeOrder } = useCart();
  const [paying, setPaying] = useState(false);
  const [method, setMethod] = useState<PaymentMethod>("upi");

  // UPI state
  const [upiId, setUpiId] = useState("");

  // Card state
  const [cardNumber, setCardNumber] = useState("");
  const [cardExpiry, setCardExpiry] = useState("");
  const [cardCvv, setCardCvv] = useState("");
  const [cardName, setCardName] = useState("");

  // Validation
  const [errors, setErrors] = useState<Record<string, string>>({});

  // Navigation guards
  useEffect(() => {
    if (state.cartItems.length === 0) { router.replace("/cart"); return; }
    if (!state.address) { router.replace("/checkout"); }
  }, [state.cartItems.length, state.address, router]);

  if (!state.address || state.cartItems.length === 0) return null;

  const { address, cartItems, shippingFee, discount } = state;
  const total = getTotal(cartItems, shippingFee, discount);

  function formatCardNumber(val: string) {
    const digits = val.replace(/\D/g, "").slice(0, 16);
    return digits.replace(/(\d{4})(?=\d)/g, "$1 ");
  }

  function formatExpiry(val: string) {
    const digits = val.replace(/\D/g, "").slice(0, 4);
    if (digits.length >= 3) return `${digits.slice(0, 2)}/${digits.slice(2)}`;
    return digits;
  }

  function validate(): boolean {
    const newErrors: Record<string, string> = {};

    if (method === "upi") {
      if (!upiId.trim()) newErrors.upi = "UPI ID is required";
      else if (!/^[\w.-]+@[\w]+$/.test(upiId.trim())) newErrors.upi = "Enter a valid UPI ID (e.g. name@upi)";
    }

    if (method === "card") {
      const digits = cardNumber.replace(/\s/g, "");
      if (!digits) newErrors.cardNumber = "Card number is required";
      else if (digits.length !== 16) newErrors.cardNumber = "Card number must be 16 digits";

      if (!cardExpiry) newErrors.cardExpiry = "Expiry is required";
      else if (!/^\d{2}\/\d{2}$/.test(cardExpiry)) newErrors.cardExpiry = "Use MM/YY format";

      if (!cardCvv) newErrors.cardCvv = "CVV is required";
      else if (!/^\d{3}$/.test(cardCvv)) newErrors.cardCvv = "CVV must be 3 digits";

      if (!cardName.trim()) newErrors.cardName = "Cardholder name is required";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  }

  async function handlePay() {
    if (!validate()) return;
    setPaying(true);
    await new Promise((r) => setTimeout(r, 1800));
    placeOrder();
    router.push("/success");
  }

  const payLabel = method === "cod" ? "Place Order (Cash on Delivery)" : `Pay ${formatPrice(total)} Securely`;

  const METHODS: { id: PaymentMethod; icon: typeof Smartphone; label: string; desc: string }[] = [
    { id: "upi", icon: Smartphone, label: "UPI", desc: "Google Pay, PhonePe, Paytm" },
    { id: "card", icon: CreditCard, label: "Debit / Credit Card", desc: "Visa, Mastercard, Rupay" },
    { id: "cod", icon: Banknote, label: "Cash on Delivery", desc: "Pay when you receive" },
  ];

  return (
    <div className="mesh-bg min-h-screen">
      <Navbar step={3} />
      <main className="max-w-3xl mx-auto px-4 py-6 pb-20">
        <div className="grid grid-cols-1 lg:grid-cols-5 gap-6">

          {/* Left column */}
          <div className="lg:col-span-3 space-y-4">

            {/* Delivery address card */}
            <div className="bg-white rounded-2xl border border-gray-100 p-5 animate-fade-up">
              <div className="flex items-center justify-between mb-3">
                <div className="flex items-center gap-2">
                  <MapPin className="w-4 h-4 text-[#E2540A]" aria-hidden />
                  <h2 className="font-semibold text-gray-900 text-sm">Delivering to</h2>
                </div>
                <button
                  onClick={() => router.push("/checkout")}
                  className="text-xs text-[#E2540A] font-medium hover:underline"
                >
                  Change
                </button>
              </div>
              <div className="text-sm text-gray-600 space-y-0.5">
                <p className="font-semibold text-gray-900">{address.fullName}</p>
                <p>{address.city}, {address.state} — {address.pinCode}</p>
                <p className="text-gray-400">{address.phone} · {address.email}</p>
              </div>
            </div>

            {/* Items */}
            <div className="animate-fade-up stagger-1">
              <h2 className="font-semibold text-sm text-gray-500 mb-2 px-1 uppercase tracking-wider">
                Items
              </h2>
              <div className="space-y-2">
                {cartItems.map((item, idx) => (
                  <CartItem key={item.product_id} item={item} index={idx} />
                ))}
              </div>
            </div>

            {/* Payment method selector */}
            <div className="bg-white rounded-2xl border border-gray-100 p-5 animate-fade-up stagger-2">
              <div className="flex items-center gap-2 mb-4">
                <CreditCard className="w-4 h-4 text-[#E2540A]" aria-hidden />
                <h2 className="font-semibold text-gray-900 text-sm">Payment Method</h2>
              </div>

              {/* Method selection */}
              <div className="space-y-2 mb-4">
                {METHODS.map(({ id, icon: Icon, label, desc }) => (
                  <button
                    key={id}
                    onClick={() => { setMethod(id); setErrors({}); }}
                    className={`w-full flex items-center gap-3 p-3.5 rounded-xl border transition-all text-left ${
                      method === id
                        ? "border-[#E2540A] bg-[#E2540A]/5 ring-1 ring-[#E2540A]/20"
                        : "border-gray-100 hover:border-gray-200"
                    }`}
                    aria-pressed={method === id}
                  >
                    {/* Radio indicator */}
                    <div className={`w-5 h-5 rounded-full border-2 flex items-center justify-center shrink-0 ${
                      method === id ? "border-[#E2540A]" : "border-gray-300"
                    }`}>
                      {method === id && <div className="w-2.5 h-2.5 rounded-full bg-[#E2540A]" />}
                    </div>
                    <div className={`w-9 h-9 rounded-lg flex items-center justify-center shrink-0 ${
                      method === id ? "bg-[#E2540A]/10" : "bg-gray-100"
                    }`}>
                      <Icon className={`w-4 h-4 ${method === id ? "text-[#E2540A]" : "text-gray-500"}`} />
                    </div>
                    <div>
                      <p className={`text-sm font-semibold ${method === id ? "text-gray-900" : "text-gray-700"}`}>{label}</p>
                      <p className="text-xs text-gray-400">{desc}</p>
                    </div>
                  </button>
                ))}
              </div>

              {/* UPI details */}
              {method === "upi" && (
                <div className="space-y-3 pt-2 border-t border-gray-100">
                  <label className="block">
                    <span className="text-xs font-medium text-gray-600 mb-1 block">UPI ID</span>
                    <input
                      type="text"
                      value={upiId}
                      onChange={(e) => setUpiId(e.target.value)}
                      placeholder="yourname@upi"
                      className={`w-full px-3 py-2.5 text-sm border rounded-xl focus:outline-none focus:ring-1 transition-all placeholder:text-gray-300 ${
                        errors.upi ? "border-red-400 focus:border-red-400 focus:ring-red-200" : "border-gray-200 focus:border-[#E2540A] focus:ring-[#E2540A]/20"
                      }`}
                      aria-invalid={!!errors.upi}
                    />
                    {errors.upi && <p className="text-xs text-red-500 mt-1" role="alert">{errors.upi}</p>}
                  </label>
                  <div className="flex items-center gap-2 text-xs text-gray-400">
                    <ShieldCheck className="w-3.5 h-3.5" aria-hidden />
                    Secured by NPCI · Works with all UPI apps
                  </div>
                </div>
              )}

              {/* Card details */}
              {method === "card" && (
                <div className="space-y-3 pt-2 border-t border-gray-100">
                  <label className="block">
                    <span className="text-xs font-medium text-gray-600 mb-1 block">Card Number</span>
                    <input
                      type="text"
                      value={cardNumber}
                      onChange={(e) => setCardNumber(formatCardNumber(e.target.value))}
                      placeholder="1234 5678 9012 3456"
                      maxLength={19}
                      inputMode="numeric"
                      className={`w-full px-3 py-2.5 text-sm border rounded-xl focus:outline-none focus:ring-1 transition-all placeholder:text-gray-300 font-mono ${
                        errors.cardNumber ? "border-red-400 focus:border-red-400 focus:ring-red-200" : "border-gray-200 focus:border-[#E2540A] focus:ring-[#E2540A]/20"
                      }`}
                      aria-invalid={!!errors.cardNumber}
                    />
                    {errors.cardNumber && <p className="text-xs text-red-500 mt-1" role="alert">{errors.cardNumber}</p>}
                  </label>

                  <div className="grid grid-cols-2 gap-3">
                    <label className="block">
                      <span className="text-xs font-medium text-gray-600 mb-1 block">Expiry</span>
                      <input
                        type="text"
                        value={cardExpiry}
                        onChange={(e) => setCardExpiry(formatExpiry(e.target.value))}
                        placeholder="MM/YY"
                        maxLength={5}
                        inputMode="numeric"
                        className={`w-full px-3 py-2.5 text-sm border rounded-xl focus:outline-none focus:ring-1 transition-all placeholder:text-gray-300 font-mono ${
                          errors.cardExpiry ? "border-red-400 focus:border-red-400 focus:ring-red-200" : "border-gray-200 focus:border-[#E2540A] focus:ring-[#E2540A]/20"
                        }`}
                        aria-invalid={!!errors.cardExpiry}
                      />
                      {errors.cardExpiry && <p className="text-xs text-red-500 mt-1" role="alert">{errors.cardExpiry}</p>}
                    </label>
                    <label className="block">
                      <span className="text-xs font-medium text-gray-600 mb-1 block">CVV</span>
                      <input
                        type="password"
                        value={cardCvv}
                        onChange={(e) => setCardCvv(e.target.value.replace(/\D/g, "").slice(0, 3))}
                        placeholder="•••"
                        maxLength={3}
                        inputMode="numeric"
                        className={`w-full px-3 py-2.5 text-sm border rounded-xl focus:outline-none focus:ring-1 transition-all placeholder:text-gray-300 font-mono ${
                          errors.cardCvv ? "border-red-400 focus:border-red-400 focus:ring-red-200" : "border-gray-200 focus:border-[#E2540A] focus:ring-[#E2540A]/20"
                        }`}
                        aria-invalid={!!errors.cardCvv}
                      />
                      {errors.cardCvv && <p className="text-xs text-red-500 mt-1" role="alert">{errors.cardCvv}</p>}
                    </label>
                  </div>

                  <label className="block">
                    <span className="text-xs font-medium text-gray-600 mb-1 block">Cardholder Name</span>
                    <input
                      type="text"
                      value={cardName}
                      onChange={(e) => setCardName(e.target.value)}
                      placeholder="As printed on card"
                      className={`w-full px-3 py-2.5 text-sm border rounded-xl focus:outline-none focus:ring-1 transition-all placeholder:text-gray-300 ${
                        errors.cardName ? "border-red-400 focus:border-red-400 focus:ring-red-200" : "border-gray-200 focus:border-[#E2540A] focus:ring-[#E2540A]/20"
                      }`}
                      aria-invalid={!!errors.cardName}
                    />
                    {errors.cardName && <p className="text-xs text-red-500 mt-1" role="alert">{errors.cardName}</p>}
                  </label>

                  <div className="flex items-center gap-2 text-xs text-gray-400">
                    <Lock className="w-3.5 h-3.5" aria-hidden />
                    256-bit SSL encrypted · PCI DSS Level 1
                  </div>
                </div>
              )}

              {/* COD details */}
              {method === "cod" && (
                <div className="pt-2 border-t border-gray-100">
                  <div className="flex items-start gap-3 p-3 rounded-xl bg-amber-50 border border-amber-200">
                    <Banknote className="w-4 h-4 text-amber-600 mt-0.5 shrink-0" aria-hidden />
                    <div>
                      <p className="text-xs font-semibold text-amber-800">Cash on Delivery</p>
                      <p className="text-xs text-amber-600 mt-0.5">
                        Pay {formatPrice(total)} in cash when your order arrives. Please keep exact change ready.
                      </p>
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* Right column */}
          <div className="lg:col-span-2 space-y-4">
            <div className="sticky top-28 space-y-4">
              <OrderSummary
                items={cartItems}
                shippingFee={shippingFee}
                discount={discount}
              />

              {/* Pay button */}
              <div className="animate-fade-up stagger-3">
                <Button
                  size="lg"
                  fullWidth
                  loading={paying}
                  onClick={handlePay}
                  className="relative overflow-hidden"
                >
                  <Lock className="w-4 h-4" aria-hidden />
                  {paying ? "Processing..." : payLabel}
                </Button>
                <p className="text-center text-xs text-gray-400 mt-2 flex items-center justify-center gap-1">
                  <ShieldCheck className="w-3 h-3" aria-hidden />
                  256-bit SSL encrypted · PCI DSS compliant
                </p>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}

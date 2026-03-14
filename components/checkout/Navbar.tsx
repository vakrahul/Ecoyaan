import Link from "next/link";
import { Leaf } from "lucide-react";
import { CheckoutStepper } from "./CheckoutStepper";

interface NavbarProps {
  step?: 1 | 2 | 3 | 4;
}

export function Navbar({ step }: NavbarProps) {
  return (
    <header className="sticky top-0 z-30 bg-white/80 backdrop-blur-md border-b border-gray-100">
      <div className="max-w-3xl mx-auto px-4 py-3">
        <div className="flex flex-col gap-3">
          {/* Logo row */}
          <div className="flex items-center justify-between">
            <Link
              href="/cart"
              className="flex items-center gap-2 group"
              aria-label="Ecoyaan — go to cart"
            >
              <span className="w-8 h-8 bg-[#E2540A] rounded-lg flex items-center justify-center group-hover:scale-105 transition-transform">
                <Leaf className="w-4 h-4 text-white" aria-hidden />
              </span>
              <span className="font-display font-bold text-xl text-gray-900 tracking-tight">
                ecoyaan
              </span>
            </Link>
            <span className="text-xs text-gray-400 flex items-center gap-1">
              <span className="w-1.5 h-1.5 rounded-full bg-green-400 inline-block" aria-hidden />
              Secure checkout
            </span>
          </div>

          {/* Stepper */}
          {step && <CheckoutStepper currentStep={step} />}
        </div>
      </div>
    </header>
  );
}

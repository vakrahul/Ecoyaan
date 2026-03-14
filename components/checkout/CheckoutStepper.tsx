"use client";
import { cn } from "@/lib/utils";
import { Check } from "lucide-react";

const STEPS = [
  { id: 1, label: "Cart" },
  { id: 2, label: "Address" },
  { id: 3, label: "Payment" },
  { id: 4, label: "Confirmed" },
];

interface CheckoutStepperProps {
  currentStep: 1 | 2 | 3 | 4;
}

export function CheckoutStepper({ currentStep }: CheckoutStepperProps) {
  return (
    <nav aria-label="Checkout progress" className="w-full">
      <ol className="flex items-center justify-center gap-0">
        {STEPS.map((step, idx) => {
          const completed = step.id < currentStep;
          const active = step.id === currentStep;

          return (
            <li key={step.id} className="flex items-center">
              {/* Step dot + label */}
              <div className="flex flex-col items-center gap-1.5">
                <div
                  className={cn(
                    "w-8 h-8 rounded-full flex items-center justify-center text-sm font-semibold transition-all duration-300",
                    completed && "bg-[#E2540A] text-white",
                    active && "bg-[#E2540A] text-white ring-4 ring-[#E2540A]/20",
                    !completed && !active && "bg-gray-100 text-gray-400"
                  )}
                  aria-current={active ? "step" : undefined}
                >
                  {completed ? (
                    <Check className="w-4 h-4" aria-label="Completed" />
                  ) : (
                    <span aria-hidden>{step.id}</span>
                  )}
                </div>
                <span
                  className={cn(
                    "text-xs font-medium transition-colors duration-200 hidden sm:block",
                    (active || completed) ? "text-[#E2540A]" : "text-gray-400"
                  )}
                >
                  {step.label}
                </span>
              </div>

              {/* Connector line */}
              {idx < STEPS.length - 1 && (
                <div
                  className={cn(
                    "h-0.5 w-12 sm:w-20 mx-1 sm:mx-2 transition-colors duration-300 mt-[-10px] sm:mt-[-10px]",
                    step.id < currentStep ? "bg-[#E2540A]" : "bg-gray-200"
                  )}
                  aria-hidden
                />
              )}
            </li>
          );
        })}
      </ol>
    </nav>
  );
}

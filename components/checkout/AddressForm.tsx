"use client";
import { useForm } from "react-hook-form";
import { useRouter } from "next/navigation";
import { useCart } from "@/context/CartContext";
import { InputField } from "@/components/ui/InputField";
import { Button } from "@/components/ui/Button";
import type { Address } from "@/lib/types";

const INDIAN_STATES = [
  "Andhra Pradesh","Arunachal Pradesh","Assam","Bihar","Chhattisgarh",
  "Goa","Gujarat","Haryana","Himachal Pradesh","Jharkhand","Karnataka",
  "Kerala","Madhya Pradesh","Maharashtra","Manipur","Meghalaya","Mizoram",
  "Nagaland","Odisha","Punjab","Rajasthan","Sikkim","Tamil Nadu","Telangana",
  "Tripura","Uttar Pradesh","Uttarakhand","West Bengal",
  "Andaman & Nicobar Islands","Chandigarh","Dadra & Nagar Haveli","Daman & Diu",
  "Delhi","Jammu & Kashmir","Ladakh","Lakshadweep","Puducherry",
];

export function AddressForm() {
  const router = useRouter();
  const { setAddress } = useCart();

  const {
    register,
    handleSubmit,
    formState: { errors, isValid, isSubmitting },
  } = useForm<Address>({ mode: "onChange" });

  const onSubmit = (data: Address) => {
    setAddress(data);
    router.push("/payment");
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} noValidate className="space-y-5">
      {/* Name + Email */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <InputField
          label="Full Name"
          required
          placeholder="Arjun Sharma"
          error={errors.fullName?.message}
          {...register("fullName", { required: "Full name is required" })}
        />
        <InputField
          label="Email"
          type="email"
          required
          placeholder="arjun@email.com"
          error={errors.email?.message}
          {...register("email", {
            required: "Email is required",
            pattern: {
              value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
              message: "Enter a valid email address",
            },
          })}
        />
      </div>

      {/* Phone + PIN */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <InputField
          label="Phone Number"
          type="tel"
          required
          placeholder="9876543210"
          hint="10-digit mobile number"
          error={errors.phone?.message}
          {...register("phone", {
            required: "Phone number is required",
            pattern: {
              value: /^[6-9][0-9]{9}$/,
              message: "Enter a valid 10-digit Indian mobile number",
            },
          })}
        />
        <InputField
          label="PIN Code"
          type="text"
          inputMode="numeric"
          required
          placeholder="500032"
          error={errors.pinCode?.message}
          {...register("pinCode", {
            required: "PIN code is required",
            pattern: {
              value: /^[1-9][0-9]{5}$/,
              message: "Enter a valid 6-digit PIN code",
            },
          })}
        />
      </div>

      {/* City */}
      <InputField
        label="City"
        required
        placeholder="Hyderabad"
        error={errors.city?.message}
        {...register("city", { required: "City is required" })}
      />

      {/* State */}
      <div className="flex flex-col gap-1">
        <label htmlFor="state" className="text-sm font-semibold text-gray-700">
          State <span className="text-[#E2540A]" aria-hidden>*</span>
        </label>
        <select
          id="state"
          className={`w-full rounded-xl border bg-white px-4 py-3 text-base font-body text-gray-900 transition-all duration-150 focus:outline-none focus:ring-2 focus:ring-[#E2540A]/40 focus:border-[#E2540A] ${
            errors.state ? "border-red-400" : "border-gray-200 hover:border-gray-300"
          }`}
          aria-invalid={!!errors.state}
          {...register("state", { required: "Please select your state" })}
        >
          <option value="">Select state</option>
          {INDIAN_STATES.map((s) => (
            <option key={s} value={s}>{s}</option>
          ))}
        </select>
        {errors.state && (
          <p role="alert" className="text-xs text-red-500 mt-0.5 flex items-center gap-1">
            <span aria-hidden>⚠</span> {errors.state.message}
          </p>
        )}
      </div>

      <Button
        type="submit"
        size="lg"
        fullWidth
        loading={isSubmitting}
        disabled={!isValid}
        className="mt-2"
      >
        Continue to Payment →
      </Button>

      {!isValid && (
        <p className="text-center text-xs text-gray-400" aria-live="polite">
          Please fill all required fields to continue
        </p>
      )}
    </form>
  );
}

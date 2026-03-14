"use client";

import { useRouter } from "next/navigation";
import { useCart } from "@/context/CartContext";
import { ShoppingCart, Check } from "lucide-react";
import { useState } from "react";

interface AddToCartButtonProps {
  product: {
    id: number;
    name: string;
    price: number;
    image: string;
  };
  className?: string;
}

export function AddToCartButton({ product, className = "" }: AddToCartButtonProps) {
  const { addItem } = useCart();
  const router = useRouter();
  const [added, setAdded] = useState(false);

  function handleClick() {
    addItem({
      product_id: product.id,
      product_name: product.name,
      product_price: product.price,
      quantity: 1,
      image: product.image,
    });
    setAdded(true);
    setTimeout(() => {
      router.push("/cart");
    }, 400);
  }

  return (
    <button
      onClick={handleClick}
      disabled={added}
      className={`flex items-center justify-center gap-2 w-full rounded-full py-2.5 text-sm font-semibold transition-all duration-200 ${
        added
          ? "bg-green-500 text-white"
          : "bg-[#E2540A] text-white hover:bg-[#c9490a] hover:scale-105 shadow-md shadow-orange-100"
      } ${className}`}
      aria-label={`Add ${product.name} to cart`}
    >
      {added ? (
        <>
          <Check className="w-4 h-4" aria-hidden />
          Added!
        </>
      ) : (
        <>
          <ShoppingCart className="w-4 h-4" aria-hidden />
          Add to Cart
        </>
      )}
    </button>
  );
}

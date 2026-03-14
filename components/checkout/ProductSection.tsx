"use client";

import { AddToCartButton } from "./AddToCartButton";
import Image from "next/image";

interface Product {
  id: number;
  name: string;
  price: number;
  oldPrice: number;
  image: string;
  bg: string;
}

interface ProductSectionProps {
  products: Product[];
}

export function ProductSection({ products }: ProductSectionProps) {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 max-w-2xl mx-auto">
      {products.map((p) => (
        <div
          key={p.id}
          className="border border-gray-100 rounded-2xl overflow-hidden hover:border-[#E2540A] hover:-translate-y-1 transition-all bg-white"
        >
          <div className={`h-48 bg-gradient-to-br ${p.bg} flex items-center justify-center p-4`}>
            <Image
              src={p.image}
              alt={p.name}
              className="h-36 w-36 object-contain drop-shadow-md"
              width={144}
              height={144}
            />
          </div>
          <div className="p-4">
            <p className="text-sm font-semibold text-gray-900 leading-snug mb-2 line-clamp-2">
              {p.name}
            </p>
            <div className="flex items-baseline gap-2 mb-4">
              <span className="text-lg font-bold text-[#E2540A]">₹{p.price}</span>
              <span className="text-sm text-gray-400 line-through">₹{p.oldPrice}</span>
            </div>
            <AddToCartButton
              product={{ id: p.id, name: p.name, price: p.price, image: p.image }}
            />
          </div>
        </div>
      ))}
    </div>
  );
}

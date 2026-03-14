import { Navbar } from "@/components/checkout/Navbar";
import { CartClient } from "./CartClient";

export default function CartPage() {
  return (
    <div className="mesh-bg min-h-screen">
      <Navbar step={1} />
      <main className="max-w-lg mx-auto px-4 py-6 pb-20">
        <CartClient />
      </main>
    </div>
  );
}

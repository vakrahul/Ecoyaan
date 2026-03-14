import Link from "next/link";
import { Leaf, ShieldCheck, Truck, CreditCard } from "lucide-react";
import { AnimatedHero } from "@/components/checkout/AnimatedHero";
import { ProductSection } from "@/components/checkout/ProductSection";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Ecoyaan — Shop Sustainably. Live Consciously.",
  description: "Premium eco-friendly products for everyday life. Every purchase plants a tree.",
};

const PRODUCTS = [
  { id: 101, name: "Bamboo Toothbrush (Pack of 4)", price: 299, oldPrice: 399, image: "/images/brush.png", bg: "from-green-50 to-emerald-100" },
  { id: 102, name: "Reusable Cotton Produce Bags", price: 450, oldPrice: 550, image: "/images/cotton-bag.png", bg: "from-emerald-50 to-green-100" },
];
const FEATURES = [
  { icon: Leaf, label: "100% Natural", desc: "Certified organic and sustainable materials.", bg: "bg-orange-50", color: "text-[#E2540A]" },
  { icon: ShieldCheck, label: "Zero Plastic", desc: "Recycled and biodegradable packaging.", bg: "bg-green-50", color: "text-green-600" },
  { icon: Truck, label: "Fast Delivery", desc: "Carbon-neutral shipping in 3–5 days.", bg: "bg-violet-50", color: "text-violet-600" },
  { icon: CreditCard, label: "Secure Checkout", desc: "256-bit SSL encrypted payments.", bg: "bg-blue-50", color: "text-blue-600" },
];
const TESTIMONIALS = [
  { text: "Switched to Ecoyaan 6 months ago. Bamboo toothbrushes are amazing and packaging is completely plastic-free!", name: "Priya Nair", city: "Bengaluru", bg: "bg-[#E2540A]" },
  { text: "Fast delivery and checkout is so smooth. Love that every purchase plants a tree. Highly recommend!", name: "Rahul Mehta", city: "Mumbai", bg: "bg-[#6B5CE7]" },
  { text: "Finally a brand that cares. Cotton bags are sturdy and beeswax wraps keep veggies fresh for days.", name: "Ananya Singh", city: "Delhi", bg: "bg-emerald-700" },
];
const STATS = [{ num: "1.2L+", label: "Happy customers" }, { num: "42K", label: "Trees planted" }, { num: "98%", label: "Plastic-free packaging" }];
const IMPACT = [{ num: "42K", label: "Trees planted across India" }, { num: "6.8T", label: "Tonnes of plastic avoided" }, { num: "3.2K", label: "Artisans supported" }];

export default function LandingPage() {
  return (
    <div className="font-body" style={{background:"linear-gradient(180deg, #FFF7ED 0%, #FFFFFF 30%, #ECFDF5 60%, #FFFFFF 100%)"}}>
      <header className="sticky top-0 z-30 bg-[#FAF9F7]/90 backdrop-blur-md border-b border-gray-100">
        <div className="max-w-5xl mx-auto px-5 py-4 flex items-center justify-between">
          <Link href="/" className="flex items-center gap-2 group">
            <span className="w-8 h-8 bg-[#E2540A] rounded-lg flex items-center justify-center group-hover:scale-105 transition-transform"><Leaf className="w-4 h-4 text-white" /></span>
            <span className="font-display font-bold text-xl text-gray-900">ecoyaan</span>
          </Link>
          <nav className="hidden sm:flex items-center gap-6 text-sm font-medium text-gray-500">
            <a href="#products" className="hover:text-gray-900 transition-colors">Products</a>
            <a href="#impact" className="hover:text-gray-900 transition-colors">Impact</a>
          </nav>
          <Link href="/cart" className="bg-[#E2540A] text-white rounded-full px-5 py-2.5 text-sm font-semibold hover:bg-[#c9490a] hover:scale-105 transition-all duration-200 shadow-md shadow-orange-100">Shop Now →</Link>
        </div>
      </header>

      <AnimatedHero />

      <div className="grid grid-cols-1 sm:grid-cols-3 border-y border-gray-100">
        {STATS.map(s=><div key={s.num} className="py-6 text-center border-b sm:border-b-0 sm:border-r border-gray-100 last:border-b-0 sm:last:border-r-0"><p className="font-display font-bold text-3xl text-[#E2540A]">{s.num}</p><p className="text-xs text-gray-400 mt-1 font-medium">{s.label}</p></div>)}
      </div>

      <section className="max-w-5xl mx-auto px-5 py-16">
        <p className="text-xs uppercase tracking-widest text-[#E2540A] font-bold text-center mb-2">Why Ecoyaan</p>
        <h2 className="font-display font-bold text-4xl text-center text-gray-900 mb-3">Built for a better planet</h2>
        <p className="text-gray-400 text-center text-sm max-w-sm mx-auto mb-10 leading-relaxed">Every product is vetted for sustainability, quality, and ethical sourcing.</p>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {FEATURES.map(({icon:Icon,label,desc,bg,color})=>(
            <div key={label} className="bg-white border border-gray-100 rounded-2xl p-5 hover:border-orange-200 hover:-translate-y-1 transition-all">
              <div className={`w-10 h-10 ${bg} rounded-xl flex items-center justify-center mb-3`}><Icon className={`w-5 h-5 ${color}`} /></div>
              <p className="font-semibold text-gray-900 text-sm mb-1">{label}</p>
              <p className="text-xs text-gray-400 leading-relaxed">{desc}</p>
            </div>
          ))}
        </div>
      </section>

      <section id="products" className="bg-white border-y border-gray-100 py-16 px-5">
        <div className="max-w-5xl mx-auto">
          <p className="text-xs uppercase tracking-widest text-[#E2540A] font-bold text-center mb-2">Best Sellers</p>
          <h2 className="font-display font-bold text-4xl text-center text-gray-900 mb-10">Shop our favourites</h2>
          <ProductSection products={PRODUCTS} />
        </div>
      </section>

      <section id="impact" className="py-16 px-5 relative overflow-hidden" style={{background:"linear-gradient(135deg,#1a1208 0%,#2d1f0e 100%)"}}>
        <div className="absolute inset-0 pointer-events-none" style={{background:"radial-gradient(ellipse 60% 60% at 80% 50%,rgba(226,84,10,0.2) 0%,transparent 65%)"}} />
        <div className="max-w-5xl mx-auto relative">
          <p className="text-xs uppercase tracking-widest text-[#E2540A] font-bold text-center mb-2">Our Impact</p>
          <h2 className="font-display font-bold text-4xl text-center text-white mb-10">Every order matters</h2>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            {IMPACT.map(i=><div key={i.num} className="bg-white/5 border border-white/10 rounded-2xl p-5 text-center"><p className="font-display font-bold text-3xl text-[#E2540A]">{i.num}</p><p className="text-xs text-gray-400 mt-2 leading-snug">{i.label}</p></div>)}
          </div>
        </div>
      </section>

      <section className="max-w-5xl mx-auto px-5 py-16">
        <p className="text-xs uppercase tracking-widest text-[#E2540A] font-bold text-center mb-2">Reviews</p>
        <h2 className="font-display font-bold text-4xl text-center text-gray-900 mb-10">What customers say</h2>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
          {TESTIMONIALS.map(t=>(
            <div key={t.name} className="bg-white border border-gray-100 rounded-2xl p-5">
              <p className="text-[#E2540A] text-sm mb-3">★★★★★</p>
              <p className="text-sm text-gray-600 italic leading-relaxed mb-4">&ldquo;{t.text}&rdquo;</p>
              <div className="flex items-center gap-2.5">
                <div className={`w-8 h-8 ${t.bg} rounded-full flex items-center justify-center text-white text-xs font-bold`}>{t.name[0]}</div>
                <div><p className="text-xs font-semibold text-gray-900">{t.name}</p><p className="text-xs text-gray-400">{t.city}</p></div>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="bg-white border-t border-gray-100 py-16 px-5 text-center">
        <div className="w-16 h-16 bg-orange-50 border border-orange-100 rounded-2xl flex items-center justify-center mx-auto mb-5"><Leaf className="w-7 h-7 text-[#E2540A]" /></div>
        <h2 className="font-display font-bold text-4xl text-gray-900 mb-3">Start your eco journey</h2>
        <p className="text-gray-400 text-sm max-w-xs mx-auto mb-8 leading-relaxed">Join 1.2 lakh Indians choosing sustainability. Free shipping on first order.</p>
        <div className="flex items-center justify-center gap-4 flex-wrap">
          <Link href="/cart" className="bg-[#E2540A] text-white rounded-full px-6 py-3 sm:px-7 sm:py-4 text-sm sm:text-base font-semibold hover:bg-[#c9490a] hover:scale-105 transition-all duration-200 shadow-lg shadow-orange-200/60 flex items-center gap-2">Shop Now →</Link>
          <a href="#products" className="bg-white border border-gray-200 text-gray-700 rounded-full px-6 py-3 sm:px-7 sm:py-4 text-sm sm:text-base font-semibold hover:border-[#E2540A] hover:text-[#E2540A] transition-all">Browse Products</a>
        </div>
      </section>

      <footer className="bg-gray-900 px-5 py-8">
        <div className="max-w-5xl mx-auto flex items-center justify-between flex-wrap gap-4">
          <div className="flex items-center gap-2"><div className="w-7 h-7 bg-[#E2540A] rounded-lg flex items-center justify-center"><Leaf className="w-3.5 h-3.5 text-white" /></div><span className="font-display font-bold text-lg text-white">ecoyaan</span></div>
          <div className="flex gap-5 text-xs text-gray-500">{["Privacy","Terms","Careers","Contact"].map(l=><span key={l} className="hover:text-gray-300 cursor-pointer transition-colors">{l}</span>)}</div>
          <p className="w-full text-center text-xs text-gray-600 mt-2">© 2024 Ecoyaan. Making India greener, one order at a time.</p>
        </div>
      </footer>
    </div>
  );
}

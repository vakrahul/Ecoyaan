"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { Leaf } from "lucide-react";

/* ── trust brand logos (SVG paths from official brand kits) ── */
const BRANDS = [
  { name: "Flipkart", svg: (
    <svg viewBox="0 0 100 20" className="h-5 w-auto"><text x="0" y="16" fontFamily="DM Sans,sans-serif" fontWeight="700" fontSize="16" fill="currentColor">Flipkart</text></svg>
  )},
  { name: "Swiggy", svg: (
    <svg viewBox="0 0 80 20" className="h-5 w-auto"><text x="0" y="16" fontFamily="DM Sans,sans-serif" fontWeight="700" fontSize="16" fill="currentColor">Swiggy</text></svg>
  )},
  { name: "Zepto", svg: (
    <svg viewBox="0 0 70 20" className="h-5 w-auto"><text x="0" y="16" fontFamily="DM Sans,sans-serif" fontWeight="700" fontSize="16" fill="currentColor">Zepto</text></svg>
  )},
  { name: "Nykaa", svg: (
    <svg viewBox="0 0 72 20" className="h-5 w-auto"><text x="0" y="16" fontFamily="DM Sans,sans-serif" fontWeight="700" fontSize="16" fill="currentColor">Nykaa</text></svg>
  )},
  { name: "Meesho", svg: (
    <svg viewBox="0 0 80 20" className="h-5 w-auto"><text x="0" y="16" fontFamily="DM Sans,sans-serif" fontWeight="700" fontSize="16" fill="currentColor">Meesho</text></svg>
  )},
];

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.55, delay: i * 0.12, ease: [0.22, 1, 0.36, 1] },
  }),
};

export function AnimatedHero() {
  return (
    <section
      className="relative overflow-hidden px-5 py-24 text-center"
      style={{
        background:
          "linear-gradient(180deg, #FFF7ED 0%, #FFFFFF 40%, #ECFDF5 100%)",
      }}
    >
      {/* Soft glow blobs */}
      <div
        className="absolute top-[-10%] left-[10%] w-[500px] h-[500px] rounded-full opacity-30 blur-[120px] pointer-events-none"
        style={{ background: "radial-gradient(circle, rgba(226,84,10,0.25), transparent 70%)" }}
      />
      <div
        className="absolute bottom-[-15%] right-[10%] w-[400px] h-[400px] rounded-full opacity-25 blur-[100px] pointer-events-none"
        style={{ background: "radial-gradient(circle, rgba(52,211,153,0.3), transparent 70%)" }}
      />

      {/* Badge */}
      <motion.div
        className="flex items-center justify-center gap-3 mb-5"
        variants={fadeUp}
        initial="hidden"
        animate="visible"
        custom={0}
      >
        <div className="h-px w-10 bg-gradient-to-r from-transparent to-[#E2540A]" />
        <span className="bg-white/80 backdrop-blur-sm border border-orange-100 rounded-full px-4 py-1.5 text-xs font-semibold text-[#E2540A] flex items-center gap-1.5 shadow-sm">
          <Leaf className="w-3 h-3" />India&apos;s Green Commerce Platform
        </span>
        <div className="h-px w-10 bg-gradient-to-l from-transparent to-[#E2540A]" />
      </motion.div>

      {/* Carbon-neutral pill */}
      <motion.div
        className="inline-flex items-center gap-2 bg-white/70 backdrop-blur-sm border border-gray-100 rounded-full px-4 py-1.5 text-xs font-medium text-gray-500 mb-6 shadow-sm"
        variants={fadeUp}
        initial="hidden"
        animate="visible"
        custom={0.5}
      >
        <span className="w-1.5 h-1.5 bg-green-400 rounded-full animate-pulse" />
        Carbon-neutral shipping on all orders
      </motion.div>

      {/* Animated headline */}
      <motion.h1
        className="font-display font-black text-4xl sm:text-5xl md:text-6xl text-gray-900 leading-tight mb-5"
        variants={fadeUp}
        initial="hidden"
        animate="visible"
        custom={1}
      >
        Shop <em className="text-[#E2540A] not-italic">sustainably.</em>
        <br />
        Live consciously.
      </motion.h1>

      {/* Subtitle */}
      <motion.p
        className="text-gray-500 text-lg max-w-md mx-auto mb-8 leading-relaxed"
        variants={fadeUp}
        initial="hidden"
        animate="visible"
        custom={1.5}
      >
        Premium eco-friendly products for everyday life. Every purchase plants a tree and supports Indian artisans.
      </motion.p>

      {/* CTA buttons with hover scale */}
      <motion.div
        className="flex items-center justify-center gap-4 flex-wrap mb-14"
        variants={fadeUp}
        initial="hidden"
        animate="visible"
        custom={2}
      >
        <Link
          href="/cart"
          className="bg-[#E2540A] text-white rounded-full px-6 py-3 sm:px-7 sm:py-4 text-sm sm:text-base font-semibold hover:bg-[#c9490a] hover:scale-105 transition-all duration-200 shadow-lg shadow-orange-200/60 flex items-center gap-2"
        >
          🛒 Shop Now
        </Link>
        <a
          href="#impact"
          className="bg-white text-gray-700 border border-gray-200 rounded-full px-6 py-3 sm:px-7 sm:py-4 text-sm sm:text-base font-semibold hover:border-[#E2540A] hover:text-[#E2540A] hover:scale-105 transition-all duration-200"
        >
          Our Impact →
        </a>
      </motion.div>

      {/* Trust logos with grayscale hover */}
      <motion.div
        className="border-t border-gray-100/60 pt-8"
        variants={fadeUp}
        initial="hidden"
        animate="visible"
        custom={2.5}
      >
        <p className="text-xs uppercase tracking-widest text-gray-400 font-semibold mb-5">
          Trusted by shoppers at
        </p>
        <div className="flex items-center justify-center gap-6 sm:gap-10 flex-wrap">
          {BRANDS.map((b) => (
            <span
              key={b.name}
              className="text-gray-300 grayscale opacity-60 hover:grayscale-0 hover:opacity-100 hover:text-[#E2540A] transition-all duration-300 cursor-default"
              title={b.name}
            >
              {b.svg}
            </span>
          ))}
        </div>
      </motion.div>
    </section>
  );
}

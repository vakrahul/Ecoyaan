<div align="center">

```
███████╗ ██████╗ ██████╗ ██╗   ██╗ █████╗  █████╗ ███╗   ██╗
██╔════╝██╔════╝██╔═══██╗╚██╗ ██╔╝██╔══██╗██╔══██╗████╗  ██║
█████╗  ██║     ██║   ██║ ╚████╔╝ ███████║███████║██╔██╗ ██║
██╔══╝  ██║     ██║   ██║  ╚██╔╝  ██╔══██║██╔══██║██║╚██╗██║
███████╗╚██████╗╚██████╔╝   ██║   ██║  ██║██║  ██║██║ ╚████║
╚══════╝ ╚═════╝ ╚═════╝    ╚═╝   ╚═╝  ╚═╝╚═╝  ╚═╝╚═╝  ╚═══╝
```

### *The Checkout, Reimagined.*

[![Next.js](https://img.shields.io/badge/Next.js_14-000000?style=for-the-badge&logo=nextdotjs&logoColor=white)](https://nextjs.org)
[![TypeScript](https://img.shields.io/badge/TypeScript-3178C6?style=for-the-badge&logo=typescript&logoColor=white)](https://typescriptlang.org)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-06B6D4?style=for-the-badge&logo=tailwindcss&logoColor=white)](https://tailwindcss.com)
[![Framer Motion](https://img.shields.io/badge/Framer_Motion-0055FF?style=for-the-badge&logo=framer&logoColor=white)](https://framer.com/motion)
[![Vercel](https://img.shields.io/badge/Deploy-Vercel-000000?style=for-the-badge&logo=vercel&logoColor=white)](https://vercel.com)

<br/>

> *"Checkout flows are traditionally the graveyard of user conversion.*
> *Ecoyaan is the resurrection."*

</div>

---

## ◈ THE DOCTRINE

Checkout flows are not just transactional endpoints. They are the final argument your brand makes to a human being on the edge of commitment. Every millisecond of friction, every misaligned pixel, every missing micro-animation — each one is a door quietly closing.

**Ecoyaan does not build doors. It builds momentum.**

This codebase is an obsessive, pixel-precise, performance-first declaration of what a modern checkout should feel and function like. Built for India's eco-conscious consumers. Engineered to convert. Impossible to forget.

---

## ◈ THE AESTHETIC DOCTRINE

> *Users buy with their eyes before they reach for their wallets.*

The visual language here is not decoration. It is **decision architecture**.

| Principle | Implementation |
|-----------|----------------|
| **Glassmorphism Contexts** | `backdrop-blur-md` + `bg-white/80` — cards float over mesh gradients with mathematically precise translucency |
| **Kinetic Typography** | Playfair Display headlines don't load. They *manifest* — staggered `animate-fade-up` with custom delay classes |
| **Micro-Interaction Loops** | Every button scales on `active:scale-[0.98]`. Every input responds with `ring-2 ring-[#E2540A]/40`. Physical feedback in a digital space. |
| **Gradient Mesh Topology** | Dual radial gradients — warm orange at the crown, lavender at the base — shift the emotional register of every page |
| **Motion Grammar** | `framer-motion` page transitions enforce directionality. Forward feels like progress. Back feels safe. |

---

## ◈ THE ENGINEERING CORE

```
No bloat. No shortcuts. No excuses.
```

### 1. The Reducer Backbone

The entire application state is governed by a single, immutable `useReducer` context. It is not a store. It is a **state machine** — accepting discrete actions, producing deterministic outputs, and synchronising bidirectionally with `localStorage` on every tick.

```typescript
type Action =
  | { type: "SET_CART";    payload: { items, shippingFee, discount } }
  | { type: "SET_ADDRESS"; payload: Address     }
  | { type: "PLACE_ORDER"                       }
  | { type: "CLEAR_CART"                        }
  | { type: "HYDRATE";     payload: CartState   }
```

Five action types. Zero ambiguity. Complete auditability.

### 2. SSR → Client Handoff

```
Server                              Client
  │                                   │
  ├── fetch("/api/cart", no-store)     │
  ├── render HTML shell               │
  ├── pass initialCart prop ─────────►│
                                      ├── CartContext.hydrate()
                                      ├── localStorage.sync()
                                      └── render interactive UI
```

The landing page delivers pure, pre-rendered HTML for instantaneous **First Contentful Paint**. The moment interaction begins, the client context injects itself — zero layout shift, zero flicker, zero compromise.

### 3. Navigation Guard Matrix

The funnel is unidirectional and ruthless. Guards actively hunt for broken session states.

```
/cart      → always accessible
/checkout  → requires: cartItems.length > 0
/payment   → requires: cartItems.length > 0 AND address !== null
/success   → requires: orderPlaced === true
```

Attempt to skip a step? The router intercepts and redirects silently. The user never sees an error. They simply find themselves exactly where they should be.

### 4. Validation Architecture

```typescript
register("phone", {
  required: "Phone number is required",
  pattern: {
    value: /^[6-9][0-9]{9}$/,
    message: "Enter a valid 10-digit Indian mobile number"
  }
})
```

`react-hook-form` with `mode: "onChange"` — validation fires on every keystroke. The **Continue** button remains disabled until `isValid === true`. No silent failures. No ambiguous states.

---

## ◈ TOPOGRAPHY OF THE ROUTER

```
/app
 │
 ├── page.tsx ············· [ THE ATRIUM ]
 │                            High-impact hero. Product catalog.
 │                            Testimonials. Impact metrics.
 │
 ├── /cart ················ [ THE LEDGER ]
 │   └── page.tsx             SSR Server Component.
 │   └── CartClient.tsx        Seeds Context from server data.
 │
 ├── /checkout ············ [ THE LOGISTICS ]
 │   └── page.tsx             Address capture + live validation.
 │                            Guarded: requires cart items.
 │
 ├── /payment ············· [ THE VAULT ]
 │   └── page.tsx             Full order review.
 │                            Simulated payment gateway.
 │                            Guarded: requires address.
 │
 └── /success ············· [ THE RESOLUTION ]
     └── page.tsx             Order confirmation.
                              Animated checkmark ceremony.
                              State termination + localStorage wipe.
```

---

## ◈ THE STACK

```
┌─────────────────────────────────────────────────────────┐
│  RENDERING      │  Next.js 14 App Router + Server Comp. │
│  LANGUAGE       │  TypeScript — strict mode, zero any   │
│  STYLING        │  Tailwind CSS — no runtime, no bloat  │
│  STATE          │  useReducer + Context + localStorage  │
│  FORMS          │  react-hook-form v7, mode: onChange   │
│  ANIMATION      │  Framer Motion v11 + CSS keyframes    │
│  FONTS          │  Playfair Display + DM Sans (next/font)│
│  IMAGES         │  next/image — WebP/AVIF auto-optimised│
│  ICONS          │  lucide-react — tree-shaken SVGs      │
│  EMAILS         │  Nodemailer + Gmail Config (Demo)     │
│  DEPLOYMENT     │  Vercel Edge Network                  │
└─────────────────────────────────────────────────────────┘
```

---

## ◈ LAUNCH SEQUENCE

### Local Development

```bash
# Step 1 — Acquire
git clone https://github.com/YOUR_USERNAME/ecoyaan-checkout.git
cd ecoyaan-checkout

# Step 2 — Arm
npm install

# Step 3 — Ignite
npm run dev

# Step 4 — Navigate
open http://localhost:3000
```

> No `.env` file required to run the UI. The API base URL defaults to `http://localhost:3000` automatically.
> 
> **📧 Note on Emails:** Gmail SMTP using Nodemailer is pre-configured for the demo. Orders will trigger an actual live email if a `.env.local` file is present with valid Gmail App Password credentials.

### Deploy to the Edge

```bash
# One command. Global distribution.
npx vercel

# Follow the prompts (all defaults work).
# Your build will be live in under 60 seconds.
```

Or connect your GitHub repository at **[vercel.com/new](https://vercel.com/new)** — zero configuration required for Next.js.

---

## ◈ PERFORMANCE TARGETS

```
Performance (Mobile)  ████████████████████  ≥ 80
Accessibility         ████████████████████  ≥ 90
Best Practices        ████████████████████  ≥ 90
SEO                   ████████████████████  ≥ 85
```

Achieved through:
- `next/font` — eliminates layout shift from font loading
- `next/image` — automatic format negotiation (WebP → AVIF)
- `cache: "no-store"` — SSR always serves fresh cart data
- Zero third-party tracking or analytics scripts
- Semantic HTML throughout — `<nav>`, `<main>`, `<article>`, `<section>`
- `aria-*` attributes, `role="alert"` on errors, `aria-live` on dynamic content
- `focus-visible` rings — full keyboard navigation support

---

## ◈ PROJECT ANATOMY

```
ecoyaan/
├── app/
│   ├── layout.tsx                ← Root shell. Fonts. CartProvider.
│   ├── page.tsx                  ← Landing page. Hero → Products → Impact.
│   ├── globals.css               ← Tailwind base + mesh-bg + skeleton keyframes
│   ├── cart/
│   │   ├── page.tsx              ← async Server Component. Fetches /api/cart.
│   │   └── CartClient.tsx        ← Seeds context. Renders items + CTA.
│   ├── checkout/
│   │   └── page.tsx              ← AddressForm. Guarded. Saves to context.
│   ├── payment/
│   │   └── page.tsx              ← Order review. Simulated payment. Guarded.
│   ├── success/
│   │   └── page.tsx              ← Animated confirmation. Clears state.
│   └── api/cart/
│       └── route.ts              ← Mock API. Returns CartData JSON.
│
├── components/
│   ├── ui/                       ← Primitives. Reusable everywhere.
│   │   ├── Button.tsx            ← Primary / Ghost / Outline. Loading state.
│   │   ├── InputField.tsx        ← Accessible. Error state. Hint text.
│   │   └── Skeleton.tsx          ← Shimmer loading states.
│   └── checkout/                 ← Domain components. Checkout-specific.
│       ├── Navbar.tsx            ← Sticky. Logo. Stepper. Secure badge.
│       ├── CheckoutStepper.tsx   ← 4-step progress. Active / done / pending.
│       ├── CartItem.tsx          ← Product card. Image. Price. Qty.
│       ├── OrderSummary.tsx      ← Subtotal / Shipping / Discount / Total.
│       └── AddressForm.tsx       ← 6 fields. react-hook-form. Indian states.
│
├── context/
│   └── CartContext.tsx           ← useReducer. localStorage sync. 5 actions.
│
└── lib/
    ├── types.ts                  ← CartItem, Address, CartState, CartData
    ├── cartCalculations.ts       ← getSubtotal, getTotal, formatPrice
    └── utils.ts                  ← cn(), generateOrderId()
```

---

## ◈ THE FINAL METRIC

This is not a template.

Templates are starting points. Starting points are abandoned.

This is a **benchmark** — a precise, deliberate, end-to-end demonstration of what a senior frontend engineer produces when given a clear brief, a sharp eye, and a genuine belief that every user deserves a checkout experience worth remembering.

```
Ships fast. Looks alive. Converts.
```

---

<div align="center">

Built with intention · Deployed with confidence · Measured in conversions

**[ecoyaan.vercel.app](https://ecoyaan-coral.vercel.app/)** · Made for India 🌿

</div>

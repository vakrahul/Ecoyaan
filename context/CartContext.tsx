"use client";

import React, { createContext, useContext, useEffect, useReducer, useCallback } from "react";
import type { CartItem, Address, CartState } from "@/lib/types";

// ── Coupon definitions ────────────────────────────────────────────────────────
const COUPONS: Record<string, { type: "percent" | "flat"; value: number; label: string }> = {
  ECO10: { type: "percent", value: 10, label: "10% off" },
  GREEN50: { type: "flat", value: 50, label: "₹50 off" },
};

// ── State & Actions ──────────────────────────────────────────────────────────
type Action =
  | { type: "SET_CART"; payload: { items: CartItem[]; shippingFee: number; discount: number } }
  | { type: "ADD_ITEM"; payload: CartItem }
  | { type: "REMOVE_ITEM"; payload: number }
  | { type: "UPDATE_QTY"; payload: { productId: number; qty: number } }
  | { type: "SET_ADDRESS"; payload: Address }
  | { type: "APPLY_COUPON"; payload: string }
  | { type: "PLACE_ORDER" }
  | { type: "CLEAR_CART" }
  | { type: "HYDRATE"; payload: CartState };

const defaultState: CartState = {
  cartItems: [],
  shippingFee: 50,
  discount: 0,
  address: null,
  orderPlaced: false,
  couponCode: null,
};

function getSubtotal(items: CartItem[]): number {
  return items.reduce((sum, i) => sum + i.product_price * i.quantity, 0);
}

function cartReducer(state: CartState, action: Action): CartState {
  switch (action.type) {
    case "SET_CART":
      return { ...state, cartItems: action.payload.items, shippingFee: action.payload.shippingFee, discount: action.payload.discount };

    case "ADD_ITEM": {
      const existing = state.cartItems.find((i) => i.product_id === action.payload.product_id);
      if (existing) {
        return {
          ...state,
          cartItems: state.cartItems.map((i) =>
            i.product_id === action.payload.product_id ? { ...i, quantity: i.quantity + 1 } : i
          ),
        };
      }
      return { ...state, cartItems: [...state.cartItems, { ...action.payload, quantity: 1 }] };
    }

    case "REMOVE_ITEM":
      return { ...state, cartItems: state.cartItems.filter((i) => i.product_id !== action.payload) };

    case "UPDATE_QTY": {
      if (action.payload.qty <= 0) {
        return { ...state, cartItems: state.cartItems.filter((i) => i.product_id !== action.payload.productId) };
      }
      return {
        ...state,
        cartItems: state.cartItems.map((i) =>
          i.product_id === action.payload.productId ? { ...i, quantity: action.payload.qty } : i
        ),
      };
    }

    case "SET_ADDRESS":
      return { ...state, address: action.payload };

    case "APPLY_COUPON": {
      const code = action.payload.toUpperCase().trim();
      const coupon = COUPONS[code];
      if (!coupon) return { ...state, discount: 0, couponCode: null };
      const subtotal = getSubtotal(state.cartItems);
      const discount = coupon.type === "percent" ? Math.round(subtotal * coupon.value / 100) : coupon.value;
      return { ...state, discount, couponCode: code };
    }

    case "PLACE_ORDER":
      return { ...state, orderPlaced: true };

    case "CLEAR_CART":
      return defaultState;

    case "HYDRATE":
      return action.payload;

    default:
      return state;
  }
}

// ── Context ──────────────────────────────────────────────────────────────────
interface CartContextValue {
  state: CartState;
  setCart: (items: CartItem[], shippingFee: number, discount: number) => void;
  addItem: (item: CartItem) => void;
  removeItem: (productId: number) => void;
  updateQty: (productId: number, qty: number) => void;
  setAddress: (address: Address) => void;
  applyCoupon: (code: string) => { success: boolean; message: string };
  placeOrder: () => void;
  clearCart: () => void;
}

const CartContext = createContext<CartContextValue | null>(null);

const STORAGE_KEY = "ecoyaan_cart_v1";

// ── Provider ─────────────────────────────────────────────────────────────────
export function CartProvider({ children }: { children: React.ReactNode }) {
  const [state, dispatch] = useReducer(cartReducer, defaultState);

  // Hydrate from localStorage on mount
  useEffect(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsed: CartState = JSON.parse(saved);
        dispatch({ type: "HYDRATE", payload: { ...parsed, orderPlaced: false } });
      }
    } catch {
      // ignore corrupt storage
    }
  }, []);

  // Persist to localStorage on every state change
  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      // ignore
    }
  }, [state]);

  const setCart = useCallback((items: CartItem[], shippingFee: number, discount: number) => {
    dispatch({ type: "SET_CART", payload: { items, shippingFee, discount } });
  }, []);

  const addItem = useCallback((item: CartItem) => {
    dispatch({ type: "ADD_ITEM", payload: item });
  }, []);

  const removeItem = useCallback((productId: number) => {
    dispatch({ type: "REMOVE_ITEM", payload: productId });
  }, []);

  const updateQty = useCallback((productId: number, qty: number) => {
    dispatch({ type: "UPDATE_QTY", payload: { productId, qty } });
  }, []);

  const setAddress = useCallback((address: Address) => {
    dispatch({ type: "SET_ADDRESS", payload: address });
  }, []);

  const applyCoupon = useCallback((code: string): { success: boolean; message: string } => {
    const upper = code.toUpperCase().trim();
    const coupon = COUPONS[upper];
    dispatch({ type: "APPLY_COUPON", payload: code });
    if (!coupon) return { success: false, message: "Invalid coupon code" };
    return { success: true, message: `Coupon applied! ${coupon.label}` };
  }, []);

  const placeOrder = useCallback(() => {
    dispatch({ type: "PLACE_ORDER" });
    localStorage.removeItem(STORAGE_KEY);
  }, []);

  const clearCart = useCallback(() => {
    dispatch({ type: "CLEAR_CART" });
    localStorage.removeItem(STORAGE_KEY);
  }, []);

  return (
    <CartContext.Provider value={{ state, setCart, addItem, removeItem, updateQty, setAddress, applyCoupon, placeOrder, clearCart }}>
      {children}
    </CartContext.Provider>
  );
}

export function useCart(): CartContextValue {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error("useCart must be used within CartProvider");
  return ctx;
}

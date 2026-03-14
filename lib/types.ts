export interface CartItem {
  product_id: number;
  product_name: string;
  product_price: number;
  quantity: number;
  image: string;
}

export interface Address {
  fullName: string;
  email: string;
  phone: string;
  pinCode: string;
  city: string;
  state: string;
}

export interface CartData {
  cartItems: CartItem[];
  shipping_fee: number;
  discount_applied: number;
}

export interface CartState {
  cartItems: CartItem[];
  shippingFee: number;
  discount: number;
  address: Address | null;
  orderPlaced: boolean;
  couponCode: string | null;
}

export type CheckoutStep = 1 | 2 | 3 | 4;

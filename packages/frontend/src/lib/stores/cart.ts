import { writable } from "svelte/store";

export type CartItem = {
  id: string;
  name: string;
  price: number;
  qty: number;
};

export const cart = writable<CartItem[]>([]);
export const cartOpen = writable(false);

export const addToCart = (item: CartItem) => {
  cart.update((c) => {
    const existing = c.find((i) => i.id === item.id);
    if (existing) {
      existing.qty += item.qty;
      return [...c];
    }
    return [...c, item];
  });
};

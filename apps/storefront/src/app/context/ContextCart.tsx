"use client";
import React, { createContext, useContext, useState } from "react";

// Product ပုံစံသတ်မှတ်မယ်
interface Product {
  id: number;
  name: string;
  price: number;
}

const CartContext = createContext<any>(null);

export const CartProvider = ({ children }: { children: React.ReactNode }) => {
  const [cart, setCart] = useState<Product[]>([]);

  // Cart ထဲ ပစ္စည်းထည့်တဲ့ function
  const addToCart = (product: Product) => {
    setCart((prev) => [...prev, product]);
    alert(`${product.name} ကို Cart ထဲ ထည့်လိုက်ပါပြီ!`);
  };

  return (
    <CartContext.Provider value={{ cart, addToCart, setCart }}>
      {children}
    </CartContext.Provider>
  );
};

export const useCart = () => useContext(CartContext);

"use client";

import Link from "next/link";
import { useCart } from "@/app/context/ContextCart";
import {
  Trash2,
  ChevronLeft,
  CreditCard,
  ShoppingBag,
  ArrowRight,
} from "lucide-react";

export default function CartPage() {
  const { cart, setCart } = useCart(); // Context ကနေ cart data ယူမယ်

  // စုစုပေါင်း ဈေးနှုန်းတွက်မယ်
  const totalPrice = cart.reduce(
    (total: number, item: any) => total + item.price,
    0,
  );

  // Order Service (Go) ဆီ ပို့မယ့် Checkout Function
  const handleCheckout = async () => {
    if (cart.length === 0) return alert("ခြင်းထဲမှာ ပစ္စည်းမရှိပါ");

    try {
      // ခြင်းထဲက ပထမဆုံးပစ္စည်းကို စမ်းပို့ကြည့်မယ် (သို့မဟုတ် loop ပတ်ပြီး အကုန်ပို့ပါ)
      const response = await fetch("http://localhost:8081/orders", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          product_name: cart[0].name,
          price: cart[0].price,
        }),
      });

      if (response.ok) {
        alert("🎉 Order တင်တာ အောင်မြင်ပါတယ်!");
        setCart([]); // ဝယ်ပြီးရင် ခြင်းကို ရှင်းမယ်
      } else {
        alert("Error: Order တင်လို့မရပါ");
      }
    } catch (error) {
      console.error("Checkout error:", error);
      alert("Backend နဲ့ ချိတ်လို့မရပါ (Port 8081 ကို စစ်ပါ)");
    }
  };

  // ပစ္စည်းဖျက်တဲ့ Function
  const removeItem = (id: number) => {
    setCart(cart.filter((item: any) => item.id !== id));
  };

  return (
    <div className="min-h-screen bg-[#f8fafc] text-slate-900 pb-20">
      {/* 🟦 Simple Header */}
      <header className="bg-white/80 backdrop-blur-md border-b sticky top-0 z-50 px-10 py-6 flex items-center justify-between">
        <Link
          href="/shop"
          className="flex items-center gap-2 text-slate-500 hover:text-blue-600 transition font-bold"
        >
          <ChevronLeft size={20} /> Back to Shop
        </Link>
        <h1 className="text-xl font-black italic tracking-tight">
          MY SHOPPING BAG
        </h1>
        <div className="w-20"></div> {/* Spacer */}
      </header>

      <main className="max-w-[1200px] mx-auto px-10 py-12 grid grid-cols-1 lg:grid-cols-3 gap-12">
        {/* 🟩 Left side: Items List */}
        <div className="lg:col-span-2 space-y-6">
          {cart.length > 0 ? (
            cart.map((item: any, index: number) => (
              <div
                key={`${item.id}-${index}`}
                className="bg-white rounded-[2rem] p-6 border border-slate-100 shadow-sm flex items-center gap-6 group hover:shadow-xl hover:shadow-blue-100/30 transition-all duration-500"
              >
                <div className="w-32 h-32 rounded-[1.5rem] bg-slate-100 overflow-hidden">
                  <img
                    src={item.image}
                    className="w-full h-full object-cover group-hover:scale-110 transition duration-700"
                    alt={item.name}
                  />
                </div>

                <div className="flex-1">
                  <h4 className="font-black text-lg text-slate-800">
                    {item.name}
                  </h4>
                  <p className="text-blue-600 font-black text-xl mt-1">
                    ${item.price}
                  </p>
                </div>

                <button
                  onClick={() => removeItem(item.id)}
                  className="p-4 bg-slate-50 text-slate-400 hover:bg-red-50 hover:text-red-500 rounded-2xl transition-colors"
                >
                  <Trash2 size={20} />
                </button>
              </div>
            ))
          ) : (
            <div className="text-center py-20 bg-white rounded-[3rem] border border-dashed border-slate-200">
              <ShoppingBag size={64} className="mx-auto text-slate-200 mb-4" />
              <p className="text-slate-400 font-bold text-lg">
                Your bag is empty
              </p>
              <Link
                href="/shop"
                className="text-blue-600 font-black mt-4 inline-block hover:underline"
              >
                Start Shopping
              </Link>
            </div>
          )}
        </div>

        {/* 🟨 Right side: Summary Section */}
        <aside className="lg:col-span-1">
          <div className="bg-slate-900 text-white p-8 rounded-[2.5rem] shadow-2xl shadow-blue-200 sticky top-32">
            <h3 className="text-xl font-black mb-8 italic">ORDER SUMMARY</h3>

            <div className="space-y-4 border-b border-slate-700 pb-8 mb-8">
              <div className="flex justify-between text-slate-400 font-medium">
                <span>Subtotal</span>
                <span className="text-white">${totalPrice.toFixed(2)}</span>
              </div>
              <div className="flex justify-between text-slate-400 font-medium">
                <span>Shipping</span>
                <span className="text-green-400 font-bold">FREE</span>
              </div>
              <div className="flex justify-between text-slate-400 font-medium">
                <span>Tax</span>
                <span className="text-white">$0.00</span>
              </div>
            </div>

            <div className="flex justify-between items-end mb-10">
              <span className="text-slate-400 font-bold">Total Pay</span>
              <span className="text-4xl font-black">
                ${totalPrice.toFixed(2)}
              </span>
            </div>

            <button
              onClick={handleCheckout}
              disabled={cart.length === 0}
              className="w-full bg-blue-600 hover:bg-blue-500 disabled:bg-slate-700 text-white font-black py-5 rounded-[1.5rem] flex items-center justify-center gap-3 transition-all active:scale-95 shadow-lg shadow-blue-500/20"
            >
              <CreditCard size={20} />
              CHECKOUT NOW
              <ArrowRight size={20} />
            </button>

            <p className="text-[10px] text-center text-slate-500 mt-6 font-bold uppercase tracking-widest">
              Secure Checkout Powered by OmniStack
            </p>
          </div>
        </aside>
      </main>
    </div>
  );
}

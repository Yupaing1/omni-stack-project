"use client";
import Link from "next/link";
import { useEffect, useState } from "react";
import { ShoppingCart, Search, Star, Filter, Bell, Heart } from "lucide-react";
import { useCart } from "@/app/context/ContextCart";
// shop/page.tsx ရဲ့ အပေါ်ဆုံးနားမှာ ထည့်ပါ

// ပစ္စည်းထည့်တဲ့ Function

export default function ShopPage() {
  const { addToCart, cart } = useCart();
  const [products, setProducts] = useState<any[]>([]);

  useEffect(() => {
    // Python Analytics Service ဆီကနေ Product တွေ လှမ်းယူမယ်
    fetch("http://localhost:8082/products")
      .then((res) => res.json())
      .then((data) => setProducts(data))
      .catch((err) => console.log("Fetch error:", err));
  }, []);

  return (
    <div className="min-h-screen bg-[#f8fafc] text-slate-900">
      {/* 🟦 HeaderComponent */}
      <header className="bg-white/80 backdrop-blur-md border-b sticky top-0 z-50 px-10 py-4 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="w-9 h-9 bg-blue-600 rounded-xl flex items-center justify-center text-white font-bold shadow-lg shadow-blue-200">
            O
          </div>
          <span className="text-xl font-black tracking-tight">Panda Shop</span>
        </div>
        <div className="flex-1 max-w-2xl mx-12 relative">
          <Search
            className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"
            size={20}
          />
          <input
            type="text"
            placeholder="Search for Trendy Items..."
            className="w-full bg-slate-100 border-none rounded-2xl py-2.5 pl-12 pr-4 focus:ring-2 focus:ring-blue-500 transition"
          />
        </div>
        <div className="flex items-center gap-6">
          <Link href="/cart">
            <div className="relative cursor-pointer hover:scale-110 transition">
              <ShoppingCart size={24} />
              {cart.length > 0 && (
                <span className="absolute -top-2 -right-2 bg-red-600 text-white text-[10px] w-5 h-5 rounded-full flex items-center justify-center border-2 border-white">
                  {cart.length}
                </span>
              )}
            </div>
          </Link>
          <Bell size={24} className="text-slate-500 cursor-pointer" />
          <div className="w-10 h-10 rounded-full bg-gradient-to-tr from-blue-400 to-purple-500 border-2 border-white shadow-sm"></div>
        </div>
      </header>

      <div className="flex px-10 py-10 gap-10 max-w-[1600px] mx-auto">
        {/* 🟨 FilterComponent */}
        <aside className="w-72 flex-shrink-0 hidden xl:block">
          <div className="bg-white p-8 rounded-3xl border border-slate-100 shadow-sm sticky top-28">
            <h3 className="font-bold text-lg mb-6 flex items-center gap-2">
              <Filter size={20} /> Categories
            </h3>
            <ul className="space-y-4">
              {[
                "All Items",
                "T-Shirts",
                "Hoodies",
                "Accessories",
                "Footwear",
              ].map((cat, i) => (
                <li
                  key={cat}
                  className={`cursor-pointer text-sm font-medium transition-all hover:translate-x-1 ${i === 0 ? "text-blue-600 font-bold" : "text-slate-500 hover:text-blue-500"}`}
                >
                  {cat}
                </li>
              ))}
            </ul>
            <div className="mt-10 pt-10 border-t border-slate-100">
              <h3 className="font-bold text-lg mb-4">Price Range</h3>
              <input type="range" className="w-full accent-blue-600" />
              <div className="flex justify-between text-xs font-bold text-slate-400 mt-2">
                <span>$100</span>
                <span>$1000</span>
              </div>
            </div>
          </div>
        </aside>

        {/* 🟩 ProductGridComponent */}
        <main className="flex-1">
          <div className="flex justify-between items-center mb-8">
            <h2 className="text-2xl font-black italic">NEW ARRIVALS</h2>
            <select className="bg-white border-slate-200 rounded-xl text-sm font-bold px-4 py-2 outline-none shadow-sm">
              <option>Sort by: Popularity</option>
              <option>Price: Low to High</option>
            </select>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 2xl:grid-cols-4 gap-8">
            {products.length > 0 ? (
              products.map((product) => (
                <div
                  key={product.id}
                  className="bg-white rounded-[2.5rem] p-4 border border-slate-50 hover:shadow-2xl hover:shadow-blue-100/50 transition-all duration-500 group"
                >
                  <div className="aspect-[4/5] rounded-[2rem] bg-slate-100 relative overflow-hidden mb-5">
                    <img
                      src={product.image}
                      className="w-full h-full object-cover group-hover:scale-110 transition duration-700"
                    />
                    <button className="absolute top-4 right-4 p-2 bg-white/80 backdrop-blur rounded-full text-slate-400 hover:text-red-500 transition">
                      <Heart size={20} />
                    </button>
                    <div className="absolute bottom-4 left-4 bg-white/90 backdrop-blur px-3 py-1 rounded-full text-xs font-black flex items-center gap-1 shadow-sm">
                      <Star
                        size={14}
                        className="fill-yellow-400 text-yellow-400"
                      />{" "}
                      {product.rating}
                    </div>
                  </div>
                  <div className="px-2 pb-2">
                    <h4 className="font-bold text-slate-800 line-clamp-1">
                      {product.name}
                    </h4>
                    <div className="flex justify-between items-center mt-3">
                      <div>
                        <p className="text-2xl font-black text-slate-900">
                          ${product.price}
                        </p>
                        <p className="text-[10px] text-slate-400 line-through font-bold">
                          ${product.price + 20}
                        </p>
                      </div>
                      <button
                        onClick={() => addToCart(product)}
                        className="bg-slate-900 text-white p-3.5 rounded-2xl hover:bg-blue-600 hover:-translate-y-1 transition-all shadow-lg shadow-slate-200"
                      >
                        <ShoppingCart size={20} />
                      </button>
                    </div>
                  </div>
                </div>
              ))
            ) : (
              <p className="text-slate-400 font-medium">Loading products...</p>
            )}
          </div>
        </main>
      </div>
    </div>
  );
}

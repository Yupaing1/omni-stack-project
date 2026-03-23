"use client";

import React, { useState, useEffect } from "react";
import {
  LayoutDashboard,
  PlusCircle,
  Package,
  ShoppingCart,
  TrendingUp,
  CheckCircle,
} from "lucide-react";

export default function AdminPanel() {
  const [activeTab, setActiveTab] = useState("products");
  const [orders, setOrders] = useState([]);
  const [newProduct, setNewProduct] = useState({
    name: "",
    price: "",
    image: "",
    rating: 5,
  });

  // ၁။ Go Service (Port 8081) ဆီက Order စာရင်းကို ယူမယ်
  const fetchOrders = async () => {
    try {
      const res = await fetch("http://localhost:8081/orders");
      const data = await res.json();
      setOrders(data);
    } catch (err) {
      console.error("Orders fetch error:", err);
    }
  };

  useEffect(() => {
    fetchOrders();
    const interval = setInterval(fetchOrders, 5000);
    return () => clearInterval(interval);
  }, []);

  // ၂။ Python Service (Port 8000) ဆီ Product အသစ် ထည့်မယ်
  const handleAddProduct = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const res = await fetch("http://localhost:8082/products", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...newProduct,
          price: Number(newProduct.price),
        }),
      });
      if (res.ok) {
        alert("Product added successfully!");
        setNewProduct({ name: "", price: "", image: "", rating: 5 });
      }
    } catch (err) {
      alert("Python Service (8082) နဲ့ ချိတ်လို့မရပါ");
    }
  };

  return (
    <div className="min-h-screen bg-[#f1f5f9] flex text-slate-900">
      {/* 🟦 Sidebar */}
      <aside className="w-64 bg-slate-900 text-white p-6 flex flex-col fixed h-full">
        <div className="flex items-center gap-3 mb-10 px-2">
          <div className="w-8 h-8 bg-blue-500 rounded-lg flex items-center justify-center font-bold italic">
            O
          </div>
          <span className="text-xl font-black italic tracking-tighter text-blue-400">
            OMNI-ADMIN
          </span>
        </div>

        <nav className="space-y-2 flex-1">
          <button
            onClick={() => setActiveTab("products")}
            className={`w-full flex items-center gap-3 p-4 rounded-xl transition font-bold ${activeTab === "products" ? "bg-blue-600 text-white" : "text-slate-400 hover:bg-slate-800"}`}
          >
            <PlusCircle size={20} /> Add Product
          </button>
          <button
            onClick={() => setActiveTab("orders")}
            className={`w-full flex items-center gap-3 p-4 rounded-xl transition font-bold ${activeTab === "orders" ? "bg-blue-600 text-white" : "text-slate-400 hover:bg-slate-800"}`}
          >
            <ShoppingCart size={20} /> View Orders
          </button>
        </nav>
      </aside>

      {/* 🟩 Main Content */}
      <main className="ml-64 flex-1 p-10">
        {activeTab === "products" ? (
          <div className="max-w-2xl mx-auto">
            <h2 className="text-3xl font-black mb-8 flex items-center gap-3 italic">
              <Package className="text-blue-600" /> NEW INVENTORY ITEM
            </h2>
            <form
              onSubmit={handleAddProduct}
              className="bg-white p-10 rounded-[2.5rem] shadow-2xl border border-slate-100"
            >
              <div className="space-y-6">
                <div>
                  <label className="block text-xs font-black text-slate-400 mb-2 uppercase tracking-widest">
                    Product Name
                  </label>
                  <input
                    type="text"
                    required
                    className="w-full bg-slate-50 border-none rounded-2xl p-4 focus:ring-2 focus:ring-blue-500 font-bold"
                    value={newProduct.name}
                    onChange={(e) =>
                      setNewProduct({ ...newProduct, name: e.target.value })
                    }
                  />
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-black text-slate-400 mb-2 uppercase tracking-widest">
                      Price ($)
                    </label>
                    <input
                      type="number"
                      required
                      className="w-full bg-slate-50 border-none rounded-2xl p-4 focus:ring-2 focus:ring-blue-500 font-bold"
                      value={newProduct.price}
                      onChange={(e) =>
                        setNewProduct({ ...newProduct, price: e.target.value })
                      }
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-black text-slate-400 mb-2 uppercase tracking-widest">
                      Rating (1-5)
                    </label>
                    <input
                      type="number"
                      max="5"
                      min="1"
                      className="w-full bg-slate-50 border-none rounded-2xl p-4 focus:ring-2 focus:ring-blue-500 font-bold"
                      value={newProduct.rating}
                      onChange={(e) =>
                        setNewProduct({
                          ...newProduct,
                          rating: Number(e.target.value),
                        })
                      }
                    />
                  </div>
                </div>
                <div>
                  <label className="block text-xs font-black text-slate-400 mb-2 uppercase tracking-widest">
                    Image URL
                  </label>
                  <input
                    type="text"
                    placeholder="https://images.unsplash.com/..."
                    className="w-full bg-slate-50 border-none rounded-2xl p-4 focus:ring-2 focus:ring-blue-500 font-bold"
                    value={newProduct.image}
                    onChange={(e) =>
                      setNewProduct({ ...newProduct, image: e.target.value })
                    }
                  />
                </div>
                <button
                  type="submit"
                  className="w-full bg-slate-900 text-white font-black py-5 rounded-2xl hover:bg-blue-600 transition-all shadow-xl active:scale-95"
                >
                  PUBLISH TO SHOP
                </button>
              </div>
            </form>
          </div>
        ) : (
          <div>
            <div className="flex justify-between items-end mb-8">
              <h2 className="text-3xl font-black italic flex items-center gap-3 text-slate-800">
                <TrendingUp className="text-green-500" /> RECENT ORDERS
              </h2>
              <span className="bg-white px-6 py-2 rounded-full font-black text-blue-600 shadow-sm border text-sm">
                LIVE UPDATES ACTIVE
              </span>
            </div>

            <div className="bg-white rounded-[2.5rem] overflow-hidden shadow-2xl border border-slate-50">
              <table className="w-full text-left">
                <thead className="bg-slate-50 border-b border-slate-100">
                  <tr>
                    <th className="p-6 font-black text-slate-400 text-xs uppercase tracking-widest">
                      Order ID
                    </th>
                    <th className="p-6 font-black text-slate-400 text-xs uppercase tracking-widest">
                      Product Name
                    </th>
                    <th className="p-6 font-black text-slate-400 text-xs uppercase tracking-widest">
                      Price
                    </th>
                    <th className="p-6 font-black text-slate-400 text-xs uppercase tracking-widest">
                      Status
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-50">
                  {orders.map((order: any) => (
                    <tr
                      key={order.id}
                      className="hover:bg-blue-50/30 transition-colors"
                    >
                      <td className="p-6 font-bold text-slate-300">
                        #ORD-{order.id}
                      </td>
                      <td className="p-6 font-black text-slate-800">
                        {order.product_name}
                      </td>
                      <td className="p-6 font-black text-blue-600">
                        ${order.price}
                      </td>
                      <td className="p-6">
                        <span className="bg-green-100 text-green-600 px-4 py-1.5 rounded-full text-[10px] font-black flex items-center w-fit gap-1 uppercase tracking-tighter">
                          <CheckCircle size={12} /> Confirmed
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}
      </main>
    </div>
  );
}

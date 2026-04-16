"use client";

import { useState, useEffect } from "react";
import toast from "react-hot-toast";
import axios from "axios";
export default function Page() {
  const [cart, setCart] = useState([]);
  const [view, setView] = useState("shop");
  const [flash, setFlash] = useState(null);
  const [PRODUCTS,setPRODUCTS] = useState([]);

  const addToCart = (product) => {
    setCart((prev) => {
      const found = prev.find((item) => item.id === product.id);
      if (found) {
        return prev.map((item) =>
          item.id === product.id ? { ...item, qty: item.qty + 1 } : item
        );
      }
      return [...prev, { ...product, qty: 1 }];
    });
    
    setFlash(product.id);
    toast.success(`${product.title} added to cart!`);
    setTimeout(() => setFlash(null), 800);
  };


  const subtotal = cart.reduce((sum, item) => sum + item.price * item.qty, 0);
  const itemCount = cart.reduce((sum, item) => sum + item.qty, 0);
  const shipping = subtotal >= 100 || subtotal === 0 ? 0 : 8;
  const total = subtotal + shipping;

  const getProduct=async()=>{
    const data=await axios.get("https://dummyjson.com/products");
    setPRODUCTS(data.data.products);
  }
  useEffect(()=>{
    getProduct();
  },[])
  return (
    <div className="min-h-screen bg-gray-50 text-gray-800 font-sans">
      {/* NAVIGATION BAR */}
      <nav className="bg-white border-b border-gray-200 px-6 py-4 flex items-center justify-between sticky top-0 z-10">
        <span className="text-xl font-bold tracking-tight">CoderWing Shop</span>
        <div className="flex gap-4">
          <button
            onClick={() => setView("shop")}
            className={`text-sm font-medium px-4 py-1.5 rounded-full transition ${
              view === "shop" ? "bg-gray-900 text-white" : "text-gray-500 hover:text-gray-800"
            }`}
          >
            Home
          </button>
          <button
            onClick={() => setView("cart")}
            className={`text-sm font-medium px-4 py-1.5 rounded-full flex items-center gap-2 transition ${
              view === "cart" ? "bg-gray-900 text-white" : "text-gray-500 hover:text-gray-800"
            }`}
          >
            Cart
            {itemCount > 0 && (
              <span className="bg-blue-600 text-white text-[10px] rounded-full w-5 h-5 flex items-center justify-center">
                {itemCount}
              </span>
            )}
          </button>
        </div>
      </nav>

      {/* SHOP VIEW (Product Grid) */}
      {view === "shop" && (
        <main className="max-w-5xl mx-auto px-6 py-10">
          <div className="mb-10">
            <h1 className="text-3xl font-bold text-gray-900">Premium Collection</h1>
            <p className="text-gray-500 mt-2">Elevate your daily rituals with our essentials.</p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {
              PRODUCTS.length>0 && PRODUCTS.map((p) => (
                <div
                  key={p.id}
                  className="bg-white rounded-2xl border border-gray-100 p-6 flex flex-col gap-4 hover:shadow-xl transition-all duration-300"
                >
                  <img src={p.images[0]} alt={p.title} className="bg-gray-50 rounded-xl aspect-square flex items-center justify-center text-5xl">
                  </img>
                  <div>
                    <span className="text-[10px] font-bold text-blue-600 uppercase tracking-widest">{p.brand}</span>
                    <h3 className="text-lg font-semibold mt-1">{p.title}</h3>
                    <p className="text-xl font-bold mt-2">${p.price}</p>
                  </div>
                  <button
                    onClick={() => addToCart(p)}
                    className={`w-full py-3 rounded-xl font-bold transition-all duration-300 ${
                      flash === p.id
                        ? "bg-green-500 text-white scale-95"
                        : "bg-gray-900 text-white hover:bg-gray-700"
                    }`}
                  >
                    {flash === p.id ? "✓ Added to Cart" : "Add to Cart"}
                  </button>
                </div>
              )) 
              }
          </div>
        </main>
      )}
    </div>
  );
}
"use client";

import Link from "next/link";
import { useState } from "react";
import { Dog, Search, User, ShoppingBag, Menu } from "lucide-react";
import CartDrawer from "@/components/checkout/CartDrawer";

export default function Navbar() {
  const [isCartOpen, setIsCartOpen] = useState(false);

  return (
    <>
    <header className="sticky top-0 z-50 w-full border-b border-brand-100 dark:border-slate-800 bg-white/80 backdrop-blur-md dark:bg-slate-950/80">
      <div className="container mx-auto px-4 h-20 flex items-center justify-between gap-8">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-2 text-mint-600 hover:text-mint-700 transition-colors shrink-0">
          <div className="bg-mint-100 p-2 rounded-xl">
             <Dog className="h-6 w-6" />
          </div>
          <span className="font-extrabold text-2xl tracking-tight hidden sm:inline-block">PetMart</span>
        </Link>

        {/* Global Predictive Search */}
        <div className="hidden lg:flex flex-1 max-w-2xl relative group">
           <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-slate-400 group-focus-within:text-mint-500 transition-colors" />
           <input 
             type="text" 
             placeholder="Busca por marca, categoría o producto..." 
             className="w-full bg-brand-50 dark:bg-slate-900 border-2 border-brand-100 dark:border-slate-800 rounded-full py-3.5 pl-12 pr-4 text-sm font-medium focus:border-mint-400 focus:ring-0 outline-none transition-all placeholder:text-slate-400"
           />
           <button className="absolute right-2 top-1/2 -translate-y-1/2 bg-mint-500 hover:bg-mint-600 text-white rounded-full px-5 py-2 text-sm font-bold transition-colors">
              Buscar
           </button>
        </div>

        {/* Actions */}
        <div className="flex items-center gap-2 shrink-0">
          <Link href="/cuenta" className="text-slate-500 hover:text-mint-600 font-medium text-sm hidden md:flex items-center gap-2 transition-colors px-4 py-2 rounded-full hover:bg-mint-50 dark:hover:bg-slate-800">
            <User className="h-5 w-5" />
            <span>Mi Cuenta</span>
          </Link>
          
          <button 
            onClick={() => setIsCartOpen(true)}
            className="text-slate-500 hover:text-mint-600 transition-colors p-3 rounded-full hover:bg-mint-50 dark:hover:bg-slate-800 relative bg-brand-50 dark:bg-slate-900 border-2 border-brand-100 dark:border-slate-800 ml-2"
          >
            <ShoppingBag className="h-5 w-5" />
            {/* Mint Badge */}
            <span className="absolute -top-1 -right-1 h-5 w-5 bg-salmon-500 text-white text-[10px] font-extrabold flex items-center justify-center rounded-full border-2 border-white dark:border-slate-950 shadow-sm">
              3
            </span>
          </button>
          
          <button className="lg:hidden text-slate-500 p-2 ml-2 bg-brand-50 rounded-full">
            <Menu className="h-5 w-5" />
          </button>
        </div>
      </div>
      
      {/* Secondary Categories Nav (Desktop) */}
      <div className="hidden lg:block border-t border-brand-100 dark:border-slate-800 bg-white dark:bg-slate-950">
         <div className="container mx-auto px-4 h-12 flex items-center gap-8 text-sm font-bold text-slate-600 dark:text-slate-300">
            <Link href="/ofertas" className="text-salmon-500 hover:text-salmon-600 flex items-center gap-1">🔥 Ofertas</Link>
            <div className="h-4 w-px bg-brand-200"></div>
            <Link href="/perros" className="hover:text-mint-600 transition-colors">🐶 Perros</Link>
            <Link href="/gatos" className="hover:text-mint-600 transition-colors">🐱 Gatos</Link>
            <Link href="/marcas" className="hover:text-mint-600 transition-colors">Marcas Destacadas</Link>
            <Link href="/juguetes" className="hover:text-mint-600 transition-colors">Juguetes</Link>
         </div>
      </div>
    </header>
    
    <CartDrawer isOpen={isCartOpen} onClose={() => setIsCartOpen(false)} />
    </>
  );
}

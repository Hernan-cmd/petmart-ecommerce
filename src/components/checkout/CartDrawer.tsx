"use client";

import { X, Trash2, ShoppingBag, ArrowRight } from "lucide-react";
import Link from "next/link";
import { mockProducts } from "@/data/products";

export default function CartDrawer({ isOpen, onClose }: { isOpen: boolean, onClose: () => void }) {
  // Hardcoded mock items for UX validation
  const mockItems = [
    { product: mockProducts[0], variant: mockProducts[0].variants[1], qty: 1 },
    { product: mockProducts[3], variant: mockProducts[3].variants[1], qty: 2 }
  ];

  const subtotal = mockItems.reduce((acc, item) => acc + (item.variant.price * item.qty), 0);

  if (!isOpen) return null;

  return (
    <>
      {/* Backdrop */}
      <div 
        className="fixed inset-0 bg-slate-900/40 backdrop-blur-sm z-50 transition-opacity" 
        onClick={onClose}
      />

      {/* Drawer */}
      <div className="fixed top-0 right-0 h-full w-full max-w-md bg-white dark:bg-slate-950 shadow-2xl z-50 flex flex-col transform transition-transform duration-300">
         {/* Header */}
         <div className="flex items-center justify-between p-6 border-b border-brand-100 dark:border-slate-800">
            <h2 className="text-2xl font-extrabold text-slate-800 dark:text-white flex items-center gap-2">
               <ShoppingBag className="h-6 w-6 text-mint-500" /> Mi Carrito
            </h2>
            <button 
              onClick={onClose}
              className="p-2 rounded-full hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-500 transition-colors"
            >
               <X className="h-6 w-6" />
            </button>
         </div>

         {/* Items List */}
         <div className="flex-1 overflow-y-auto p-6 space-y-6">
            {mockItems.map((item, idx) => (
              <div key={idx} className="flex gap-4">
                 <div className="w-20 h-20 rounded-2xl bg-brand-50 border border-brand-100 dark:border-slate-800 flex-shrink-0 flex items-center justify-center p-2">
                    <img src={item.product.images[0]} alt={item.product.name} className="object-contain max-w-full max-h-full mix-blend-multiply dark:mix-blend-normal" />
                 </div>
                 <div className="flex-1">
                    <h4 className="font-bold text-slate-800 dark:text-slate-200 leading-tight">{item.product.name}</h4>
                    <p className="text-xs text-slate-500 mt-1 mb-2">Formato: {item.variant.name}</p>
                    <div className="flex items-center justify-between">
                       <span className="font-extrabold text-salmon-600 dark:text-salmon-400">${item.variant.price.toLocaleString('es-CL')}</span>
                       <div className="flex items-center gap-2 bg-brand-50 dark:bg-slate-900 border border-brand-100 dark:border-slate-800 rounded-lg px-2 py-1">
                          <span className="text-xs font-bold px-2">{item.qty} un.</span>
                       </div>
                    </div>
                 </div>
                 <button className="text-slate-300 hover:text-salmon-500 self-center p-2 transition-colors">
                    <Trash2 className="h-4 w-4" />
                 </button>
              </div>
            ))}
         </div>

         {/* Footer / Summary */}
         <div className="p-6 border-t border-brand-100 dark:border-slate-800 bg-brand-50/50 dark:bg-slate-900/50">
            <div className="flex justify-between text-slate-500 mb-2 font-medium">
               <span>Subtotal</span>
               <span>${subtotal.toLocaleString('es-CL')}</span>
            </div>
            <div className="flex justify-between text-slate-500 mb-4 font-medium">
               <span>Despacho</span>
               <span className="text-mint-600">Calculado en checkout</span>
            </div>
            <div className="flex justify-between text-xl font-extrabold text-slate-800 dark:text-white mb-6">
               <span>Total a Pagar</span>
               <span>${subtotal.toLocaleString('es-CL')}</span>
            </div>
            
            <Link href="/checkout" onClick={onClose}>
               <button className="w-full bg-mint-500 hover:bg-mint-600 text-white font-extrabold text-lg py-4 rounded-2xl flex items-center justify-center gap-2 shadow-lg shadow-mint-500/30 transition-transform active:scale-95">
                 Ir al Checkout <ArrowRight className="h-5 w-5" />
               </button>
            </Link>
         </div>
      </div>
    </>
  );
}

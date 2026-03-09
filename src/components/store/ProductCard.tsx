"use client";

import Link from "next/link";
import { ShoppingBag, Star } from "lucide-react";
import type { Product } from "@/data/products";
import { useState } from "react";

export default function ProductCard({ product }: { product: Product }) {
  const [isHovered, setIsHovered] = useState(false);
  const lowestPrice = Math.min(...product.variants.map(v => v.price));

  return (
    <div 
      className="group relative bg-white dark:bg-slate-900 rounded-3xl overflow-hidden border-2 border-brand-100 dark:border-slate-800 shadow-sm hover:shadow-xl hover:border-mint-200 dark:hover:border-mint-800 transition-all duration-300 transform hover:-translate-y-1 flex flex-col h-full"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <Link href={`/producto/${product.id}`} className="block relative aspect-square w-full bg-brand-50/50 p-6 flex flex-col items-center justify-center">
         <img 
           src={product.images[0]} 
           alt={product.name}
           className={`object-contain max-h-full max-w-full mix-blend-multiply dark:mix-blend-normal transition-transform duration-700 ${isHovered ? 'scale-110' : 'scale-100'}`}
         />
         
         {/* Floating Badges */}
         {product.badges && product.badges.length > 0 && (
           <div className="absolute top-4 left-4 flex flex-col gap-2">
             {product.badges.map(badge => (
               <span key={badge} className="bg-salmon-500 text-white text-[10px] uppercase tracking-wider font-bold px-3 py-1.5 rounded-full shadow-sm">
                 {badge}
               </span>
             ))}
           </div>
         )}
      </Link>

      {/* Content */}
      <div className="p-5 flex-1 flex flex-col">
        <div className="mb-1 text-xs font-bold tracking-wide text-brand-500 uppercase">
          {product.brand}
        </div>
        
        <Link href={`/producto/${product.id}`} className="block mb-2 flex-1">
          <h3 className="text-lg font-bold text-slate-800 dark:text-white leading-tight group-hover:text-mint-600 transition-colors">
             {product.name}
          </h3>
        </Link>

        {/* Reviews */}
        <div className="flex items-center gap-1.5 mb-4">
           <div className="flex text-yellow-400">
             <Star className="h-4 w-4 fill-current" />
           </div>
           <span className="text-sm font-semibold text-slate-700 dark:text-slate-300">{product.averageRating}</span>
           <span className="text-xs text-slate-400">({product.totalReviews})</span>
        </div>

        {/* Variants Quick View */}
        <div className="flex flex-wrap gap-2 mb-4">
           {product.variants.slice(0,3).map(v => (
             <span key={v.id} className="text-[10px] font-semibold bg-brand-100 dark:bg-slate-800 text-brand-700 dark:text-brand-300 px-2 py-1 rounded-md">
                {v.name}
             </span>
           ))}
           {product.variants.length > 3 && (
             <span className="text-[10px] font-semibold text-slate-400 px-2 py-1">
                +{product.variants.length - 3} más
             </span>
           )}
        </div>

        {/* Footer: Price & CTA */}
        <div className="flex items-center justify-between mt-auto pt-4 border-t-2 border-brand-50 dark:border-slate-800">
           <div>
              <p className="text-xs text-slate-400 mb-0.5">Desde</p>
              <p className="text-xl font-extrabold text-salmon-600 dark:text-salmon-400">
                ${lowestPrice.toLocaleString('es-CL')}
              </p>
           </div>
           
           <button className="bg-mint-100 hover:bg-mint-500 text-mint-700 hover:text-white p-3 rounded-2xl transition-colors duration-300">
             <ShoppingBag className="h-5 w-5" />
           </button>
        </div>
      </div>
    </div>
  );
}

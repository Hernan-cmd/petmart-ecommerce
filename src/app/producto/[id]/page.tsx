"use client";

import { use, useState } from "react";
import { mockProducts } from "@/data/products";
import { Star, Truck, ShieldCheck, Plus, Minus, ShoppingBag, Heart } from "lucide-react";

export default function ProductDetailPage({ params }: { params: Promise<{ id: string }> }) {
  // Simple unwrap in React 19 / Next 15
  const unwrappedParams = use(params);
  const product = mockProducts.find(p => p.id === unwrappedParams.id) || mockProducts[0]; // fallback to first mock

  const [selectedVariant, setSelectedVariant] = useState(product.variants[0]);
  const [quantity, setQuantity] = useState(1);
  const [activeTab, setActiveTab] = useState<"descripcion" | "nutricion" | "resenas">("descripcion");

  const incrementQty = () => setQuantity(prev => prev < selectedVariant.stock ? prev + 1 : prev);
  const decrementQty = () => setQuantity(prev => prev > 1 ? prev - 1 : 1);

  return (
    <div className="min-h-screen bg-brand-50 dark:bg-slate-950 py-12">
      <div className="container mx-auto px-4">
         
         {/* Breadcrumbs */}
         <div className="text-sm font-medium text-slate-500 mb-8 flex gap-2 items-center">
            <span>Inicio</span> › 
            <span>{product.category}</span> › 
            <span className="text-slate-800 dark:text-slate-300">{product.name}</span>
         </div>

         {/* MAIN 2-COLUMN LAYOUT */}
         <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-16">
            
            {/* Visuals (Left) */}
            <div className="bg-white dark:bg-slate-900 rounded-[2.5rem] p-8 border-2 border-brand-100 dark:border-slate-800 flex flex-col items-center justify-center relative">
               {product.badges && product.badges.map(badge => (
                 <span key={badge} className="absolute top-6 left-6 bg-salmon-500 text-white text-xs font-bold px-4 py-2 rounded-full uppercase tracking-wider">
                   {badge}
                 </span>
               ))}
               <img 
                 src={product.images[0]} 
                 alt={product.name} 
                 className="w-full max-w-md aspect-square object-contain mix-blend-multiply dark:mix-blend-normal"
               />
            </div>

            {/* Critical Data (Right) */}
            <div className="flex flex-col justify-center">
               <p className="text-brand-500 font-bold uppercase tracking-widest text-sm mb-2">{product.brand}</p>
               <h1 className="text-3xl md:text-5xl font-extrabold text-slate-800 dark:text-white leading-tight mb-4">
                 {product.name}
               </h1>
               
               {/* Reviews */}
               <div className="flex items-center gap-2 mb-6">
                 <div className="flex text-yellow-400">
                    <Star className="h-5 w-5 fill-current" />
                    <Star className="h-5 w-5 fill-current" />
                    <Star className="h-5 w-5 fill-current" />
                    <Star className="h-5 w-5 fill-current" />
                    <Star className="h-5 w-5 fill-current opacity-50" />
                 </div>
                 <span className="font-bold text-slate-700 dark:text-slate-200">{product.averageRating}</span>
                 <span className="text-slate-500 underline cursor-pointer text-sm">({product.totalReviews} reseñas)</span>
               </div>

               {/* Price */}
               <div className="mb-8">
                  <div className="flex items-end gap-4">
                     <span className="text-4xl font-extrabold text-saldo-600 text-salmon-600 dark:text-salmon-400">
                        ${selectedVariant.price.toLocaleString('es-CL')}
                     </span>
                     {selectedVariant.compareAtPrice && (
                        <span className="text-xl text-slate-400 line-through mb-1 font-medium">
                           ${selectedVariant.compareAtPrice.toLocaleString('es-CL')}
                        </span>
                     )}
                  </div>
                  <p className="text-sm text-slate-500 mt-2 font-medium">SKU: {selectedVariant.sku}</p>
               </div>

               {/* Variants Selector */}
               {product.variants.length > 1 && (
                 <div className="mb-8">
                    <h3 className="font-bold text-slate-800 dark:text-white mb-3 flex justify-between items-center">
                       Selecciona el Formato:
                    </h3>
                    <div className="flex flex-wrap gap-3">
                       {product.variants.map(variant => (
                          <button
                            key={variant.id}
                            onClick={() => {
                               setSelectedVariant(variant);
                               setQuantity(1);
                            }}
                            className={`px-5 py-3 rounded-xl border-2 font-bold transition-all ${
                               selectedVariant.id === variant.id 
                               ? 'border-mint-500 bg-mint-50/50 text-mint-700 dark:bg-mint-900/20 dark:text-mint-400' 
                               : 'border-brand-200 text-slate-600 hover:border-mint-300 dark:border-slate-700 dark:text-slate-400'
                            }`}
                          >
                             {variant.name}
                          </button>
                       ))}
                    </div>
                 </div>
               )}

               {/* Action Area */}
               <div className="flex items-center gap-4 mb-8">
                  <div className="flex items-center bg-white dark:bg-slate-900 border-2 border-brand-200 dark:border-slate-800 rounded-2xl h-14 w-32">
                     <button onClick={decrementQty} className="flex-1 flex justify-center text-slate-500 hover:text-salmon-500 transition-colors">
                        <Minus className="h-5 w-5" />
                     </button>
                     <span className="font-extrabold text-lg text-slate-800 dark:text-white w-8 text-center">{quantity}</span>
                     <button onClick={incrementQty} className="flex-1 flex justify-center text-slate-500 hover:text-mint-500 transition-colors">
                        <Plus className="h-5 w-5" />
                     </button>
                  </div>

                  <button className="flex-1 h-14 bg-mint-500 hover:bg-mint-600 text-white font-extrabold text-lg rounded-2xl flex items-center justify-center gap-2 shadow-lg shadow-mint-500/30 transition-transform active:scale-95">
                     <ShoppingBag className="h-5 w-5" /> Añadir al Carrito
                  </button>

                  <button className="h-14 w-14 border-2 border-brand-200 dark:border-slate-800 rounded-2xl flex items-center justify-center text-slate-400 hover:text-salmon-500 hover:border-salmon-200 transition-colors">
                     <Heart className="h-6 w-6" />
                  </button>
               </div>

               {/* Trust Badges */}
               <div className="flex gap-6 mt-4 p-5 bg-white dark:bg-slate-900 rounded-2xl border border-brand-100 dark:border-slate-800">
                  <div className="flex items-center gap-3">
                     <Truck className="h-6 w-6 text-mint-500" />
                     <span className="text-sm font-medium text-slate-600 dark:text-slate-300">Envío Gratis Mismo Día</span>
                  </div>
                  <div className="flex items-center gap-3">
                     <ShieldCheck className="h-6 w-6 text-mint-500" />
                     <span className="text-sm font-medium text-slate-600 dark:text-slate-300">Pago 100% Seguro</span>
                  </div>
               </div>
            </div>
         </div>

         {/* LOWER TABS SECTION */}
         <div className="bg-white dark:bg-slate-900 rounded-3xl border border-brand-100 dark:border-slate-800 overflow-hidden">
            <div className="flex border-b border-brand-100 dark:border-slate-800 overflow-x-auto">
               <button 
                 onClick={() => setActiveTab("descripcion")}
                 className={`flex-1 py-5 px-6 font-bold text-center border-b-4 transition-colors whitespace-nowrap ${activeTab === 'descripcion' ? 'border-mint-500 text-mint-600' : 'border-transparent text-slate-500 hover:text-slate-700'}`}
               >
                 Descripción General
               </button>
               <button 
                 onClick={() => setActiveTab("nutricion")}
                 className={`flex-1 py-5 px-6 font-bold text-center border-b-4 transition-colors whitespace-nowrap ${activeTab === 'nutricion' ? 'border-mint-500 text-mint-600' : 'border-transparent text-slate-500 hover:text-slate-700'}`}
               >
                 Info. Nutricional
               </button>
               <button 
                 onClick={() => setActiveTab("resenas")}
                 className={`flex-1 py-5 px-6 font-bold text-center border-b-4 transition-colors whitespace-nowrap ${activeTab === 'resenas' ? 'border-mint-500 text-mint-600' : 'border-transparent text-slate-500 hover:text-slate-700'}`}
               >
                 Customer Reviews ({product.totalReviews})
               </button>
            </div>
            
            <div className="p-8 md:p-12">
               {activeTab === 'descripcion' && (
                  <div className="prose dark:prose-invert max-w-4xl text-slate-600 dark:text-slate-300 leading-relaxed">
                     <p className="text-lg font-medium mb-6">{product.shortDescription}</p>
                     <p>{product.longDescription}</p>
                  </div>
               )}
               
               {activeTab === 'nutricion' && (
                  <div className="prose dark:prose-invert max-w-4xl text-slate-600 dark:text-slate-300 leading-relaxed">
                     {product.nutritionalInfo ? (
                        <>
                           <h3 className="text-xl font-bold text-slate-800 dark:text-white mb-4">Ingredientes y Análisis Garantizado</h3>
                           <p className="p-6 bg-brand-50 dark:bg-slate-950 rounded-2xl border-l-4 border-mint-500 font-medium">
                              {product.nutritionalInfo}
                           </p>
                        </>
                     ) : (
                        <p className="italic">No hay información nutricional disponible para este producto.</p>
                     )}
                  </div>
               )}

               {activeTab === 'resenas' && (
                  <div className="space-y-6 max-w-4xl">
                     <p className="text-slate-500">Reseñas cargadas dinámicamente aquí próximamente.</p>
                  </div>
               )}
            </div>
         </div>

      </div>
    </div>
  );
}

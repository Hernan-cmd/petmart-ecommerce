"use client";

import { mockProducts } from "@/data/products";
import ProductCard from "@/components/store/ProductCard";

// Circular Offer Categories Mock
const dealCategories = [
   { name: "Alimentos", link: "#" },
   { name: "Snacks", link: "#" },
   { name: "Salud e Higiene", link: "#" },
   { name: "Juguetes", link: "#" },
   { name: "Camas y Casas", link: "#" },
   { name: "Ver Todo", link: "#", isAction: true },
];

export default function OfertasPage() {
  const recommendedProducts = mockProducts;

  return (
    <div className="flex flex-col min-h-screen bg-brand-50 dark:bg-slate-950 py-12">
      <div className="container mx-auto px-4">
         
         <div className="mb-8">
            <h1 className="text-3xl font-extrabold text-slate-800 dark:text-white mb-2">Ofertas del Día</h1>
            <p className="text-slate-500">Aprovecha descuentos exclusivos en nuestras mejores marcas.</p>
         </div>

         {/* Deals Header Banner */}
         <div className="bg-[#1c388a] rounded-3xl p-8 md:p-12 text-white flex flex-col md:flex-row items-center justify-between shadow-lg mb-12 overflow-hidden relative">
            <div className="absolute top-0 right-0 w-1/2 h-full bg-cover bg-center opacity-50 mix-blend-overlay" style={{backgroundImage: 'url(https://images.unsplash.com/photo-1541781774459-bb2af2f05b55?q=80&w=1200)'}} />
            <div className="relative z-10 max-w-xl">
               <h2 className="text-4xl font-extrabold tracking-tight mb-2">Gift Card de $15.000</h2>
               <p className="text-lg opacity-90 mb-6">Por compras superiores a $50.000 en marcas seleccionadas. Válido solo esta semana.</p>
               <button className="bg-white text-[#1c388a] font-extrabold px-8 py-3 rounded-full hover:bg-brand-50 transition-colors">
                  Ver Colección
               </button>
            </div>
         </div>

         {/* Circular Category Offers */}
         <div className="mb-16">
            <h3 className="text-2xl font-extrabold text-slate-800 dark:text-white mb-8">Filtrar Ofertas por Categoría</h3>
            <div className="flex flex-wrap gap-6 md:gap-8 lg:gap-12 justify-center md:justify-start">
               {dealCategories.map((deal, idx) => (
                  <div key={idx} className="flex flex-col items-center gap-4 group cursor-pointer w-24 md:w-32 hover:-translate-y-1 transition-transform">
                     <div className={`w-24 h-24 md:w-32 md:h-32 rounded-full flex items-center justify-center text-center font-bold text-sm md:text-base border-4 transition-all duration-300 ${deal.isAction ? 'bg-mint-100 border-mint-500 text-mint-700' : 'bg-white border-brand-100 text-slate-700 dark:bg-slate-800 dark:border-slate-900 dark:text-slate-200 group-hover:border-mint-300 shadow-sm'}`}>
                        {deal.name}
                     </div>
                  </div>
               ))}
            </div>
         </div>

         {/* Deal Products Grid */}
         <div className="bg-white dark:bg-slate-900 border-2 border-brand-100 dark:border-slate-800 rounded-3xl p-8">
            <h3 className="text-2xl font-extrabold text-slate-800 dark:text-white mb-6">Top Picks en Ofertas</h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
               {/* Map with DEAL badges specifically for this page */}
               {recommendedProducts.map(product => {
                  const dealProduct = {
                     ...product,
                     badges: ["Deal 🔥"],
                  };
                  return <ProductCard key={product.id} product={dealProduct} />;
               })}
            </div>
         </div>
         
      </div>
    </div>
  );
}

import { mockProducts, featuredBrands } from "@/data/products";
import ProductCard from "@/components/store/ProductCard";
import { ArrowRight, Cat, Dog, Bird, ShieldCheck, Truck, Headphones, Bone } from "lucide-react";

export default function Home() {
  const recommendedProducts = mockProducts; // In a real app, this would slice/sort

  const categories = [
    { name: "Alimetos Gatos", icon: Cat, color: "bg-salmon-100 text-salmon-600 dark:bg-salmon-900/30 dark:text-salmon-400" },
    { name: "Alimentos Perros", icon: Dog, color: "bg-mint-100 text-mint-600 dark:bg-mint-900/30 dark:text-mint-400" },
    { name: "Snacks Naturales", icon: Bone, color: "bg-[#f6efe6] text-brand-700 dark:bg-brand-900/30 dark:text-brand-400" },
    { name: "Aves", icon: Bird, color: "bg-blue-100 text-blue-600 dark:bg-blue-900/30 dark:text-blue-400" },
  ];

  return (
    <div className="flex flex-col min-h-screen">
      
      {/* Hero Promotional Banner */}
      <section className="relative bg-brand-100 dark:bg-slate-900 pt-16 pb-24 overflow-hidden border-b-2 border-brand-200 dark:border-slate-800">
         {/* Decorative Blobs */}
         <div className="absolute top-0 right-0 -translate-y-10 translate-x-1/4 w-[600px] h-[600px] rounded-full bg-salmon-200/40 dark:bg-salmon-900/20 blur-3xl -z-10" />
         <div className="absolute bottom-0 left-0 translate-y-1/2 -translate-x-1/4 w-[400px] h-[400px] rounded-full bg-mint-200/50 dark:bg-mint-900/20 blur-3xl -z-10" />
         
         <div className="container mx-auto px-4 relative z-10 flex flex-col md:flex-row items-center gap-10">
            <div className="flex-1 max-w-2xl">
               <div className="inline-block bg-salmon-500 text-white font-bold px-4 py-1.5 rounded-full text-sm mb-6 shadow-sm">
                 🏖️ CAMPAÑA ACTIVE SUMMER
               </div>
               <h1 className="text-5xl md:text-7xl font-extrabold text-slate-800 dark:text-white tracking-tight leading-[1.1] mb-6">
                 Nutrición premium <br/>
                 <span className="text-mint-600 dark:text-mint-400">para tu mejor amigo.</span>
               </h1>
               <p className="text-lg md:text-xl text-slate-600 dark:text-slate-300 mb-10 leading-relaxed font-medium">
                 Encuentra las mejores marcas de alimentos, juguetes interactivos y suplementos veterinarios aprobados, con despacho prioritario a todo el país.
               </p>
               
               <div className="flex flex-col sm:flex-row gap-4">
                  <button className="bg-mint-500 hover:bg-mint-600 text-white px-8 py-4 rounded-full font-bold shadow-lg shadow-mint-500/30 transition-all hover:scale-105">
                     Ver Ofertas de Verano
                  </button>
                  <button className="bg-white dark:bg-slate-800 text-slate-700 dark:text-slate-200 border-2 border-brand-200 dark:border-slate-700 px-8 py-4 rounded-full font-bold hover:bg-brand-50 transition-all">
                     Buscador por Raza
                  </button>
               </div>
            </div>
            
            <div className="flex-1 hidden md:flex justify-center relative">
               {/* Decorative image placeholder */}
               <div className="w-[450px] h-[450px] bg-brand-200 dark:bg-slate-800 rounded-full flex items-center justify-center p-8 relative">
                 <div className="absolute inset-0 border-2 border-dashed border-salmon-300 rounded-full animate-[spin_20s_linear_infinite]" />
                 <img 
                   src="https://images.unsplash.com/photo-1548681528-6a5c45b66b42?q=80&w=600&auto=format&fit=crop" 
                   alt="Mascota Feliz"
                   className="rounded-full w-full h-full object-cover shadow-2xl"
                 />
               </div>
            </div>
         </div>
      </section>

      {/* Value Proposition Strip */}
      <section className="bg-white dark:bg-slate-950 py-8 border-b border-brand-100 dark:border-slate-800">
         <div className="container mx-auto px-4">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-center divide-y md:divide-y-0 md:divide-x divide-brand-100 dark:divide-slate-800">
               <div className="flex flex-col items-center p-4">
                  <Truck className="h-8 w-8 text-mint-500 mb-3" />
                  <h4 className="font-bold text-slate-800 dark:text-slate-200">Despacho Priority</h4>
                  <p className="text-sm text-slate-500 mt-1">Recibe tus compras el mismo día en RM.</p>
               </div>
               <div className="flex flex-col items-center p-4">
                  <ShieldCheck className="h-8 w-8 text-mint-500 mb-3" />
                  <h4 className="font-bold text-slate-800 dark:text-slate-200">Pagos Seguros</h4>
                  <p className="text-sm text-slate-500 mt-1">Integración oficial con WebPay y MercadoPago.</p>
               </div>
               <div className="flex flex-col items-center p-4">
                  <Headphones className="h-8 w-8 text-mint-500 mb-3" />
                  <h4 className="font-bold text-slate-800 dark:text-slate-200">Soporte Veterinario</h4>
                  <p className="text-sm text-slate-500 mt-1">Resolvemos dudas de nutrición por chat.</p>
               </div>
            </div>
         </div>
      </section>

      {/* Categorías Dinámicas */}
      <section className="py-20 bg-brand-50 dark:bg-slate-900">
        <div className="container mx-auto px-4">
           <div className="flex justify-between items-end mb-10">
              <h2 className="text-3xl font-extrabold text-slate-800 dark:text-white tracking-tight">Compra por Categoría</h2>
           </div>
           
           <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
              {categories.map((cat) => (
                 <div key={cat.name} className="group cursor-pointer bg-white dark:bg-slate-950 rounded-[2rem] p-8 border-2 border-brand-100 dark:border-slate-800 hover:border-mint-300 dark:hover:border-mint-800 hover:shadow-xl transition-all duration-300 text-center flex flex-col items-center">
                    <div className={`w-20 h-20 rounded-full flex items-center justify-center mb-6 transition-transform duration-300 group-hover:scale-110 ${cat.color}`}>
                       <cat.icon className="h-10 w-10" />
                    </div>
                    <h3 className="font-extrabold text-lg text-slate-800 dark:text-white mb-1 group-hover:text-mint-600 transition-colors uppercase tracking-wide">{cat.name}</h3>
                 </div>
              ))}
           </div>
        </div>
      </section>

      {/* Marcas Destacadas */}
      <section className="py-12 bg-white dark:bg-slate-950 border-y border-brand-100 dark:border-slate-800 overflow-hidden">
         <div className="container mx-auto px-4">
            <h3 className="text-center text-sm font-bold text-brand-400 uppercase tracking-widest mb-8">Nuestros Socios Oficiales</h3>
            <div className="flex flex-wrap justify-center gap-8 md:gap-16 items-center opacity-60 grayscale hover:grayscale-0 transition-all duration-500">
               {featuredBrands.map(brand => (
                  <div key={brand.name} className="text-2xl font-black text-slate-400 dark:text-slate-600 hover:text-slate-800 dark:hover:text-slate-300 cursor-pointer transition-colors">
                     {brand.logo}
                  </div>
               ))}
            </div>
         </div>
      </section>

      {/* Productos Recomendados */}
      <section className="py-24 bg-brand-50 dark:bg-slate-900">
        <div className="container mx-auto px-4">
           <div className="flex flex-col md:flex-row md:justify-between md:items-end mb-12 gap-4">
              <div>
                 <h2 className="text-3xl font-extrabold text-slate-800 dark:text-white tracking-tight mb-2">Recomendados para ti</h2>
                 <p className="text-slate-500 dark:text-slate-400 font-medium">Basado en las compras y favoritos de clientes similares.</p>
              </div>
              <button className="flex items-center gap-2 text-mint-600 font-bold hover:text-mint-700 transition-colors">
                 Ver todo el catálogo <ArrowRight className="h-4 w-4" />
              </button>
           </div>

           <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {recommendedProducts.map(product => (
                 <ProductCard key={product.id} product={product} />
              ))}
           </div>
        </div>
      </section>
      
    </div>
  );
}

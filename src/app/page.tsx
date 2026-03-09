"use client";

import { useState } from "react";
import { mockProducts, featuredBrands } from "@/data/products";
import ProductCard from "@/components/store/ProductCard";
import { ArrowRight, Cat, Dog, Bird, ShieldCheck, Truck, Headphones, Bone, ChevronLeft, ChevronRight } from "lucide-react";

// Inline Slide components for simplicity
const slides = [
  {
    id: 1,
    tag: "🏖️ CAMPAÑA ACTIVE SUMMER",
    tagColor: "bg-salmon-500",
    title: ["Nutrición premium", "para tu felino."],
    highlightColor: "text-mint-600 dark:text-mint-400",
    desc: "Encuentra las mejores marcas de alimentos y suplementos veterinarios aprobados, diseñados para la salud y longevidad de tu gato.",
    img: "https://images.unsplash.com/photo-1548681528-6a5c45b66b42?q=80&w=600&auto=format&fit=crop",
    imgBorder: "border-salmon-300",
    bgAccent1: "bg-salmon-200/40 dark:bg-salmon-900/20",
    bgAccent2: "bg-mint-200/50 dark:bg-mint-900/20"
  },
  {
    id: 2,
    tag: "⚡ OFERTA RELÁMPAGO",
    tagColor: "bg-mint-500",
    title: ["Todo para", "la diversión de tu perro."],
    highlightColor: "text-salmon-600 dark:text-salmon-400",
    desc: "Juguetes interactivos, arneses y premios con hasta un 40% de descuento. ¡Prepárate para las largas caminatas de verano!",
    img: "https://images.unsplash.com/photo-1583337130417-3346a1be7dee?q=80&w=600&auto=format&fit=crop", // happy dog
    imgBorder: "border-mint-300",
    bgAccent1: "bg-mint-200/40 dark:bg-mint-900/20",
    bgAccent2: "bg-salmon-200/50 dark:bg-salmon-900/20"
  }
];

export default function Home() {
  const [currentSlide, setCurrentSlide] = useState(0);

  const nextSlide = () => setCurrentSlide((prev) => (prev + 1) % slides.length);
  const prevSlide = () => setCurrentSlide((prev) => (prev === 0 ? slides.length - 1 : prev - 1));

  const recommendedProducts = mockProducts;

  const mainCategories = [
    { name: "Alimetos Gatos", icon: Cat, color: "bg-salmon-100 text-salmon-600 dark:bg-salmon-900/30 dark:text-salmon-400" },
    { name: "Alimentos Perros", icon: Dog, color: "bg-mint-100 text-mint-600 dark:bg-mint-900/30 dark:text-mint-400" },
    { name: "Snacks Naturales", icon: Bone, color: "bg-[#f6efe6] text-brand-700 dark:bg-brand-900/30 dark:text-brand-400" },
    { name: "Aves", icon: Bird, color: "bg-blue-100 text-blue-600 dark:bg-blue-900/30 dark:text-blue-400" },
  ];

  const activeSlide = slides[currentSlide];

  return (
    <div className="flex flex-col min-h-screen">
      
      {/* Hero Promotional Banner SLIDER */}
      <section className="relative bg-brand-100 dark:bg-slate-900 pt-16 pb-24 overflow-hidden border-b-2 border-brand-200 dark:border-slate-800 transition-colors duration-500">
         {/* Decorative Blobs relative to active slide */}
         <div className={`absolute top-0 right-0 -translate-y-10 translate-x-1/4 w-[600px] h-[600px] rounded-full blur-3xl -z-10 transition-colors duration-1000 ${activeSlide.bgAccent1}`} />
         <div className={`absolute bottom-0 left-0 translate-y-1/2 -translate-x-1/4 w-[400px] h-[400px] rounded-full blur-3xl -z-10 transition-colors duration-1000 ${activeSlide.bgAccent2}`} />
         
         <div className="container mx-auto px-4 relative z-10 flex flex-col md:flex-row items-center gap-10">
            {/* Slider Content */}
            <div className="flex-1 max-w-2xl animate-in fade-in slide-in-from-left-8 duration-700" key={activeSlide.id}>
               <div className={`inline-block ${activeSlide.tagColor} text-white font-bold px-4 py-1.5 rounded-full text-sm mb-6 shadow-sm`}>
                 {activeSlide.tag}
               </div>
               <h1 className="text-5xl md:text-7xl font-extrabold text-slate-800 dark:text-white tracking-tight leading-[1.1] mb-6">
                 {activeSlide.title[0]} <br/>
                 <span className={activeSlide.highlightColor}>{activeSlide.title[1]}</span>
               </h1>
               <p className="text-lg md:text-xl text-slate-600 dark:text-slate-300 mb-10 leading-relaxed font-medium">
                 {activeSlide.desc}
               </p>
               
               <div className="flex flex-col sm:flex-row gap-4 mb-4">
                  <button className="bg-slate-800 hover:bg-slate-900 dark:bg-white dark:hover:bg-slate-100 dark:text-slate-900 text-white px-8 py-4 rounded-full font-bold shadow-lg transition-transform hover:scale-105">
                     Explorar Colección
                  </button>
                  <button className="bg-white dark:bg-slate-800 text-slate-700 dark:text-slate-200 border-2 border-brand-200 dark:border-slate-700 px-8 py-4 rounded-full font-bold hover:bg-brand-50 transition-colors">
                     Buscador por Raza
                  </button>
               </div>
               
               {/* Controls */}
               <div className="flex items-center gap-4 mt-8">
                  <button onClick={prevSlide} className="p-3 bg-white/50 dark:bg-slate-800/50 hover:bg-white rounded-full transition-colors"><ChevronLeft className="h-5 w-5" /></button>
                  <div className="flex gap-2">
                     {slides.map((_, idx) => (
                        <div key={idx} className={`h-2 rounded-full transition-all duration-300 ${idx === currentSlide ? 'w-8 bg-slate-800 dark:bg-white' : 'w-2 bg-brand-300 dark:bg-slate-700'}`} />
                     ))}
                  </div>
                  <button onClick={nextSlide} className="p-3 bg-white/50 dark:bg-slate-800/50 hover:bg-white rounded-full transition-colors"><ChevronRight className="h-5 w-5" /></button>
               </div>
            </div>
            
            <div className="flex-1 hidden md:flex justify-center relative">
               {/* Decorative image placeholder */}
               <div className="w-[450px] h-[450px] bg-brand-200 dark:bg-slate-800 rounded-full flex items-center justify-center p-8 relative" key={`img-${activeSlide.id}`}>
                 <div className={`absolute inset-0 border-2 border-dashed ${activeSlide.imgBorder} rounded-full animate-[spin_20s_linear_infinite]`} />
                 <img 
                   src={activeSlide.img} 
                   alt="Featured Pet"
                   className="rounded-full w-full h-full object-cover shadow-2xl animate-in fade-in zoom-in-95 duration-700"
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

      {/* Categorías Dinámicas Standard */}
      <section className="py-20 bg-brand-50 dark:bg-slate-900 border-b border-brand-100 dark:border-slate-800">
        <div className="container mx-auto px-4">
           <div className="flex justify-between items-end mb-10">
              <h2 className="text-3xl font-extrabold text-slate-800 dark:text-white tracking-tight">Especies y Clases</h2>
           </div>
           
           <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
              {mainCategories.map((cat) => (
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

      {/* Productos Recomendados */}
      <section className="py-24 bg-white dark:bg-slate-950 border-b border-brand-100 dark:border-slate-800">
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

      {/* Marcas Destacadas */}
      <section className="py-12 bg-white dark:bg-slate-950 border-b border-brand-100 dark:border-slate-800 overflow-hidden">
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
      
    </div>
  );
}

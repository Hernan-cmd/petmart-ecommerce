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
      <div className="hidden lg:block border-t border-brand-100 dark:border-slate-800 bg-white dark:bg-slate-950 relative">
         <div className="container mx-auto px-4 h-12 flex items-center gap-8 text-sm font-bold text-slate-600 dark:text-slate-300">
            <Link href="/ofertas" className="text-salmon-500 hover:text-salmon-600 flex items-center gap-1 h-full">🔥 Ofertas del Día</Link>
            <div className="h-4 w-px bg-brand-200"></div>
            
            {/* Mega Menu Perros */}
            <div className="relative group/nav-dog h-full flex items-center">
               <Link href="/perros" className="hover:text-mint-600 transition-colors py-3 flex items-center gap-1">🐶 Perros <span className="text-[10px]">▼</span></Link>
               
               {/* Dropdown Content */}
               <div className="absolute top-full left-0 w-[600px] bg-white dark:bg-slate-900 border border-brand-100 dark:border-slate-800 shadow-2xl rounded-b-2xl p-8 hidden group-hover/nav-dog:grid grid-cols-3 gap-8 z-50">
                  <div>
                     <h4 className="font-extrabold text-slate-800 dark:text-white mb-4 text-base border-b border-brand-100 dark:border-slate-800 pb-2">Alimentos</h4>
                     <ul className="space-y-3 font-medium text-slate-500 text-sm">
                        <li><Link href="#" className="hover:text-mint-600 transition-colors">Alimento Seco</Link></li>
                        <li><Link href="#" className="hover:text-mint-600 transition-colors">Alimento Húmedo</Link></li>
                        <li><Link href="#" className="hover:text-mint-600 transition-colors">Dietas Veterinarias</Link></li>
                        <li><Link href="#" className="hover:text-mint-600 transition-colors">Comida para Cachorros</Link></li>
                     </ul>
                  </div>
                  <div>
                     <h4 className="font-extrabold text-slate-800 dark:text-white mb-4 text-base border-b border-brand-100 dark:border-slate-800 pb-2">Snacks</h4>
                     <ul className="space-y-3 font-medium text-slate-500 text-sm">
                        <li><Link href="#" className="hover:text-mint-600 transition-colors">Huesos y Masticables</Link></li>
                        <li><Link href="#" className="hover:text-mint-600 transition-colors">Galletas Suaves</Link></li>
                        <li><Link href="#" className="hover:text-mint-600 transition-colors">Snacks Dentales</Link></li>
                     </ul>
                  </div>
                  <div>
                     <h4 className="font-extrabold text-slate-800 dark:text-white mb-4 text-base border-b border-brand-100 dark:border-slate-800 pb-2">Juguetes y Accesorios</h4>
                     <ul className="space-y-3 font-medium text-slate-500 text-sm">
                        <li><Link href="#" className="hover:text-mint-600 transition-colors">Peluches</Link></li>
                        <li><Link href="#" className="hover:text-mint-600 transition-colors">Juguetes Interactivos</Link></li>
                        <li><Link href="#" className="hover:text-mint-600 transition-colors">Correas y Arneses</Link></li>
                        <li><Link href="#" className="hover:text-mint-600 transition-colors">Camas</Link></li>
                     </ul>
                  </div>
               </div>
            </div>

            {/* Mega Menu Gatos */}
            <div className="relative group/nav-cat h-full flex items-center">
               <Link href="/gatos" className="hover:text-mint-600 transition-colors py-3 flex items-center gap-1">🐱 Gatos <span className="text-[10px]">▼</span></Link>
               
               <div className="absolute top-full left-0 w-[600px] bg-white dark:bg-slate-900 border border-brand-100 dark:border-slate-800 shadow-2xl rounded-b-2xl p-8 hidden group-hover/nav-cat:grid grid-cols-3 gap-8 z-50">
                  <div>
                     <h4 className="font-extrabold text-slate-800 dark:text-white mb-4 text-base border-b border-brand-100 dark:border-slate-800 pb-2">Alimentos</h4>
                     <ul className="space-y-3 font-medium text-slate-500 text-sm">
                        <li><Link href="#" className="hover:text-mint-600 transition-colors">Alimento Seco</Link></li>
                        <li><Link href="#" className="hover:text-mint-600 transition-colors">Alimento Húmedo (Pouch)</Link></li>
                        <li><Link href="#" className="hover:text-mint-600 transition-colors">Control de Bolas de Pelo</Link></li>
                     </ul>
                  </div>
                  <div>
                     <h4 className="font-extrabold text-slate-800 dark:text-white mb-4 text-base border-b border-brand-100 dark:border-slate-800 pb-2">Arenas y Baños</h4>
                     <ul className="space-y-3 font-medium text-slate-500 text-sm">
                        <li><Link href="#" className="hover:text-mint-600 transition-colors">Arena Aglutinante</Link></li>
                        <li><Link href="#" className="hover:text-mint-600 transition-colors">Cajas de Arena Cerradas</Link></li>
                        <li><Link href="#" className="hover:text-mint-600 transition-colors">Eliminadores de Olores</Link></li>
                     </ul>
                  </div>
                  <div>
                     <h4 className="font-extrabold text-slate-800 dark:text-white mb-4 text-base border-b border-brand-100 dark:border-slate-800 pb-2">Arboles y Camas</h4>
                     <ul className="space-y-3 font-medium text-slate-500 text-sm">
                        <li><Link href="#" className="hover:text-mint-600 transition-colors">Rascadores</Link></li>
                        <li><Link href="#" className="hover:text-mint-600 transition-colors">Torres Multinivel</Link></li>
                        <li><Link href="#" className="hover:text-mint-600 transition-colors">Camas Cueva</Link></li>
                     </ul>
                  </div>
               </div>
            </div>

            {/* Mega Menu Otros Animales */}
            <div className="relative group/nav-other h-full flex items-center">
               <Link href="/otras-mascotas" className="hover:text-mint-600 transition-colors py-3 flex items-center gap-1">Otros Animales <span className="text-[10px]">▼</span></Link>
               
               <div className="absolute top-full left-1/2 -translate-x-1/2 w-[800px] bg-white dark:bg-slate-900 border border-brand-100 dark:border-slate-800 shadow-2xl rounded-b-2xl p-8 hidden group-hover/nav-other:grid grid-cols-4 gap-8 z-50">
                  <div>
                     <h4 className="font-extrabold text-slate-800 dark:text-white mb-4 text-base border-b border-brand-100 dark:border-slate-800 pb-2">Animal Pequeño</h4>
                     <ul className="space-y-3 font-medium text-slate-500 text-sm">
                        <li><Link href="#" className="hover:text-mint-600 transition-colors">Conejo</Link></li>
                        <li><Link href="#" className="hover:text-mint-600 transition-colors">Hámster</Link></li>
                        <li><Link href="#" className="hover:text-mint-600 transition-colors">Hurón</Link></li>
                     </ul>
                  </div>
                  <div>
                     <h4 className="font-extrabold text-slate-800 dark:text-white mb-4 text-base border-b border-brand-100 dark:border-slate-800 pb-2">Aves</h4>
                     <ul className="space-y-3 font-medium text-slate-500 text-sm">
                        <li><Link href="#" className="hover:text-mint-600 transition-colors">Loros</Link></li>
                        <li><Link href="#" className="hover:text-mint-600 transition-colors">Canarios</Link></li>
                        <li><Link href="#" className="hover:text-mint-600 transition-colors">Jaulas</Link></li>
                     </ul>
                  </div>
                  <div>
                     <h4 className="font-extrabold text-slate-800 dark:text-white mb-4 text-base border-b border-brand-100 dark:border-slate-800 pb-2">Peces</h4>
                     <ul className="space-y-3 font-medium text-slate-500 text-sm">
                        <li><Link href="#" className="hover:text-mint-600 transition-colors">Peces de Agua Dulce</Link></li>
                        <li><Link href="#" className="hover:text-mint-600 transition-colors">Acuarios y Filtros</Link></li>
                     </ul>
                  </div>
                  <div>
                     <h4 className="font-extrabold text-slate-800 dark:text-white mb-4 text-base border-b border-brand-100 dark:border-slate-800 pb-2">Reptiles</h4>
                     <ul className="space-y-3 font-medium text-slate-500 text-sm">
                        <li><Link href="#" className="hover:text-mint-600 transition-colors">Tortugas</Link></li>
                        <li><Link href="#" className="hover:text-mint-600 transition-colors">Terrarios</Link></li>
                     </ul>
                  </div>
               </div>
            </div>

            {/* Mega Menu Farmacia */}
            <div className="relative group/nav-pharmacy h-full flex items-center">
               <Link href="/farmacia" className="hover:text-mint-600 transition-colors py-3 flex items-center gap-1">Farmacia y Salud <span className="text-[10px]">▼</span></Link>
               
               <div className="absolute top-full left-1/2 -translate-x-1/2 w-[600px] bg-white dark:bg-slate-900 border border-brand-100 dark:border-slate-800 shadow-2xl rounded-b-2xl p-8 hidden group-hover/nav-pharmacy:grid grid-cols-2 gap-12 z-50">
                  <div>
                     <h4 className="font-extrabold text-slate-800 dark:text-white mb-4 text-base border-b border-brand-100 dark:border-slate-800 pb-2">Farmacia Perros</h4>
                     <ul className="space-y-3 font-medium text-slate-500 text-sm">
                        <li><Link href="#" className="hover:text-mint-600 transition-colors">Receta: Pulgas y Garrapatas</Link></li>
                        <li><Link href="#" className="hover:text-mint-600 transition-colors">Prevención del Gusano del Corazón</Link></li>
                        <li><Link href="#" className="hover:text-mint-600 transition-colors">Alivio para Alergias</Link></li>
                        <li><Link href="#" className="hover:text-mint-600 transition-colors">Problemas de Piel y Oído</Link></li>
                     </ul>
                  </div>
                  <div>
                     <h4 className="font-extrabold text-slate-800 dark:text-white mb-4 text-base border-b border-brand-100 dark:border-slate-800 pb-2">Farmacia Gatos</h4>
                     <ul className="space-y-3 font-medium text-slate-500 text-sm">
                        <li><Link href="#" className="hover:text-mint-600 transition-colors">Receta: Pulgas y Garrapatas</Link></li>
                        <li><Link href="#" className="hover:text-mint-600 transition-colors">Desparasitantes</Link></li>
                        <li><Link href="#" className="hover:text-mint-600 transition-colors">Cuidado Urinario y Riñones</Link></li>
                        <li><Link href="#" className="hover:text-mint-600 transition-colors">Estrés y Ansiedad</Link></li>
                     </ul>
                  </div>
               </div>
            </div>

            {/* Mega Menu Marcas Top (Catalogue Mock) */}
            <div className="relative group/nav-brands h-full flex items-center">
               <Link href="/marcas" className="hover:text-mint-600 transition-colors py-3 flex items-center gap-1">Marcas Top <span className="text-[10px]">▼</span></Link>
               
               <div className="absolute top-full right-0 w-[700px] bg-white dark:bg-slate-900 border border-brand-100 dark:border-slate-800 shadow-2xl rounded-b-2xl p-8 hidden group-hover/nav-brands:grid grid-cols-3 gap-8 z-50">
                  <div className="col-span-1">
                     <h4 className="font-extrabold text-slate-800 dark:text-white mb-4 text-base border-b border-brand-100 dark:border-slate-800 pb-2">Destacadas</h4>
                     <ul className="space-y-4 font-bold text-slate-500 text-sm">
                        <li><Link href="#" className="flex items-center gap-2 hover:text-salmon-500 transition-colors">🔴 KONG</Link></li>
                        <li><Link href="#" className="flex items-center gap-2 hover:text-blue-600 transition-colors">🔵 Purina Pro Plan</Link></li>
                        <li><Link href="#" className="flex items-center gap-2 hover:text-red-600 transition-colors">👑 Royal Canin</Link></li>
                        <li><Link href="#" className="flex items-center gap-2 hover:text-green-600 transition-colors">🛡️ Bravecto</Link></li>
                        <li><Link href="#" className="flex items-center gap-2 hover:text-orange-500 transition-colors">🐾 Acana</Link></li>
                     </ul>
                  </div>
                  <div className="col-span-2 bg-brand-50 dark:bg-slate-950 p-6 rounded-2xl border border-brand-100 dark:border-slate-800">
                     <h4 className="font-extrabold text-slate-800 dark:text-white mb-4 text-sm flex items-center justify-between">
                        Muestra de Catálogo <span className="text-xs bg-salmon-100 text-salmon-600 px-2 py-0.5 rounded-md">15% Off Semanal</span>
                     </h4>
                     <div className="grid grid-cols-2 gap-4">
                        <Link href="/producto/prod_001" className="bg-white dark:bg-slate-900 border border-brand-100 dark:border-slate-800 p-3 rounded-xl flex items-center gap-3 hover:border-mint-300 transition-colors">
                           <div className="h-12 w-12 bg-brand-50 rounded-lg flex-shrink-0 flex items-center justify-center overflow-hidden">
                              <img src="https://images.unsplash.com/photo-1589924691995-400dc9ecc119?q=80&w=100&auto=format&fit=crop" alt="Food" className="h-full object-cover" />
                           </div>
                           <div>
                              <p className="text-xs font-bold text-slate-800 dark:text-white leading-tight mb-1">Royal Canin Maxi Adult</p>
                              <p className="text-xs font-extrabold text-salmon-500">$65.990</p>
                           </div>
                        </Link>
                        <Link href="/producto/prod_003" className="bg-white dark:bg-slate-900 border border-brand-100 dark:border-slate-800 p-3 rounded-xl flex items-center gap-3 hover:border-mint-300 transition-colors">
                           <div className="h-12 w-12 bg-brand-50 rounded-lg flex-shrink-0 flex items-center justify-center overflow-hidden">
                              <img src="https://images.unsplash.com/photo-1548681528-6a5c45b66b42?q=80&w=100&auto=format&fit=crop" alt="Cat Food" className="h-full object-cover" />
                           </div>
                           <div>
                              <p className="text-xs font-bold text-slate-800 dark:text-white leading-tight mb-1">Purina Pro Plan Cat</p>
                              <p className="text-xs font-extrabold text-salmon-500">$28.890</p>
                           </div>
                        </Link>
                     </div>
                  </div>
               </div>
            </div>
         </div>
      </div>
    </header>
    
    <CartDrawer isOpen={isCartOpen} onClose={() => setIsCartOpen(false)} />
    </>
  );
}

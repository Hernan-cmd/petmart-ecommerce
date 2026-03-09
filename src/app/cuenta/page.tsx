"use client";

import { useState } from "react";
import { User, MapPin, Package, Heart, CreditCard, LogOut, ArrowRight, Dog, Plus } from "lucide-react";
import { mockProducts } from "@/data/products";

export default function MyAccountPage() {
  const [activeTab, setActiveTab] = useState<"perfil"|"mascotas"|"pedidos"|"direcciones">("mascotas");

  // Mock Data
  const mockedPets = [
    { name: "Max", species: "Perro", breed: "Golden Retriever", age: "3 años", weight: "28 kg", stage: "Adulto" },
    { name: "Luna", species: "Gato", breed: "Shorthair", age: "8 meses", weight: "3.5 kg", stage: "Cachorro" }
  ];

  const mockedOrders = [
    { id: "#PM-B49201", date: "12 Mar 2026", status: "En Camino", total: 89980, items: 3 },
    { id: "#PM-A88320", date: "05 Feb 2026", status: "Entregado", total: 45000, items: 1 }
  ];

  return (
    <div className="bg-brand-50 dark:bg-slate-950 min-h-screen py-10">
      <div className="container mx-auto px-4 max-w-6xl">
         
         <div className="mb-10">
            <h1 className="text-3xl font-extrabold text-slate-800 dark:text-white">Mi Cuenta</h1>
            <p className="text-slate-500">Hola, Juan Pérez. Gestiona tus datos y los de tus mascotas.</p>
         </div>

         <div className="flex flex-col md:flex-row gap-8">
            
            {/* Sidebar Navigation */}
            <div className="w-full md:w-64 shrink-0 space-y-2">
               <button 
                 onClick={() => setActiveTab("perfil")}
                 className={`w-full flex items-center gap-3 px-5 py-4 rounded-2xl font-bold transition-colors ${activeTab === 'perfil' ? 'bg-white dark:bg-slate-900 text-mint-600 shadow-sm border border-brand-100 dark:border-slate-800' : 'text-slate-600 dark:text-slate-400 hover:bg-brand-100/50 dark:hover:bg-slate-900/50'}`}
               >
                 <User className="h-5 w-5" /> Mis Datos
               </button>
               <button 
                 onClick={() => setActiveTab("mascotas")}
                 className={`w-full flex items-center justify-between px-5 py-4 rounded-2xl font-bold transition-colors ${activeTab === 'mascotas' ? 'bg-white dark:bg-slate-900 text-mint-600 shadow-sm border border-brand-100 dark:border-slate-800' : 'text-slate-600 dark:text-slate-400 hover:bg-brand-100/50 dark:hover:bg-slate-900/50'}`}
               >
                 <div className="flex items-center gap-3"><Dog className="h-5 w-5" /> Mis Mascotas</div>
                 <span className="bg-salmon-100 text-salmon-600 text-xs px-2 py-1 rounded-lg">2</span>
               </button>
               <button 
                 onClick={() => setActiveTab("pedidos")}
                 className={`w-full flex items-center gap-3 px-5 py-4 rounded-2xl font-bold transition-colors ${activeTab === 'pedidos' ? 'bg-white dark:bg-slate-900 text-mint-600 shadow-sm border border-brand-100 dark:border-slate-800' : 'text-slate-600 dark:text-slate-400 hover:bg-brand-100/50 dark:hover:bg-slate-900/50'}`}
               >
                 <Package className="h-5 w-5" /> Historial de Pedidos
               </button>
               <button 
                 onClick={() => setActiveTab("direcciones")}
                 className={`w-full flex items-center gap-3 px-5 py-4 rounded-2xl font-bold transition-colors ${activeTab === 'direcciones' ? 'bg-white dark:bg-slate-900 text-mint-600 shadow-sm border border-brand-100 dark:border-slate-800' : 'text-slate-600 dark:text-slate-400 hover:bg-brand-100/50 dark:hover:bg-slate-900/50'}`}
               >
                 <MapPin className="h-5 w-5" /> Mis Direcciones
               </button>
               
               <div className="pt-8 mt-8 border-t border-brand-200 dark:border-slate-800">
                  <button className="w-full flex items-center gap-3 px-5 py-4 rounded-2xl font-bold text-salmon-500 hover:bg-salmon-50 dark:hover:bg-salmon-900/20 transition-colors">
                    <LogOut className="h-5 w-5" /> Cerrar Sesión
                  </button>
               </div>
            </div>

            {/* Main Content Area */}
            <div className="flex-1">
               
               {/* MIS MASCOTAS TAB */}
               {activeTab === 'mascotas' && (
                  <div className="animate-in fade-in slide-in-from-bottom-4 duration-500">
                     <div className="flex justify-between items-center mb-6">
                        <h2 className="text-2xl font-extrabold text-slate-800 dark:text-white">Perfiles de Mascotas</h2>
                        <button className="flex items-center gap-2 bg-mint-100 text-mint-700 hover:bg-mint-200 font-bold px-4 py-2 rounded-xl transition-colors">
                           <Plus className="h-4 w-4" /> Agregar Mascota
                        </button>
                     </div>
                     <p className="text-slate-500 mb-8">Utilizamos el peso y edad de tu mascota para recomendarte automáticamente la dosis nutricional exacta en nuestra tienda.</p>

                     <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                        {mockedPets.map((pet, i) => (
                           <div key={i} className="bg-white dark:bg-slate-900 border-2 border-brand-100 dark:border-slate-800 rounded-3xl p-6 relative overflow-hidden group">
                              <div className="absolute top-0 right-0 w-32 h-32 bg-brand-50 dark:bg-slate-800 rounded-bl-full -z-10 transition-transform group-hover:scale-110" />
                              <div className="flex justify-between items-start mb-6">
                                 <div className="flex items-center gap-4">
                                    <div className="h-16 w-16 bg-mint-100 text-mint-600 rounded-full flex items-center justify-center font-extrabold text-2xl">
                                       {pet.name.charAt(0)}
                                    </div>
                                    <div>
                                       <h3 className="text-xl font-extrabold text-slate-800 dark:text-white">{pet.name}</h3>
                                       <p className="text-slate-500 font-medium">{pet.breed}</p>
                                    </div>
                                 </div>
                                 <div className="bg-brand-100 dark:bg-slate-800 text-brand-600 dark:text-brand-400 text-xs font-bold px-3 py-1.5 rounded-lg border border-brand-200 dark:border-slate-700">
                                    {pet.stage}
                                 </div>
                              </div>
                              
                              <div className="grid grid-cols-3 gap-2 bg-brand-50 dark:bg-slate-950 p-4 rounded-2xl mb-6">
                                 <div>
                                    <p className="text-xs text-slate-400 mb-1">Especie</p>
                                    <p className="font-bold text-slate-700 dark:text-slate-300">{pet.species}</p>
                                 </div>
                                 <div className="border-l border-brand-200 dark:border-slate-800 pl-4">
                                    <p className="text-xs text-slate-400 mb-1">Edad</p>
                                    <p className="font-bold text-slate-700 dark:text-slate-300">{pet.age}</p>
                                 </div>
                                 <div className="border-l border-brand-200 dark:border-slate-800 pl-4">
                                    <p className="text-xs text-slate-400 mb-1">Peso</p>
                                    <p className="font-bold text-slate-700 dark:text-slate-300">{pet.weight}</p>
                                 </div>
                              </div>

                              <button className="w-full py-3 bg-white dark:bg-slate-800 border-2 border-brand-200 dark:border-slate-700 rounded-xl font-bold text-slate-600 dark:text-slate-300 hover:border-mint-300 hover:text-mint-600 transition-colors">
                                 Ver Recomendaciones Nutricionales
                              </button>
                           </div>
                        ))}
                     </div>
                  </div>
               )}

               {/* HISTORIAL PEDIDOS TAB */}
               {activeTab === 'pedidos' && (
                  <div className="animate-in fade-in slide-in-from-bottom-4 duration-500">
                     <h2 className="text-2xl font-extrabold text-slate-800 dark:text-white mb-6">Historial de Pedidos</h2>
                     
                     <div className="space-y-4">
                        {mockedOrders.map((order, i) => (
                           <div key={i} className="bg-white dark:bg-slate-900 border-2 border-brand-100 dark:border-slate-800 rounded-2xl p-6 flex flex-col md:flex-row md:items-center justify-between gap-6">
                              <div>
                                 <div className="flex items-center gap-3 mb-2">
                                    <h3 className="font-extrabold text-lg text-slate-800 dark:text-white">{order.id}</h3>
                                    <span className={`px-2 py-1 rounded-lg text-xs font-bold ${order.status === 'En Camino' ? 'bg-mint-100 text-mint-700' : 'bg-slate-100 text-slate-600'}`}>
                                       {order.status}
                                    </span>
                                 </div>
                                 <p className="text-slate-500 text-sm">Realizado el {order.date} • {order.items} artículos</p>
                              </div>
                              <div className="flex items-center gap-6">
                                 <p className="font-extrabold text-xl text-salmon-600">
                                    ${order.total.toLocaleString('es-CL')}
                                 </p>
                                 <button className="bg-white dark:bg-slate-800 border-2 border-brand-200 dark:border-slate-700 font-bold px-6 py-3 rounded-xl hover:border-mint-500 hover:text-mint-600 transition-colors">
                                    Ver Detalle
                                 </button>
                              </div>
                           </div>
                        ))}
                     </div>
                  </div>
               )}

               {/* PERFIL / DATOS TAB (Stubs) */}
               {activeTab === 'perfil' && (
                  <div className="animate-in fade-in slide-in-from-bottom-4 duration-500">
                     <h2 className="text-2xl font-extrabold text-slate-800 dark:text-white mb-6">Mis Datos</h2>
                     <div className="bg-white dark:bg-slate-900 border-2 border-brand-100 dark:border-slate-800 rounded-3xl p-8 max-w-2xl">
                        <div className="space-y-4">
                           <input type="text" defaultValue="Juan Pérez" className="w-full bg-brand-50 dark:bg-slate-950 border border-brand-100 dark:border-slate-800 rounded-xl py-3 px-4 focus:ring-2 focus:ring-mint-500 focus:outline-none" />
                           <input type="email" defaultValue="juan.perez@ejemplo.com" className="w-full bg-brand-50 dark:bg-slate-950 border border-brand-100 dark:border-slate-800 rounded-xl py-3 px-4 focus:ring-2 focus:ring-mint-500 focus:outline-none" />
                           <input type="tel" defaultValue="+56 9 1234 5678" className="w-full bg-brand-50 dark:bg-slate-950 border border-brand-100 dark:border-slate-800 rounded-xl py-3 px-4 focus:ring-2 focus:ring-mint-500 focus:outline-none" />
                           <button className="bg-slate-800 text-white font-bold px-6 py-3 rounded-xl mt-4">Guardar Cambios</button>
                        </div>
                     </div>
                  </div>
               )}

            </div>
         </div>
      </div>
    </div>
  );
}

"use client";

import { useState } from "react";
import Link from "next/link";
import { Check, CreditCard, MapPin, Package, ShieldCheck, Truck, Lock } from "lucide-react";
import { mockProducts } from "@/data/products";

export default function CheckoutPage() {
  const [step, setStep] = useState<1|2|3>(1);
  
  // Mock Data
  const subtotal = 89980;
  const envio = 3500;
  const total = subtotal + envio;

  return (
    <div className="min-h-screen bg-brand-50 dark:bg-slate-950 py-12">
      <div className="container mx-auto px-4 max-w-6xl">
         
         {/* Checkout Header */}
         <div className="text-center mb-10">
            <h1 className="text-3xl font-extrabold text-slate-800 dark:text-white mb-2">Checkout Seguro</h1>
            <p className="text-slate-500">Completa tu orden en 3 simples pasos</p>
         </div>

         {/* Stepper Wizard */}
         <div className="flex items-center justify-center mb-12 max-w-3xl mx-auto">
            <div className={`flex items-center justify-center w-10 h-10 rounded-full font-bold ${step >= 1 ? 'bg-mint-500 text-white' : 'bg-brand-200 text-brand-500'}`}>1</div>
            <div className={`flex-1 h-1 mx-2 ${step >= 2 ? 'bg-mint-500' : 'bg-brand-200'}`} />
            <div className={`flex items-center justify-center w-10 h-10 rounded-full font-bold ${step >= 2 ? 'bg-mint-500 text-white' : 'bg-brand-200 text-brand-500'}`}>2</div>
            <div className={`flex-1 h-1 mx-2 ${step >= 3 ? 'bg-mint-500' : 'bg-brand-200'}`} />
            <div className={`flex items-center justify-center w-10 h-10 rounded-full font-bold ${step >= 3 ? 'bg-mint-500 text-white' : 'bg-brand-200 text-brand-500'}`}>3</div>
         </div>

         <div className="flex flex-col lg:flex-row gap-8">
            
            {/* Main Form Area */}
            <div className="flex-1 bg-white dark:bg-slate-900 rounded-[2rem] p-8 border-2 border-brand-100 dark:border-slate-800 shadow-sm relative overflow-hidden">
               {step === 1 && (
                 <div className="animate-in fade-in slide-in-from-right-4 duration-500">
                    <h2 className="text-2xl font-extrabold text-slate-800 dark:text-white flex items-center gap-2 mb-6">
                       <MapPin className="h-6 w-6 text-mint-500" /> Datos de Envío
                    </h2>
                    
                    <div className="space-y-4 mb-8">
                       <div className="grid grid-cols-2 gap-4">
                          <input type="text" placeholder="Nombre completo" className="w-full bg-brand-50 dark:bg-slate-950 border border-brand-100 dark:border-slate-800 rounded-xl py-3 px-4 focus:ring-2 focus:ring-mint-500 focus:outline-none" />
                          <input type="text" placeholder="RUT" className="w-full bg-brand-50 dark:bg-slate-950 border border-brand-100 dark:border-slate-800 rounded-xl py-3 px-4 focus:ring-2 focus:ring-mint-500 focus:outline-none" />
                       </div>
                       <input type="email" placeholder="Correo electrónico" className="w-full bg-brand-50 dark:bg-slate-950 border border-brand-100 dark:border-slate-800 rounded-xl py-3 px-4 focus:ring-2 focus:ring-mint-500 focus:outline-none" />
                       <input type="text" placeholder="Dirección completa (Calle y Número)" className="w-full bg-brand-50 dark:bg-slate-950 border border-brand-100 dark:border-slate-800 rounded-xl py-3 px-4 focus:ring-2 focus:ring-mint-500 focus:outline-none" />
                       <div className="grid grid-cols-2 gap-4">
                          <select className="w-full bg-brand-50 dark:bg-slate-950 border border-brand-100 dark:border-slate-800 rounded-xl py-3 px-4 focus:ring-2 focus:ring-mint-500 focus:outline-none text-slate-600">
                             <option>Región Metropolitana</option>
                             <option>Valparaíso</option>
                          </select>
                          <select className="w-full bg-brand-50 dark:bg-slate-950 border border-brand-100 dark:border-slate-800 rounded-xl py-3 px-4 focus:ring-2 focus:ring-mint-500 focus:outline-none text-slate-600">
                             <option>Las Condes</option>
                             <option>Providencia</option>
                             <option>Ñuñoa</option>
                          </select>
                       </div>
                    </div>

                    <button 
                       onClick={() => setStep(2)}
                       className="w-full bg-mint-500 hover:bg-mint-600 text-white font-extrabold text-lg py-4 rounded-xl shadow-md transition-transform active:scale-95"
                    >
                       Continuar al Pago
                    </button>
                 </div>
               )}

               {step === 2 && (
                 <div className="animate-in fade-in slide-in-from-right-4 duration-500">
                    <h2 className="text-2xl font-extrabold text-slate-800 dark:text-white flex items-center gap-2 mb-6">
                       <CreditCard className="h-6 w-6 text-mint-500" /> Método de Pago
                    </h2>
                    
                    <div className="grid grid-cols-1 gap-4 mb-8">
                       <label className="flex items-center justify-between p-4 border-2 border-mint-500 bg-mint-50 dark:bg-mint-900/20 rounded-2xl cursor-pointer">
                          <div className="flex items-center gap-3">
                             <div className="h-4 w-4 rounded-full bg-mint-500 border-2 border-white ring-2 ring-mint-500" />
                             <span className="font-bold text-slate-800 dark:text-white">Webpay Plus (Tarjetas)</span>
                          </div>
                          {/* Dummy logo */}
                          <div className="h-8 w-12 bg-slate-200 dark:bg-slate-800 rounded" />
                       </label>
                       
                       <label className="flex items-center justify-between p-4 border-2 border-brand-100 dark:border-slate-800 hover:border-mint-200 rounded-2xl cursor-pointer transition-colors">
                          <div className="flex items-center gap-3">
                             <div className="h-4 w-4 rounded-full border-2 border-slate-300" />
                             <span className="font-bold text-slate-800 dark:text-white">Mercado Pago</span>
                          </div>
                          {/* Dummy logo */}
                          <div className="h-8 w-12 bg-blue-100 rounded text-center text-[8px] font-bold text-blue-600 leading-8">MP</div>
                       </label>

                       <label className="flex items-center justify-between p-4 border-2 border-brand-100 dark:border-slate-800 hover:border-mint-200 rounded-2xl cursor-pointer transition-colors">
                          <div className="flex items-center gap-3">
                             <div className="h-4 w-4 rounded-full border-2 border-slate-300" />
                             <span className="font-bold text-slate-800 dark:text-white">Transferencia Bancaria</span>
                          </div>
                       </label>
                    </div>

                    <div className="flex gap-4">
                       <button onClick={() => setStep(1)} className="px-6 py-4 rounded-xl font-bold text-slate-500 bg-brand-100 hover:bg-brand-200 transition-colors">Volver</button>
                       <button onClick={() => setStep(3)} className="flex-1 bg-salmon-500 hover:bg-salmon-600 text-white font-extrabold text-lg py-4 rounded-xl shadow-md transition-transform active:scale-95 flex items-center justify-center gap-2">
                          <Lock className="h-5 w-5" /> Pagar Seguro
                       </button>
                    </div>
                 </div>
               )}

               {step === 3 && (
                 <div className="animate-in fade-in zoom-in-95 duration-500 text-center py-10">
                    <div className="inline-flex items-center justify-center h-24 w-24 rounded-full bg-mint-100 text-mint-500 mb-6">
                       <Check className="h-12 w-12" />
                    </div>
                    <h2 className="text-3xl font-extrabold text-slate-800 dark:text-white mb-2">¡Pedido Confirmado!</h2>
                    <p className="text-slate-500 mb-8 max-w-sm mx-auto">Gracias por tu compra. Te hemos enviado un correo con el detalle y número de seguimiento.</p>
                    
                    <div className="bg-brand-50 dark:bg-slate-950 rounded-2xl p-6 text-left max-w-md mx-auto mb-10 border border-brand-100 dark:border-slate-800">
                       <p className="text-sm text-slate-500 mb-1">N° de Orden</p>
                       <p className="font-bold text-lg mb-4">#PM-B49201</p>
                       <p className="text-sm text-slate-500 mb-1">Fecha de Entrega Estimada</p>
                       <p className="font-bold text-mint-600">Mañana, entre 09:00 y 18:00</p>
                    </div>

                    <Link href="/">
                       <button className="bg-slate-800 dark:bg-white text-white dark:text-slate-900 font-extrabold px-8 py-4 rounded-xl shadow-md transition-transform hover:scale-105">
                          Volver a la Tienda
                       </button>
                    </Link>
                 </div>
               )}
            </div>

            {/* Sidebar Order Summary */}
            <div className={`w-full lg:w-96 bg-brand-50 dark:bg-slate-900/50 rounded-[2rem] p-8 border-2 border-brand-100 dark:border-slate-800 flex flex-col ${step === 3 ? 'opacity-50 pointer-events-none' : ''}`}>
               <h3 className="text-xl font-extrabold text-slate-800 dark:text-white mb-6">Tu Pedido</h3>
               
               {/* Fixed Mock Items */}
               <div className="space-y-4 mb-6 flex-1">
                  <div className="flex gap-4">
                     <div className="h-16 w-16 bg-white rounded-xl border border-brand-100 flex items-center justify-center p-1 shrink-0">
                       <img src={mockProducts[0].images[0]} alt="" className="object-contain h-full" />
                     </div>
                     <div className="text-sm">
                        <p className="font-bold text-slate-800 dark:text-white leading-tight">Royal Canin Maxi Adult</p>
                        <p className="text-slate-500 mt-1">15 KG x 1</p>
                        <p className="font-bold text-salmon-600 mt-1">$65.990</p>
                     </div>
                  </div>
                  <div className="flex gap-4">
                     <div className="h-16 w-16 bg-white rounded-xl border border-brand-100 flex items-center justify-center p-1 shrink-0">
                       <img src={mockProducts[3].images[0]} alt="" className="object-contain h-full" />
                     </div>
                     <div className="text-sm">
                        <p className="font-bold text-slate-800 dark:text-white leading-tight">KONG Classic Juguete</p>
                        <p className="text-slate-500 mt-1">Mediano x 2</p>
                        <p className="font-bold text-salmon-600 mt-1">$23.980</p>
                     </div>
                  </div>
               </div>

               {/* Totals */}
               <div className="pt-6 border-t border-brand-200 dark:border-slate-800 space-y-3">
                  <div className="flex justify-between text-slate-500 font-medium">
                     <span>Subtotal</span>
                     <span>${subtotal.toLocaleString('es-CL')}</span>
                  </div>
                  <div className="flex justify-between text-slate-500 font-medium">
                     <span>Despacho</span>
                     <span>${envio.toLocaleString('es-CL')}</span>
                  </div>
                  <div className="flex justify-between text-2xl font-extrabold text-slate-800 dark:text-white pt-4">
                     <span>Total</span>
                     <span>${total.toLocaleString('es-CL')}</span>
                  </div>
               </div>
            </div>
         </div>

      </div>
    </div>
  );
}

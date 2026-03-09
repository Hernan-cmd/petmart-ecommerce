"use client";

import Image from "next/image";
import { Heart, BadgeCheck } from "lucide-react";
import type { Pet } from "@/data/pets";
import { useState } from "react";

export default function PetCard({ pet }: { pet: Pet }) {
  const [isHovered, setIsHovered] = useState(false);
  const [isFavorited, setIsFavorited] = useState(false);

  return (
    <div 
      className="group relative bg-white dark:bg-slate-900 rounded-3xl overflow-hidden border border-slate-100 dark:border-slate-800 shadow-sm hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      {/* Image Container */}
      <div className="relative aspect-[4/3] w-full overflow-hidden bg-slate-100">
         {/* Replaced Next.js Image with standard img for simplicity with external URLs in this mock phase */}
         <img 
           src={pet.image} 
           alt={pet.name}
           className={`object-cover w-full h-full transition-transform duration-700 ${isHovered ? 'scale-105' : 'scale-100'}`}
         />
         
         {/* Floating Badges */}
         <div className="absolute top-3 left-3 flex flex-col gap-2">
           <span className="bg-white/90 dark:bg-slate-950/90 backdrop-blur-sm text-slate-800 dark:text-slate-200 text-xs font-bold px-3 py-1.5 rounded-full shadow-sm">
             {pet.category}
           </span>
         </div>
         
         {/* Favorite Button */}
         <button 
           onClick={(e) => {
             e.preventDefault();
             setIsFavorited(!isFavorited);
           }}
           className="absolute top-3 right-3 p-2.5 rounded-full bg-white/90 dark:bg-slate-950/90 backdrop-blur-sm shadow-sm hover:scale-110 transition-transform"
         >
           <Heart className={`h-4 w-4 ${isFavorited ? 'fill-red-500 text-red-500' : 'text-slate-400'}`} />
         </button>
      </div>

      {/* Content */}
      <div className="p-5">
        <div className="flex justify-between items-start mb-2">
          <div>
            <h3 className="text-xl font-bold text-slate-900 dark:text-white flex items-center gap-2">
              {pet.name}
              {pet.rating >= 4.8 && (
                <BadgeCheck className="h-5 w-5 text-accent-500 shrink-0" title="Verified Trusted Source" />
              )}
            </h3>
            <p className="text-sm font-medium text-brand-600 dark:text-brand-400 mt-1">{pet.breed}</p>
          </div>
          <div className="text-right">
            <span className="text-lg font-extrabold text-slate-900 dark:text-white">${pet.price}</span>
          </div>
        </div>

        {/* Mini details strip */}
        <div className="flex items-center gap-3 text-xs text-slate-500 dark:text-slate-400 mb-4 mt-3 pb-4 border-b border-slate-100 dark:border-slate-800">
           <span className="bg-slate-50 dark:bg-slate-800 px-2 py-1 rounded-md">{pet.age}</span>
           <span className="bg-slate-50 dark:bg-slate-800 px-2 py-1 rounded-md">{pet.gender}</span>
           <span className="bg-slate-50 dark:bg-slate-800 px-2 py-1 rounded-md">{pet.size}</span>
        </div>

        {/* Traits */}
        <div className="flex flex-wrap gap-1.5 mb-5">
          {pet.traits.map(trait => (
            <span key={trait} className="text-[10px] font-medium uppercase tracking-wider text-slate-500 dark:text-slate-400 bg-slate-100 dark:bg-slate-800 px-2 py-1 rounded">
              {trait}
            </span>
          ))}
        </div>

        {/* Action Button */}
        <button className="w-full bg-slate-900 hover:bg-brand-500 dark:bg-slate-50 dark:hover:bg-brand-500 dark:text-slate-900 dark:hover:text-white text-white font-semibold py-3 rounded-2xl transition-colors duration-300">
          Meet {pet.name}
        </button>
      </div>
    </div>
  );
}

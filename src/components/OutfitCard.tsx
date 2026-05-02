import React from 'react';
import { motion } from 'framer-motion';
import { Heart, ArrowUpRight } from 'lucide-react';
import type { Outfit } from '../types';
import { useFashionStore } from '../store/useFashionStore';
import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';

function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

interface OutfitCardProps {
  outfit: Outfit;
  index: number;
}

export const OutfitCard: React.FC<OutfitCardProps> = ({ outfit, index }) => {
  const { toggleFavorite, favorites } = useFashionStore();
  const isFavorite = favorites.includes(outfit.id);

  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.15, duration: 0.8, ease: [0.21, 0.45, 0.32, 0.9] }}
      className="group"
    >
      <div className="relative aspect-[3/4] overflow-hidden bg-gray-100 dark:bg-gray-900 rounded-[2rem]">
        {/* IMAGE */}
        <img
          src={outfit.image}
          alt={outfit.title}
          className="w-full h-full object-cover transition-transform duration-[2s] ease-out group-hover:scale-110"
        />
        
        {/* OVERLAYS */}
        <div className="absolute inset-0 bg-gradient-to-t from-onyx/80 via-transparent to-transparent opacity-60 group-hover:opacity-40 transition-opacity" />
        
        {/* NUMBER */}
        <div className="absolute top-8 left-8 mix-blend-difference">
          <span className="font-serif italic text-4xl text-white opacity-20 group-hover:opacity-100 transition-opacity">
            {String(index + 1).padStart(2, '0')}
          </span>
        </div>

        {/* ACTIONS */}
        <div className="absolute top-8 right-8 flex flex-col gap-3 translate-x-4 opacity-0 group-hover:translate-x-0 group-hover:opacity-100 transition-all duration-500">
          <button
            onClick={() => toggleFavorite(outfit.id)}
            className={cn(
              "w-12 h-12 rounded-full backdrop-blur-md flex items-center justify-center transition-all",
              isFavorite 
                ? "bg-accent text-white" 
                : "bg-white/20 text-white hover:bg-white hover:text-onyx"
            )}
          >
            <Heart size={20} fill={isFavorite ? "currentColor" : "none"} />
          </button>
        </div>

        {/* INFO OVERLAY */}
        <div className="absolute bottom-10 left-10 right-10 text-white">
          <div className="flex items-end justify-between gap-4">
            <div className="space-y-2">
                <span className="text-[10px] font-bold tracking-[0.3em] uppercase text-accent/80 block">
                    {outfit.category}
                </span>
                <h3 className="text-3xl font-serif leading-tight">
                    {outfit.title}
                </h3>
            </div>
            <div className="w-12 h-12 border border-white/30 rounded-full flex items-center justify-center group-hover:bg-accent group-hover:border-accent transition-all">
                <ArrowUpRight size={20} />
            </div>
          </div>
        </div>
      </div>

      {/* DESCRIPTION BLOCK (Magazine Style) */}
      <div className="mt-8 space-y-4 px-2">
        <p className="text-sm font-light leading-relaxed text-gray-500 dark:text-gray-400">
            {outfit.description}
        </p>
        <div className="flex flex-wrap gap-3">
          {outfit.tags.map((tag) => (
            <span 
              key={tag} 
              className="text-[9px] uppercase tracking-widest font-bold text-gray-300 dark:text-gray-600"
            >
              #{tag}
            </span>
          ))}
        </div>
      </div>
    </motion.div>
  );
};

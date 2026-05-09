"use client"

import { motion, AnimatePresence } from 'framer-motion'
import { ShoppingBag, Sparkles } from 'lucide-react'
import { useStore } from '@/lib/store'
import Image from 'next/image'

interface HeaderProps {
  onCartClick: () => void
  onLogoDoubleClick: () => void
}

export function Header({ onCartClick, onLogoDoubleClick }: HeaderProps) {
  const { cartCount, cartTotal } = useStore()

  const formatPrice = (price: number) => {
    return new Intl.NumberFormat('pt-BR', {
      style: 'currency',
      currency: 'BRL'
    }).format(price)
  }

  return (
    <header className="sticky top-0 z-40">
      {/* Gradient background with blur */}
      <div className="absolute inset-0 bg-gradient-to-b from-black/95 via-black/90 to-transparent backdrop-blur-2xl" />
      
      <div className="relative mx-auto flex h-20 lg:h-24 max-w-7xl items-center justify-between px-4 lg:px-8">
        
        {/* Logo Area - Premium Style */}
        <motion.div
          onDoubleClick={onLogoDoubleClick}
          className="flex cursor-pointer items-center gap-4"
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
        >
          {/* Logo with animated ring */}
          <div className="relative">
            {/* Outer glow */}
            <div className="absolute -inset-1 rounded-full bg-gradient-to-r from-orange-500 via-amber-500 to-orange-500 opacity-70 blur-md animate-pulse" />
            
            {/* Logo container */}
            <div className="relative h-14 w-14 lg:h-16 lg:w-16 rounded-full overflow-hidden ring-2 ring-orange-500/50 shadow-lg shadow-orange-500/20">
              <Image
                src="/logo.png"
                alt="Ponto da Resenha"
                fill
                className="object-cover"
                priority
              />
            </div>
          </div>
          
          {/* Text */}
          <div className="hidden sm:flex flex-col">
            <div className="flex items-center gap-2">
              <h1 className="font-bold text-lg lg:text-xl text-white tracking-tight">
                Ponto da Resenha
              </h1>
              <Sparkles className="h-4 w-4 text-orange-400" />
            </div>
            <div className="flex items-center gap-2">
              <span className="text-[10px] font-bold tracking-[0.3em] text-orange-400 uppercase">
                Petiscaria
              </span>
              <span className="text-orange-500/50">|</span>
              <span className="text-[10px] text-zinc-500">Est. 2024</span>
            </div>
          </div>
        </motion.div>

        {/* Cart Button - Premium Style */}
        <motion.button
          onClick={onCartClick}
          whileHover={{ scale: 1.03 }}
          whileTap={{ scale: 0.97 }}
          className="relative group"
        >
          {/* Background glow on hover */}
          <div className="absolute -inset-1 rounded-2xl bg-gradient-to-r from-orange-600 to-amber-600 opacity-0 group-hover:opacity-50 blur-lg transition-opacity duration-300" />
          
          {/* Button content */}
          <div className="relative flex items-center gap-3 rounded-2xl bg-gradient-to-r from-zinc-900 to-zinc-800 border border-zinc-700/50 group-hover:border-orange-500/50 px-4 lg:px-5 py-3 lg:py-3.5 transition-all duration-300 shadow-xl">
            
            {/* Bag icon with animation */}
            <div className="relative">
              <ShoppingBag className="h-5 w-5 lg:h-6 lg:w-6 text-orange-400 group-hover:text-orange-300 transition-colors" />
              
              {/* Item count badge */}
              <AnimatePresence>
                {cartCount > 0 && (
                  <motion.span
                    initial={{ scale: 0, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    exit={{ scale: 0, opacity: 0 }}
                    className="absolute -top-2 -right-2 flex h-5 w-5 items-center justify-center rounded-full bg-gradient-to-r from-orange-500 to-red-500 text-[10px] font-bold text-white shadow-lg"
                  >
                    {cartCount > 9 ? '9+' : cartCount}
                  </motion.span>
                )}
              </AnimatePresence>
            </div>
            
            {/* Divider */}
            <div className="h-6 w-px bg-zinc-700" />
            
            {/* Text and price */}
            <div className="flex flex-col items-start">
              <span className="text-[10px] font-medium text-zinc-500 uppercase tracking-wider">
                Carrinho
              </span>
              <AnimatePresence mode="wait">
                <motion.span
                  key={cartTotal}
                  initial={{ opacity: 0, y: 5 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -5 }}
                  className="text-sm lg:text-base font-bold text-white"
                >
                  {cartCount > 0 ? formatPrice(cartTotal) : 'R$ 0,00'}
                </motion.span>
              </AnimatePresence>
            </div>
          </div>
        </motion.button>
      </div>
    </header>
  )
}

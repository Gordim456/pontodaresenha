"use client"

import { motion } from 'framer-motion'
import { ShoppingBag } from 'lucide-react'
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
    <header className="sticky top-0 z-40 bg-background/80 backdrop-blur-xl border-b border-white/5">
      <div className="mx-auto flex h-16 lg:h-18 max-w-7xl items-center justify-between px-4 lg:px-8">
        
        {/* Logo */}
        <div
          onDoubleClick={onLogoDoubleClick}
          className="flex cursor-pointer items-center gap-3"
        >
          <div className="relative h-10 w-10 lg:h-12 lg:w-12 rounded-full overflow-hidden ring-2 ring-primary/30">
            <Image
              src="/logo.png"
              alt="Ponto da Resenha"
              fill
              className="object-cover"
              priority
            />
          </div>
          <div className="hidden sm:block">
            <h1 className="font-bold text-base lg:text-lg text-foreground">Ponto da Resenha</h1>
            <p className="text-[10px] font-semibold tracking-widest text-primary uppercase">Petiscaria</p>
          </div>
        </div>

        {/* Cart button */}
        <motion.button
          onClick={onCartClick}
          whileTap={{ scale: 0.95 }}
          className="relative flex items-center gap-3 rounded-full bg-primary/10 hover:bg-primary/20 border border-primary/20 px-4 py-2.5 transition-colors"
        >
          <ShoppingBag className="h-5 w-5 text-primary" />
          
          {cartCount > 0 ? (
            <>
              <span className="hidden sm:block text-sm font-semibold text-foreground">
                {formatPrice(cartTotal)}
              </span>
              <span className="flex h-6 w-6 items-center justify-center rounded-full bg-primary text-xs font-bold text-primary-foreground">
                {cartCount}
              </span>
            </>
          ) : (
            <span className="text-sm font-medium text-muted-foreground">Carrinho</span>
          )}
        </motion.button>
      </div>
    </header>
  )
}

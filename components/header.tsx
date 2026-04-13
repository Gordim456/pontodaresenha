"use client"

import { motion } from 'framer-motion'
import { ShoppingCart } from 'lucide-react'
import { useStore } from '@/lib/store'
import { Badge } from '@/components/ui/badge'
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
    <header className="sticky top-0 z-40 border-b border-border/30 bg-background/95 backdrop-blur-xl">
      <div className="mx-auto flex h-14 lg:h-16 max-w-[1600px] items-center justify-between px-4 lg:px-8">
        {/* Logo */}
        <div
          onDoubleClick={onLogoDoubleClick}
          className="flex cursor-pointer items-center gap-3"
        >
          <Image
            src="/logo.png"
            alt="Ponto da Resenha"
            width={40}
            height={40}
            className="h-9 w-9 lg:h-11 lg:w-11 rounded-full border-2 border-primary/50 object-cover"
            priority
          />
          <div className="hidden sm:block">
            <h1 className="font-serif text-base lg:text-lg font-bold text-foreground">Ponto da Resenha</h1>
            <p className="text-[9px] lg:text-[10px] font-semibold tracking-[0.15em] text-primary uppercase">Petiscaria</p>
          </div>
        </div>

        {/* Cart button */}
        <motion.button
          onClick={onCartClick}
          whileTap={{ scale: 0.95 }}
          className="relative flex items-center gap-2 rounded-full bg-primary px-3 py-2 lg:px-4 text-primary-foreground shadow-lg shadow-primary/25"
        >
          <ShoppingCart className="h-4 w-4" />
          
          {cartCount > 0 && (
            <span className="hidden lg:inline text-sm font-semibold">
              {formatPrice(cartTotal)}
            </span>
          )}

          {cartCount > 0 && (
            <Badge 
              variant="destructive" 
              className="absolute -right-1 -top-1 flex h-5 w-5 items-center justify-center rounded-full p-0 text-xs font-bold lg:relative lg:right-0 lg:top-0"
            >
              {cartCount}
            </Badge>
          )}
        </motion.button>
      </div>
    </header>
  )
}

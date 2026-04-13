"use client"

import { motion } from 'framer-motion'
import { ShoppingCart, MapPin, Phone, Instagram } from 'lucide-react'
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
    <motion.header
      initial={{ y: -100, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.5, ease: "easeOut" }}
      className="sticky top-0 z-40 border-b border-border/50 bg-background/95 backdrop-blur-xl"
    >
      <div className="mx-auto flex h-16 max-w-[1600px] items-center justify-between px-4 lg:px-8">
        {/* Left side - Mobile: icons */}
        <div className="flex items-center gap-2 lg:hidden">
          <motion.a
            href="tel:+5500000000000"
            whileTap={{ scale: 0.9 }}
            className="flex h-9 w-9 items-center justify-center rounded-full bg-secondary text-foreground"
          >
            <Phone className="h-4 w-4" />
          </motion.a>
          <motion.a
            href="https://instagram.com"
            target="_blank"
            rel="noopener noreferrer"
            whileTap={{ scale: 0.9 }}
            className="flex h-9 w-9 items-center justify-center rounded-full bg-secondary text-foreground"
          >
            <Instagram className="h-4 w-4" />
          </motion.a>
        </div>

        {/* Logo - All screens */}
        <motion.div
          whileTap={{ scale: 0.95 }}
          onDoubleClick={onLogoDoubleClick}
          className="absolute left-1/2 -translate-x-1/2 flex cursor-pointer items-center gap-3 lg:relative lg:left-0 lg:translate-x-0"
        >
          <Image
            src="/logo.png"
            alt="Ponto da Resenha"
            width={48}
            height={48}
            className="h-11 w-11 lg:h-12 lg:w-12 rounded-full border-2 border-primary/60 shadow-lg object-cover"
            priority
          />
          <div className="hidden lg:block">
            <h1 className="font-serif text-lg font-bold text-foreground">Ponto da Resenha</h1>
            <p className="text-[10px] font-semibold tracking-[0.2em] text-primary uppercase">Petiscaria</p>
          </div>
        </motion.div>

        {/* Right side */}
        <div className="flex items-center gap-2">
          {/* Mobile location icon */}
          <motion.a
            href="https://maps.google.com"
            target="_blank"
            rel="noopener noreferrer"
            whileTap={{ scale: 0.9 }}
            className="flex h-9 w-9 items-center justify-center rounded-full bg-secondary text-foreground lg:hidden"
          >
            <MapPin className="h-4 w-4" />
          </motion.a>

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
      </div>
    </motion.header>
  )
}

"use client"

import { motion } from 'framer-motion'
import { ShoppingCart, MapPin, Phone, Instagram, Clock } from 'lucide-react'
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
      <div className="mx-auto flex h-16 lg:h-20 max-w-[1600px] items-center justify-between px-4 lg:px-8">
        {/* Left side - Mobile: icons / Desktop: logo + name */}
        <div className="flex items-center gap-3 lg:gap-6">
          {/* Mobile icons */}
          <div className="flex items-center gap-2 lg:hidden">
            <motion.a
              href="tel:+5500000000000"
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              className="flex h-9 w-9 items-center justify-center rounded-full bg-secondary text-foreground transition-colors hover:bg-primary hover:text-primary-foreground"
            >
              <Phone className="h-4 w-4" />
            </motion.a>
            <motion.a
              href="https://instagram.com"
              target="_blank"
              rel="noopener noreferrer"
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              className="flex h-9 w-9 items-center justify-center rounded-full bg-secondary text-foreground transition-colors hover:bg-primary hover:text-primary-foreground"
            >
              <Instagram className="h-4 w-4" />
            </motion.a>
          </div>

          {/* Desktop: Logo + Name */}
          <motion.div
            whileHover={{ scale: 1.02 }}
            onDoubleClick={onLogoDoubleClick}
            className="hidden lg:flex cursor-pointer items-center gap-4"
          >
            <Image
              src="/logo.png"
              alt="Ponto da Resenha"
              width={56}
              height={56}
              className="h-14 w-14 rounded-full border-2 border-primary shadow-lg shadow-primary/20 object-cover"
              priority
            />
            <div>
              <h1 className="font-serif text-xl font-bold text-foreground">Ponto da Resenha</h1>
              <p className="text-xs font-medium tracking-widest text-primary uppercase">Petiscaria</p>
            </div>
          </motion.div>
        </div>

        {/* Center logo - Mobile only */}
        <motion.div
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onDoubleClick={onLogoDoubleClick}
          className="absolute left-1/2 -translate-x-1/2 flex cursor-pointer flex-col items-center lg:hidden"
        >
          <Image
            src="/logo.png"
            alt="Ponto da Resenha"
            width={48}
            height={48}
            className="h-12 w-12 rounded-full border-2 border-primary shadow-lg shadow-primary/20 object-cover"
            priority
          />
        </motion.div>

        {/* Desktop: Center nav links */}
        <nav className="hidden lg:flex items-center gap-8">
          <motion.a
            href="tel:+5500000000000"
            whileHover={{ scale: 1.05 }}
            className="flex items-center gap-2 text-sm text-muted-foreground transition-colors hover:text-foreground"
          >
            <Phone className="h-4 w-4" />
            <span>(00) 00000-0000</span>
          </motion.a>
          <motion.a
            href="https://instagram.com"
            target="_blank"
            rel="noopener noreferrer"
            whileHover={{ scale: 1.05 }}
            className="flex items-center gap-2 text-sm text-muted-foreground transition-colors hover:text-foreground"
          >
            <Instagram className="h-4 w-4" />
            <span>@pontodaresenha</span>
          </motion.a>
          <motion.a
            href="https://maps.google.com"
            target="_blank"
            rel="noopener noreferrer"
            whileHover={{ scale: 1.05 }}
            className="flex items-center gap-2 text-sm text-muted-foreground transition-colors hover:text-foreground"
          >
            <MapPin className="h-4 w-4" />
            <span>Ver no mapa</span>
          </motion.a>
          <div className="flex items-center gap-2 text-sm text-muted-foreground">
            <Clock className="h-4 w-4 text-green-500" />
            <span className="text-green-500 font-medium">Aberto agora</span>
          </div>
        </nav>

        {/* Right side */}
        <div className="flex items-center gap-2 lg:gap-4">
          {/* Mobile location icon */}
          <motion.a
            href="https://maps.google.com"
            target="_blank"
            rel="noopener noreferrer"
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
            className="flex h-9 w-9 items-center justify-center rounded-full bg-secondary text-foreground transition-colors hover:bg-primary hover:text-primary-foreground lg:hidden"
          >
            <MapPin className="h-4 w-4" />
          </motion.a>

          {/* Cart button */}
          <motion.button
            onClick={onCartClick}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="relative flex items-center gap-3 rounded-full bg-primary px-3 py-2 lg:px-5 lg:py-2.5 text-primary-foreground shadow-lg shadow-primary/25 transition-all hover:shadow-xl hover:shadow-primary/30"
          >
            <ShoppingCart className="h-4 w-4 lg:h-5 lg:w-5" />
            
            {/* Desktop: show total */}
            {cartCount > 0 && (
              <span className="hidden lg:inline text-sm font-semibold">
                {formatPrice(cartTotal)}
              </span>
            )}

            {/* Badge */}
            {cartCount > 0 && (
              <motion.div
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                className="absolute -right-1 -top-1 lg:relative lg:right-auto lg:top-auto"
              >
                <Badge 
                  variant="destructive" 
                  className="flex h-5 w-5 lg:h-6 lg:w-6 items-center justify-center rounded-full p-0 text-xs font-bold"
                >
                  {cartCount}
                </Badge>
              </motion.div>
            )}
          </motion.button>
        </div>
      </div>
    </motion.header>
  )
}

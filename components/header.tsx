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
  const { cartCount } = useStore()

  return (
    <motion.header
      initial={{ y: -100, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.5, ease: "easeOut" }}
      className="sticky top-0 z-40 border-b border-border/50 bg-background/80 backdrop-blur-xl"
    >
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4">
        {/* Left icons */}
        <div className="flex items-center gap-2">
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

        {/* Center logo */}
        <motion.div
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onDoubleClick={onLogoDoubleClick}
          className="absolute left-1/2 -translate-x-1/2 flex cursor-pointer flex-col items-center"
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

        {/* Right icons */}
        <div className="flex items-center gap-2">
          <motion.a
            href="https://maps.google.com"
            target="_blank"
            rel="noopener noreferrer"
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
            className="flex h-9 w-9 items-center justify-center rounded-full bg-secondary text-foreground transition-colors hover:bg-primary hover:text-primary-foreground"
          >
            <MapPin className="h-4 w-4" />
          </motion.a>

          <motion.button
            onClick={onCartClick}
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
            className="relative flex h-9 w-9 items-center justify-center rounded-full bg-primary text-primary-foreground"
          >
            <ShoppingCart className="h-4 w-4" />
            {cartCount > 0 && (
              <motion.div
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                className="absolute -right-1 -top-1"
              >
                <Badge 
                  variant="destructive" 
                  className="flex h-5 w-5 items-center justify-center rounded-full p-0 text-xs"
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

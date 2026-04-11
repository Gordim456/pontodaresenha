"use client"

import { motion } from 'framer-motion'
import { Wine, ShoppingCart, MapPin } from 'lucide-react'
import { useStore } from '@/lib/store'
import { Badge } from '@/components/ui/badge'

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
        <motion.div
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          onDoubleClick={onLogoDoubleClick}
          className="flex cursor-pointer items-center gap-3"
        >
          <div className="flex h-10 w-10 items-center justify-center rounded-full bg-primary/10">
            <Wine className="h-5 w-5 text-primary" />
          </div>
          <div>
            <h1 className="font-serif text-xl font-bold text-foreground">
              Premium Drinks
            </h1>
            <p className="text-xs text-muted-foreground">Adega Premium</p>
          </div>
        </motion.div>

        <div className="flex items-center gap-4">
          <motion.a
            href="https://maps.google.com"
            target="_blank"
            rel="noopener noreferrer"
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
            className="flex h-10 w-10 items-center justify-center rounded-full bg-secondary text-foreground transition-colors hover:bg-secondary/80"
          >
            <MapPin className="h-5 w-5" />
          </motion.a>

          <motion.button
            onClick={onCartClick}
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
            className="relative flex h-10 w-10 items-center justify-center rounded-full bg-primary text-primary-foreground"
          >
            <ShoppingCart className="h-5 w-5" />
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

"use client"

import { motion } from 'framer-motion'
import { Plus, Wine, ShoppingBag } from 'lucide-react'
import Image from 'next/image'
import { Product, useStore } from '@/lib/store'
import { Button } from '@/components/ui/button'

interface ProductCardProps {
  product: Product
  index: number
}

export function ProductCard({ product, index }: ProductCardProps) {
  const { addToCart } = useStore()

  const formatPrice = (price: number) => {
    return new Intl.NumberFormat('pt-BR', {
      style: 'currency',
      currency: 'BRL'
    }).format(price)
  }

  const hasImage = Boolean(product.image && product.image.length > 0)

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: index * 0.05 }}
      className="group relative"
    >
      {/* Card Container */}
      <div className="relative overflow-hidden rounded-2xl bg-gradient-to-b from-card to-card/80 border border-border/30 transition-all duration-500 hover:border-primary/50 hover:shadow-2xl hover:shadow-primary/20">
        
        {/* Image Area */}
        <div className="relative aspect-[4/5] overflow-hidden bg-gradient-to-br from-secondary/50 via-secondary/30 to-background">
          {hasImage ? (
            <>
              <Image
                src={product.image}
                alt={product.name}
                fill
                className="object-cover transition-all duration-700 group-hover:scale-110"
              />
              {/* Shine effect on hover */}
              <div className="absolute inset-0 bg-gradient-to-tr from-transparent via-white/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 -translate-x-full group-hover:translate-x-full" />
            </>
          ) : (
            <div className="flex h-full items-center justify-center">
              <Wine className="h-16 w-16 text-primary/20 transition-all duration-300 group-hover:text-primary/40 group-hover:scale-110" />
            </div>
          )}
          
          {/* Top gradient overlay */}
          <div className="absolute inset-x-0 top-0 h-20 bg-gradient-to-b from-black/40 to-transparent" />
          
          {/* Bottom gradient overlay */}
          <div className="absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-card via-card/80 to-transparent" />
          
          {/* Category Badge */}
          <div className="absolute left-3 top-3">
            <span className="inline-flex items-center rounded-full bg-black/60 backdrop-blur-md px-3 py-1 text-[10px] font-semibold text-white uppercase tracking-wider border border-white/10">
              {product.category}
            </span>
          </div>

          {/* Quick Add Button - appears on hover (desktop) */}
          <motion.div 
            initial={{ opacity: 0, scale: 0.8 }}
            whileHover={{ scale: 1 }}
            className="absolute right-3 top-3 hidden lg:block opacity-0 group-hover:opacity-100 transition-all duration-300"
          >
            <Button
              onClick={() => addToCart(product)}
              size="icon"
              className="h-10 w-10 rounded-full bg-primary/90 backdrop-blur-sm text-primary-foreground shadow-xl hover:bg-primary hover:scale-110 transition-all"
            >
              <Plus className="h-5 w-5" />
            </Button>
          </motion.div>
        </div>
        
        {/* Content Area */}
        <div className="relative px-4 pb-4 -mt-6">
          {/* Product Name */}
          <h3 className="font-serif text-base sm:text-lg font-bold text-foreground line-clamp-1 mb-1 group-hover:text-primary transition-colors">
            {product.name}
          </h3>
          
          {/* Description */}
          <p className="text-xs text-muted-foreground line-clamp-2 mb-3 leading-relaxed">
            {product.description}
          </p>
          
          {/* Price and Add Button */}
          <div className="flex items-center justify-between gap-2">
            <div className="flex flex-col">
              <span className="text-lg sm:text-xl font-bold text-primary">
                {formatPrice(product.price)}
              </span>
            </div>
            
            {/* Mobile Add Button */}
            <Button
              onClick={() => addToCart(product)}
              size="sm"
              className="lg:flex gap-1.5 bg-primary text-primary-foreground hover:bg-primary/90 rounded-full px-4 h-9 font-semibold shadow-lg shadow-primary/25 transition-all hover:shadow-xl hover:shadow-primary/30"
            >
              <ShoppingBag className="h-4 w-4" />
              <span className="hidden sm:inline">Adicionar</span>
            </Button>
          </div>
        </div>
      </div>
    </motion.div>
  )
}

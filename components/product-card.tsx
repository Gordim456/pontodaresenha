"use client"

import { motion } from 'framer-motion'
import { Plus, Wine, ShoppingBag } from 'lucide-react'
import Image from 'next/image'
import { Product, useStore } from '@/lib/store'
import { Button } from '@/components/ui/button'

interface ProductCardProps {
  product: Product
}

export function ProductCard({ product }: ProductCardProps) {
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
      className="group relative"
      whileHover={{ y: -4 }}
      transition={{ duration: 0.2 }}
    >
      <div className="relative overflow-hidden rounded-2xl bg-gradient-to-b from-card to-card/80 border border-border/30 transition-all duration-300 hover:border-primary/40 hover:shadow-xl hover:shadow-primary/10">
        
        {/* Image container */}
        <div className="relative aspect-[4/3] overflow-hidden bg-gradient-to-br from-secondary/50 to-secondary/20">
          {hasImage ? (
            <Image
              src={product.image}
              alt={product.name}
              fill
              className="object-cover transition-transform duration-700 group-hover:scale-110"
            />
          ) : (
            <div className="flex h-full items-center justify-center">
              <Wine className="h-16 w-16 text-primary/20" />
            </div>
          )}
          
          {/* Overlay gradient */}
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
          
          {/* Quick add button - appears on hover */}
          <motion.button
            onClick={() => addToCart(product)}
            initial={{ opacity: 0, scale: 0.8 }}
            whileHover={{ scale: 1.1 }}
            className="absolute bottom-3 right-3 h-10 w-10 lg:h-11 lg:w-11 rounded-full bg-primary text-primary-foreground opacity-0 group-hover:opacity-100 transition-all duration-300 flex items-center justify-center shadow-lg shadow-primary/30"
          >
            <Plus className="h-5 w-5" />
          </motion.button>
        </div>
        
        {/* Content */}
        <div className="p-3 lg:p-4">
          <h3 className="font-semibold text-sm lg:text-base text-foreground line-clamp-1 mb-0.5 group-hover:text-primary transition-colors">
            {product.name}
          </h3>
          <p className="text-[10px] lg:text-xs text-muted-foreground line-clamp-1 mb-2">
            {product.description}
          </p>
          
          <div className="flex items-center justify-between">
            <span className="text-lg lg:text-xl font-bold text-primary">
              {formatPrice(product.price)}
            </span>
            <Button
              onClick={() => addToCart(product)}
              size="sm"
              className="h-8 gap-1.5 rounded-full bg-primary/10 text-primary hover:bg-primary hover:text-primary-foreground transition-all duration-200 text-xs font-semibold border border-primary/20 hover:border-primary"
            >
              <ShoppingBag className="h-3.5 w-3.5" />
              <span className="hidden sm:inline">Adicionar</span>
              <span className="sm:hidden">Add</span>
            </Button>
          </div>
        </div>
      </div>
    </motion.div>
  )
}

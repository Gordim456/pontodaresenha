"use client"

import { motion } from 'framer-motion'
import { Plus, Wine } from 'lucide-react'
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
    <div className="group relative h-full">
      <div className="relative h-full overflow-hidden rounded-xl bg-card border border-border/40 transition-all duration-300 hover:border-primary/50 hover:shadow-lg hover:shadow-primary/10 flex flex-col">
        
        {/* Image */}
        <div className="relative aspect-square overflow-hidden bg-secondary/30">
          {hasImage ? (
            <Image
              src={product.image}
              alt={product.name}
              fill
              className="object-cover transition-transform duration-500 group-hover:scale-105"
            />
          ) : (
            <div className="flex h-full items-center justify-center">
              <Wine className="h-12 w-12 lg:h-16 lg:w-16 text-primary/30" />
            </div>
          )}
          
          {/* Category badge */}
          <span className="absolute left-2 top-2 rounded-full bg-black/70 px-2 py-0.5 text-[10px] font-medium text-white uppercase tracking-wide">
            {product.category}
          </span>

          {/* Quick add - desktop hover */}
          <button
            onClick={() => addToCart(product)}
            className="absolute right-2 top-2 h-8 w-8 rounded-full bg-primary text-primary-foreground opacity-0 group-hover:opacity-100 transition-all duration-200 flex items-center justify-center hover:scale-110 shadow-lg"
          >
            <Plus className="h-4 w-4" />
          </button>
        </div>
        
        {/* Content */}
        <div className="flex flex-1 flex-col p-3 lg:p-4">
          <h3 className="font-semibold text-sm lg:text-base text-foreground line-clamp-1 mb-1">
            {product.name}
          </h3>
          <p className="text-[11px] lg:text-xs text-muted-foreground line-clamp-2 mb-3 flex-1">
            {product.description}
          </p>
          
          <div className="flex items-center justify-between gap-2 mt-auto">
            <span className="text-base lg:text-lg font-bold text-primary">
              {formatPrice(product.price)}
            </span>
            <Button
              onClick={() => addToCart(product)}
              size="sm"
              className="h-8 px-3 text-xs rounded-full bg-primary text-primary-foreground hover:bg-primary/90 lg:hidden"
            >
              <Plus className="h-3.5 w-3.5 mr-1" />
              Add
            </Button>
          </div>
        </div>
      </div>
    </div>
  )
}

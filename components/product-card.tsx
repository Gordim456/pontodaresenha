"use client"

import { motion } from 'framer-motion'
import { Plus, Wine } from 'lucide-react'
import Image from 'next/image'
import { Product, useStore } from '@/lib/store'
import { Button } from '@/components/ui/button'
import { Card, CardContent } from '@/components/ui/card'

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
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ 
        duration: 0.4, 
        delay: index * 0.05,
        ease: "easeOut"
      }}
      whileHover={{ y: -8 }}
      className="h-full"
    >
      <Card className="group h-full overflow-hidden border-border/50 bg-card transition-all duration-300 hover:border-primary/40 hover:shadow-2xl hover:shadow-primary/10">
        {/* Image container */}
        <div className="relative aspect-square overflow-hidden bg-gradient-to-br from-secondary/80 to-secondary/30">
          {hasImage ? (
            <Image
              src={product.image}
              alt={product.name}
              fill
              className="object-cover transition-transform duration-700 group-hover:scale-110"
            />
          ) : (
            <motion.div
              className="flex h-full items-center justify-center"
              whileHover={{ scale: 1.1 }}
              transition={{ duration: 0.3 }}
            >
              <Wine className="h-12 w-12 sm:h-16 sm:w-16 lg:h-20 lg:w-20 text-primary/30" />
            </motion.div>
          )}
          
          {/* Gradient overlay */}
          <div className="absolute inset-0 bg-gradient-to-t from-card via-transparent to-transparent opacity-60" />
          
          {/* Category Badge */}
          <div className="absolute left-2 top-2 sm:left-3 sm:top-3">
            <span className="rounded-full bg-primary/90 px-2 py-0.5 sm:px-3 sm:py-1 text-[10px] sm:text-xs font-semibold text-primary-foreground backdrop-blur-sm shadow-lg">
              {product.category}
            </span>
          </div>


        </div>
        
        {/* Content */}
        <CardContent className="flex flex-col p-2.5 sm:p-3 lg:p-4">
          <h3 className="mb-0.5 font-serif text-sm sm:text-base font-bold text-card-foreground line-clamp-1 group-hover:text-primary transition-colors">
            {product.name}
          </h3>
          <p className="mb-2 line-clamp-2 text-[10px] sm:text-xs text-muted-foreground leading-relaxed">
            {product.description}
          </p>
          
          <div className="mt-auto flex items-center justify-between gap-2">
            <span className="text-base sm:text-lg font-bold text-primary">
              {formatPrice(product.price)}
            </span>
            
            <motion.div whileTap={{ scale: 0.95 }}>
              <Button
                onClick={() => addToCart(product)}
                size="sm"
                className="gap-1 bg-primary text-primary-foreground shadow-lg shadow-primary/25 hover:bg-primary/90 text-xs h-8 px-2.5 sm:px-3 font-semibold"
              >
                <Plus className="h-3.5 w-3.5" />
                <span className="hidden sm:inline">Add</span>
              </Button>
            </motion.div>
          </div>
        </CardContent>
      </Card>
    </motion.div>
  )
}

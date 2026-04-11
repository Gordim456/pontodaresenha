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

  const hasImage = product.image && product.image.length > 0 && !product.image.includes('default')

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ 
        duration: 0.4, 
        delay: index * 0.05,
        ease: "easeOut"
      }}
      whileHover={{ y: -5 }}
    >
      <Card className="group h-full overflow-hidden border-border/50 bg-card transition-all hover:border-primary/30 hover:shadow-xl hover:shadow-primary/10">
        <div className="relative aspect-[4/3] overflow-hidden bg-gradient-to-br from-secondary/80 to-secondary/30">
          {hasImage ? (
            <Image
              src={product.image}
              alt={product.name}
              fill
              className="object-cover transition-transform duration-500 group-hover:scale-110"
            />
          ) : (
            <motion.div
              className="flex h-full items-center justify-center"
              whileHover={{ scale: 1.1 }}
              transition={{ duration: 0.3 }}
            >
              <Wine className="h-12 w-12 sm:h-16 sm:w-16 text-primary/30" />
            </motion.div>
          )}
          <div className="absolute inset-0 bg-gradient-to-t from-card via-transparent to-transparent opacity-60" />
          
          {/* Category Badge */}
          <div className="absolute left-2 top-2 sm:left-3 sm:top-3">
            <span className="rounded-full bg-primary/90 px-2 py-0.5 sm:px-3 sm:py-1 text-[10px] sm:text-xs font-semibold text-primary-foreground backdrop-blur-sm shadow-lg">
              {product.category}
            </span>
          </div>
        </div>
        
        <CardContent className="flex flex-col p-3 sm:p-4">
          <h3 className="mb-0.5 sm:mb-1 font-serif text-sm sm:text-lg font-bold text-card-foreground line-clamp-1">
            {product.name}
          </h3>
          <p className="mb-2 sm:mb-3 line-clamp-1 sm:line-clamp-2 text-[11px] sm:text-sm text-muted-foreground leading-relaxed">
            {product.description}
          </p>
          
          <div className="mt-auto flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
            <span className="text-lg sm:text-xl font-bold text-primary">
              {formatPrice(product.price)}
            </span>
            
            <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
              <Button
                onClick={() => addToCart(product)}
                size="sm"
                className="w-full sm:w-auto gap-1.5 bg-primary text-primary-foreground shadow-lg shadow-primary/25 hover:bg-primary/90 text-xs sm:text-sm h-9 sm:h-10 font-semibold"
              >
                <Plus className="h-4 w-4" />
                <span className="hidden sm:inline">Adicionar</span>
                <span className="sm:hidden">Add</span>
              </Button>
            </motion.div>
          </div>
        </CardContent>
      </Card>
    </motion.div>
  )
}

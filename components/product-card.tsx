"use client"

import { motion } from 'framer-motion'
import { Plus, Wine } from 'lucide-react'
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

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ 
        duration: 0.4, 
        delay: index * 0.1,
        ease: "easeOut"
      }}
      whileHover={{ y: -5 }}
    >
      <Card className="group overflow-hidden border-border/50 bg-card transition-all hover:border-primary/30 hover:shadow-xl hover:shadow-primary/5">
        <div className="relative aspect-square overflow-hidden bg-secondary/50">
          <motion.div
            className="flex h-full items-center justify-center"
            whileHover={{ scale: 1.1 }}
            transition={{ duration: 0.3 }}
          >
            <Wine className="h-20 w-20 text-primary/30" />
          </motion.div>
          <div className="absolute inset-0 bg-gradient-to-t from-card to-transparent opacity-50" />
          <div className="absolute left-3 top-3">
            <span className="rounded-full bg-primary/90 px-3 py-1 text-xs font-medium text-primary-foreground backdrop-blur-sm">
              {product.category}
            </span>
          </div>
        </div>
        
        <CardContent className="p-4">
          <h3 className="mb-1 font-serif text-lg font-semibold text-card-foreground">
            {product.name}
          </h3>
          <p className="mb-3 line-clamp-2 text-sm text-muted-foreground">
            {product.description}
          </p>
          
          <div className="flex items-center justify-between gap-2">
            <div className="flex flex-col">
              <span className="text-xl font-bold text-primary">
                {formatPrice(product.price)}
              </span>
            </div>
            
            <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
              <Button
                onClick={() => addToCart(product)}
                size="sm"
                className="gap-1 bg-primary text-primary-foreground shadow-lg shadow-primary/25 hover:bg-primary/90"
              >
                <Plus className="h-4 w-4" />
                Adicionar
              </Button>
            </motion.div>
          </div>
        </CardContent>
      </Card>
    </motion.div>
  )
}

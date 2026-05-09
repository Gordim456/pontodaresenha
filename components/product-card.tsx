"use client"

import { motion, AnimatePresence } from 'framer-motion'
import { Plus, Wine, ShoppingBag, Check, Sparkles } from 'lucide-react'
import Image from 'next/image'
import { useState } from 'react'
import { Product, useStore } from '@/lib/store'
import { Button } from '@/components/ui/button'

interface ProductCardProps {
  product: Product
  index?: number
}

export function ProductCard({ product, index = 0 }: ProductCardProps) {
  const { addToCart } = useStore()
  const [isAdded, setIsAdded] = useState(false)
  const [imageLoaded, setImageLoaded] = useState(false)

  const formatPrice = (price: number) => {
    return new Intl.NumberFormat('pt-BR', {
      style: 'currency',
      currency: 'BRL'
    }).format(price)
  }

  const handleAddToCart = () => {
    addToCart(product)
    setIsAdded(true)
    setTimeout(() => setIsAdded(false), 1500)
  }

  const hasImage = Boolean(product.image && product.image.length > 0)

  return (
    <motion.div 
      className="group relative"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay: index * 0.05 }}
      whileHover={{ y: -8 }}
    >
      {/* Glow effect on hover */}
      <div className="absolute -inset-0.5 rounded-2xl bg-gradient-to-r from-primary/0 via-primary/0 to-primary/0 opacity-0 blur-xl transition-all duration-500 group-hover:from-primary/20 group-hover:via-primary/10 group-hover:to-primary/20 group-hover:opacity-100" />
      
      <div className="relative overflow-hidden rounded-2xl bg-gradient-to-b from-[#1a1a1a] to-[#0d0d0d] border border-white/5 transition-all duration-500 group-hover:border-primary/30 group-hover:shadow-2xl group-hover:shadow-primary/10">
        
        {/* Image container */}
        <div className="relative aspect-[4/3] overflow-hidden bg-gradient-to-br from-neutral-900 to-neutral-950">
          {hasImage ? (
            <>
              {/* Skeleton loader */}
              {!imageLoaded && (
                <div className="absolute inset-0 animate-pulse bg-gradient-to-r from-neutral-800 via-neutral-700 to-neutral-800" />
              )}
              <Image
                src={product.image}
                alt={product.name}
                fill
                className={`object-cover transition-all duration-700 group-hover:scale-110 ${imageLoaded ? 'opacity-100' : 'opacity-0'}`}
                onLoad={() => setImageLoaded(true)}
              />
            </>
          ) : (
            <div className="flex h-full items-center justify-center bg-gradient-to-br from-primary/5 to-primary/10">
              <Wine className="h-16 w-16 text-primary/30" />
            </div>
          )}
          
          {/* Gradient overlays */}
          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
          
          {/* Shine effect on hover */}
          <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-700">
            <div className="absolute inset-0 translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-1000 bg-gradient-to-r from-transparent via-white/10 to-transparent skew-x-12" />
          </div>
          
          {/* Quick add button - floating */}
          <motion.button
            onClick={handleAddToCart}
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
            className="absolute bottom-3 right-3 h-12 w-12 rounded-full bg-primary text-primary-foreground opacity-0 group-hover:opacity-100 transition-all duration-300 flex items-center justify-center shadow-lg shadow-primary/40 hover:shadow-primary/60"
          >
            <AnimatePresence mode="wait">
              {isAdded ? (
                <motion.div
                  key="check"
                  initial={{ scale: 0, rotate: -180 }}
                  animate={{ scale: 1, rotate: 0 }}
                  exit={{ scale: 0, rotate: 180 }}
                >
                  <Check className="h-5 w-5" />
                </motion.div>
              ) : (
                <motion.div
                  key="plus"
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  exit={{ scale: 0 }}
                >
                  <Plus className="h-5 w-5" />
                </motion.div>
              )}
            </AnimatePresence>
          </motion.button>

          {/* Price tag overlay */}
          <div className="absolute bottom-3 left-3 opacity-0 group-hover:opacity-100 transition-all duration-300 transform translate-y-2 group-hover:translate-y-0">
            <div className="bg-black/70 backdrop-blur-sm rounded-full px-3 py-1.5 border border-primary/30">
              <span className="text-lg font-bold text-primary">{formatPrice(product.price)}</span>
            </div>
          </div>
        </div>
        
        {/* Content */}
        <div className="p-4 lg:p-5">
          <div className="flex items-start justify-between gap-2 mb-2">
            <h3 className="font-bold text-base lg:text-lg text-white line-clamp-1 group-hover:text-primary transition-colors duration-300">
              {product.name}
            </h3>
            <Sparkles className="h-4 w-4 text-primary/50 opacity-0 group-hover:opacity-100 transition-opacity flex-shrink-0" />
          </div>
          <p className="text-xs lg:text-sm text-neutral-400 line-clamp-2 mb-4 leading-relaxed">
            {product.description}
          </p>
          
          <div className="flex items-center justify-between gap-3">
            <div className="flex flex-col">
              <span className="text-xs text-neutral-500 uppercase tracking-wider">Preco</span>
              <span className="text-xl lg:text-2xl font-bold bg-gradient-to-r from-primary to-amber-400 bg-clip-text text-transparent">
                {formatPrice(product.price)}
              </span>
            </div>
            <Button
              onClick={handleAddToCart}
              size="sm"
              disabled={isAdded}
              className={`h-10 lg:h-11 gap-2 rounded-full font-semibold text-sm transition-all duration-300 ${
                isAdded 
                  ? 'bg-emerald-500 text-white hover:bg-emerald-500' 
                  : 'bg-primary/10 text-primary hover:bg-primary hover:text-primary-foreground border border-primary/30 hover:border-primary hover:shadow-lg hover:shadow-primary/30'
              }`}
            >
              <AnimatePresence mode="wait">
                {isAdded ? (
                  <motion.div 
                    key="added"
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.8 }}
                    className="flex items-center gap-1.5"
                  >
                    <Check className="h-4 w-4" />
                    <span>Adicionado</span>
                  </motion.div>
                ) : (
                  <motion.div 
                    key="add"
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.8 }}
                    className="flex items-center gap-1.5"
                  >
                    <ShoppingBag className="h-4 w-4" />
                    <span className="hidden sm:inline">Adicionar</span>
                    <span className="sm:hidden">Add</span>
                  </motion.div>
                )}
              </AnimatePresence>
            </Button>
          </div>
        </div>
      </div>
    </motion.div>
  )
}

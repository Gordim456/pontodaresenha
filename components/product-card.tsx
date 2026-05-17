"use client"

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Plus, Check, ChevronDown } from 'lucide-react'
import { useStore, Product } from '@/lib/store'
import Image from 'next/image'
import { cn } from '@/lib/utils'

interface ProductCardProps {
  product: Product
  index?: number
}

export function ProductCard({ product }: ProductCardProps) {
  const { addToCart } = useStore()
  const [imageLoaded, setImageLoaded] = useState(false)
  const [added, setAdded] = useState(false)
  const [selectedVariant, setSelectedVariant] = useState(0)
  const [showVariants, setShowVariants] = useState(false)

  const hasVariants = product.variants && product.variants.length > 0
  const currentPrice = hasVariants ? product.variants![selectedVariant].price : product.price
  const currentLabel = hasVariants ? product.variants![selectedVariant].label : null

  const formatPrice = (price: number) => {
    return new Intl.NumberFormat('pt-BR', {
      style: 'currency',
      currency: 'BRL'
    }).format(price)
  }

  const handleAddToCart = () => {
    const cartProduct = {
      ...product,
      id: hasVariants ? `${product.id}-${selectedVariant}` : product.id,
      name: currentLabel ? `${product.name} - ${currentLabel}` : product.name,
      price: currentPrice,
    }
    addToCart(cartProduct)
    setAdded(true)
    setShowVariants(false)
    setTimeout(() => setAdded(false), 1500)
  }

  return (
    <motion.div
      whileHover={{ y: -4 }}
      transition={{ duration: 0.2 }}
      className="group relative flex flex-col overflow-hidden rounded-2xl bg-card border border-white/5 hover:border-primary/30 transition-all duration-300 hover:shadow-lg hover:shadow-primary/5"
    >
      {/* Image */}
      <div className="relative aspect-square overflow-hidden bg-neutral-900">
        {!imageLoaded && (
          <div className="absolute inset-0 animate-pulse bg-neutral-800" />
        )}
        <Image
          src={product.image}
          alt={product.name}
          fill
          className={`object-cover transition-all duration-500 group-hover:scale-105 ${
            imageLoaded ? 'opacity-100' : 'opacity-0'
          }`}
          onLoad={() => setImageLoaded(true)}
          sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
        />
        
        {/* Gradient overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
        
        {/* Price badge on image */}
        <div className="absolute bottom-3 left-3">
          <span className="rounded-full bg-black/70 backdrop-blur-sm px-3 py-1.5 text-sm font-bold text-primary">
            {hasVariants ? `A partir de ${formatPrice(Math.min(...product.variants!.map(v => v.price)))}` : formatPrice(product.price)}
          </span>
        </div>

        {/* Variants badge */}
        {hasVariants && (
          <div className="absolute top-3 right-3">
            <span className="rounded-full bg-primary/90 backdrop-blur-sm px-2.5 py-1 text-[10px] font-bold text-primary-foreground uppercase tracking-wide">
              {product.variants!.length} opcoes
            </span>
          </div>
        )}
      </div>

      {/* Content */}
      <div className="flex flex-1 flex-col p-3 lg:p-4">
        <h3 className="font-semibold text-sm lg:text-base text-foreground line-clamp-1 group-hover:text-primary transition-colors">
          {product.name}
        </h3>
        <p className="mt-1 text-xs text-muted-foreground line-clamp-2 flex-1">
          {product.description}
        </p>

        {/* Variant selector */}
        {hasVariants && (
          <div className="mt-2">
            <button
              onClick={() => setShowVariants(!showVariants)}
              className={cn(
                "flex w-full items-center justify-between gap-2 rounded-lg border px-3 py-2 text-xs font-medium transition-all",
                showVariants
                  ? "border-primary/50 bg-primary/10 text-primary"
                  : "border-border/50 bg-secondary/50 text-foreground hover:border-primary/30"
              )}
            >
              <span className="truncate">
                {currentLabel} - {formatPrice(currentPrice)}
              </span>
              <ChevronDown className={cn(
                "h-3.5 w-3.5 shrink-0 transition-transform",
                showVariants && "rotate-180"
              )} />
            </button>

            <AnimatePresence>
              {showVariants && (
                <motion.div
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: 'auto' }}
                  exit={{ opacity: 0, height: 0 }}
                  transition={{ duration: 0.2 }}
                  className="overflow-hidden"
                >
                  <div className="mt-1.5 flex flex-col gap-1">
                    {product.variants!.map((variant, idx) => (
                      <button
                        key={idx}
                        onClick={() => {
                          setSelectedVariant(idx)
                          setShowVariants(false)
                        }}
                        className={cn(
                          "flex items-center justify-between rounded-lg px-3 py-2 text-xs transition-all",
                          selectedVariant === idx
                            ? "bg-primary/15 text-primary font-semibold"
                            : "bg-secondary/30 text-muted-foreground hover:bg-secondary/60 hover:text-foreground"
                        )}
                      >
                        <span>{variant.label}</span>
                        <span className="font-semibold">{formatPrice(variant.price)}</span>
                      </button>
                    ))}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        )}

        {/* Add button */}
        <motion.button
          onClick={handleAddToCart}
          whileTap={{ scale: 0.95 }}
          className={cn(
            "mt-3 flex h-10 w-full items-center justify-center gap-2 rounded-xl font-medium text-sm transition-all",
            added 
              ? 'bg-green-500 text-white' 
              : 'bg-primary/10 text-primary hover:bg-primary hover:text-primary-foreground'
          )}
        >
          {added ? (
            <>
              <Check className="h-4 w-4" />
              <span>Adicionado</span>
            </>
          ) : (
            <>
              <Plus className="h-4 w-4" />
              <span>Adicionar{currentLabel ? ` ${currentLabel}` : ''}</span>
            </>
          )}
        </motion.button>
      </div>
    </motion.div>
  )
}

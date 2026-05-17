"use client"

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Plus, Check } from 'lucide-react'
import { useStore, Product } from '@/lib/store'
import Image from 'next/image'

interface ProductCardProps {
  product: Product
  index?: number
}

export function ProductCard({ product }: ProductCardProps) {
  const { addToCart } = useStore()
  const [imageLoaded, setImageLoaded] = useState(false)
  const [added, setAdded] = useState(false)
  const [showSizes, setShowSizes] = useState(false)
  const [selectedSize, setSelectedSize] = useState<string | null>(
    product.sizes && product.sizes.length > 0 ? product.sizes[0].label : null
  )

  const formatPrice = (price: number) => {
    return new Intl.NumberFormat('pt-BR', {
      style: 'currency',
      currency: 'BRL'
    }).format(price)
  }

  const currentPrice = () => {
    if (product.sizes && selectedSize) {
      const size = product.sizes.find(s => s.label === selectedSize)
      return size ? size.price : product.price
    }
    return product.price
  }

  const handleAddToCart = () => {
    if (product.sizes && product.sizes.length > 0) {
      if (!showSizes) {
        setShowSizes(true)
        return
      }
      if (selectedSize) {
        addToCart(product, selectedSize)
        setAdded(true)
        setTimeout(() => {
          setAdded(false)
          setShowSizes(false)
        }, 1500)
      }
    } else {
      addToCart(product)
      setAdded(true)
      setTimeout(() => setAdded(false), 1500)
    }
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
            {product.sizes && product.sizes.length > 0
              ? showSizes
                ? formatPrice(currentPrice())
                : `A partir de ${formatPrice(product.sizes[0].price)}`
              : formatPrice(product.price)
            }
          </span>
        </div>
      </div>

      {/* Content */}
      <div className="flex flex-1 flex-col p-3 lg:p-4">
        <h3 className="font-semibold text-sm lg:text-base text-foreground line-clamp-1 group-hover:text-primary transition-colors">
          {product.name}
        </h3>
        <p className="mt-1 text-xs text-muted-foreground line-clamp-2 flex-1">
          {product.description}
        </p>

        {/* Size selector */}
        <AnimatePresence>
          {showSizes && product.sizes && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.2 }}
              className="overflow-hidden"
            >
              <div className="mt-3 flex flex-wrap gap-1.5">
                {product.sizes.map((size) => (
                  <button
                    key={size.label}
                    onClick={() => setSelectedSize(size.label)}
                    className={`rounded-lg px-2.5 py-1.5 text-xs font-medium transition-all ${
                      selectedSize === size.label
                        ? 'bg-primary text-primary-foreground shadow-sm'
                        : 'bg-muted/50 text-muted-foreground hover:bg-muted hover:text-foreground'
                    }`}
                  >
                    {size.label} - {formatPrice(size.price)}
                  </button>
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Add button */}
        <motion.button
          onClick={handleAddToCart}
          whileTap={{ scale: 0.95 }}
          className={`mt-3 flex h-10 w-full items-center justify-center gap-2 rounded-xl font-medium text-sm transition-all ${
            added 
              ? 'bg-green-500 text-white' 
              : 'bg-primary/10 text-primary hover:bg-primary hover:text-primary-foreground'
          }`}
        >
          {added ? (
            <>
              <Check className="h-4 w-4" />
              <span>Adicionado</span>
            </>
          ) : showSizes ? (
            <>
              <Plus className="h-4 w-4" />
              <span>Adicionar {selectedSize}</span>
            </>
          ) : (
            <>
              <Plus className="h-4 w-4" />
              <span>{product.sizes ? 'Escolher tamanho' : 'Adicionar'}</span>
            </>
          )}
        </motion.button>
      </div>
    </motion.div>
  )
}

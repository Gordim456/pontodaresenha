"use client"

import { motion, AnimatePresence } from 'framer-motion'
import { useStore } from '@/lib/store'
import { ProductCard } from './product-card'
import { Utensils, Beer, Coffee, Wine, Droplets, GlassWater, Sparkles } from 'lucide-react'

interface ProductGridProps {
  selectedCategory: string | null
}

const categoryIcons: Record<string, React.ReactNode> = {
  'Porcoes': <Utensils className="h-6 w-6 lg:h-8 lg:w-8" />,
  'Acompanhamentos': <Coffee className="h-6 w-6 lg:h-8 lg:w-8" />,
  'Cervejas': <Beer className="h-6 w-6 lg:h-8 lg:w-8" />,
  'Bebidas': <Droplets className="h-6 w-6 lg:h-8 lg:w-8" />,
  'Sucos': <GlassWater className="h-6 w-6 lg:h-8 lg:w-8" />,
  'Caipirinhas': <Wine className="h-6 w-6 lg:h-8 lg:w-8" />,
  'Doses': <Wine className="h-6 w-6 lg:h-8 lg:w-8" />,
  'Refrigerantes': <GlassWater className="h-6 w-6 lg:h-8 lg:w-8" />,
}

export function ProductGrid({ selectedCategory }: ProductGridProps) {
  const { products, categories } = useStore()

  const CategoryHeader = ({ title }: { title: string }) => {
    const Icon = categoryIcons[title] || <Sparkles className="h-6 w-6 lg:h-8 lg:w-8" />
    
    return (
      <div className="relative flex items-center justify-center py-10 lg:py-14">
        {/* Background glow */}
        <motion.div
          className="absolute inset-0 bg-gradient-to-r from-transparent via-primary/5 to-transparent"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
        />
        
        {/* Left line with glow */}
        <div className="absolute left-0 right-1/2 top-1/2 -translate-y-1/2 mr-6 lg:mr-10">
          <div className="h-[2px] w-full bg-gradient-to-r from-transparent via-primary/30 to-primary/70" />
          <motion.div 
            className="absolute right-0 top-1/2 -translate-y-1/2 h-4 w-24 bg-primary/50 blur-xl rounded-full"
            animate={{ opacity: [0.3, 0.7, 0.3], scale: [1, 1.3, 1] }}
            transition={{ duration: 2.5, repeat: Infinity, ease: "easeInOut" }}
          />
        </div>
        
        {/* Title with icon */}
        <div className="relative z-10 flex items-center gap-4 px-6">
          {/* Outer glow */}
          <motion.div
            className="absolute -inset-4 bg-primary/20 blur-3xl rounded-full"
            animate={{ opacity: [0.2, 0.5, 0.2], scale: [0.9, 1.1, 0.9] }}
            transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
          />
          
          {/* Icon circle */}
          <motion.div 
            className="relative flex h-12 w-12 lg:h-16 lg:w-16 items-center justify-center rounded-2xl bg-gradient-to-br from-primary/20 to-primary/5 border border-primary/30"
            whileInView={{ rotate: [0, 5, -5, 0] }}
            transition={{ duration: 0.5, delay: 0.2 }}
          >
            <span className="text-primary">{Icon}</span>
          </motion.div>
          
          {/* Title */}
          <h2 className="relative font-bold text-2xl sm:text-3xl lg:text-4xl xl:text-5xl bg-gradient-to-r from-white via-white to-neutral-400 bg-clip-text text-transparent tracking-wide">
            {title}
          </h2>
        </div>
        
        {/* Right line with glow */}
        <div className="absolute left-1/2 right-0 top-1/2 -translate-y-1/2 ml-6 lg:ml-10">
          <div className="h-[2px] w-full bg-gradient-to-l from-transparent via-primary/30 to-primary/70" />
          <motion.div 
            className="absolute left-0 top-1/2 -translate-y-1/2 h-4 w-24 bg-primary/50 blur-xl rounded-full"
            animate={{ opacity: [0.3, 0.7, 0.3], scale: [1, 1.3, 1] }}
            transition={{ duration: 2.5, repeat: Infinity, ease: "easeInOut", delay: 0.5 }}
          />
        </div>
      </div>
    )
  }

  const ProductGridLayout = ({ children }: { children: React.ReactNode }) => (
    <div className="grid grid-cols-2 gap-4 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 lg:gap-6 xl:grid-cols-5">
      {children}
    </div>
  )

  if (selectedCategory) {
    const filteredProducts = products.filter(p => p.category === selectedCategory)
    return (
      <div className="w-full">
        <CategoryHeader title={selectedCategory} />
        <ProductGridLayout>
          <AnimatePresence mode="popLayout">
            {filteredProducts.map((product, index) => (
              <motion.div
                key={product.id}
                layout
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.4, delay: index * 0.05 }}
              >
                <ProductCard product={product} index={index} />
              </motion.div>
            ))}
          </AnimatePresence>
        </ProductGridLayout>
      </div>
    )
  }

  return (
    <div className="w-full space-y-6 lg:space-y-10">
      {categories.map((category) => {
        const categoryProducts = products.filter(p => p.category === category)
        if (categoryProducts.length === 0) return null

        return (
          <section key={category} className="w-full">
            <CategoryHeader title={category} />
            <ProductGridLayout>
              {categoryProducts.map((product, index) => (
                <motion.div
                  key={product.id}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-50px" }}
                  transition={{ duration: 0.5, delay: index * 0.05 }}
                >
                  <ProductCard product={product} index={index} />
                </motion.div>
              ))}
            </ProductGridLayout>
          </section>
        )
      })}
    </div>
  )
}

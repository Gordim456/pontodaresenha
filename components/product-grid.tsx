"use client"

import { motion, AnimatePresence } from 'framer-motion'
import { useStore } from '@/lib/store'
import { ProductCard } from './product-card'

interface ProductGridProps {
  selectedCategory: string | null
}

export function ProductGrid({ selectedCategory }: ProductGridProps) {
  const { products, categories } = useStore()

  const CategoryHeader = ({ title }: { title: string }) => (
    <div className="relative flex items-center justify-center py-8 lg:py-12">
      {/* Left line with glow */}
      <div className="absolute left-0 right-1/2 top-1/2 -translate-y-1/2 mr-4 lg:mr-8">
        <div className="h-[2px] w-full bg-gradient-to-r from-transparent via-primary/20 to-primary/60" />
        <motion.div 
          className="absolute right-0 top-1/2 -translate-y-1/2 h-3 w-20 bg-primary/40 blur-md rounded-full"
          animate={{ opacity: [0.4, 0.8, 0.4], scale: [1, 1.2, 1] }}
          transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
        />
      </div>
      
      {/* Title with glow effect */}
      <div className="relative z-10 px-6">
        <motion.div
          className="absolute inset-0 bg-primary/20 blur-2xl rounded-full"
          animate={{ opacity: [0.3, 0.6, 0.3], scale: [1, 1.1, 1] }}
          transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
        />
        <h2 className="relative font-serif text-2xl sm:text-3xl lg:text-4xl font-bold text-primary tracking-widest uppercase">
          {title}
        </h2>
      </div>
      
      {/* Right line with glow */}
      <div className="absolute left-1/2 right-0 top-1/2 -translate-y-1/2 ml-4 lg:ml-8">
        <div className="h-[2px] w-full bg-gradient-to-l from-transparent via-primary/20 to-primary/60" />
        <motion.div 
          className="absolute left-0 top-1/2 -translate-y-1/2 h-3 w-20 bg-primary/40 blur-md rounded-full"
          animate={{ opacity: [0.4, 0.8, 0.4], scale: [1, 1.2, 1] }}
          transition={{ duration: 2, repeat: Infinity, ease: "easeInOut", delay: 0.5 }}
        />
      </div>
    </div>
  )

  // Grid that fills the entire width
  const ProductGridLayout = ({ children }: { children: React.ReactNode }) => (
    <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-4 md:grid-cols-4 lg:grid-cols-5 lg:gap-5 xl:grid-cols-6">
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
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.3, delay: index * 0.03 }}
              >
                <ProductCard product={product} />
              </motion.div>
            ))}
          </AnimatePresence>
        </ProductGridLayout>
      </div>
    )
  }

  return (
    <div className="w-full space-y-4">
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
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: index * 0.03 }}
                >
                  <ProductCard product={product} />
                </motion.div>
              ))}
            </ProductGridLayout>
          </section>
        )
      })}
    </div>
  )
}

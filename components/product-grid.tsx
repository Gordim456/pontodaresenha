"use client"

import { motion, AnimatePresence } from 'framer-motion'
import { useStore } from '@/lib/store'
import { ProductCard } from './product-card'
import { ChevronRight } from 'lucide-react'

interface ProductGridProps {
  selectedCategory: string | null
}

export function ProductGrid({ selectedCategory }: ProductGridProps) {
  const { products, categories } = useStore()

  const CategoryHeader = ({ title, count }: { title: string; count: number }) => (
    <motion.div 
      initial={{ opacity: 0, x: -20 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true }}
      className="flex items-center gap-4 mb-6 lg:mb-8"
    >
      <div className="flex items-center gap-3">
        <div className="h-8 w-1 rounded-full bg-gradient-to-b from-orange-400 to-amber-500" />
        <h2 className="text-xl sm:text-2xl lg:text-3xl font-bold text-white">
          {title}
        </h2>
      </div>
      <div className="flex items-center gap-2 px-3 py-1 rounded-full bg-zinc-800/50 border border-zinc-700/50">
        <span className="text-xs text-zinc-400">{count} itens</span>
        <ChevronRight className="h-3 w-3 text-zinc-500" />
      </div>
    </motion.div>
  )

  const ProductGridLayout = ({ children }: { children: React.ReactNode }) => (
    <div className="grid grid-cols-2 gap-3 sm:gap-4 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 lg:gap-5">
      {children}
    </div>
  )

  if (selectedCategory) {
    const filteredProducts = products.filter(p => p.category === selectedCategory)
    return (
      <div className="w-full">
        <CategoryHeader title={selectedCategory} count={filteredProducts.length} />
        <ProductGridLayout>
          <AnimatePresence mode="popLayout">
            {filteredProducts.map((product, index) => (
              <motion.div
                key={product.id}
                layout
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.3, delay: index * 0.03 }}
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
    <div className="w-full space-y-10 lg:space-y-14">
      {categories.map((category) => {
        const categoryProducts = products.filter(p => p.category === category)
        if (categoryProducts.length === 0) return null

        return (
          <section key={category} className="w-full">
            <CategoryHeader title={category} count={categoryProducts.length} />
            <ProductGridLayout>
              {categoryProducts.map((product, index) => (
                <motion.div
                  key={product.id}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-50px" }}
                  transition={{ duration: 0.4, delay: index * 0.03 }}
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

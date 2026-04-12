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
    <div className="flex items-center gap-4 py-6 lg:py-8">
      <div className="h-px flex-1 bg-gradient-to-r from-transparent to-primary/40" />
      <h2 className="font-serif text-xl sm:text-2xl lg:text-3xl font-bold text-primary tracking-wide">
        {title}
      </h2>
      <div className="h-px flex-1 bg-gradient-to-l from-transparent to-primary/40" />
    </div>
  )

  if (selectedCategory) {
    const filteredProducts = products.filter(p => p.category === selectedCategory)
    return (
      <div>
        <CategoryHeader title={selectedCategory} />
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-4 lg:gap-6">
          <AnimatePresence mode="popLayout">
            {filteredProducts.map((product, index) => (
              <motion.div
                key={product.id}
                layout
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.3, delay: index * 0.05 }}
              >
                <ProductCard product={product} />
              </motion.div>
            ))}
          </AnimatePresence>
        </div>
      </div>
    )
  }

  return (
    <div className="space-y-2">
      {categories.map((category) => {
        const categoryProducts = products.filter(p => p.category === category)
        if (categoryProducts.length === 0) return null

        return (
          <section key={category}>
            <CategoryHeader title={category} />
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-4 lg:gap-6">
              {categoryProducts.map((product, index) => (
                <motion.div
                  key={product.id}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: index * 0.05 }}
                >
                  <ProductCard product={product} />
                </motion.div>
              ))}
            </div>
          </section>
        )
      })}
    </div>
  )
}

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
    <div className="mb-6 lg:mb-8">
      <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-foreground">
        {title}
      </h2>
      <div className="mt-2 h-1 w-16 rounded-full bg-primary" />
    </div>
  )

  const ProductGridLayout = ({ children }: { children: React.ReactNode }) => (
    <div className="grid grid-cols-2 gap-3 sm:gap-4 md:grid-cols-3 lg:grid-cols-4 lg:gap-6">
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
    <div className="w-full space-y-12 lg:space-y-16">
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

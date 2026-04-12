"use client"

import { motion, AnimatePresence } from 'framer-motion'
import { useStore } from '@/lib/store'
import { ProductCard } from './product-card'

interface ProductGridProps {
  selectedCategory: string | null
}

export function ProductGrid({ selectedCategory }: ProductGridProps) {
  const { products, categories } = useStore()

  // Category section header component
  const CategoryHeader = ({ title }: { title: string }) => (
    <div className="relative flex items-center justify-center py-8">
      {/* Left line */}
      <div className="flex-1 h-px bg-gradient-to-r from-transparent via-primary/30 to-primary/50" />
      
      {/* Title */}
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true }}
        className="px-6 sm:px-10"
      >
        <h2 className="font-serif text-2xl sm:text-3xl lg:text-4xl font-bold text-foreground uppercase tracking-[0.15em]">
          {title}
        </h2>
      </motion.div>
      
      {/* Right line */}
      <div className="flex-1 h-px bg-gradient-to-l from-transparent via-primary/30 to-primary/50" />
    </div>
  )

  // If a category is selected, show only that category
  if (selectedCategory) {
    const filteredProducts = products.filter(p => p.category === selectedCategory)
    return (
      <div>
        <CategoryHeader title={selectedCategory} />
        <motion.div
          layout
          className="grid grid-cols-2 gap-4 sm:gap-6 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5"
        >
          <AnimatePresence mode="popLayout">
            {filteredProducts.map((product, index) => (
              <motion.div
                key={product.id}
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.3 }}
              >
                <ProductCard product={product} index={index} />
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
    )
  }

  // Show all products grouped by category
  return (
    <div className="space-y-4">
      {categories.map((category, catIndex) => {
        const categoryProducts = products.filter(p => p.category === category)
        if (categoryProducts.length === 0) return null

        return (
          <motion.section
            key={category}
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ delay: catIndex * 0.1 }}
          >
            <CategoryHeader title={category} />

            {/* Products Grid */}
            <motion.div
              className="grid grid-cols-2 gap-4 sm:gap-6 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5"
            >
              {categoryProducts.map((product, index) => (
                <motion.div
                  key={product.id}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-50px" }}
                  transition={{ delay: index * 0.08, duration: 0.5 }}
                >
                  <ProductCard product={product} index={index} />
                </motion.div>
              ))}
            </motion.div>
          </motion.section>
        )
      })}
    </div>
  )
}

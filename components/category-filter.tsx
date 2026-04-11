"use client"

import { motion } from 'framer-motion'
import { useStore } from '@/lib/store'
import { cn } from '@/lib/utils'

interface CategoryFilterProps {
  selectedCategory: string | null
  onSelectCategory: (category: string | null) => void
}

export function CategoryFilter({ selectedCategory, onSelectCategory }: CategoryFilterProps) {
  const { categories, products } = useStore()

  const getCategoryCount = (category: string) => {
    return products.filter(p => p.category === category).length
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: 0.2 }}
      className="mb-8 lg:mb-12"
    >
      {/* Mobile: horizontal scroll */}
      <div className="flex gap-2 overflow-x-auto pb-2 scrollbar-hide lg:hidden">
        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={() => onSelectCategory(null)}
          className={cn(
            "whitespace-nowrap rounded-full px-4 py-2 text-sm font-medium transition-all",
            selectedCategory === null
              ? "bg-primary text-primary-foreground shadow-lg shadow-primary/25"
              : "bg-secondary text-secondary-foreground hover:bg-secondary/80"
          )}
        >
          Todos
        </motion.button>
        
        {categories.map((category, index) => (
          <motion.button
            key={category}
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.3, delay: 0.1 * index }}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => onSelectCategory(category)}
            className={cn(
              "whitespace-nowrap rounded-full px-4 py-2 text-sm font-medium transition-all",
              selectedCategory === category
                ? "bg-primary text-primary-foreground shadow-lg shadow-primary/25"
                : "bg-secondary text-secondary-foreground hover:bg-secondary/80"
            )}
          >
            {category}
          </motion.button>
        ))}
      </div>

      {/* Desktop: centered with counts */}
      <div className="hidden lg:flex justify-center gap-3">
        <motion.button
          whileHover={{ scale: 1.05, y: -2 }}
          whileTap={{ scale: 0.95 }}
          onClick={() => onSelectCategory(null)}
          className={cn(
            "flex items-center gap-2 rounded-xl px-6 py-3 text-sm font-semibold transition-all",
            selectedCategory === null
              ? "bg-primary text-primary-foreground shadow-xl shadow-primary/30"
              : "bg-secondary/80 text-secondary-foreground hover:bg-secondary border border-border/50"
          )}
        >
          <span>Todos</span>
          <span className={cn(
            "rounded-full px-2 py-0.5 text-xs font-bold",
            selectedCategory === null 
              ? "bg-primary-foreground/20 text-primary-foreground" 
              : "bg-muted text-muted-foreground"
          )}>
            {products.length}
          </span>
        </motion.button>
        
        {categories.map((category, index) => (
          <motion.button
            key={category}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: 0.1 * (index + 1) }}
            whileHover={{ scale: 1.05, y: -2 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => onSelectCategory(category)}
            className={cn(
              "flex items-center gap-2 rounded-xl px-6 py-3 text-sm font-semibold transition-all",
              selectedCategory === category
                ? "bg-primary text-primary-foreground shadow-xl shadow-primary/30"
                : "bg-secondary/80 text-secondary-foreground hover:bg-secondary border border-border/50"
            )}
          >
            <span>{category}</span>
            <span className={cn(
              "rounded-full px-2 py-0.5 text-xs font-bold",
              selectedCategory === category 
                ? "bg-primary-foreground/20 text-primary-foreground" 
                : "bg-muted text-muted-foreground"
            )}>
              {getCategoryCount(category)}
            </span>
          </motion.button>
        ))}
      </div>
    </motion.div>
  )
}

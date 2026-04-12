"use client"

import { motion } from 'framer-motion'
import { useStore } from '@/lib/store'
import { cn } from '@/lib/utils'
import { Sparkles } from 'lucide-react'

interface CategoryFilterProps {
  selectedCategory: string | null
  onSelectCategory: (category: string | null) => void
}

export function CategoryFilter({ selectedCategory, onSelectCategory }: CategoryFilterProps) {
  const { categories, products } = useStore()

  const getCategoryCount = (category: string) => {
    return products.filter(p => p.category === category).length
  }

  const allCategories = [
    { name: null, label: 'Todos', count: products.length },
    ...categories.map(cat => ({ name: cat, label: cat, count: getCategoryCount(cat) }))
  ]

  return (
    <motion.div
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
      className="sticky top-16 lg:top-20 z-40 -mx-4 px-4 lg:-mx-8 lg:px-8 py-4 bg-background/80 backdrop-blur-xl border-b border-border/30"
    >
      <div className="flex items-center justify-center">
        {/* Scrollable container for mobile, centered flex for desktop */}
        <div className="flex gap-2 sm:gap-3 overflow-x-auto scrollbar-hide pb-1 max-w-full lg:flex-wrap lg:justify-center">
          {allCategories.map((category, index) => {
            const isSelected = selectedCategory === category.name
            
            return (
              <motion.button
                key={category.label}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.05 }}
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                onClick={() => onSelectCategory(category.name)}
                className={cn(
                  "relative flex items-center gap-2 whitespace-nowrap rounded-full px-5 py-2.5 text-sm font-medium transition-all duration-300",
                  isSelected
                    ? "bg-primary text-primary-foreground shadow-lg shadow-primary/30"
                    : "bg-secondary/50 text-muted-foreground hover:bg-secondary hover:text-foreground border border-border/50"
                )}
              >
                {isSelected && (
                  <motion.span
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    className="absolute -top-1 -right-1"
                  >
                    <Sparkles className="h-3 w-3 text-primary-foreground" />
                  </motion.span>
                )}
                <span>{category.label}</span>
                <span className={cn(
                  "flex h-5 min-w-5 items-center justify-center rounded-full px-1.5 text-[10px] font-bold",
                  isSelected 
                    ? "bg-primary-foreground/20 text-primary-foreground" 
                    : "bg-muted text-muted-foreground"
                )}>
                  {category.count}
                </span>
              </motion.button>
            )
          })}
        </div>
      </div>
    </motion.div>
  )
}

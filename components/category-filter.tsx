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

  const allCategories = [
    { name: null, label: 'Todos', count: products.length },
    ...categories.map(cat => ({ name: cat, label: cat, count: getCategoryCount(cat) }))
  ]

  return (
    <div className="sticky top-16 lg:top-20 z-40 -mx-4 px-4 lg:-mx-8 lg:px-8 py-5 lg:py-6 bg-background/95 backdrop-blur-md">
      {/* Decorative lines */}
      <div className="absolute left-0 right-0 top-0 h-px bg-gradient-to-r from-transparent via-primary/30 to-transparent" />
      <div className="absolute left-0 right-0 bottom-0 h-px bg-gradient-to-r from-transparent via-primary/30 to-transparent" />
      
      <div className="flex justify-center">
        <div className="flex flex-wrap justify-center gap-3 lg:gap-4">
          {allCategories.map((category) => {
            const isSelected = selectedCategory === category.name
            
            return (
              <motion.button
                key={category.label}
                onClick={() => onSelectCategory(category.name)}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="relative"
              >
                {/* Glow effect for selected */}
                {isSelected && (
                  <motion.div
                    layoutId="categoryGlow"
                    className="absolute -inset-1 bg-primary/30 blur-lg rounded-full"
                    animate={{ opacity: [0.5, 0.8, 0.5] }}
                    transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
                  />
                )}
                
                <div className={cn(
                  "relative flex items-center gap-2 whitespace-nowrap rounded-full px-5 py-2.5 lg:px-6 lg:py-3 text-sm lg:text-base font-semibold transition-all duration-300 border-2",
                  isSelected
                    ? "bg-primary text-primary-foreground border-primary shadow-lg shadow-primary/30"
                    : "bg-card/50 text-foreground border-border/50 hover:border-primary/50 hover:bg-card"
                )}>
                  <span className="tracking-wide">{category.label}</span>
                  <span className={cn(
                    "flex h-5 min-w-5 lg:h-6 lg:min-w-6 items-center justify-center rounded-full px-1.5 text-[10px] lg:text-xs font-bold",
                    isSelected 
                      ? "bg-primary-foreground/20 text-primary-foreground" 
                      : "bg-primary/10 text-primary"
                  )}>
                    {category.count}
                  </span>
                </div>
              </motion.button>
            )
          })}
        </div>
      </div>
    </div>
  )
}

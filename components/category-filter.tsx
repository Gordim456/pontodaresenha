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
    <div className="mb-8 lg:mb-12">
      {/* Title */}
      <h2 className="text-center text-2xl lg:text-3xl font-bold text-foreground mb-6">
        Nosso Cardapio
      </h2>
      
      {/* Scroll container */}
      <div className="relative">
        {/* Fade edges */}
        <div className="pointer-events-none absolute left-0 top-0 z-10 h-full w-8 bg-gradient-to-r from-background to-transparent lg:hidden" />
        <div className="pointer-events-none absolute right-0 top-0 z-10 h-full w-8 bg-gradient-to-l from-background to-transparent lg:hidden" />

        <div className="flex gap-2 overflow-x-auto px-1 lg:flex-wrap lg:justify-center lg:gap-3 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
          {allCategories.map((category) => {
            const isSelected = selectedCategory === category.name

            return (
              <motion.button
                key={category.label}
                onClick={() => onSelectCategory(category.name)}
                whileTap={{ scale: 0.95 }}
                className={cn(
                  "relative flex-shrink-0 flex items-center gap-2 whitespace-nowrap rounded-full px-4 py-2.5 text-sm font-medium transition-all",
                  isSelected
                    ? "bg-primary text-primary-foreground shadow-md shadow-primary/25"
                    : "bg-white/5 text-muted-foreground hover:bg-white/10 hover:text-foreground"
                )}
              >
                <span>{category.label}</span>
                <span className={cn(
                  "flex h-5 min-w-5 items-center justify-center rounded-full text-xs",
                  isSelected
                    ? "bg-white/20"
                    : "bg-white/10"
                )}>
                  {category.count}
                </span>
              </motion.button>
            )
          })}
        </div>
      </div>
    </div>
  )
}

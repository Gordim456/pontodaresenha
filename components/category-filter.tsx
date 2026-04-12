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
    <div className="sticky top-16 lg:top-20 z-40 -mx-4 px-4 lg:-mx-8 lg:px-8 py-4 bg-background/95 backdrop-blur-md border-b border-border/50">
      <div className="flex justify-center">
        <div className="inline-flex gap-2 p-1.5 rounded-full bg-secondary/50 border border-border/50">
          {allCategories.map((category) => {
            const isSelected = selectedCategory === category.name
            
            return (
              <button
                key={category.label}
                onClick={() => onSelectCategory(category.name)}
                className={cn(
                  "relative flex items-center gap-2 whitespace-nowrap rounded-full px-4 py-2 text-sm font-medium transition-all duration-200",
                  isSelected
                    ? "bg-primary text-primary-foreground shadow-md"
                    : "text-muted-foreground hover:text-foreground hover:bg-secondary"
                )}
              >
                <span>{category.label}</span>
                <span className={cn(
                  "flex h-5 min-w-5 items-center justify-center rounded-full px-1.5 text-[10px] font-bold",
                  isSelected 
                    ? "bg-primary-foreground/20 text-primary-foreground" 
                    : "bg-muted text-muted-foreground"
                )}>
                  {category.count}
                </span>
              </button>
            )
          })}
        </div>
      </div>
    </div>
  )
}

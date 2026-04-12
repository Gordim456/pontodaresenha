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
    <div className="-mx-4 lg:-mx-8 py-4 lg:py-5 bg-background/95 backdrop-blur-md relative">
      {/* Decorative lines */}
      <div className="absolute left-0 right-0 top-0 h-px bg-gradient-to-r from-transparent via-primary/30 to-transparent" />
      <div className="absolute left-0 right-0 bottom-0 h-px bg-gradient-to-r from-transparent via-primary/30 to-transparent" />

      {/* Scroll container - single row with fade edges */}
      <div className="relative">
        {/* Fade esquerdo */}
        <div className="pointer-events-none absolute left-0 top-0 z-10 h-full w-8 bg-gradient-to-r from-background to-transparent lg:hidden" />
        {/* Fade direito */}
        <div className="pointer-events-none absolute right-0 top-0 z-10 h-full w-8 bg-gradient-to-l from-background to-transparent lg:hidden" />

        <div className="flex gap-2.5 overflow-x-auto scroll-smooth px-4 lg:px-8 lg:flex-wrap lg:justify-center lg:gap-3 [scrollbar-width:none] [-ms-overflow-style:none] [&::-webkit-scrollbar]:hidden">
          {allCategories.map((category) => {
            const isSelected = selectedCategory === category.name

            return (
              <motion.button
                key={category.label}
                onClick={() => onSelectCategory(category.name)}
                whileTap={{ scale: 0.95 }}
                className="relative flex-shrink-0"
              >
                {/* Glow pulsante no selecionado */}
                {isSelected && (
                  <motion.div
                    layoutId="categoryGlow"
                    className="absolute -inset-1 rounded-full bg-primary/25 blur-md"
                    animate={{ opacity: [0.5, 0.9, 0.5] }}
                    transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
                  />
                )}

                <div className={cn(
                  "relative flex items-center gap-1.5 whitespace-nowrap rounded-full border-2 px-4 py-2 text-sm font-semibold transition-all duration-300",
                  "lg:px-5 lg:py-2.5 lg:text-base",
                  isSelected
                    ? "border-primary bg-primary text-primary-foreground shadow-lg shadow-primary/30"
                    : "border-border/50 bg-card/60 text-foreground hover:border-primary/50 hover:bg-card"
                )}>
                  <span className="tracking-wide">{category.label}</span>
                  <span className={cn(
                    "flex h-5 min-w-5 items-center justify-center rounded-full px-1 text-[10px] font-bold",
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

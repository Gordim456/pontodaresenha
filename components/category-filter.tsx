"use client"

import { motion } from 'framer-motion'
import { useStore } from '@/lib/store'
import { cn } from '@/lib/utils'
import { Utensils, Beer, Coffee, Wine, Droplets, GlassWater } from 'lucide-react'

interface CategoryFilterProps {
  selectedCategory: string | null
  onSelectCategory: (category: string | null) => void
}

const categoryIcons: Record<string, React.ReactNode> = {
  'Porcoes': <Utensils className="h-4 w-4" />,
  'Acompanhamentos': <Coffee className="h-4 w-4" />,
  'Cervejas': <Beer className="h-4 w-4" />,
  'Bebidas': <Droplets className="h-4 w-4" />,
  'Sucos': <GlassWater className="h-4 w-4" />,
  'Caipirinhas': <Wine className="h-4 w-4" />,
  'Doses': <Wine className="h-4 w-4" />,
  'Refrigerantes': <GlassWater className="h-4 w-4" />,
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
    <div className="relative py-6 lg:py-8">
      {/* Background glow */}
      <div className="absolute inset-0 bg-gradient-to-r from-transparent via-primary/5 to-transparent" />
      
      {/* Top decorative line */}
      <div className="absolute left-0 right-0 top-0 h-px">
        <div className="h-full bg-gradient-to-r from-transparent via-primary/40 to-transparent" />
      </div>
      
      {/* Bottom decorative line */}
      <div className="absolute left-0 right-0 bottom-0 h-px">
        <div className="h-full bg-gradient-to-r from-transparent via-primary/40 to-transparent" />
      </div>

      {/* Scroll container */}
      <div className="relative">
        {/* Fade edges */}
        <div className="pointer-events-none absolute left-0 top-0 z-10 h-full w-12 bg-gradient-to-r from-background to-transparent lg:hidden" />
        <div className="pointer-events-none absolute right-0 top-0 z-10 h-full w-12 bg-gradient-to-l from-background to-transparent lg:hidden" />

        <div className="flex gap-3 overflow-x-auto scroll-smooth px-4 lg:px-0 lg:flex-wrap lg:justify-center lg:gap-4 [scrollbar-width:none] [-ms-overflow-style:none] [&::-webkit-scrollbar]:hidden">
          {allCategories.map((category, index) => {
            const isSelected = selectedCategory === category.name
            const Icon = category.name ? categoryIcons[category.name] : null

            return (
              <motion.button
                key={category.label}
                onClick={() => onSelectCategory(category.name)}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.05 }}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="relative flex-shrink-0"
              >
                {/* Glow effect for selected */}
                {isSelected && (
                  <motion.div
                    layoutId="categoryGlow"
                    className="absolute -inset-1 rounded-2xl bg-primary/30 blur-lg"
                    transition={{ type: "spring", bounce: 0.2, duration: 0.6 }}
                  />
                )}

                <div className={cn(
                  "relative flex items-center gap-2 whitespace-nowrap rounded-2xl px-5 py-3 text-sm font-semibold transition-all duration-300",
                  "lg:px-6 lg:py-3.5 lg:text-base",
                  isSelected
                    ? "bg-gradient-to-r from-primary to-amber-500 text-primary-foreground shadow-xl shadow-primary/30"
                    : "bg-[#1a1a1a] text-neutral-300 border border-white/10 hover:border-primary/50 hover:bg-[#222] hover:text-white"
                )}>
                  {Icon && <span className={isSelected ? "text-primary-foreground" : "text-primary"}>{Icon}</span>}
                  <span className="tracking-wide">{category.label}</span>
                  <span className={cn(
                    "flex h-6 min-w-6 items-center justify-center rounded-full px-1.5 text-xs font-bold",
                    isSelected
                      ? "bg-white/20 text-primary-foreground"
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

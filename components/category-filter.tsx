"use client"

import { motion } from 'framer-motion'
import { useStore } from '@/lib/store'
import { cn } from '@/lib/utils'
import { Utensils, Sparkles } from 'lucide-react'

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
      {/* Title Section */}
      <div className="text-center mb-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="inline-flex items-center gap-3 mb-3"
        >
          <div className="h-px w-8 bg-gradient-to-r from-transparent to-orange-500" />
          <Utensils className="h-5 w-5 text-orange-400" />
          <div className="h-px w-8 bg-gradient-to-l from-transparent to-orange-500" />
        </motion.div>
        
        <motion.h2 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="text-3xl lg:text-4xl font-bold text-white mb-2"
        >
          Nosso <span className="text-transparent bg-clip-text bg-gradient-to-r from-orange-400 to-amber-400">Cardapio</span>
        </motion.h2>
        
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.2 }}
          className="text-zinc-500 text-sm"
        >
          Escolha sua categoria favorita
        </motion.p>
      </div>
      
      {/* Categories */}
      <div className="relative">
        {/* Fade edges */}
        <div className="pointer-events-none absolute left-0 top-0 z-10 h-full w-12 bg-gradient-to-r from-background to-transparent lg:hidden" />
        <div className="pointer-events-none absolute right-0 top-0 z-10 h-full w-12 bg-gradient-to-l from-background to-transparent lg:hidden" />

        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="flex gap-2 lg:gap-3 overflow-x-auto px-2 lg:flex-wrap lg:justify-center [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
        >
          {allCategories.map((category, index) => {
            const isSelected = selectedCategory === category.name

            return (
              <motion.button
                key={category.label}
                onClick={() => onSelectCategory(category.name)}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.1 * index }}
                whileHover={{ scale: 1.05, y: -2 }}
                whileTap={{ scale: 0.95 }}
                className={cn(
                  "relative flex-shrink-0 flex items-center gap-2 whitespace-nowrap rounded-xl px-4 lg:px-5 py-3 text-sm font-semibold transition-all duration-300",
                  isSelected
                    ? "bg-gradient-to-r from-orange-500 to-amber-500 text-white shadow-lg shadow-orange-500/30"
                    : "bg-zinc-900/80 text-zinc-400 hover:text-white border border-zinc-800 hover:border-orange-500/30 hover:bg-zinc-800/80"
                )}
              >
                {isSelected && (
                  <Sparkles className="h-3.5 w-3.5" />
                )}
                <span>{category.label}</span>
                <span className={cn(
                  "flex h-6 min-w-6 items-center justify-center rounded-lg text-xs font-bold",
                  isSelected
                    ? "bg-white/20 text-white"
                    : "bg-zinc-800 text-zinc-500"
                )}>
                  {category.count}
                </span>
              </motion.button>
            )
          })}
        </motion.div>
      </div>
    </div>
  )
}

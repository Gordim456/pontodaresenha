"use client"

import { motion } from 'framer-motion'
import { Home, Utensils, ChevronRight, ShoppingBag } from 'lucide-react'
import Image from 'next/image'

interface WelcomeScreenProps {
  onSelectOption: (option: 'delivery' | 'local') => void
}

export function WelcomeScreen({ onSelectOption }: WelcomeScreenProps) {
  return (
    <div className="min-h-screen bg-[#1a1a1a] flex flex-col items-center justify-center px-4 py-8 relative overflow-hidden">
      {/* Background gradient overlay */}
      <div className="absolute inset-0 bg-gradient-to-b from-black/50 via-transparent to-black/80 pointer-events-none" />
      
      {/* Content */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="relative z-10 text-center mb-8"
      >
        {/* Logo */}
        <div className="flex justify-center mb-6">
          <Image
            src="/logo.png"
            alt="Ponto da Resenha"
            width={140}
            height={140}
            className="drop-shadow-2xl"
          />
        </div>
        
        {/* Title */}
        <h1 className="text-3xl md:text-4xl font-bold text-white mb-3 leading-tight">
          Onde voce vai{'\n'}
          <span className="block">curtir sua <span className="text-primary">resenha</span>?</span>
        </h1>
        
        <p className="text-muted-foreground text-sm md:text-base">
          Escolha como deseja aproveitar
        </p>
      </motion.div>

      {/* Cards */}
      <div className="relative z-10 grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-6 w-full max-w-4xl px-2">
        {/* Delivery Card */}
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="group cursor-pointer"
          onClick={() => onSelectOption('delivery')}
        >
          <div className="relative rounded-2xl overflow-hidden bg-gradient-to-b from-white/10 to-white/5 border border-white/10 backdrop-blur-sm hover:border-primary/50 transition-all duration-300 hover:shadow-[0_0_30px_rgba(234,179,8,0.15)]">
            {/* Image */}
            <div className="relative h-48 md:h-56 overflow-hidden">
              <Image
                src="/delivery-home.jpg"
                alt="Entrega em casa"
                fill
                className="object-cover group-hover:scale-105 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#1a1a1a] via-transparent to-transparent" />
            </div>
            
            {/* Content */}
            <div className="p-5">
              <div className="flex items-start gap-4">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-primary/20 border border-primary/30">
                  <Home className="h-6 w-6 text-primary" />
                </div>
                <div className="flex-1">
                  <h3 className="text-xl font-bold text-white mb-1">Em casa</h3>
                  <p className="text-primary text-sm font-medium mb-2">Entrega</p>
                  <p className="text-muted-foreground text-sm leading-relaxed">
                    Pedir para receber no conforto da sua casa.
                  </p>
                </div>
              </div>
              
              {/* Button */}
              <button className="w-full mt-5 bg-primary hover:bg-primary/90 text-primary-foreground font-semibold py-3.5 px-6 rounded-xl flex items-center justify-center gap-2 transition-all duration-300 group-hover:shadow-lg">
                Quero entrega
                <ChevronRight className="h-5 w-5 group-hover:translate-x-1 transition-transform" />
              </button>
            </div>
          </div>
        </motion.div>

        {/* Local Card */}
        <motion.div
          initial={{ opacity: 0, x: 30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="group cursor-pointer"
          onClick={() => onSelectOption('local')}
        >
          <div className="relative rounded-2xl overflow-hidden bg-gradient-to-b from-white/10 to-white/5 border border-white/10 backdrop-blur-sm hover:border-primary/50 transition-all duration-300 hover:shadow-[0_0_30px_rgba(234,179,8,0.15)]">
            {/* Image */}
            <div className="relative h-48 md:h-56 overflow-hidden">
              <Image
                src="/restaurant-interior.jpg"
                alt="No ponto da resenha"
                fill
                className="object-cover group-hover:scale-105 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#1a1a1a] via-transparent to-transparent" />
            </div>
            
            {/* Content */}
            <div className="p-5">
              <div className="flex items-start gap-4">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-primary/20 border border-primary/30">
                  <Utensils className="h-6 w-6 text-primary" />
                </div>
                <div className="flex-1">
                  <h3 className="text-xl font-bold text-white mb-1">No ponto da resenha</h3>
                  <p className="text-primary text-sm font-medium mb-2">Comer no local</p>
                  <p className="text-muted-foreground text-sm leading-relaxed">
                    Venha curtir o melhor ambiente e saborear aqui com a gente.
                  </p>
                </div>
              </div>
              
              {/* Button */}
              <button className="w-full mt-5 bg-primary hover:bg-primary/90 text-primary-foreground font-semibold py-3.5 px-6 rounded-xl flex items-center justify-center gap-2 transition-all duration-300 group-hover:shadow-lg">
                Quero comer no local
                <ChevronRight className="h-5 w-5 group-hover:translate-x-1 transition-transform" />
              </button>
            </div>
          </div>
        </motion.div>
      </div>

      {/* Footer */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.6, delay: 0.5 }}
        className="relative z-10 mt-8 flex items-center gap-2 text-muted-foreground text-sm"
      >
        <ShoppingBag className="h-4 w-4" />
        <span>Seja qual for sua escolha, a resenha e garantida!</span>
      </motion.div>
    </div>
  )
}

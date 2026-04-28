"use client"

import { motion } from 'framer-motion'
import { Home, Armchair, ChevronRight, ShoppingCart } from 'lucide-react'
import Image from 'next/image'

interface WelcomeScreenProps {
  onSelectOption: (option: 'delivery' | 'local') => void
}

export function WelcomeScreen({ onSelectOption }: WelcomeScreenProps) {
  return (
    <div className="min-h-screen bg-[#0d0d0d] relative overflow-hidden">
      {/* Background Image with Blur */}
      <div className="absolute inset-0">
        <Image
          src="/restaurant-interior.jpg"
          alt="Background"
          fill
          className="object-cover opacity-30 blur-sm"
          priority
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/70 via-black/50 to-black/90" />
      </div>
      
      {/* Content */}
      <div className="relative z-10 min-h-screen flex flex-col items-center justify-center px-4 py-10">
        {/* Logo */}
        <motion.div
          initial={{ opacity: 0, y: -30, scale: 0.9 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 0.7, ease: "easeOut" }}
          className="mb-6"
        >
          <Image
            src="/logo.png"
            alt="Ponto da Resenha"
            width={160}
            height={160}
            className="drop-shadow-[0_0_25px_rgba(234,179,8,0.3)]"
            priority
          />
        </motion.div>
        
        {/* Title */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="text-center mb-10"
        >
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold text-white mb-4 leading-tight tracking-tight">
            Onde voce vai<br />
            curtir sua <span className="text-primary">resenha</span>?
          </h1>
          <p className="text-white/60 text-base sm:text-lg">
            Escolha como deseja aproveitar
          </p>
        </motion.div>

        {/* Cards Container */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5 md:gap-6 w-full max-w-5xl">
          {/* Delivery Card */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7, delay: 0.3 }}
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            className="group cursor-pointer"
            onClick={() => onSelectOption('delivery')}
          >
            <div className="relative rounded-3xl overflow-hidden bg-[#1a1a1a]/80 border border-white/10 backdrop-blur-md transition-all duration-500 hover:border-primary/40 hover:shadow-[0_0_50px_rgba(234,179,8,0.15)]">
              {/* Image */}
              <div className="relative h-52 sm:h-60 md:h-64 overflow-hidden">
                <Image
                  src="/delivery-home.jpg"
                  alt="Entrega em casa"
                  fill
                  className="object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#1a1a1a] via-[#1a1a1a]/20 to-transparent" />
              </div>
              
              {/* Content */}
              <div className="p-5 sm:p-6">
                <div className="flex items-start gap-4">
                  <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-primary/10 border-2 border-primary/40">
                    <Home className="h-7 w-7 text-primary" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <h3 className="text-xl sm:text-2xl font-bold text-white mb-1">Em casa</h3>
                    <p className="text-primary font-semibold text-sm mb-2">Entrega</p>
                    <p className="text-white/50 text-sm leading-relaxed">
                      Pedir para receber no conforto da sua casa.
                    </p>
                  </div>
                </div>
                
                {/* Button */}
                <motion.button 
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  className="w-full mt-5 bg-gradient-to-r from-primary to-amber-500 hover:from-amber-500 hover:to-primary text-black font-bold py-4 px-6 rounded-2xl flex items-center justify-center gap-2 transition-all duration-300 shadow-lg shadow-primary/25 hover:shadow-primary/40"
                >
                  Quero entrega
                  <ChevronRight className="h-5 w-5 group-hover:translate-x-1 transition-transform duration-300" />
                </motion.button>
              </div>
            </div>
          </motion.div>

          {/* Local Card */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7, delay: 0.4 }}
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            className="group cursor-pointer"
            onClick={() => onSelectOption('local')}
          >
            <div className="relative rounded-3xl overflow-hidden bg-[#1a1a1a]/80 border border-white/10 backdrop-blur-md transition-all duration-500 hover:border-primary/40 hover:shadow-[0_0_50px_rgba(234,179,8,0.15)]">
              {/* Image */}
              <div className="relative h-52 sm:h-60 md:h-64 overflow-hidden">
                <Image
                  src="/restaurant-interior.jpg"
                  alt="No ponto da resenha"
                  fill
                  className="object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#1a1a1a] via-[#1a1a1a]/20 to-transparent" />
              </div>
              
              {/* Content */}
              <div className="p-5 sm:p-6">
                <div className="flex items-start gap-4">
                  <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-primary/10 border-2 border-primary/40">
                    <Armchair className="h-7 w-7 text-primary" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <h3 className="text-xl sm:text-2xl font-bold text-white mb-1">No ponto da resenha</h3>
                    <p className="text-primary font-semibold text-sm mb-2">Comer no local</p>
                    <p className="text-white/50 text-sm leading-relaxed">
                      Venha curtir o melhor ambiente e saborear aqui com a gente.
                    </p>
                  </div>
                </div>
                
                {/* Button */}
                <motion.button 
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  className="w-full mt-5 bg-gradient-to-r from-primary to-amber-500 hover:from-amber-500 hover:to-primary text-black font-bold py-4 px-6 rounded-2xl flex items-center justify-center gap-2 transition-all duration-300 shadow-lg shadow-primary/25 hover:shadow-primary/40"
                >
                  Quero comer no local
                  <ChevronRight className="h-5 w-5 group-hover:translate-x-1 transition-transform duration-300" />
                </motion.button>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Footer */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.6 }}
          className="mt-10 flex items-center gap-3 text-white/50"
        >
          <ShoppingCart className="h-5 w-5" />
          <span className="text-sm sm:text-base">Seja qual for sua escolha, a resenha e garantida!</span>
        </motion.div>
      </div>
    </div>
  )
}

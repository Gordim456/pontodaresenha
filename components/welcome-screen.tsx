"use client"

import { motion } from 'framer-motion'
import { Home, Utensils, ChevronRight, ShoppingBag } from 'lucide-react'
import Image from 'next/image'

interface WelcomeScreenProps {
  onSelectOption: (option: 'delivery' | 'local') => void
}

export function WelcomeScreen({ onSelectOption }: WelcomeScreenProps) {
  return (
    <div className="fixed inset-0 z-50 overflow-auto bg-[#0d0d0d]">
      {/* Background Image with Blur */}
      <div className="absolute inset-0">
        <Image
          src="/restaurant-interior.jpg"
          alt="Background"
          fill
          className="object-cover opacity-20 blur-md scale-110"
          priority
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/40 to-black/80" />
      </div>
      
      {/* Content */}
      <div className="relative z-10 flex min-h-screen flex-col items-center px-4 py-12 sm:justify-center">
        {/* Logo */}
        <motion.div
          initial={{ opacity: 0, y: -40, scale: 0.8 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="mb-8"
        >
          <Image
            src="/logo.png"
            alt="Ponto da Resenha"
            width={180}
            height={180}
            className="drop-shadow-[0_0_40px_rgba(251,146,60,0.5)]"
            priority
          />
        </motion.div>
        
        {/* Title */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.2 }}
          className="mb-3 text-center"
        >
          <h1 className="text-4xl font-bold leading-tight text-white sm:text-5xl md:text-6xl">
            Onde voce vai
          </h1>
          <h1 className="text-4xl font-bold leading-tight sm:text-5xl md:text-6xl">
            curtir sua <span className="text-orange-500">resenha</span>?
          </h1>
        </motion.div>
        
        {/* Subtitle */}
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="mb-12 text-center text-lg text-white/60"
        >
          Escolha como deseja aproveitar
        </motion.p>

        {/* Cards Container */}
        <div className="grid w-full max-w-5xl grid-cols-1 gap-6 md:grid-cols-2">
          {/* Delivery Card */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            whileHover={{ y: -8 }}
            whileTap={{ scale: 0.98 }}
            className="group cursor-pointer"
            onClick={() => onSelectOption('delivery')}
          >
            <div className="relative overflow-hidden rounded-3xl border border-white/10 bg-[#151515] transition-all duration-500 hover:border-orange-500/50 hover:shadow-[0_20px_60px_rgba(251,146,60,0.2)]">
              {/* Image */}
              <div className="relative h-56 overflow-hidden sm:h-64">
                <Image
                  src="/delivery-home.jpg"
                  alt="Entrega em casa"
                  fill
                  className="object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#151515] via-transparent to-transparent" />
              </div>
              
              {/* Content */}
              <div className="p-6">
                <div className="mb-4 flex items-start gap-4">
                  <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl border-2 border-orange-500 bg-orange-500/10">
                    <Home className="h-7 w-7 text-orange-500" />
                  </div>
                  <div>
                    <h3 className="text-2xl font-bold text-white">Em casa</h3>
                    <p className="text-base font-semibold text-orange-500">Entrega</p>
                  </div>
                </div>
                
                <p className="mb-5 text-base text-white/50">
                  Pedir para receber no conforto da sua casa.
                </p>
                
                {/* Button */}
                <div className="flex h-14 w-full items-center justify-center gap-2 rounded-2xl bg-gradient-to-r from-orange-500 to-amber-500 text-lg font-bold text-white shadow-lg shadow-orange-500/30 transition-all duration-300 group-hover:shadow-orange-500/50">
                  Quero entrega
                  <ChevronRight className="h-6 w-6 transition-transform duration-300 group-hover:translate-x-2" />
                </div>
              </div>
            </div>
          </motion.div>

          {/* Local Card */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            whileHover={{ y: -8 }}
            whileTap={{ scale: 0.98 }}
            className="group cursor-pointer"
            onClick={() => onSelectOption('local')}
          >
            <div className="relative overflow-hidden rounded-3xl border border-white/10 bg-[#151515] transition-all duration-500 hover:border-orange-500/50 hover:shadow-[0_20px_60px_rgba(251,146,60,0.2)]">
              {/* Image */}
              <div className="relative h-56 overflow-hidden sm:h-64">
                <Image
                  src="/restaurant-interior.jpg"
                  alt="No ponto da resenha"
                  fill
                  className="object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#151515] via-transparent to-transparent" />
              </div>
              
              {/* Content */}
              <div className="p-6">
                <div className="mb-4 flex items-start gap-4">
                  <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl border-2 border-orange-500 bg-orange-500/10">
                    <Utensils className="h-7 w-7 text-orange-500" />
                  </div>
                  <div>
                    <h3 className="text-2xl font-bold text-white">No ponto da resenha</h3>
                    <p className="text-base font-semibold text-orange-500">Comer no local</p>
                  </div>
                </div>
                
                <p className="mb-5 text-base text-white/50">
                  Venha curtir o melhor ambiente e saborear aqui com a gente.
                </p>
                
                {/* Button */}
                <div className="flex h-14 w-full items-center justify-center gap-2 rounded-2xl bg-gradient-to-r from-orange-500 to-amber-500 text-lg font-bold text-white shadow-lg shadow-orange-500/30 transition-all duration-300 group-hover:shadow-orange-500/50">
                  Quero comer no local
                  <ChevronRight className="h-6 w-6 transition-transform duration-300 group-hover:translate-x-2" />
                </div>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Footer */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.7 }}
          className="mt-12 flex items-center gap-3 text-white/40"
        >
          <ShoppingBag className="h-5 w-5" />
          <span className="text-base">Seja qual for sua escolha, a resenha e garantida!</span>
        </motion.div>
      </div>
    </div>
  )
}

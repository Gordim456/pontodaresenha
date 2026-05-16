"use client"

import { motion, AnimatePresence } from 'framer-motion'
import { Home, Utensils, ChevronRight, ShoppingBag, Sparkles, Bike, MapPin } from 'lucide-react'
import Image from 'next/image'
import { useState } from 'react'

interface WelcomeScreenProps {
  onSelectOption: (option: 'delivery' | 'local') => void
}

export function WelcomeScreen({ onSelectOption }: WelcomeScreenProps) {
  const [isLoading, setIsLoading] = useState(false)
  const [selectedOption, setSelectedOption] = useState<'delivery' | 'local' | null>(null)

  const handleSelect = (option: 'delivery' | 'local') => {
    setSelectedOption(option)
    setIsLoading(true)
    setTimeout(() => onSelectOption(option), 2500)
  }

  // Loading Screen
  if (isLoading) {
    return (
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        className="fixed inset-0 z-50 flex flex-col items-center justify-center overflow-hidden bg-[#0a0a0a]"
      >
        {/* Animated Background Gradient */}
        <motion.div
          animate={{ 
            rotate: 360,
            scale: [1, 1.2, 1]
          }}
          transition={{ 
            rotate: { duration: 20, repeat: Infinity, ease: "linear" },
            scale: { duration: 4, repeat: Infinity, ease: "easeInOut" }
          }}
          className="absolute h-[800px] w-[800px] rounded-full bg-gradient-to-r from-orange-600/20 via-amber-500/10 to-orange-600/20 blur-[100px]"
        />

        {/* Floating Particles */}
        {[...Array(20)].map((_, i) => (
          <motion.div
            key={i}
            initial={{ 
              x: Math.random() * 400 - 200,
              y: Math.random() * 400 - 200,
              scale: 0,
              opacity: 0
            }}
            animate={{ 
              y: [null, Math.random() * -200 - 100],
              scale: [0, Math.random() * 0.5 + 0.5, 0],
              opacity: [0, 0.8, 0]
            }}
            transition={{ 
              duration: 2 + Math.random() * 2,
              repeat: Infinity,
              delay: Math.random() * 2,
              ease: "easeOut"
            }}
            className="absolute h-2 w-2 rounded-full bg-orange-500"
          />
        ))}

        {/* Logo with Animated Rings */}
        <div className="relative mb-8">
          {/* Outer Ring */}
          <motion.div
            animate={{ rotate: 360, scale: [1, 1.1, 1] }}
            transition={{ 
              rotate: { duration: 3, repeat: Infinity, ease: "linear" },
              scale: { duration: 1.5, repeat: Infinity, ease: "easeInOut" }
            }}
            className="absolute -inset-8 rounded-full border-2 border-orange-500/30"
          />
          
          {/* Middle Ring with Dashes */}
          <motion.div
            animate={{ rotate: -360 }}
            transition={{ duration: 4, repeat: Infinity, ease: "linear" }}
            className="absolute -inset-5 rounded-full border-2 border-dashed border-orange-500/50"
          />
          
          {/* Inner Glow Ring */}
          <motion.div
            animate={{ 
              boxShadow: [
                '0 0 30px rgba(251,146,60,0.3)',
                '0 0 60px rgba(251,146,60,0.6)',
                '0 0 30px rgba(251,146,60,0.3)'
              ]
            }}
            transition={{ duration: 1.5, repeat: Infinity }}
            className="absolute -inset-2 rounded-full bg-orange-500/10"
          />
          
          {/* Logo */}
          <motion.div
            animate={{ scale: [1, 1.05, 1] }}
            transition={{ duration: 2, repeat: Infinity }}
            className="relative h-32 w-32 overflow-hidden rounded-full border-4 border-orange-500 shadow-[0_0_50px_rgba(251,146,60,0.5)]"
          >
            <Image
              src="/logo.png"
              alt="Ponto da Resenha"
              fill
              className="object-cover"
              priority
            />
          </motion.div>
        </div>

        {/* Loading Text */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="text-center"
        >
          <h2 className="mb-2 text-2xl font-bold text-white">
            {selectedOption === 'delivery' ? 'Preparando seu pedido' : 'Bem-vindo ao Ponto'}
          </h2>
          <div className="flex items-center justify-center gap-2 text-orange-500">
            {selectedOption === 'delivery' ? (
              <motion.div
                animate={{ x: [0, 10, 0] }}
                transition={{ duration: 1, repeat: Infinity }}
              >
                <Bike className="h-5 w-5" />
              </motion.div>
            ) : (
              <motion.div
                animate={{ scale: [1, 1.2, 1] }}
                transition={{ duration: 1, repeat: Infinity }}
              >
                <MapPin className="h-5 w-5" />
              </motion.div>
            )}
            <span className="text-sm font-medium">
              {selectedOption === 'delivery' ? 'Modo Entrega' : 'Modo Presencial'}
            </span>
          </div>
        </motion.div>

        {/* Progress Bar */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
          className="mt-8 h-1 w-48 overflow-hidden rounded-full bg-white/10"
        >
          <motion.div
            initial={{ x: '-100%' }}
            animate={{ x: '100%' }}
            transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
            className="h-full w-1/2 rounded-full bg-gradient-to-r from-transparent via-orange-500 to-transparent"
          />
        </motion.div>

        {/* Loading Dots */}
        <div className="mt-6 flex gap-2">
          {[0, 1, 2].map((i) => (
            <motion.div
              key={i}
              animate={{ 
                scale: [1, 1.5, 1],
                opacity: [0.3, 1, 0.3]
              }}
              transition={{ 
                duration: 1,
                repeat: Infinity,
                delay: i * 0.2
              }}
              className="h-2 w-2 rounded-full bg-orange-500"
            />
          ))}
        </div>
      </motion.div>
    )
  }

  return (
    <AnimatePresence>
      <motion.div 
        className="fixed inset-0 z-50 overflow-auto"
        exit={{ opacity: 0 }}
        transition={{ duration: 0.5 }}
      >
        {/* Animated Background */}
        <div className="absolute inset-0 bg-[#0a0a0a]">
          {/* Gradient Orbs */}
          <motion.div
            animate={{ 
              scale: [1, 1.2, 1],
              opacity: [0.3, 0.5, 0.3]
            }}
            transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
            className="absolute -left-40 -top-40 h-[500px] w-[500px] rounded-full bg-orange-600/20 blur-[120px]"
          />
          <motion.div
            animate={{ 
              scale: [1.2, 1, 1.2],
              opacity: [0.2, 0.4, 0.2]
            }}
            transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
            className="absolute -bottom-40 -right-40 h-[600px] w-[600px] rounded-full bg-amber-500/15 blur-[150px]"
          />
          
          {/* Background Image */}
          <Image
            src="/restaurant-interior.jpg"
            alt="Background"
            fill
            className="object-cover opacity-10 blur-sm"
            priority
          />
          
          {/* Overlay Grid Pattern */}
          <div 
            className="absolute inset-0 opacity-[0.02]"
            style={{
              backgroundImage: 'linear-gradient(rgba(255,255,255,0.1) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.1) 1px, transparent 1px)',
              backgroundSize: '50px 50px'
            }}
          />
        </div>
        
        {/* Content */}
        <div className="relative z-10 flex min-h-screen flex-col items-center px-4 py-8 sm:justify-center sm:py-12">
          
          {/* Floating Particles */}
          {[...Array(6)].map((_, i) => (
            <motion.div
              key={i}
              className="absolute h-1 w-1 rounded-full bg-orange-500/60"
              initial={{ 
                x: Math.random() * (typeof window !== 'undefined' ? window.innerWidth : 1000),
                y: Math.random() * (typeof window !== 'undefined' ? window.innerHeight : 800),
                scale: 0
              }}
              animate={{ 
                y: [null, -100],
                scale: [0, 1, 0],
                opacity: [0, 1, 0]
              }}
              transition={{ 
                duration: 4 + Math.random() * 3,
                repeat: Infinity,
                delay: Math.random() * 2,
                ease: "easeOut"
              }}
            />
          ))}

          {/* Logo with Glow Ring */}
          <motion.div
            initial={{ opacity: 0, scale: 0.5, rotate: -10 }}
            animate={{ opacity: 1, scale: 1, rotate: 0 }}
            transition={{ 
              duration: 1,
              ease: [0.16, 1, 0.3, 1],
              type: "spring",
              stiffness: 100
            }}
            className="relative mb-8"
          >
            {/* Animated Ring */}
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
              className="absolute -inset-4 rounded-full"
              style={{
                background: 'conic-gradient(from 0deg, transparent, rgba(251,146,60,0.4), transparent, rgba(251,146,60,0.2), transparent)'
              }}
            />
            
            {/* Pulsing Glow */}
            <motion.div
              animate={{ 
                scale: [1, 1.1, 1],
                opacity: [0.5, 0.8, 0.5]
              }}
              transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
              className="absolute -inset-6 rounded-full bg-orange-500/30 blur-2xl"
            />
            
            {/* Logo Image - Circular */}
            <div className="relative h-40 w-40 overflow-hidden rounded-full border-4 border-orange-500/50 shadow-[0_0_60px_rgba(251,146,60,0.5)] sm:h-48 sm:w-48">
              <Image
                src="/logo.png"
                alt="Ponto da Resenha"
                fill
                className="object-cover"
                priority
              />
            </div>
          </motion.div>
          
          {/* Title with Stagger Animation */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5, delay: 0.3 }}
            className="mb-3 overflow-hidden text-center"
          >
            <motion.h1 
              initial={{ y: 60 }}
              animate={{ y: 0 }}
              transition={{ duration: 0.8, delay: 0.4, ease: [0.16, 1, 0.3, 1] }}
              className="text-4xl font-bold leading-tight text-white sm:text-5xl md:text-6xl"
            >
              Onde voce vai
            </motion.h1>
            <motion.h1 
              initial={{ y: 60 }}
              animate={{ y: 0 }}
              transition={{ duration: 0.8, delay: 0.5, ease: [0.16, 1, 0.3, 1] }}
              className="text-4xl font-bold leading-tight sm:text-5xl md:text-6xl"
            >
              curtir sua{' '}
              <span className="relative inline-block">
                <span className="relative z-10 bg-gradient-to-r from-orange-400 via-orange-500 to-amber-500 bg-clip-text text-transparent">
                  resenha
                </span>
                <motion.span
                  animate={{ scaleX: [0, 1] }}
                  transition={{ duration: 0.8, delay: 1 }}
                  className="absolute -bottom-1 left-0 h-1 w-full origin-left rounded-full bg-gradient-to-r from-orange-500 to-amber-500"
                />
              </span>
              ?
            </motion.h1>
          </motion.div>
          
          {/* Subtitle with Icon */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.7 }}
            className="mb-10 flex items-center gap-2 text-center sm:mb-12"
          >
            <Sparkles className="h-4 w-4 text-orange-500" />
            <span className="text-base text-white/50 sm:text-lg">Escolha como deseja aproveitar</span>
            <Sparkles className="h-4 w-4 text-orange-500" />
          </motion.div>

          {/* Cards Container */}
          <div className="grid w-full max-w-5xl grid-cols-1 gap-5 sm:gap-8 md:grid-cols-2">
            {/* Delivery Card */}
            <motion.div
              initial={{ opacity: 0, y: 60 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.5, ease: [0.16, 1, 0.3, 1] }}
              whileHover={{ y: -12, scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className="group cursor-pointer"
              onClick={() => handleSelect('delivery')}
            >
              <div className="relative overflow-hidden rounded-[2rem] border border-white/10 bg-gradient-to-b from-white/[0.08] to-transparent backdrop-blur-sm transition-all duration-500 hover:border-orange-500/60 hover:shadow-[0_30px_80px_rgba(251,146,60,0.25)]">
                {/* Shine Effect */}
                <motion.div
                  initial={{ x: '-100%', opacity: 0 }}
                  whileHover={{ x: '200%', opacity: 1 }}
                  transition={{ duration: 0.8 }}
                  className="absolute inset-0 z-20 bg-gradient-to-r from-transparent via-white/10 to-transparent skew-x-12"
                />
                
                {/* Image */}
                <div className="relative h-52 overflow-hidden sm:h-64">
                  <Image
                    src="/delivery-home.jpg"
                    alt="Entrega em casa"
                    fill
                    className="object-cover transition-all duration-700 group-hover:scale-110 group-hover:brightness-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0a0a0a] via-[#0a0a0a]/50 to-transparent" />
                  
                  {/* Badge */}
                  <motion.div
                    initial={{ opacity: 0, scale: 0 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: 1, duration: 0.5 }}
                    className="absolute right-4 top-4 flex items-center gap-1.5 rounded-full bg-orange-500/90 px-3 py-1.5 text-xs font-semibold text-white backdrop-blur-sm"
                  >
                    <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-white" />
                    Delivery
                  </motion.div>
                </div>
                
                {/* Content */}
                <div className="relative z-10 p-5 sm:p-6">
                  <div className="mb-4 flex items-start gap-4">
                    <motion.div 
                      whileHover={{ rotate: [0, -10, 10, 0], scale: 1.1 }}
                      transition={{ duration: 0.5 }}
                      className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl border-2 border-orange-500 bg-gradient-to-br from-orange-500/20 to-amber-500/10 shadow-lg shadow-orange-500/20"
                    >
                      <Home className="h-7 w-7 text-orange-500" />
                    </motion.div>
                    <div>
                      <h3 className="text-2xl font-bold text-white sm:text-3xl">Em casa</h3>
                      <p className="text-sm font-semibold uppercase tracking-wider text-orange-500">Entrega</p>
                    </div>
                  </div>
                  
                  <p className="mb-5 text-sm text-white/40 sm:text-base">
                    Pedir para receber no conforto da sua casa.
                  </p>
                  
                  {/* Button */}
                  <motion.div 
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    className="flex h-14 w-full items-center justify-center gap-2 rounded-2xl bg-gradient-to-r from-orange-500 via-orange-500 to-amber-500 text-base font-bold text-white shadow-[0_10px_30px_rgba(251,146,60,0.4)] transition-all duration-300 group-hover:shadow-[0_15px_40px_rgba(251,146,60,0.5)] sm:text-lg"
                  >
                    Quero entrega
                    <motion.span
                      animate={{ x: [0, 5, 0] }}
                      transition={{ duration: 1.5, repeat: Infinity }}
                    >
                      <ChevronRight className="h-6 w-6" />
                    </motion.span>
                  </motion.div>
                </div>
              </div>
            </motion.div>

            {/* Local Card */}
            <motion.div
              initial={{ opacity: 0, y: 60 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.6, ease: [0.16, 1, 0.3, 1] }}
              whileHover={{ y: -12, scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className="group cursor-pointer"
              onClick={() => handleSelect('local')}
            >
              <div className="relative overflow-hidden rounded-[2rem] border border-white/10 bg-gradient-to-b from-white/[0.08] to-transparent backdrop-blur-sm transition-all duration-500 hover:border-orange-500/60 hover:shadow-[0_30px_80px_rgba(251,146,60,0.25)]">
                {/* Shine Effect */}
                <motion.div
                  initial={{ x: '-100%', opacity: 0 }}
                  whileHover={{ x: '200%', opacity: 1 }}
                  transition={{ duration: 0.8 }}
                  className="absolute inset-0 z-20 bg-gradient-to-r from-transparent via-white/10 to-transparent skew-x-12"
                />
                
                {/* Image */}
                <div className="relative h-52 overflow-hidden sm:h-64">
                  <Image
                    src="/restaurant-interior.jpg"
                    alt="No ponto da resenha"
                    fill
                    className="object-cover transition-all duration-700 group-hover:scale-110 group-hover:brightness-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0a0a0a] via-[#0a0a0a]/50 to-transparent" />
                  
                  {/* Badge */}
                  <motion.div
                    initial={{ opacity: 0, scale: 0 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: 1.1, duration: 0.5 }}
                    className="absolute right-4 top-4 flex items-center gap-1.5 rounded-full bg-orange-500/90 px-3 py-1.5 text-xs font-semibold text-white backdrop-blur-sm"
                  >
                    <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-white" />
                    Presencial
                  </motion.div>
                </div>
                
                {/* Content */}
                <div className="relative z-10 p-5 sm:p-6">
                  <div className="mb-4 flex items-start gap-4">
                    <motion.div 
                      whileHover={{ rotate: [0, -10, 10, 0], scale: 1.1 }}
                      transition={{ duration: 0.5 }}
                      className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl border-2 border-orange-500 bg-gradient-to-br from-orange-500/20 to-amber-500/10 shadow-lg shadow-orange-500/20"
                    >
                      <Utensils className="h-7 w-7 text-orange-500" />
                    </motion.div>
                    <div>
                      <h3 className="text-2xl font-bold text-white sm:text-3xl">No ponto</h3>
                      <p className="text-sm font-semibold uppercase tracking-wider text-orange-500">Comer no local</p>
                    </div>
                  </div>
                  
                  <p className="mb-5 text-sm text-white/40 sm:text-base">
                    Venha curtir o melhor ambiente e saborear aqui com a gente.
                  </p>
                  
                  {/* Button */}
                  <motion.div 
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    className="flex h-14 w-full items-center justify-center gap-2 rounded-2xl bg-gradient-to-r from-orange-500 via-orange-500 to-amber-500 text-base font-bold text-white shadow-[0_10px_30px_rgba(251,146,60,0.4)] transition-all duration-300 group-hover:shadow-[0_15px_40px_rgba(251,146,60,0.5)] sm:text-lg"
                  >
                    Quero comer no local
                    <motion.span
                      animate={{ x: [0, 5, 0] }}
                      transition={{ duration: 1.5, repeat: Infinity, delay: 0.2 }}
                    >
                      <ChevronRight className="h-6 w-6" />
                    </motion.span>
                  </motion.div>
                </div>
              </div>
            </motion.div>
          </div>

          {/* Footer */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.9 }}
            className="mt-10 flex items-center gap-3 sm:mt-12"
          >
            <motion.div
              animate={{ rotate: [0, 10, -10, 0] }}
              transition={{ duration: 2, repeat: Infinity }}
            >
              <ShoppingBag className="h-5 w-5 text-orange-500/70" />
            </motion.div>
            <span className="text-sm text-white/30 sm:text-base">
              Seja qual for sua escolha, a resenha e garantida!
            </span>
          </motion.div>
        </div>
      </motion.div>
    </AnimatePresence>
  )
}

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
        className="fixed inset-0 z-50 flex flex-col items-center justify-center overflow-hidden"
      >
        {/* Background image */}
        <div className="absolute inset-0">
          <Image
            src="/bg-loading.png"
            alt=""
            fill
            className="object-cover blur-sm brightness-50"
            priority
          />
          {/* Dark overlay for better contrast */}
          <div className="absolute inset-0 bg-black/60" />
        </div>

        {/* Animated glow circles */}
        <div className="absolute inset-0 overflow-hidden">
          <motion.div
            className="absolute left-1/2 top-1/2 h-[500px] w-[500px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-orange-500/20 blur-3xl"
            animate={{
              scale: [1, 1.2, 1],
              opacity: [0.3, 0.5, 0.3],
            }}
            transition={{
              duration: 3,
              repeat: Infinity,
              ease: "easeInOut",
            }}
          />
          <motion.div
            className="absolute left-1/2 top-1/2 h-[300px] w-[300px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-amber-500/20 blur-2xl"
            animate={{
              scale: [1.2, 1, 1.2],
              opacity: [0.2, 0.4, 0.2],
            }}
            transition={{
              duration: 2.5,
              repeat: Infinity,
              ease: "easeInOut",
            }}
          />
        </div>

        {/* Main content */}
        <motion.div
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 0.5, ease: "easeOut" }}
          className="relative z-10 flex flex-col items-center"
        >
          {/* Logo with glow effect */}
          <motion.div
            animate={{ 
              y: [0, -12, 0],
            }}
            transition={{ 
              duration: 2.5,
              repeat: Infinity,
              ease: "easeInOut"
            }}
            className="relative mb-8"
          >
            {/* Outer glow ring */}
            <motion.div
              className="absolute -inset-4 rounded-full bg-orange-500/40 blur-xl"
              animate={{
                scale: [1, 1.2, 1],
                opacity: [0.4, 0.7, 0.4]
              }}
              transition={{
                duration: 2,
                repeat: Infinity,
                ease: "easeInOut"
              }}
            />
            
            {/* Inner glow */}
            <motion.div
              className="absolute -inset-2 rounded-full bg-amber-400/30 blur-lg"
              animate={{
                scale: [1.1, 1, 1.1],
                opacity: [0.3, 0.5, 0.3]
              }}
              transition={{
                duration: 1.8,
                repeat: Infinity,
                ease: "easeInOut"
              }}
            />
            
            {/* Logo image */}
            <div className="relative">
              <Image
                src="/logo.png"
                alt="Ponto da Resenha"
                width={140}
                height={140}
                className="h-36 w-36 rounded-full border-4 border-orange-500/80 shadow-2xl shadow-orange-500/40 object-cover"
                priority
              />
              {/* Shine effect */}
              <motion.div
                className="absolute inset-0 rounded-full bg-gradient-to-tr from-transparent via-white/20 to-transparent"
                animate={{
                  opacity: [0, 0.5, 0],
                  rotate: [0, 180, 360]
                }}
                transition={{
                  duration: 3,
                  repeat: Infinity,
                  ease: "linear"
                }}
              />
            </div>
          </motion.div>
          
          {/* Text */}
          <motion.div 
            className="flex flex-col items-center gap-2 text-center"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
          >
            <h2 className="text-2xl font-bold text-white drop-shadow-lg">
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
              <span className="text-sm font-semibold tracking-[0.3em] uppercase drop-shadow-md">
                {selectedOption === 'delivery' ? 'Modo Entrega' : 'Modo Presencial'}
              </span>
            </div>
          </motion.div>
          
          {/* Loading indicator */}
          <motion.div
            className="mt-10 flex flex-col items-center gap-4"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5 }}
          >
            {/* Progress bar */}
            <div className="relative h-1.5 w-56 overflow-hidden rounded-full bg-white/10 backdrop-blur-sm">
              <motion.div
                className="absolute inset-y-0 left-0 rounded-full bg-gradient-to-r from-orange-500 via-amber-400 to-orange-500"
                initial={{ width: "0%", x: "-100%" }}
                animate={{ 
                  width: "50%",
                  x: ["0%", "200%"]
                }}
                transition={{
                  duration: 1.2,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
              />
            </div>

            <p className="text-sm font-medium text-white/80">
              Preparando sua resenha...
            </p>
          </motion.div>
        </motion.div>

        {/* Decorative floating particles */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          {[...Array(6)].map((_, i) => (
            <motion.div
              key={i}
              className="absolute h-1 w-1 rounded-full bg-orange-500/60"
              style={{
                left: `${15 + i * 15}%`,
                top: `${20 + (i % 3) * 25}%`,
              }}
              animate={{
                y: [0, -30, 0],
                opacity: [0.3, 0.8, 0.3],
                scale: [1, 1.5, 1],
              }}
              transition={{
                duration: 2 + i * 0.3,
                repeat: Infinity,
                delay: i * 0.2,
                ease: "easeInOut",
              }}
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

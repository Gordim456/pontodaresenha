"use client"

import { motion } from 'framer-motion'
import { ChevronDown, MapPin, Clock, Star } from 'lucide-react'
import Image from 'next/image'

export function HeroSection() {
  const scrollToMenu = () => {
    const menuSection = document.getElementById('menu')
    if (menuSection) {
      menuSection.scrollIntoView({ behavior: 'smooth' })
    }
  }

  return (
    <section className="relative min-h-[85vh] sm:min-h-[90vh] w-full overflow-hidden">
      {/* Background image */}
      <div className="absolute inset-0">
        <Image
          src="/hero-bg.jpg"
          alt="Ambiente do bar"
          fill
          className="object-cover scale-105"
          priority
        />
        {/* Multiple overlays for depth */}
        <div className="absolute inset-0 bg-black/70" />
        <div className="absolute inset-0 bg-gradient-to-b from-black/50 via-transparent to-background" />
        <div className="absolute inset-0 bg-gradient-to-r from-primary/10 via-transparent to-primary/10" />
      </div>

      {/* Animated particles/orbs */}
      <div className="absolute inset-0 overflow-hidden">
        {[...Array(6)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute w-64 h-64 rounded-full bg-primary/10 blur-3xl"
            style={{
              left: `${20 + i * 15}%`,
              top: `${10 + (i % 3) * 30}%`,
            }}
            animate={{
              x: [0, 30, 0],
              y: [0, -20, 0],
              scale: [1, 1.2, 1],
              opacity: [0.3, 0.5, 0.3],
            }}
            transition={{
              duration: 8 + i * 2,
              repeat: Infinity,
              ease: "easeInOut",
              delay: i * 0.5,
            }}
          />
        ))}
      </div>

      {/* Content */}
      <div className="relative z-10 flex h-full min-h-[85vh] sm:min-h-[90vh] flex-col items-center justify-center px-4">
        {/* Logo container with animated rings */}
        <motion.div
          initial={{ opacity: 0, scale: 0.5 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="relative"
        >
          {/* Outer animated ring */}
          <motion.div
            className="absolute -inset-6 rounded-full border-2 border-primary/30"
            animate={{ rotate: 360 }}
            transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
          />
          
          {/* Middle pulsing glow */}
          <motion.div
            className="absolute -inset-8 rounded-full bg-primary/20 blur-3xl"
            animate={{ opacity: [0.3, 0.6, 0.3], scale: [0.9, 1.1, 0.9] }}
            transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
          />
          
          {/* Inner glow */}
          <motion.div
            className="absolute -inset-3 rounded-full bg-gradient-to-r from-primary/40 via-amber-500/40 to-primary/40 blur-xl"
            animate={{ opacity: [0.5, 0.8, 0.5] }}
            transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
          />
          
          {/* Logo image - rounded */}
          <div className="relative h-32 w-32 sm:h-44 sm:w-44 lg:h-52 lg:w-52 rounded-full overflow-hidden border-4 border-primary/60 shadow-2xl shadow-primary/40">
            <Image
              src="/logo.png"
              alt="Ponto da Resenha"
              fill
              className="object-cover"
            />
          </div>
          
          {/* Sparkle decorations */}
          <motion.div
            className="absolute -top-2 -right-2 w-4 h-4 bg-primary rounded-full"
            animate={{ scale: [1, 1.5, 1], opacity: [0.7, 1, 0.7] }}
            transition={{ duration: 2, repeat: Infinity }}
          />
          <motion.div
            className="absolute -bottom-1 -left-3 w-3 h-3 bg-amber-400 rounded-full"
            animate={{ scale: [1, 1.3, 1], opacity: [0.6, 1, 0.6] }}
            transition={{ duration: 2.5, repeat: Infinity, delay: 0.5 }}
          />
        </motion.div>

        {/* Title */}
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3, duration: 0.6 }}
          className="mt-8 text-center font-bold text-4xl sm:text-5xl lg:text-7xl text-white tracking-tight"
        >
          Ponto da{' '}
          <span className="bg-gradient-to-r from-primary via-amber-400 to-primary bg-clip-text text-transparent">
            Resenha
          </span>
        </motion.h1>

        {/* Subtitle with decorative lines */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.45, duration: 0.6 }}
          className="mt-4 flex items-center gap-4"
        >
          <div className="h-px w-12 lg:w-20 bg-gradient-to-r from-transparent to-primary" />
          <span className="text-primary text-base sm:text-lg lg:text-xl font-semibold tracking-[0.3em] uppercase">
            Petiscaria
          </span>
          <div className="h-px w-12 lg:w-20 bg-gradient-to-l from-transparent to-primary" />
        </motion.div>

        {/* Info badges */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6, duration: 0.6 }}
          className="mt-8 flex flex-wrap items-center justify-center gap-3 sm:gap-4"
        >
          <div className="flex items-center gap-2 rounded-full bg-white/10 backdrop-blur-sm px-4 py-2 border border-white/10">
            <MapPin className="h-4 w-4 text-primary" />
            <span className="text-sm text-white/90">Planalto Verde</span>
          </div>
          <div className="flex items-center gap-2 rounded-full bg-white/10 backdrop-blur-sm px-4 py-2 border border-white/10">
            <Clock className="h-4 w-4 text-primary" />
            <span className="text-sm text-white/90">Seg-Dom 18h-00h</span>
          </div>
          <div className="flex items-center gap-2 rounded-full bg-white/10 backdrop-blur-sm px-4 py-2 border border-white/10">
            <Star className="h-4 w-4 text-primary fill-primary" />
            <span className="text-sm text-white/90">4.9 Avaliacao</span>
          </div>
        </motion.div>

        {/* CTA Button */}
        <motion.button
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.75, duration: 0.6 }}
          onClick={scrollToMenu}
          className="mt-10 group relative overflow-hidden rounded-full bg-gradient-to-r from-primary to-amber-500 px-8 py-4 font-bold text-primary-foreground shadow-xl shadow-primary/30 transition-all hover:shadow-2xl hover:shadow-primary/40"
        >
          <span className="relative z-10 flex items-center gap-2 text-lg">
            Ver Cardapio
            <ChevronDown className="h-5 w-5 group-hover:translate-y-1 transition-transform" />
          </span>
          {/* Shine effect */}
          <div className="absolute inset-0 translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-700 bg-gradient-to-r from-transparent via-white/20 to-transparent skew-x-12" />
        </motion.button>

        {/* Scroll indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1, duration: 0.5 }}
          className="absolute bottom-8 flex flex-col items-center gap-2"
        >
          <motion.div
            animate={{ y: [0, 8, 0] }}
            transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
            className="flex flex-col items-center text-white/50"
          >
            <span className="text-xs tracking-[0.2em] uppercase mb-2">Deslize</span>
            <ChevronDown className="h-5 w-5" />
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}

"use client"

import { motion } from 'framer-motion'
import { ChevronDown, MapPin, Clock } from 'lucide-react'
import Image from 'next/image'

export function HeroSection() {
  const scrollToMenu = () => {
    const menuSection = document.getElementById('menu')
    if (menuSection) {
      menuSection.scrollIntoView({ behavior: 'smooth' })
    }
  }

  return (
    <section className="relative min-h-screen w-full overflow-hidden bg-black">
      {/* Background image with overlay */}
      <div className="absolute inset-0">
        <Image
          src="/hero-bg.jpg"
          alt="Ambiente do bar"
          fill
          className="object-cover opacity-40"
          priority
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black via-black/50 to-transparent" />
      </div>

      {/* Content */}
      <div className="relative z-10 flex min-h-screen flex-col items-center justify-center px-6">
        
        {/* Logo circular */}
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="relative"
        >
          {/* Glow behind logo */}
          <div className="absolute -inset-4 rounded-full bg-primary/30 blur-2xl" />
          
          {/* Logo */}
          <div className="relative h-36 w-36 sm:h-44 sm:w-44 lg:h-56 lg:w-56 rounded-full overflow-hidden ring-4 ring-primary/50 shadow-2xl shadow-primary/30">
            <Image
              src="/logo.png"
              alt="Ponto da Resenha"
              fill
              className="object-cover"
            />
          </div>
        </motion.div>

        {/* Title */}
        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3, duration: 0.6 }}
          className="mt-8 text-center"
        >
          <span className="block font-bold text-4xl sm:text-5xl lg:text-6xl text-white">
            Ponto da
          </span>
          <span className="block font-bold text-5xl sm:text-6xl lg:text-7xl text-primary mt-1">
            Resenha
          </span>
        </motion.h1>

        {/* Subtitle */}
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5, duration: 0.6 }}
          className="mt-4 text-lg sm:text-xl text-primary/80 font-medium tracking-[0.3em] uppercase"
        >
          Petiscaria
        </motion.p>

        {/* Info badges */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.7, duration: 0.6 }}
          className="mt-8 flex flex-wrap items-center justify-center gap-4"
        >
          <div className="flex items-center gap-2 text-white/70">
            <MapPin className="h-4 w-4 text-primary" />
            <span className="text-sm">Planalto Verde</span>
          </div>
          <div className="h-4 w-px bg-white/20" />
          <div className="flex items-center gap-2 text-white/70">
            <Clock className="h-4 w-4 text-primary" />
            <span className="text-sm">Seg-Dom 18h-00h</span>
          </div>
        </motion.div>

        {/* CTA Button */}
        <motion.button
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.9, duration: 0.6 }}
          onClick={scrollToMenu}
          className="mt-12 group flex items-center gap-2 rounded-full bg-primary px-8 py-4 font-bold text-lg text-primary-foreground shadow-lg shadow-primary/30 transition-all hover:bg-primary/90 hover:shadow-xl hover:shadow-primary/40"
        >
          Ver Cardapio
          <ChevronDown className="h-5 w-5 transition-transform group-hover:translate-y-1" />
        </motion.button>

        {/* Scroll indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.2, duration: 0.5 }}
          className="absolute bottom-10 left-1/2 -translate-x-1/2"
        >
          <motion.div
            animate={{ y: [0, 8, 0] }}
            transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
            className="text-white/40"
          >
            <ChevronDown className="h-6 w-6" />
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}

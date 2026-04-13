"use client"

import { motion } from 'framer-motion'
import { ChevronDown } from 'lucide-react'
import Image from 'next/image'

export function HeroSection() {
  const scrollToMenu = () => {
    const menuSection = document.getElementById('menu')
    if (menuSection) {
      menuSection.scrollIntoView({ behavior: 'smooth' })
    }
  }

  return (
    <section className="relative h-[70vh] sm:h-[80vh] w-full overflow-hidden">
      {/* Background image with blur */}
      <div className="absolute inset-0">
        <Image
          src="/hero-bg.jpg"
          alt="Ambiente do bar"
          fill
          className="object-cover blur-[2px] scale-105"
          priority
        />
        {/* Dark overlay */}
        <div className="absolute inset-0 bg-black/60" />
        {/* Gradient overlay */}
        <div className="absolute inset-0 bg-gradient-to-b from-black/30 via-transparent to-background" />
      </div>

      {/* Content */}
      <div className="relative z-10 flex h-full flex-col items-center justify-center px-4">
        {/* Logo container with glow */}
        <motion.div
          initial={{ opacity: 0, scale: 0.5 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
          className="relative"
        >
          {/* Outer glow ring */}
          <motion.div
            className="absolute -inset-4 rounded-full bg-primary/20 blur-2xl"
            animate={{ opacity: [0.4, 0.7, 0.4], scale: [1, 1.1, 1] }}
            transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
          />
          
          {/* Logo image - rounded */}
          <div className="relative h-28 w-28 sm:h-36 sm:w-36 rounded-full overflow-hidden border-4 border-primary/50 shadow-2xl shadow-primary/30">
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
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2, duration: 0.5 }}
          className="mt-5 text-center font-serif text-3xl sm:text-4xl lg:text-5xl font-bold text-white"
        >
          Ponto da Resenha
        </motion.h1>

        {/* Subtitle with decorative lines */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.35, duration: 0.5 }}
          className="mt-2 flex items-center gap-3"
        >
          <div className="h-px w-8 bg-gradient-to-r from-transparent to-primary/60" />
          <span className="text-primary text-sm sm:text-base font-semibold tracking-[0.25em] uppercase">
            Petiscaria
          </span>
          <div className="h-px w-8 bg-gradient-to-l from-transparent to-primary/60" />
        </motion.div>

        {/* Scroll indicator */}
        <motion.button
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.6, duration: 0.5 }}
          onClick={scrollToMenu}
          className="absolute bottom-8 flex flex-col items-center gap-1 text-white/70 hover:text-primary transition-colors"
        >
          <span className="text-xs font-medium tracking-widest uppercase">Cardapio</span>
          <motion.div
            animate={{ y: [0, 6, 0] }}
            transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
          >
            <ChevronDown className="h-5 w-5" />
          </motion.div>
        </motion.button>
      </div>
    </section>
  )
}

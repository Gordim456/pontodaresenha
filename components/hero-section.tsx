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
    <section className="relative h-[100dvh] w-full overflow-hidden">
      {/* Background image with blur */}
      <div className="absolute inset-0">
        <Image
          src="/hero-bg.jpg"
          alt="Ambiente do bar"
          fill
          className="object-cover"
          priority
        />
        {/* Blur overlay */}
        <div className="absolute inset-0 backdrop-blur-sm bg-black/50" />
        {/* Gradient overlay */}
        <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-transparent to-black/70" />
      </div>

      {/* Content */}
      <div className="relative z-10 flex h-full flex-col items-center justify-center px-4">
        {/* Logo */}
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="relative mb-6"
        >
          {/* Glow behind logo */}
          <motion.div
            className="absolute inset-0 rounded-full bg-primary/30 blur-3xl"
            animate={{ opacity: [0.3, 0.6, 0.3], scale: [1, 1.2, 1] }}
            transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
          />
          <Image
            src="/logo.png"
            alt="Ponto da Resenha"
            width={180}
            height={180}
            className="relative h-36 w-36 sm:h-44 sm:w-44 lg:h-52 lg:w-52 object-contain drop-shadow-2xl"
          />
        </motion.div>

        {/* Title */}
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3, duration: 0.6 }}
          className="text-center font-serif text-4xl sm:text-5xl lg:text-6xl font-bold text-white drop-shadow-lg"
        >
          Ponto da Resenha
        </motion.h1>

        {/* Subtitle */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5, duration: 0.6 }}
          className="mt-2 text-primary text-lg sm:text-xl lg:text-2xl font-semibold tracking-[0.3em] uppercase"
        >
          Petiscaria
        </motion.p>

        {/* Tagline */}
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.7, duration: 0.6 }}
          className="mt-6 text-center text-white/80 text-base sm:text-lg max-w-md"
        >
          O melhor lugar para a sua resenha
        </motion.p>

        {/* CTA Button */}
        <motion.button
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.9, duration: 0.6 }}
          onClick={scrollToMenu}
          className="mt-10 flex flex-col items-center gap-2 text-white/90 hover:text-primary transition-colors"
        >
          <span className="text-sm font-medium tracking-wide uppercase">Ver Cardapio</span>
          <motion.div
            animate={{ y: [0, 8, 0] }}
            transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
          >
            <ChevronDown className="h-6 w-6" />
          </motion.div>
        </motion.button>
      </div>

      {/* Bottom gradient fade */}
      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-background to-transparent" />
    </section>
  )
}

"use client"

import { motion } from 'framer-motion'
import Image from 'next/image'

export function LoadingScreen() {
  return (
    <motion.div
      initial={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.6 }}
      className="fixed inset-0 z-50 flex flex-col items-center justify-center overflow-hidden"
    >
      {/* Background image with blur */}
      <div className="absolute inset-0">
        <Image
          src="/bg-loading.png"
          alt=""
          fill
          className="object-cover blur-sm brightness-50"
          priority
        />
        {/* Dark overlay for better contrast */}
        <div className="absolute inset-0 bg-background/60" />
      </div>

      {/* Animated glow circles */}
      <div className="absolute inset-0 overflow-hidden">
        <motion.div
          className="absolute left-1/2 top-1/2 h-[500px] w-[500px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-primary/20 blur-3xl"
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
            className="absolute -inset-4 rounded-full bg-primary/40 blur-xl"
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
              className="h-36 w-36 rounded-full border-4 border-primary/80 shadow-2xl shadow-primary/40 object-cover"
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
          <h1 className="font-serif text-4xl font-bold text-foreground drop-shadow-lg">
            Ponto da Resenha
          </h1>
          <p className="text-base font-semibold tracking-[0.3em] uppercase text-primary drop-shadow-md">
            Petiscaria
          </p>
        </motion.div>
        
        {/* Loading indicator */}
        <motion.div
          className="mt-10 flex flex-col items-center gap-4"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
        >
          {/* Progress bar container */}
          <div className="relative h-1.5 w-56 overflow-hidden rounded-full bg-secondary/50 backdrop-blur-sm">
            <motion.div
              className="absolute inset-y-0 left-0 rounded-full bg-gradient-to-r from-primary via-amber-400 to-primary"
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

          <p className="text-sm font-medium text-foreground/80">
            Preparando sua resenha...
          </p>
        </motion.div>
      </motion.div>

      {/* Decorative floating particles */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {[...Array(6)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute h-1 w-1 rounded-full bg-primary/60"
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

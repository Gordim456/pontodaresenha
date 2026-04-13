"use client"

import { motion } from 'framer-motion'
import { MessageCircle } from 'lucide-react'
import { useStore } from '@/lib/store'

export function WhatsAppButton() {
  const { whatsappNumber } = useStore()
  
  const handleClick = () => {
    const message = 'Ola! Gostaria de fazer um pedido.'
    const whatsappUrl = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`
    window.location.href = whatsappUrl
  }

  return (
    <motion.button
      onClick={handleClick}
      initial={{ scale: 0, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      transition={{ delay: 1, type: 'spring', stiffness: 200 }}
      whileHover={{ scale: 1.1 }}
      whileTap={{ scale: 0.9 }}
      className="fixed bottom-6 right-6 z-40 flex h-14 w-14 items-center justify-center rounded-full bg-green-500 text-white shadow-lg shadow-green-500/30 transition-shadow hover:shadow-xl hover:shadow-green-500/40"
    >
      <MessageCircle className="h-6 w-6" />
    </motion.button>
  )
}

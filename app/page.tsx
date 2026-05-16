"use client"

import { useState, useEffect } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Instagram } from 'lucide-react'
import { StoreProvider } from '@/lib/store'
import { LoadingScreen } from '@/components/loading-screen'
import { Header } from '@/components/header'
import { CategoryFilter } from '@/components/category-filter'
import { ProductGrid } from '@/components/product-grid'
import { CartDrawer } from '@/components/cart-drawer'
import { CheckoutModal } from '@/components/checkout-modal'
import { WhatsAppButton } from '@/components/whatsapp-button'
import { AdminPanel } from '@/components/admin-panel'
import { LocationSection } from '@/components/location-section'
import { HeroSection } from '@/components/hero-section'
import { WelcomeScreen } from '@/components/welcome-screen'
import { useStore } from '@/lib/store'

function CatalogContent() {
  const [showWelcome, setShowWelcome] = useState(true)
  const [isLoading, setIsLoading] = useState(true)
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null)
  const [isCartOpen, setIsCartOpen] = useState(false)
  const [isCheckoutOpen, setIsCheckoutOpen] = useState(false)
  const [isAdminOpen, setIsAdminOpen] = useState(false)
  const [orderMode, setOrderMode] = useState<'delivery' | 'local'>('delivery')

  const handleWelcomeSelect = (option: 'delivery' | 'local') => {
    setOrderMode(option)
    setShowWelcome(false)
  }

  useEffect(() => {
    // Sempre rolar para o topo quando a pagina carregar
    window.scrollTo(0, 0)
    
    const timer = setTimeout(() => {
      setIsLoading(false)
    }, 2500)
    return () => clearTimeout(timer)
  }, [])

  const handleCheckout = () => {
    setIsCartOpen(false)
    setIsCheckoutOpen(true)
  }

  const handleAdminOpen = () => {
    setIsAdminOpen(true)
  }

  // Show welcome screen first
  if (showWelcome) {
    return <WelcomeScreen onSelectOption={handleWelcomeSelect} />
  }

  return (
    <>
      <AnimatePresence>
        {isLoading && <LoadingScreen />}
      </AnimatePresence>

      <div className="min-h-screen bg-background">
        {/* Hero Section - full screen intro */}
        <HeroSection />

        {/* Sticky Header - appears after scrolling past hero */}
        <Header 
          onCartClick={() => setIsCartOpen(true)} 
          onLogoDoubleClick={handleAdminOpen}
        />
        
        <main id="menu" className="mx-auto max-w-[1600px] px-4 pt-6 pb-10 lg:px-8 lg:pt-10 lg:pb-16">
          <CategoryFilter 
            selectedCategory={selectedCategory} 
            onSelectCategory={setSelectedCategory} 
          />
          
          <ProductGrid selectedCategory={selectedCategory} />
          
          <LocationSection />
        </main>

        <footer className="relative border-t border-border/50 bg-card py-10 lg:py-16 overflow-hidden">
          {/* Background decoration */}
          <div className="absolute inset-0 pointer-events-none">
            <div className="absolute left-1/4 top-0 h-32 w-32 lg:h-64 lg:w-64 rounded-full bg-primary/5 blur-3xl" />
            <div className="absolute right-1/4 bottom-0 h-32 w-32 lg:h-64 lg:w-64 rounded-full bg-amber-500/5 blur-3xl" />
          </div>

          <div className="relative mx-auto max-w-[1600px] px-4 lg:px-8">
            {/* Desktop: 3 column layout */}
            <div className="hidden lg:grid lg:grid-cols-3 lg:gap-12 lg:mb-12">
              {/* Brand */}
              <div className="flex flex-col items-start">
                <p className="font-serif text-2xl font-bold text-foreground">Ponto da Resenha</p>
                <p className="text-primary text-sm font-semibold tracking-[0.15em] uppercase mt-1">Petiscaria</p>
                <p className="mt-4 text-muted-foreground max-w-xs">
                  O melhor lugar para a sua resenha. Bebidas geladas, petiscos deliciosos e ambiente acolhedor.
                </p>
              </div>

              {/* Links */}
              <div className="flex flex-col items-center">
                <p className="font-semibold text-foreground mb-4">Links</p>
                <nav className="flex flex-col items-center gap-2">
                  <a href="#" className="text-muted-foreground hover:text-primary transition-colors">Cardapio</a>
                  <a href="https://maps.google.com" target="_blank" rel="noopener noreferrer" className="text-muted-foreground hover:text-primary transition-colors">Localizacao</a>
                  <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" className="text-muted-foreground hover:text-primary transition-colors">Instagram</a>
                  <a href="tel:+5500000000000" className="text-muted-foreground hover:text-primary transition-colors">Contato</a>
                </nav>
              </div>

              {/* Developer */}
              <div className="flex flex-col items-end">
                <p className="text-sm text-muted-foreground/70 mb-3">Desenvolvido por</p>
                <motion.a
                  href="https://www.instagram.com/gv_software/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-center gap-2 rounded-full bg-gradient-to-r from-purple-500/10 via-pink-500/10 to-orange-500/10 px-5 py-2.5 transition-all hover:from-purple-500/20 hover:via-pink-500/20 hover:to-orange-500/20"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.98 }}
                >
                  <div className="flex h-7 w-7 items-center justify-center rounded-full bg-gradient-to-br from-purple-500 via-pink-500 to-orange-500">
                    <Instagram className="h-4 w-4 text-white" />
                  </div>
                  <span className="bg-gradient-to-r from-purple-400 via-pink-400 to-orange-400 bg-clip-text text-sm font-semibold text-transparent">
                    @gv_software
                  </span>
                </motion.a>
              </div>
            </div>

            {/* Mobile: centered layout */}
            <div className="lg:hidden text-center mb-8">
              <motion.p 
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="font-serif text-xl font-bold text-foreground"
              >
                Ponto da Resenha
              </motion.p>
              <motion.p 
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true }}
                transition={{ delay: 0.1 }}
                className="text-primary text-xs font-semibold tracking-[0.2em] uppercase mt-1"
              >
                Petiscaria
              </motion.p>
              <motion.p 
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true }}
                transition={{ delay: 0.2 }}
                className="mt-3 text-sm text-muted-foreground"
              >
                O melhor lugar para a sua resenha
              </motion.p>
            </div>

            {/* Mobile divider */}
            <motion.div 
              initial={{ scaleX: 0 }}
              whileInView={{ scaleX: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.3 }}
              className="lg:hidden mx-auto mb-6 h-px w-32 bg-gradient-to-r from-transparent via-primary/50 to-transparent"
            />

            {/* Mobile developer credits */}
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.4 }}
              className="lg:hidden flex flex-col items-center gap-3"
            >
              <p className="text-xs text-muted-foreground/70">Desenvolvido por</p>
              <motion.a
                href="https://www.instagram.com/gv_software/"
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center gap-2 rounded-full bg-gradient-to-r from-purple-500/10 via-pink-500/10 to-orange-500/10 px-4 py-2 transition-all hover:from-purple-500/20 hover:via-pink-500/20 hover:to-orange-500/20"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.98 }}
              >
                <div className="flex h-6 w-6 items-center justify-center rounded-full bg-gradient-to-br from-purple-500 via-pink-500 to-orange-500">
                  <Instagram className="h-3.5 w-3.5 text-white" />
                </div>
                <span className="bg-gradient-to-r from-purple-400 via-pink-400 to-orange-400 bg-clip-text text-sm font-semibold text-transparent">
                  @gv_software
                </span>
              </motion.a>
            </motion.div>

            {/* Divider for desktop */}
            <div className="hidden lg:block h-px w-full bg-border/50 mb-8" />

            {/* Copyright and legal */}
            <motion.div
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.5 }}
              className="mt-8 lg:mt-0 flex flex-col lg:flex-row lg:justify-between items-center gap-2"
            >
              <p className="text-xs text-muted-foreground/60">
                © {new Date().getFullYear()} Ponto da Resenha. Todos os direitos reservados.
              </p>
              <p className="text-[10px] lg:text-xs text-muted-foreground/40">
                Beba com moderacao. Proibido para menores de 18 anos.
              </p>
            </motion.div>
          </div>
        </footer>

        <CartDrawer 
          isOpen={isCartOpen} 
          onClose={() => setIsCartOpen(false)}
          onCheckout={handleCheckout}
        />

        <CheckoutModal 
          isOpen={isCheckoutOpen} 
          onClose={() => setIsCheckoutOpen(false)}
          defaultOrderType={orderMode === 'delivery' ? 'delivery' : 'local'}
        />

        <AdminPanel 
          isOpen={isAdminOpen} 
          onClose={() => setIsAdminOpen(false)} 
        />

        <WhatsAppButton />
      </div>
    </>
  )
}

export default function Home() {
  return (
    <StoreProvider>
      <CatalogContent />
    </StoreProvider>
  )
}

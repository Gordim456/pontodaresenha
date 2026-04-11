"use client"

import { useState, useEffect } from 'react'
import { AnimatePresence } from 'framer-motion'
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

function CatalogContent() {
  const [isLoading, setIsLoading] = useState(true)
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null)
  const [isCartOpen, setIsCartOpen] = useState(false)
  const [isCheckoutOpen, setIsCheckoutOpen] = useState(false)
  const [isAdminOpen, setIsAdminOpen] = useState(false)

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsLoading(false)
    }, 2000)
    return () => clearTimeout(timer)
  }, [])

  const handleCheckout = () => {
    setIsCartOpen(false)
    setIsCheckoutOpen(true)
  }

  const handleAdminOpen = () => {
    setIsAdminOpen(true)
  }

  return (
    <>
      <AnimatePresence>
        {isLoading && <LoadingScreen />}
      </AnimatePresence>

      <div className="min-h-screen bg-background">
        <Header 
          onCartClick={() => setIsCartOpen(true)} 
          onLogoDoubleClick={handleAdminOpen}
        />
        
        <main className="mx-auto max-w-7xl px-4 py-6">
          <CategoryFilter 
            selectedCategory={selectedCategory} 
            onSelectCategory={setSelectedCategory} 
          />
          
          <ProductGrid selectedCategory={selectedCategory} />
          
          <LocationSection />
        </main>

        <footer className="border-t border-border bg-card py-6">
          <div className="mx-auto max-w-7xl px-4 text-center">
            <p className="text-sm text-muted-foreground">
              © 2024 Premium Drinks. Todos os direitos reservados.
            </p>
            <p className="mt-1 text-xs text-muted-foreground">
              Beba com moderação. Proibido para menores de 18 anos.
            </p>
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

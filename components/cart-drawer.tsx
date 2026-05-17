"use client"

import { motion, AnimatePresence } from 'framer-motion'
import { X, Minus, Plus, Trash2, ShoppingBag, Wine } from 'lucide-react'
import Image from 'next/image'
import { useStore } from '@/lib/store'
import { Button } from '@/components/ui/button'
import { ScrollArea } from '@/components/ui/scroll-area'

interface CartDrawerProps {
  isOpen: boolean
  onClose: () => void
  onCheckout: () => void
}

export function CartDrawer({ isOpen, onClose, onCheckout }: CartDrawerProps) {
  const { cart, cartTotal, removeFromCart, updateQuantity } = useStore()

  const formatPrice = (price: number) => {
    return new Intl.NumberFormat('pt-BR', {
      style: 'currency',
      currency: 'BRL'
    }).format(price)
  }

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 z-50 bg-background/80 backdrop-blur-sm"
          />
          
          <motion.div
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', damping: 25, stiffness: 200 }}
            className="fixed bottom-0 right-0 top-0 z-50 flex h-full w-full max-w-md lg:max-w-lg flex-col overflow-hidden border-l border-border bg-background shadow-2xl"
          >
            {/* Header */}
            <div className="flex shrink-0 items-center justify-between border-b border-border p-4 lg:p-6">
              <div className="flex items-center gap-3 lg:gap-4">
                <div className="flex h-10 w-10 lg:h-12 lg:w-12 items-center justify-center rounded-full bg-primary/10">
                  <ShoppingBag className="h-5 w-5 lg:h-6 lg:w-6 text-primary" />
                </div>
                <div>
                  <h2 className="font-serif text-lg lg:text-xl font-semibold text-foreground">
                    Seu Carrinho
                  </h2>
                  <p className="text-sm text-muted-foreground">
                    {cart.length} {cart.length === 1 ? 'item' : 'itens'}
                  </p>
                </div>
              </div>
              <Button
                variant="ghost"
                size="icon"
                onClick={onClose}
                className="rounded-full h-10 w-10"
              >
                <X className="h-5 w-5" />
              </Button>
            </div>

            {cart.length === 0 ? (
              <div className="flex flex-1 flex-col items-center justify-center gap-4 p-6 lg:p-10">
                <motion.div
                  animate={{ 
                    rotate: [0, 10, -10, 0],
                    y: [0, -5, 0]
                  }}
                  transition={{ 
                    duration: 2,
                    repeat: Infinity,
                    ease: "easeInOut"
                  }}
                >
                  <Wine className="h-16 w-16 lg:h-24 lg:w-24 text-muted-foreground/50" />
                </motion.div>
                <div className="text-center">
                  <p className="text-lg font-medium text-foreground mb-1">Carrinho vazio</p>
                  <p className="text-sm text-muted-foreground">
                    Adicione produtos para continuar
                  </p>
                </div>
                <Button variant="outline" onClick={onClose} className="mt-2">
                  Continuar comprando
                </Button>
              </div>
            ) : (
              <>
                <ScrollArea className="min-h-0 flex-1 p-4 lg:p-6">
                  <div className="flex flex-col gap-4">
                    <AnimatePresence mode="popLayout">
                      {cart.map((item) => {
                        const cartItemId = item.selectedSize ? `${item.id}-${item.selectedSize}` : item.id
                        return (
                        <motion.div
                          key={cartItemId}
                          layout
                          initial={{ opacity: 0, x: 20 }}
                          animate={{ opacity: 1, x: 0 }}
                          exit={{ opacity: 0, x: -20 }}
                          className="flex gap-3 lg:gap-4 rounded-xl border border-border bg-card p-3 lg:p-4"
                        >
                          {/* Product image */}
                          <div className="relative flex h-16 w-16 lg:h-20 lg:w-20 shrink-0 items-center justify-center rounded-lg bg-secondary overflow-hidden">
                            {item.image ? (
                              <Image
                                src={item.image}
                                alt={item.name}
                                fill
                                className="object-cover"
                              />
                            ) : (
                              <Wine className="h-8 w-8 lg:h-10 lg:w-10 text-primary/50" />
                            )}
                          </div>
                          
                          <div className="flex flex-1 flex-col justify-between">
                            <div>
                              <h3 className="font-medium text-card-foreground line-clamp-1 lg:text-lg">
                                {item.name}
                                {item.selectedSize && (
                                  <span className="ml-1.5 text-xs font-normal text-muted-foreground">
                                    ({item.selectedSize})
                                  </span>
                                )}
                              </h3>
                              <p className="text-sm lg:text-base text-primary font-semibold">
                                {formatPrice(item.unitPrice)}
                              </p>
                            </div>
                            
                            <div className="flex items-center justify-between">
                              <div className="flex items-center gap-2 lg:gap-3">
                                <Button
                                  variant="outline"
                                  size="icon"
                                  className="h-8 w-8 lg:h-9 lg:w-9 rounded-full"
                                  onClick={() => updateQuantity(cartItemId, item.quantity - 1)}
                                >
                                  <Minus className="h-3 w-3 lg:h-4 lg:w-4" />
                                </Button>
                                <span className="w-8 text-center text-sm lg:text-base font-semibold">
                                  {item.quantity}
                                </span>
                                <Button
                                  variant="outline"
                                  size="icon"
                                  className="h-8 w-8 lg:h-9 lg:w-9 rounded-full"
                                  onClick={() => updateQuantity(cartItemId, item.quantity + 1)}
                                >
                                  <Plus className="h-3 w-3 lg:h-4 lg:w-4" />
                                </Button>
                              </div>
                              
                              <div className="flex items-center gap-3">
                                <span className="hidden sm:block text-sm font-semibold text-foreground">
                                  {formatPrice(item.unitPrice * item.quantity)}
                                </span>
                                <Button
                                  variant="ghost"
                                  size="icon"
                                  className="h-8 w-8 text-destructive hover:bg-destructive/10 hover:text-destructive"
                                  onClick={() => removeFromCart(cartItemId)}
                                >
                                  <Trash2 className="h-4 w-4" />
                                </Button>
                              </div>
                            </div>
                          </div>
                        </motion.div>
                        )
                      })}
                    </AnimatePresence>
                  </div>
                </ScrollArea>

                {/* Footer */}
                <div className="shrink-0 border-t border-border p-4 lg:p-6 bg-card/50">
                  <div className="mb-4 lg:mb-6 flex items-center justify-between">
                    <div>
                      <span className="text-sm text-muted-foreground">Total do pedido</span>
                      <p className="text-2xl lg:text-3xl font-bold text-primary">
                        {formatPrice(cartTotal)}
                      </p>
                    </div>
                    <div className="text-right">
                      <span className="text-xs text-muted-foreground">
                        {cart.reduce((sum, item) => sum + item.quantity, 0)} itens
                      </span>
                    </div>
                  </div>
                  
                  <motion.div whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}>
                    <Button
                      className="w-full gap-2 bg-primary text-primary-foreground shadow-xl shadow-primary/25 hover:bg-primary/90 h-12 lg:h-14 text-base lg:text-lg font-semibold"
                      onClick={onCheckout}
                    >
                      <ShoppingBag className="h-5 w-5" />
                      Finalizar Pedido
                    </Button>
                  </motion.div>
                </div>
              </>
            )}
          </motion.div>
        </>
      )}
    </AnimatePresence>
  )
}

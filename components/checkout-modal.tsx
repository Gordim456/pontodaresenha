"use client"

import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { 
  X, 
  Truck, 
  Store, 
  Utensils, 
  Banknote, 
  CreditCard, 
  QrCode,
  MessageCircle,
  CheckCircle,
  AlertCircle,
  XCircle
} from 'lucide-react'
import { useStore, Order } from '@/lib/store'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { cn } from '@/lib/utils'

interface CheckoutModalProps {
  isOpen: boolean
  onClose: () => void
  defaultOrderType?: 'delivery' | 'local'
}

type OrderType = 'delivery' | 'pickup' | 'local'
type PaymentMethod = 'cash' | 'card' | 'pix'

export function CheckoutModal({ isOpen, onClose, defaultOrderType = 'delivery' }: CheckoutModalProps) {
  const { cart, cartTotal, clearCart, addOrder, addCustomer, whatsappNumber, deliveryFee } = useStore()
  
  const [step, setStep] = useState(1)
  const [orderType, setOrderType] = useState<OrderType>(defaultOrderType)
  
  // Sincroniza orderType quando o modal abre ou defaultOrderType muda
  useEffect(() => {
    if (isOpen) {
      setOrderType(defaultOrderType)
    }
  }, [isOpen, defaultOrderType])
  
  // Calcula total com taxa de entrega
  const finalTotal = orderType === 'delivery' ? cartTotal + deliveryFee : cartTotal
  const [paymentMethod, setPaymentMethod] = useState<PaymentMethod>('pix')
  const [cashAmount, setCashAmount] = useState('')
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    address: '',
    addressComplement: '',
  })

  const formatPrice = (price: number) => {
    return new Intl.NumberFormat('pt-BR', {
      style: 'currency',
      currency: 'BRL'
    }).format(price)
  }

  const orderTypes = [
    { value: 'delivery' as const, label: 'Entrega', icon: Truck },
    { value: 'pickup' as const, label: 'Retirar', icon: Store },
    { value: 'local' as const, label: 'Consumir aqui', icon: Utensils },
  ]

  const paymentMethods = [
    { value: 'pix' as const, label: 'Pix', icon: QrCode },
    { value: 'card' as const, label: 'Cartão', icon: CreditCard },
    { value: 'cash' as const, label: 'Dinheiro', icon: Banknote },
  ]

  const cashAmountNum = parseFloat(cashAmount) || 0
  const changeStatus = cashAmountNum === 0 
    ? null 
    : cashAmountNum === finalTotal 
      ? 'exact' 
      : cashAmountNum > finalTotal 
        ? 'change' 
        : 'insufficient'

  const buildWhatsAppMessage = () => {
    const orderTypeLabels = { delivery: 'Entrega', pickup: 'Retirar na loja', local: 'Consumir no local' }
    const paymentLabels = { pix: 'Pix', card: 'Cartao', cash: 'Dinheiro' }

    let message = `*NOVO PEDIDO - Ponto da Resenha*\n\n`
    if (formData.name) message += `*Cliente:* ${formData.name}\n`
    if (formData.phone) message += `*Telefone:* ${formData.phone}\n`
    message += '\n*Itens:*\n'
    cart.forEach(item => {
      const sizeSuffix = item.selectedSize ? ` (${item.selectedSize})` : ''
      message += `• ${item.quantity}x ${item.name}${sizeSuffix} - ${formatPrice(item.unitPrice * item.quantity)}\n`
    })
    message += `\n*Subtotal:* ${formatPrice(cartTotal)}\n`
    if (orderType === 'delivery' && deliveryFee > 0) {
      message += `*Taxa de entrega:* ${formatPrice(deliveryFee)}\n`
    }
    message += `*TOTAL:* ${formatPrice(finalTotal)}\n\n`
    message += `*Tipo:* ${orderTypeLabels[orderType]}\n`
    if (orderType === 'delivery' && formData.address) {
      message += `*Endereco:* ${formData.address}`
      if (formData.addressComplement) message += ` - ${formData.addressComplement}`
      message += '\n'
    }
    message += `*Pagamento:* ${paymentLabels[paymentMethod]}\n`
    if (paymentMethod === 'cash' && cashAmountNum > 0) {
      message += `*Pagando com:* ${formatPrice(cashAmountNum)}\n`
      if (changeStatus === 'exact') message += `Sem troco\n`
      else if (changeStatus === 'change') message += `*Troco:* ${formatPrice(cashAmountNum - finalTotal)}\n`
    }
    return message
  }

  const handleConfirm = () => {
    const orderId = Date.now().toString()
    const customerId = Date.now().toString()

    if (formData.name || formData.phone) {
      addCustomer({ id: customerId, name: formData.name, lastName: '', phone: formData.phone })
    }

    addOrder({
      id: orderId,
      items: cart,
      total: finalTotal,
      customer: { name: formData.name, lastName: '', phone: formData.phone },
      orderType,
      paymentMethod,
      cashAmount: paymentMethod === 'cash' ? cashAmountNum : undefined,
      status: 'pending',
      createdAt: new Date()
    })

    // Vai para tela de sucesso sem limpar o carrinho ainda
    setStep(4)
  }

  const handleSendWhatsApp = () => {
    const message = buildWhatsAppMessage()
    // Usa o numero do store
    const whatsappUrl = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`
    
    // Limpa carrinho e fecha modal antes de redirecionar
    clearCart()
    onClose()
    setStep(1)
    setFormData({ name: '', phone: '', address: '', addressComplement: '' })
    setCashAmount('')
    
    // Redireciona diretamente - funciona melhor em mobile (Android/iOS)
    window.location.href = whatsappUrl
  }

  const handleClose = () => {
    clearCart()
    onClose()
    setStep(1)
    setFormData({ name: '', phone: '', address: '', addressComplement: '' })
    setCashAmount('')
  }

  const isDeliveryValid = orderType !== 'delivery' || formData.address.trim() !== ''

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
              onClick={step === 4 ? handleClose : onClose}
            className="fixed inset-0 z-50 bg-background/80 backdrop-blur-sm"
          />
          
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 20 }}
            className="fixed left-1/2 top-1/2 z-50 w-[95vw] max-w-md lg:max-w-lg -translate-x-1/2 -translate-y-1/2 overflow-y-auto rounded-2xl border border-border bg-background p-5 sm:p-6 lg:p-8 shadow-2xl max-h-[92dvh]"
          >
            <div className="mb-6 flex items-center justify-between">
              <h2 className="font-serif text-xl font-bold text-foreground">
                Finalizar Pedido
              </h2>
              <Button variant="ghost" size="icon" onClick={step === 4 ? handleClose : onClose} className="rounded-full">
                <X className="h-5 w-5" />
              </Button>
            </div>

            {/* Progress indicator */}
            <div className="mb-6 flex gap-2">
              {[1, 2, 3, 4].map((s) => (
                <div
                  key={s}
                  className={cn(
                    "h-1 flex-1 rounded-full transition-all duration-300",
                    s === 4 && step === 4 ? "bg-green-500" : step >= s ? "bg-primary" : "bg-secondary"
                  )}
                />
              ))}
            </div>

            <AnimatePresence mode="wait">

              {/* STEP 1 — Identificacao */}
              {step === 1 && (
                <motion.div
                  key="step1"
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  className="space-y-4"
                >
                  <div>
                    <h3 className="text-lg font-semibold text-foreground">Identificacao</h3>
                    <p className="mt-0.5 text-xs text-muted-foreground">Campos opcionais, mas facilitam seu atendimento</p>
                  </div>

                  <div className="space-y-3">
                    <div>
                      <Label htmlFor="name" className="text-sm text-foreground">
                        Nome <span className="text-muted-foreground">(opcional)</span>
                      </Label>
                      <Input
                        id="name"
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        placeholder="Como devemos te chamar?"
                        className="mt-1.5 h-11 bg-secondary/50 border-border/50 focus:border-primary"
                      />
                    </div>

                    <div>
                      <Label htmlFor="phone" className="text-sm text-foreground">
                        Telefone / WhatsApp <span className="text-muted-foreground">(opcional)</span>
                      </Label>
                      <Input
                        id="phone"
                        value={formData.phone}
                        onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                        placeholder="(00) 00000-0000"
                        inputMode="tel"
                        className="mt-1.5 h-11 bg-secondary/50 border-border/50 focus:border-primary"
                      />
                    </div>
                  </div>

                  <Button
                    className="mt-2 h-11 w-full bg-primary font-semibold text-primary-foreground shadow-lg shadow-primary/20 hover:brightness-110"
                    onClick={() => setStep(2)}
                  >
                    Continuar
                  </Button>
                </motion.div>
              )}

              {/* STEP 2 — Tipo de pedido + endereco */}
              {step === 2 && (
                <motion.div
                  key="step2"
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  className="space-y-4"
                >
                  <h3 className="text-lg font-semibold text-foreground">Como deseja receber?</h3>

                  <div className="grid grid-cols-3 gap-3">
                    {orderTypes.map(({ value, label, icon: Icon }) => (
                      <motion.button
                        key={value}
                        whileHover={{ scale: 1.03 }}
                        whileTap={{ scale: 0.97 }}
                        onClick={() => setOrderType(value)}
                        className={cn(
                          "flex flex-col items-center gap-2 rounded-xl border-2 p-3 transition-all",
                          orderType === value
                            ? "border-primary bg-primary/10 text-primary shadow-sm shadow-primary/20"
                            : "border-border bg-card text-muted-foreground hover:border-primary/40"
                        )}
                      >
                        <Icon className="h-6 w-6" />
                        <span className="text-xs font-semibold leading-tight text-center">{label}</span>
                      </motion.button>
                    ))}
                  </div>

                  {/* Endereco — aparece apenas para entrega */}
                  <AnimatePresence>
                    {orderType === 'delivery' && (
                      <motion.div
                        key="address-fields"
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        exit={{ opacity: 0, height: 0 }}
                        transition={{ duration: 0.25 }}
                        className="overflow-hidden"
                      >
                        <div className="space-y-3 pt-1">
                          <div className="flex items-center gap-2 rounded-lg bg-primary/10 px-3 py-2">
                            <Truck className="h-4 w-4 shrink-0 text-primary" />
                            <span className="text-xs font-medium text-primary">Informe o endereco para entrega</span>
                          </div>

                          <div>
                            <Label htmlFor="address" className="text-sm text-foreground">
                              Rua, numero e bairro <span className="text-destructive">*</span>
                            </Label>
                            <Input
                              id="address"
                              value={formData.address}
                              onChange={(e) => setFormData({ ...formData, address: e.target.value })}
                              placeholder="Ex: Rua das Flores, 123 - Centro"
                              className="mt-1.5 h-11 bg-secondary/50 border-border/50 focus:border-primary"
                            />
                          </div>

                          <div>
                            <Label htmlFor="addressComplement" className="text-sm text-foreground">
                              Complemento <span className="text-muted-foreground">(opcional)</span>
                            </Label>
                            <Input
                              id="addressComplement"
                              value={formData.addressComplement}
                              onChange={(e) => setFormData({ ...formData, addressComplement: e.target.value })}
                              placeholder="Apto, bloco, referencia..."
                              className="mt-1.5 h-11 bg-secondary/50 border-border/50 focus:border-primary"
                            />
                          </div>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>

                  <div className="flex gap-3 pt-1">
                    <Button variant="outline" onClick={() => setStep(1)} className="h-11 flex-1 border-border/50">
                      Voltar
                    </Button>
                    <Button
                      className="h-11 flex-1 bg-primary font-semibold text-primary-foreground shadow-lg shadow-primary/20 hover:brightness-110"
                      onClick={() => setStep(3)}
                      disabled={!isDeliveryValid}
                    >
                      Continuar
                    </Button>
                  </div>
                </motion.div>
              )}

              {/* STEP 3 — Pagamento */}
              {step === 3 && (
                <motion.div
                  key="step3"
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  className="space-y-4"
                >
                  <h3 className="text-lg font-semibold text-foreground">Forma de Pagamento</h3>

                  <div className="grid grid-cols-3 gap-3">
                    {paymentMethods.map(({ value, label, icon: Icon }) => (
                      <motion.button
                        key={value}
                        whileHover={{ scale: 1.03 }}
                        whileTap={{ scale: 0.97 }}
                        onClick={() => setPaymentMethod(value)}
                        className={cn(
                          "flex flex-col items-center gap-2 rounded-xl border-2 p-3 transition-all",
                          paymentMethod === value
                            ? "border-primary bg-primary/10 text-primary shadow-sm shadow-primary/20"
                            : "border-border bg-card text-muted-foreground hover:border-primary/40"
                        )}
                      >
                        <Icon className="h-6 w-6" />
                        <span className="text-xs font-semibold">{label}</span>
                      </motion.button>
                    ))}
                  </div>

                  <AnimatePresence>
                    {paymentMethod === 'cash' && (
                      <motion.div
                        key="cash-fields"
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        exit={{ opacity: 0, height: 0 }}
                        transition={{ duration: 0.25 }}
                        className="overflow-hidden space-y-2"
                      >
                        <Label htmlFor="cashAmount" className="text-sm text-foreground">
                          Com quanto vai pagar?
                        </Label>
                        <Input
                          id="cashAmount"
                          type="number"
                          value={cashAmount}
                          onChange={(e) => setCashAmount(e.target.value)}
                          placeholder="0,00"
                          inputMode="decimal"
                          className="h-11 bg-secondary/50 border-border/50 focus:border-primary"
                        />

                        <AnimatePresence>
                          {changeStatus && (
                            <motion.div
                              initial={{ opacity: 0, y: -6 }}
                              animate={{ opacity: 1, y: 0 }}
                              exit={{ opacity: 0 }}
                              className={cn(
                                "flex items-center gap-2 rounded-lg p-3 text-sm font-medium",
                                changeStatus === 'exact' && "bg-green-500/10 text-green-400",
                                changeStatus === 'change' && "bg-yellow-500/10 text-yellow-400",
                                changeStatus === 'insufficient' && "bg-red-500/10 text-red-400"
                              )}
                            >
                              {changeStatus === 'exact' && <><CheckCircle className="h-4 w-4" /> Sem troco</>}
                              {changeStatus === 'change' && <><AlertCircle className="h-4 w-4" /> Troco: {formatPrice(cashAmountNum - finalTotal)}</>}
                              {changeStatus === 'insufficient' && <><XCircle className="h-4 w-4" /> Faltam {formatPrice(finalTotal - cashAmountNum)}</>}
                            </motion.div>
                          )}
                        </AnimatePresence>
                      </motion.div>
                    )}
                  </AnimatePresence>

                  {/* Total */}
                  <div className="rounded-xl border border-primary/20 bg-primary/5 p-4">
                    <div className="space-y-2">
                      <div className="flex items-center justify-between text-sm">
                        <span className="text-muted-foreground">Subtotal</span>
                        <span>{formatPrice(cartTotal)}</span>
                      </div>
                      {orderType === 'delivery' && deliveryFee > 0 && (
                        <div className="flex items-center justify-between text-sm">
                          <span className="text-muted-foreground">Taxa de entrega</span>
                          <span>{formatPrice(deliveryFee)}</span>
                        </div>
                      )}
                      <div className="flex items-center justify-between border-t border-border/50 pt-2">
                        <span className="font-medium">Total</span>
                        <span className="text-xl font-bold text-primary">{formatPrice(finalTotal)}</span>
                      </div>
                    </div>
                  </div>

                  <div className="flex gap-3">
                    <Button variant="outline" onClick={() => setStep(2)} className="h-11 flex-1 border-border/50">
                      Voltar
                    </Button>
                    <Button
                      className="h-11 flex-1 gap-2 bg-primary font-semibold text-primary-foreground shadow-lg shadow-primary/25 hover:brightness-110"
                      onClick={handleConfirm}
                      disabled={paymentMethod === 'cash' && changeStatus === 'insufficient'}
                    >
                      <CheckCircle className="h-4 w-4" />
                      Finalizar Pedido
                    </Button>
                  </div>
                </motion.div>
              )}

              {/* STEP 4 — Pedido confirmado */}
              {step === 4 && (
                <motion.div
                  key="step4"
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0 }}
                  className="flex flex-col items-center gap-5 py-4 text-center"
                >
                  {/* Icone animado de sucesso */}
                  <motion.div
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    transition={{ type: 'spring', damping: 12, stiffness: 200, delay: 0.1 }}
                    className="relative flex h-24 w-24 items-center justify-center rounded-full bg-green-500/15"
                  >
                    <motion.div
                      initial={{ scale: 0 }}
                      animate={{ scale: 1 }}
                      transition={{ delay: 0.25, type: 'spring', damping: 10 }}
                      className="flex h-16 w-16 items-center justify-center rounded-full bg-green-500"
                    >
                      <CheckCircle className="h-9 w-9 text-white" />
                    </motion.div>
                    {/* Anel pulsante */}
                    <motion.div
                      className="absolute inset-0 rounded-full border-2 border-green-500/40"
                      animate={{ scale: [1, 1.3, 1], opacity: [0.7, 0, 0.7] }}
                      transition={{ duration: 2, repeat: Infinity }}
                    />
                  </motion.div>

                  <div className="space-y-1">
                    <h3 className="text-xl font-bold text-foreground">Pedido Confirmado!</h3>
                    <p className="text-sm text-muted-foreground">
                      {formData.name ? `Obrigado, ${formData.name}! ` : ''}
                      Seu pedido foi registrado com sucesso.
                    </p>
                  </div>

                  {/* Resumo */}
                  <div className="w-full rounded-xl border border-border/50 bg-secondary/30 p-4 text-left space-y-1.5">
                    {cart.map((item) => {
                      const cartItemId = item.selectedSize ? `${item.id}-${item.selectedSize}` : item.id
                      return (
                      <div key={cartItemId} className="flex justify-between text-sm">
                        <span className="text-muted-foreground">
                          {item.quantity}x {item.name}
                          {item.selectedSize && <span className="text-xs"> ({item.selectedSize})</span>}
                        </span>
                        <span className="text-foreground font-medium">{formatPrice(item.unitPrice * item.quantity)}</span>
                      </div>
                      )
                    })}
                    {orderType === 'delivery' && deliveryFee > 0 && (
                      <div className="flex justify-between text-sm">
                        <span className="text-muted-foreground">Taxa de entrega</span>
                        <span className="text-foreground font-medium">{formatPrice(deliveryFee)}</span>
                      </div>
                    )}
                    <div className="mt-2 flex justify-between border-t border-border/50 pt-2">
                      <span className="font-semibold text-foreground">Total</span>
                      <span className="font-bold text-primary">{formatPrice(finalTotal)}</span>
                    </div>
                  </div>

                  {/* Botoes */}
                  <div className="w-full space-y-3">
                    <Button
                      className="h-12 w-full gap-2 bg-green-600 font-semibold text-white shadow-lg shadow-green-900/30 hover:bg-green-700"
                      onClick={handleSendWhatsApp}
                    >
                      <MessageCircle className="h-5 w-5" />
                      Enviar pelo WhatsApp
                    </Button>
                    <Button
                      variant="outline"
                      className="h-11 w-full border-border/50 text-muted-foreground"
                      onClick={handleClose}
                    >
                      Fechar
                    </Button>
                  </div>
                </motion.div>
              )}

            </AnimatePresence>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  )
}

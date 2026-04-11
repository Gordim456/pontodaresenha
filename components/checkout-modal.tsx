"use client"

import { useState } from 'react'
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
}

type OrderType = 'delivery' | 'pickup' | 'local'
type PaymentMethod = 'cash' | 'card' | 'pix'

export function CheckoutModal({ isOpen, onClose }: CheckoutModalProps) {
  const { cart, cartTotal, clearCart, addOrder, addCustomer } = useStore()
  
  const [step, setStep] = useState(1)
  const [orderType, setOrderType] = useState<OrderType>('delivery')
  const [paymentMethod, setPaymentMethod] = useState<PaymentMethod>('pix')
  const [cashAmount, setCashAmount] = useState('')
  const [formData, setFormData] = useState({
    name: '',
    lastName: '',
    phone: ''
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
    : cashAmountNum === cartTotal 
      ? 'exact' 
      : cashAmountNum > cartTotal 
        ? 'change' 
        : 'insufficient'

  const handleSubmit = () => {
    const orderId = Date.now().toString()
    const customerId = Date.now().toString()

    // Salvar cliente
    if (formData.name || formData.phone) {
      addCustomer({
        id: customerId,
        name: formData.name,
        lastName: formData.lastName,
        phone: formData.phone
      })
    }

    // Criar pedido
    const order: Order = {
      id: orderId,
      items: cart,
      total: cartTotal,
      customer: {
        name: formData.name,
        lastName: formData.lastName,
        phone: formData.phone
      },
      orderType,
      paymentMethod,
      cashAmount: paymentMethod === 'cash' ? cashAmountNum : undefined,
      status: 'pending',
      createdAt: new Date()
    }

    addOrder(order)

    // Gerar mensagem WhatsApp
    const orderTypeLabels = {
      delivery: '🚚 Entrega',
      pickup: '🏪 Retirar na loja',
      local: '🍽️ Consumir no local'
    }

    const paymentLabels = {
      pix: '📱 Pix',
      card: '💳 Cartão',
      cash: '💵 Dinheiro'
    }

    let message = `🍷 *NOVO PEDIDO*\n\n`
    message += `👤 *Cliente:* ${formData.name}${formData.lastName ? ' ' + formData.lastName : ''}\n`
    message += `📞 *Telefone:* ${formData.phone}\n\n`
    message += `📦 *Itens:*\n`
    
    cart.forEach(item => {
      message += `• ${item.quantity}x ${item.name} - ${formatPrice(item.price * item.quantity)}\n`
    })
    
    message += `\n💰 *Total:* ${formatPrice(cartTotal)}\n\n`
    message += `📍 *Tipo:* ${orderTypeLabels[orderType]}\n`
    message += `💳 *Pagamento:* ${paymentLabels[paymentMethod]}\n`
    
    if (paymentMethod === 'cash' && cashAmountNum > 0) {
      message += `💵 *Pagando com:* ${formatPrice(cashAmountNum)}\n`
      if (changeStatus === 'exact') {
        message += `✅ Sem troco\n`
      } else if (changeStatus === 'change') {
        message += `💸 *Troco:* ${formatPrice(cashAmountNum - cartTotal)}\n`
      }
    }

    // Abrir WhatsApp
    const whatsappNumber = '5511999999999' // Substituir pelo número real
    const whatsappUrl = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`
    window.open(whatsappUrl, '_blank')

    // Limpar e fechar
    clearCart()
    onClose()
    setStep(1)
    setFormData({ name: '', lastName: '', phone: '' })
    setCashAmount('')
  }

  const isFormValid = formData.name.trim() !== '' && formData.phone.trim() !== ''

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
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 20 }}
            className="fixed left-1/2 top-1/2 z-50 w-full max-w-md -translate-x-1/2 -translate-y-1/2 overflow-hidden rounded-2xl border border-border bg-background p-6 shadow-2xl"
          >
            <div className="mb-6 flex items-center justify-between">
              <h2 className="font-serif text-xl font-bold text-foreground">
                Finalizar Pedido
              </h2>
              <Button variant="ghost" size="icon" onClick={onClose} className="rounded-full">
                <X className="h-5 w-5" />
              </Button>
            </div>

            {/* Progress indicator */}
            <div className="mb-6 flex gap-2">
              {[1, 2, 3].map((s) => (
                <div
                  key={s}
                  className={cn(
                    "h-1 flex-1 rounded-full transition-colors",
                    step >= s ? "bg-primary" : "bg-secondary"
                  )}
                />
              ))}
            </div>

            <AnimatePresence mode="wait">
              {step === 1 && (
                <motion.div
                  key="step1"
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  className="space-y-4"
                >
                  <h3 className="text-lg font-medium text-foreground">Tipo do Pedido</h3>
                  <div className="grid grid-cols-3 gap-3">
                    {orderTypes.map(({ value, label, icon: Icon }) => (
                      <motion.button
                        key={value}
                        whileHover={{ scale: 1.02 }}
                        whileTap={{ scale: 0.98 }}
                        onClick={() => setOrderType(value)}
                        className={cn(
                          "flex flex-col items-center gap-2 rounded-xl border-2 p-4 transition-all",
                          orderType === value
                            ? "border-primary bg-primary/10 text-primary"
                            : "border-border bg-card text-muted-foreground hover:border-primary/50"
                        )}
                      >
                        <Icon className="h-6 w-6" />
                        <span className="text-sm font-medium">{label}</span>
                      </motion.button>
                    ))}
                  </div>
                  
                  <Button 
                    className="mt-6 w-full bg-primary text-primary-foreground" 
                    onClick={() => setStep(2)}
                  >
                    Continuar
                  </Button>
                </motion.div>
              )}

              {step === 2 && (
                <motion.div
                  key="step2"
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  className="space-y-4"
                >
                  <h3 className="text-lg font-medium text-foreground">Seus Dados</h3>
                  
                  <div className="space-y-3">
                    <div>
                      <Label htmlFor="name" className="text-foreground">Nome *</Label>
                      <Input
                        id="name"
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        placeholder="Seu nome"
                        className="mt-1 bg-input border-border"
                      />
                    </div>
                    
                    <div>
                      <Label htmlFor="lastName" className="text-foreground">Sobrenome</Label>
                      <Input
                        id="lastName"
                        value={formData.lastName}
                        onChange={(e) => setFormData({ ...formData, lastName: e.target.value })}
                        placeholder="Seu sobrenome (opcional)"
                        className="mt-1 bg-input border-border"
                      />
                    </div>
                    
                    <div>
                      <Label htmlFor="phone" className="text-foreground">Telefone *</Label>
                      <Input
                        id="phone"
                        value={formData.phone}
                        onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                        placeholder="(11) 99999-9999"
                        className="mt-1 bg-input border-border"
                      />
                    </div>
                  </div>
                  
                  <div className="flex gap-3 pt-4">
                    <Button 
                      variant="outline" 
                      onClick={() => setStep(1)}
                      className="flex-1"
                    >
                      Voltar
                    </Button>
                    <Button 
                      className="flex-1 bg-primary text-primary-foreground" 
                      onClick={() => setStep(3)}
                      disabled={!isFormValid}
                    >
                      Continuar
                    </Button>
                  </div>
                </motion.div>
              )}

              {step === 3 && (
                <motion.div
                  key="step3"
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  className="space-y-4"
                >
                  <h3 className="text-lg font-medium text-foreground">Pagamento</h3>
                  
                  <div className="grid grid-cols-3 gap-3">
                    {paymentMethods.map(({ value, label, icon: Icon }) => (
                      <motion.button
                        key={value}
                        whileHover={{ scale: 1.02 }}
                        whileTap={{ scale: 0.98 }}
                        onClick={() => setPaymentMethod(value)}
                        className={cn(
                          "flex flex-col items-center gap-2 rounded-xl border-2 p-4 transition-all",
                          paymentMethod === value
                            ? "border-primary bg-primary/10 text-primary"
                            : "border-border bg-card text-muted-foreground hover:border-primary/50"
                        )}
                      >
                        <Icon className="h-6 w-6" />
                        <span className="text-sm font-medium">{label}</span>
                      </motion.button>
                    ))}
                  </div>

                  {paymentMethod === 'cash' && (
                    <motion.div
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: 'auto' }}
                      className="space-y-2"
                    >
                      <Label htmlFor="cashAmount" className="text-foreground">
                        Com quanto vai pagar?
                      </Label>
                      <Input
                        id="cashAmount"
                        type="number"
                        value={cashAmount}
                        onChange={(e) => setCashAmount(e.target.value)}
                        placeholder="0,00"
                        className="bg-input border-border"
                      />
                      
                      {changeStatus && (
                        <motion.div
                          initial={{ opacity: 0, y: -10 }}
                          animate={{ opacity: 1, y: 0 }}
                          className={cn(
                            "flex items-center gap-2 rounded-lg p-3 text-sm font-medium",
                            changeStatus === 'exact' && "bg-green-500/10 text-green-500",
                            changeStatus === 'change' && "bg-yellow-500/10 text-yellow-500",
                            changeStatus === 'insufficient' && "bg-red-500/10 text-red-500"
                          )}
                        >
                          {changeStatus === 'exact' && (
                            <>
                              <CheckCircle className="h-4 w-4" />
                              Sem troco
                            </>
                          )}
                          {changeStatus === 'change' && (
                            <>
                              <AlertCircle className="h-4 w-4" />
                              Troco: {formatPrice(cashAmountNum - cartTotal)}
                            </>
                          )}
                          {changeStatus === 'insufficient' && (
                            <>
                              <XCircle className="h-4 w-4" />
                              Valor insuficiente
                            </>
                          )}
                        </motion.div>
                      )}
                    </motion.div>
                  )}

                  <div className="rounded-xl border border-border bg-card p-4">
                    <div className="flex items-center justify-between text-lg font-bold">
                      <span className="text-foreground">Total</span>
                      <span className="text-primary">{formatPrice(cartTotal)}</span>
                    </div>
                  </div>
                  
                  <div className="flex gap-3 pt-2">
                    <Button 
                      variant="outline" 
                      onClick={() => setStep(2)}
                      className="flex-1"
                    >
                      Voltar
                    </Button>
                    <Button 
                      className="flex-1 gap-2 bg-green-600 text-white hover:bg-green-700" 
                      onClick={handleSubmit}
                      disabled={paymentMethod === 'cash' && changeStatus === 'insufficient'}
                    >
                      <MessageCircle className="h-4 w-4" />
                      Enviar pelo WhatsApp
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

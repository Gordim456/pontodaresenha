"use client"

import { useState, useRef } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { 
  X, 
  Package, 
  Users, 
  ShoppingBag, 
  Tags,
  Plus,
  Trash2,
  Edit3,
  Check,
  AlertCircle,
  Lock,
  LogOut,
  DollarSign,
  TrendingUp,
  Clock,
  Eye,
  EyeOff,
  ImagePlus,
  Camera,
  Phone,
  User,
  ChevronDown,
  ChevronUp,
  Mail,
  Key,
  RefreshCw,
  Settings,
  Download,
  Upload,
  Home,
  Utensils,
  CreditCard,
  AlertTriangle,
  Undo2
} from 'lucide-react'
import { useStore, Product, Order, Customer } from '@/lib/store'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { Card, CardContent } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'
import { cn } from '@/lib/utils'
import Image from 'next/image'

interface AdminPanelProps {
  isOpen: boolean
  onClose: () => void
}

export function AdminPanel({ isOpen, onClose }: AdminPanelProps) {
  const [isAuthenticated, setIsAuthenticated] = useState(false)
  const [password, setPassword] = useState('')
  const [showPassword, setShowPassword] = useState(false)
  const [error, setError] = useState('')
  const [isLoading, setIsLoading] = useState(false)
  const [showAddProduct, setShowAddProduct] = useState(false)
  const [showAddCategory, setShowAddCategory] = useState(false)
  const [showAddCustomer, setShowAddCustomer] = useState(false)
  
  // Reset password states
  const [showResetPassword, setShowResetPassword] = useState(false)
  const [resetStep, setResetStep] = useState<'email' | 'code' | 'newpass'>('email')
  const [resetCode, setResetCode] = useState('')
  const [newPassword, setNewPassword] = useState('')
  const [confirmPassword, setConfirmPassword] = useState('')
  const [resetLoading, setResetLoading] = useState(false)
  const [resetError, setResetError] = useState('')
  const [resetSuccess, setResetSuccess] = useState('')
  
  // WhatsApp edit state
  const [editWhatsapp, setEditWhatsapp] = useState('')
  const [whatsappSaved, setWhatsappSaved] = useState(false)
  
  // Delivery fee state
  const [editDeliveryFee, setEditDeliveryFee] = useState('')
  const [deliveryFeeSaved, setDeliveryFeeSaved] = useState(false)
  
  // Clear orders confirmation state
  const [showClearConfirm, setShowClearConfirm] = useState(false)
  const [isClearing, setIsClearing] = useState(false)

  // Active tab state
  const [activeTab, setActiveTab] = useState('pedidos')

  const {
    products,
    addProduct,
    updateProduct,
    deleteProduct,
    categories,
    addCategory,
    deleteCategory,
    customers,
    addCustomer,
    orders,
    updateOrderStatus,
    clearTodayOrders,
    markOrderAsFiado,
    unmarkOrderAsFiado,
    revenueHistory,
    setIsAdmin,
    adminPassword,
    setAdminPassword,
    whatsappNumber,
    setWhatsappNumber,
    deliveryFee,
    setDeliveryFee
  } = useStore()

  const [editingProduct, setEditingProduct] = useState<Product | null>(null)
  const [newProduct, setNewProduct] = useState({
    name: '',
    description: '',
    price: '',
    category: '',
    imagePreview: ''
  })
  const [newCategory, setNewCategory] = useState('')
  const [newCustomer, setNewCustomer] = useState({ name: '', phone: '' })
  const fileInputRef = useRef<HTMLInputElement>(null)
  const editFileInputRef = useRef<HTMLInputElement>(null)

  const formatPrice = (price: number) => {
    return new Intl.NumberFormat('pt-BR', {
      style: 'currency',
      currency: 'BRL'
    }).format(price)
  }

  const formatDate = (date: Date) => {
    return new Intl.DateTimeFormat('pt-BR', {
      day: '2-digit',
      month: '2-digit',
      hour: '2-digit',
      minute: '2-digit'
    }).format(new Date(date))
  }

  const handleLogin = async () => {
    setIsLoading(true)
    setError('')
    await new Promise(resolve => setTimeout(resolve, 700))
    if (password === adminPassword) {
      setIsAuthenticated(true)
      setPassword('')
    } else {
      setError('Senha incorreta. Tente novamente.')
    }
    setIsLoading(false)
  }

  // Reset password functions - envia direto para email do proprietario
  const handleSendCode = async () => {
    setResetLoading(true)
    setResetError('')
    
    try {
      const response = await fetch('/api/send-reset-code', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ action: 'send' })
      })
      
      const data = await response.json()
      
      if (data.success) {
        setResetStep('code')
        setResetSuccess('Codigo enviado para o email do proprietario!')
      } else {
        setResetError(data.error || 'Erro ao enviar codigo')
      }
    } catch {
      setResetError('Erro de conexao. Tente novamente.')
    }
    
    setResetLoading(false)
  }

  const handleVerifyCode = async () => {
    if (resetCode.length !== 6) {
      setResetError('Digite o codigo de 6 digitos')
      return
    }
    setResetLoading(true)
    setResetError('')
    
    try {
      const response = await fetch('/api/send-reset-code', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ action: 'verify', code: resetCode })
      })
      
      const data = await response.json()
      
      if (data.success) {
        setResetStep('newpass')
        setResetSuccess('Codigo verificado! Digite sua nova senha.')
      } else {
        setResetError(data.error || 'Codigo invalido')
      }
    } catch {
      setResetError('Erro de conexao. Tente novamente.')
    }
    
    setResetLoading(false)
  }

  const handleChangePassword = () => {
    if (newPassword.length < 4) {
      setResetError('Senha deve ter pelo menos 4 caracteres')
      return
    }
    if (newPassword !== confirmPassword) {
      setResetError('As senhas nao coincidem')
      return
    }
    
    setAdminPassword(newPassword)
    setResetSuccess('Senha alterada com sucesso!')
    
    // Reset all states after 2 seconds
    setTimeout(() => {
      setShowResetPassword(false)
      setResetStep('email')
      setResetCode('')
      setNewPassword('')
      setConfirmPassword('')
      setResetError('')
      setResetSuccess('')
    }, 2000)
  }

  const resetPasswordFlow = () => {
    setShowResetPassword(false)
    setResetStep('email')
    setResetCode('')
    setNewPassword('')
    setConfirmPassword('')
    setResetError('')
    setResetSuccess('')
  }

  const handleLogout = () => {
    setIsAuthenticated(false)
    setIsAdmin(false)
    onClose()
  }

  const handleImageSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (!file) return
    const reader = new FileReader()
    reader.onload = (ev) => {
      setNewProduct(prev => ({ ...prev, imagePreview: ev.target?.result as string }))
    }
    reader.readAsDataURL(file)
  }

  const handleEditImageSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (!file || !editingProduct) return
    const reader = new FileReader()
    reader.onload = (ev) => {
      setEditingProduct(prev => prev ? { ...prev, image: ev.target?.result as string } : null)
    }
    reader.readAsDataURL(file)
  }

  const handleAddProduct = () => {
    if (!newProduct.name || !newProduct.price || !newProduct.category) return
    addProduct({
      id: Date.now().toString(),
      name: newProduct.name,
      description: newProduct.description,
      price: parseFloat(newProduct.price),
      image: newProduct.imagePreview || '',
      category: newProduct.category
    })
    setNewProduct({ name: '', description: '', price: '', category: '', imagePreview: '' })
    if (fileInputRef.current) fileInputRef.current.value = ''
    setShowAddProduct(false)
  }

  const handleUpdateProduct = () => {
    if (!editingProduct) return
    updateProduct(editingProduct)
    setEditingProduct(null)
  }

  const handleAddCategory = () => {
    if (!newCategory.trim()) return
    addCategory(newCategory.trim())
    setNewCategory('')
    setShowAddCategory(false)
  }

  const handleAddCustomer = () => {
    if (!newCustomer.name.trim() || !newCustomer.phone.trim()) return
    addCustomer({
      id: Date.now().toString(),
      name: newCustomer.name.trim(),
      phone: newCustomer.phone.trim()
    })
    setNewCustomer({ name: '', phone: '' })
    setShowAddCustomer(false)
  }

  const handleClose = () => {
    setIsAdmin(false)
    onClose()
  }

  const getStatusColor = (status: Order['status']) => {
    switch (status) {
      case 'pending': return 'bg-amber-500/10 text-amber-400 border-amber-500/30'
      case 'paid': return 'bg-emerald-500/10 text-emerald-400 border-emerald-500/30'
      case 'credit': return 'bg-rose-500/10 text-rose-400 border-rose-500/30'
    }
  }

  const getStatusLabel = (status: Order['status']) => {
    switch (status) {
      case 'pending': return 'Pendente'
      case 'paid': return 'Pago'
      case 'credit': return 'Fiado'
    }
  }

  const totalRevenue = orders.filter(o => o.status === 'paid').reduce((acc, o) => acc + o.total, 0) + revenueHistory.total_revenue
  const pendingOrders = orders.filter(o => o.status === 'pending').length
  const totalCredit = orders.filter(o => o.status === 'credit' || o.isFiado).reduce((acc, o) => acc + o.total, 0)
  const todayOrders = orders.filter(o => {
    const today = new Date()
    const orderDate = new Date(o.createdAt)
    return orderDate.toDateString() === today.toDateString() && !o.isFiado
  })
  const todayRevenue = todayOrders.filter(o => o.status === 'paid').reduce((acc, o) => acc + o.total, 0)
  const fiadoOrders = orders.filter(o => o.isFiado)

  const handleClearTodayOrders = async () => {
    setIsClearing(true)
    await clearTodayOrders()
    setIsClearing(false)
    setShowClearConfirm(false)
  }

  const handleMarkAsFiado = async (orderId: string) => {
    await markOrderAsFiado(orderId)
    await updateOrderStatus(orderId, 'credit')
    setActiveTab('fiados')
  }

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={handleClose}
            className="fixed inset-0 z-50 bg-background/95 backdrop-blur-md"
          />
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 20 }}
            transition={{ type: "spring", damping: 25 }}
            className="fixed inset-2 sm:inset-4 md:inset-6 lg:inset-10 z-50 flex flex-col rounded-2xl border border-border/50 bg-card shadow-2xl overflow-hidden"
          >
            {!isAuthenticated ? (
              // Login Screen
              <div className="relative flex flex-1 flex-col items-center justify-center p-6 overflow-hidden">
                <div className="absolute inset-0 overflow-hidden">
                  <motion.div
                    className="absolute -left-20 -top-20 h-64 w-64 rounded-full bg-primary/10 blur-3xl"
                    animate={{ scale: [1, 1.2, 1], opacity: [0.3, 0.5, 0.3] }}
                    transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                  />
                  <motion.div
                    className="absolute -bottom-20 -right-20 h-64 w-64 rounded-full bg-amber-500/10 blur-3xl"
                    animate={{ scale: [1.2, 1, 1.2], opacity: [0.2, 0.4, 0.2] }}
                    transition={{ duration: 3.5, repeat: Infinity, ease: "easeInOut" }}
                  />
                </div>

                <motion.div
                  initial={{ scale: 0.8, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  transition={{ delay: 0.1, type: "spring", damping: 20 }}
                  className="relative z-10 w-full max-w-md"
                >
                  <div className="mb-10 flex flex-col items-center">
                    <motion.div
                      animate={{ y: [0, -8, 0] }}
                      transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
                      className="relative mb-6"
                    >
                      <div className="absolute -inset-3 rounded-full bg-primary/30 blur-xl" />
                      <Image
                        src="/logo.png"
                        alt="Ponto da Resenha"
                        width={100}
                        height={100}
                        className="relative h-24 w-24 rounded-full border-3 border-primary shadow-2xl shadow-primary/30 object-cover"
                      />
                    </motion.div>
                    <h1 className="font-serif text-3xl font-bold text-foreground">
                      Painel Admin
                    </h1>
                    <p className="mt-2 text-sm text-muted-foreground">
                      Ponto da Resenha - Petiscaria
                    </p>
                  </div>

                  <Card className="border-border/30 bg-card/80 backdrop-blur-xl shadow-2xl">
                    <CardContent className="p-8">
                      <div className="mb-8 flex justify-center">
                        <motion.div
                          className="relative"
                          animate={{ scale: [1, 1.05, 1] }}
                          transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
                        >
                          <div className="absolute -inset-2 rounded-full bg-primary/20 blur-md" />
                          <div className="relative flex h-16 w-16 items-center justify-center rounded-full bg-gradient-to-br from-primary/20 to-amber-500/20 ring-2 ring-primary/30">
                            <Lock className="h-8 w-8 text-primary" />
                          </div>
                        </motion.div>
                      </div>
                      
                      <div className="space-y-5">
                        <div>
                          <Label className="text-sm font-medium text-foreground">Senha de Acesso</Label>
                          <div className="relative mt-2">
                            <div className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground">
                              <Lock className="h-4 w-4" />
                            </div>
                            <Input
                              type={showPassword ? "text" : "password"}
                              value={password}
                              onChange={(e) => {
                                setPassword(e.target.value)
                                setError('')
                              }}
                              onKeyDown={(e) => e.key === 'Enter' && handleLogin()}
                              placeholder="Digite a senha"
                              className="h-12 bg-secondary/50 border-border/50 pl-10 pr-12 text-base"
                            />
                            <button
                              type="button"
                              onClick={() => setShowPassword(!showPassword)}
                              className="absolute right-3 top-1/2 -translate-y-1/2 rounded-md p-1 text-muted-foreground hover:text-foreground"
                            >
                              {showPassword ? <EyeOff className="h-5 w-5" /> : <Eye className="h-5 w-5" />}
                            </button>
                          </div>
                        </div>

                        <AnimatePresence>
                          {error && (
                            <motion.div
                              initial={{ opacity: 0, y: -10, height: 0 }}
                              animate={{ opacity: 1, y: 0, height: "auto" }}
                              exit={{ opacity: 0, height: 0 }}
                              className="flex items-center gap-2 rounded-lg bg-destructive/10 p-3 text-sm text-destructive"
                            >
                              <AlertCircle className="h-4 w-4 shrink-0" />
                              {error}
                            </motion.div>
                          )}
                        </AnimatePresence>

                        <Button
                          onClick={handleLogin}
                          disabled={isLoading || !password}
                          className="h-12 w-full gap-2 bg-gradient-to-r from-primary to-amber-500 text-primary-foreground text-base font-semibold shadow-lg"
                        >
                          {isLoading ? (
                            <motion.div
                              animate={{ rotate: 360 }}
                              transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
                              className="h-5 w-5 rounded-full border-2 border-primary-foreground border-t-transparent"
                            />
                          ) : (
                            "Acessar Painel"
                          )}
                        </Button>

                        <button
                          onClick={() => setShowResetPassword(true)}
                          className="w-full text-center text-sm text-muted-foreground hover:text-primary transition-colors"
                        >
                          Esqueci minha senha
                        </button>
                      </div>
                    </CardContent>
                  </Card>

                  {/* Reset Password Modal */}
                  <AnimatePresence>
                    {showResetPassword && (
                      <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: 20 }}
                        className="absolute inset-x-4 top-1/2 -translate-y-1/2 z-20"
                      >
                        <Card className="border-border/30 bg-card/95 backdrop-blur-xl shadow-2xl">
                          <CardContent className="p-6">
                            <div className="flex items-center justify-between mb-6">
                              <div className="flex items-center gap-3">
                                <div className="flex h-10 w-10 items-center justify-center rounded-full bg-primary/10">
                                  <Key className="h-5 w-5 text-primary" />
                                </div>
                                <div>
                                  <h3 className="font-semibold text-foreground">Recuperar Senha</h3>
                                  <p className="text-xs text-muted-foreground">
                                    {resetStep === 'email' && 'Enviar codigo para seu email'}
                                    {resetStep === 'code' && 'Digite o codigo recebido'}
                                    {resetStep === 'newpass' && 'Crie uma nova senha'}
                                  </p>
                                </div>
                              </div>
                              <Button
                                variant="ghost"
                                size="icon"
                                onClick={resetPasswordFlow}
                                className="text-muted-foreground"
                              >
                                <X className="h-4 w-4" />
                              </Button>
                            </div>

                            <div className="space-y-4">
                              {resetStep === 'email' && (
                                <div className="text-center py-4">
                                  <Mail className="h-12 w-12 mx-auto text-primary mb-3" />
                                  <p className="text-sm text-muted-foreground">
                                    Um codigo de 6 digitos sera enviado para o email do proprietario
                                  </p>
                                </div>
                              )}

                              {resetStep === 'code' && (
                                <div>
                                  <Label className="text-sm">Codigo de 6 digitos</Label>
                                  <Input
                                    type="text"
                                    value={resetCode}
                                    onChange={(e) => { setResetCode(e.target.value.replace(/\D/g, '').slice(0, 6)); setResetError('') }}
                                    placeholder="000000"
                                    className="mt-2 text-center text-2xl tracking-[0.5em] font-mono"
                                    maxLength={6}
                                  />
                                </div>
                              )}

                              {resetStep === 'newpass' && (
                                <>
                                  <div>
                                    <Label className="text-sm">Nova senha</Label>
                                    <Input
                                      type="password"
                                      value={newPassword}
                                      onChange={(e) => { setNewPassword(e.target.value); setResetError('') }}
                                      placeholder="Digite a nova senha"
                                      className="mt-2"
                                    />
                                  </div>
                                  <div>
                                    <Label className="text-sm">Confirmar senha</Label>
                                    <Input
                                      type="password"
                                      value={confirmPassword}
                                      onChange={(e) => { setConfirmPassword(e.target.value); setResetError('') }}
                                      placeholder="Confirme a nova senha"
                                      className="mt-2"
                                    />
                                  </div>
                                </>
                              )}

                              {resetError && (
                                <div className="flex items-center gap-2 rounded-lg bg-destructive/10 p-3 text-sm text-destructive">
                                  <AlertCircle className="h-4 w-4 shrink-0" />
                                  {resetError}
                                </div>
                              )}

                              {resetSuccess && (
                                <div className="flex items-center gap-2 rounded-lg bg-emerald-500/10 p-3 text-sm text-emerald-400">
                                  <Check className="h-4 w-4 shrink-0" />
                                  {resetSuccess}
                                </div>
                              )}

                              <Button
                                onClick={() => {
                                  if (resetStep === 'email') handleSendCode()
                                  else if (resetStep === 'code') handleVerifyCode()
                                  else handleChangePassword()
                                }}
                                disabled={resetLoading}
                                className="w-full gap-2"
                              >
                                {resetLoading ? (
                                  <RefreshCw className="h-4 w-4 animate-spin" />
                                ) : (
                                  <>
                                    {resetStep === 'email' && 'Enviar Codigo para Email'}
                                    {resetStep === 'code' && 'Verificar Codigo'}
                                    {resetStep === 'newpass' && 'Alterar Senha'}
                                  </>
                                )}
                              </Button>

                              {resetStep === 'code' && (
                                <button
                                  onClick={handleSendCode}
                                  className="w-full text-center text-sm text-muted-foreground hover:text-foreground"
                                >
                                  Reenviar codigo
                                </button>
                              )}
                            </div>
                          </CardContent>
                        </Card>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </motion.div>
              </div>
            ) : (
              // Admin Panel
              <div className="flex flex-1 flex-col overflow-hidden">
                {/* Header */}
                <div className="flex items-center justify-between border-b border-border/50 bg-secondary/30 px-4 py-3">
                  <div className="flex items-center gap-3">
                    <Image
                      src="/logo.png"
                      alt="Ponto da Resenha"
                      width={40}
                      height={40}
                      className="h-10 w-10 rounded-full border-2 border-primary object-cover"
                    />
                    <div>
                      <h1 className="font-serif text-lg font-bold text-foreground">Painel Admin</h1>
                      <p className="text-xs text-muted-foreground">Ponto da Resenha</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <Button
                      variant="ghost"
                      size="icon"
                      onClick={handleLogout}
                      className="text-muted-foreground hover:text-foreground"
                    >
                      <LogOut className="h-5 w-5" />
                    </Button>
                    <Button
                      variant="ghost"
                      size="icon"
                      onClick={handleClose}
                      className="text-muted-foreground hover:text-foreground"
                    >
                      <X className="h-5 w-5" />
                    </Button>
                  </div>
                </div>

                {/* Tabs */}
                <Tabs value={activeTab} onValueChange={setActiveTab} className="flex flex-1 flex-col overflow-hidden">
                  <TabsList className="mx-4 mt-3 grid w-auto grid-cols-6 bg-secondary/50">
                    <TabsTrigger value="pedidos" className="gap-1.5 text-xs sm:text-sm">
                      <ShoppingBag className="h-4 w-4" />
                      <span className="hidden sm:inline">Pedidos</span>
                    </TabsTrigger>
                    <TabsTrigger value="fiados" className="gap-1.5 text-xs sm:text-sm">
                      <CreditCard className="h-4 w-4" />
                      <span className="hidden sm:inline">Fiados</span>
                    </TabsTrigger>
                    <TabsTrigger value="produtos" className="gap-1.5 text-xs sm:text-sm">
                      <Package className="h-4 w-4" />
                      <span className="hidden sm:inline">Produtos</span>
                    </TabsTrigger>
                    <TabsTrigger value="categorias" className="gap-1.5 text-xs sm:text-sm">
                      <Tags className="h-4 w-4" />
                      <span className="hidden sm:inline">Categorias</span>
                    </TabsTrigger>
                    <TabsTrigger value="clientes" className="gap-1.5 text-xs sm:text-sm">
                      <Users className="h-4 w-4" />
                      <span className="hidden sm:inline">Clientes</span>
                    </TabsTrigger>
                    <TabsTrigger value="config" className="gap-1.5 text-xs sm:text-sm">
                      <Settings className="h-4 w-4" />
                      <span className="hidden sm:inline">Config</span>
                    </TabsTrigger>
                  </TabsList>

                  {/* Pedidos Tab */}
                  <TabsContent value="pedidos" className="flex-1 overflow-y-auto p-4 mt-0">
                    {/* Stats Cards */}
                    <div className="grid grid-cols-2 gap-3 mb-6">
                      <Card className="border-emerald-500/20 bg-emerald-500/5">
                        <CardContent className="p-4">
                          <div className="flex items-center gap-3">
                            <div className="flex h-10 w-10 items-center justify-center rounded-full bg-emerald-500/10">
                              <DollarSign className="h-5 w-5 text-emerald-400" />
                            </div>
                            <div>
                              <p className="text-xs text-muted-foreground">Receita Hoje</p>
                              <p className="text-lg font-bold text-emerald-400">{formatPrice(todayRevenue)}</p>
                            </div>
                          </div>
                        </CardContent>
                      </Card>
                      <Card className="border-amber-500/20 bg-amber-500/5">
                        <CardContent className="p-4">
                          <div className="flex items-center gap-3">
                            <div className="flex h-10 w-10 items-center justify-center rounded-full bg-amber-500/10">
                              <Clock className="h-5 w-5 text-amber-400" />
                            </div>
                            <div>
                              <p className="text-xs text-muted-foreground">Pendentes</p>
                              <p className="text-lg font-bold text-amber-400">{pendingOrders}</p>
                            </div>
                          </div>
                        </CardContent>
                      </Card>
                      <Card className="border-rose-500/20 bg-rose-500/5">
                        <CardContent className="p-4">
                          <div className="flex items-center gap-3">
                            <div className="flex h-10 w-10 items-center justify-center rounded-full bg-rose-500/10">
                              <TrendingUp className="h-5 w-5 text-rose-400" />
                            </div>
                            <div>
                              <p className="text-xs text-muted-foreground">Fiado Total</p>
                              <p className="text-lg font-bold text-rose-400">{formatPrice(totalCredit)}</p>
                            </div>
                          </div>
                        </CardContent>
                      </Card>
                      <Card className="border-primary/20 bg-primary/5">
                        <CardContent className="p-4">
                          <div className="flex items-center gap-3">
                            <div className="flex h-10 w-10 items-center justify-center rounded-full bg-primary/10">
                              <DollarSign className="h-5 w-5 text-primary" />
                            </div>
                            <div>
                              <p className="text-xs text-muted-foreground">Total Geral</p>
                              <p className="text-lg font-bold text-primary">{formatPrice(totalRevenue)}</p>
                            </div>
                          </div>
                        </CardContent>
                      </Card>
                    </div>

                    {/* Orders List */}
                    <div className="mb-4 flex items-center justify-between">
                      <h3 className="font-semibold text-foreground text-lg">Pedidos de Hoje</h3>
                      <div className="flex items-center gap-3">
                        <div className="flex items-center gap-2 text-xs">
                          <span className="flex items-center gap-1 text-blue-400">
                            <span className="h-2 w-2 rounded-full bg-blue-500" />
                            Entrega
                          </span>
                          <span className="flex items-center gap-1 text-purple-400">
                            <span className="h-2 w-2 rounded-full bg-purple-500" />
                            No Local
                          </span>
                        </div>
                        {todayOrders.length > 0 && (
                          <Button
                            variant="outline"
                            size="sm"
                            onClick={() => setShowClearConfirm(true)}
                            className="gap-1.5 border-rose-500/30 text-rose-400 hover:bg-rose-500/10 hover:text-rose-300 text-xs"
                          >
                            <Trash2 className="h-3.5 w-3.5" />
                            Limpar
                          </Button>
                        )}
                      </div>
                    </div>

                    {/* Clear Orders Confirmation Modal */}
                    <AnimatePresence>
                      {showClearConfirm && (
                        <motion.div
                          initial={{ opacity: 0, height: 0 }}
                          animate={{ opacity: 1, height: 'auto' }}
                          exit={{ opacity: 0, height: 0 }}
                          className="mb-4 overflow-hidden"
                        >
                          <Card className="border-rose-500/30 bg-rose-500/5">
                            <CardContent className="p-4">
                              <div className="flex items-start gap-3">
                                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-rose-500/10">
                                  <AlertTriangle className="h-5 w-5 text-rose-400" />
                                </div>
                                <div className="flex-1">
                                  <p className="font-semibold text-rose-400">Excluir pedidos de hoje?</p>
                                  <p className="text-xs text-muted-foreground mt-1">
                                    Os valores de receita serao preservados no historico. Pedidos marcados como fiado nao serao excluidos.
                                  </p>
                                  <div className="flex gap-2 mt-3">
                                    <Button
                                      size="sm"
                                      onClick={handleClearTodayOrders}
                                      disabled={isClearing}
                                      className="gap-1.5 bg-rose-500 text-white hover:bg-rose-600"
                                    >
                                      {isClearing ? (
                                        <RefreshCw className="h-3.5 w-3.5 animate-spin" />
                                      ) : (
                                        <Trash2 className="h-3.5 w-3.5" />
                                      )}
                                      {isClearing ? 'Excluindo...' : 'Confirmar'}
                                    </Button>
                                    <Button
                                      size="sm"
                                      variant="outline"
                                      onClick={() => setShowClearConfirm(false)}
                                      className="border-border/50"
                                    >
                                      Cancelar
                                    </Button>
                                  </div>
                                </div>
                              </div>
                            </CardContent>
                          </Card>
                        </motion.div>
                      )}
                    </AnimatePresence>
                    <div className="space-y-4">
                      {todayOrders.length === 0 ? (
                        <Card className="border-dashed border-border/30">
                          <CardContent className="flex flex-col items-center justify-center py-16">
                            <div className="mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-muted/20">
                              <ShoppingBag className="h-8 w-8 text-muted-foreground/40" />
                            </div>
                            <p className="text-muted-foreground font-medium">Nenhum pedido hoje</p>
                            <p className="text-xs text-muted-foreground/60 mt-1">Os pedidos aparecerao aqui</p>
                          </CardContent>
                        </Card>
                      ) : (
                        todayOrders.map(order => (
                          <Card 
                            key={order.id} 
                            className={cn(
                              "overflow-hidden border-l-4 transition-all hover:shadow-lg",
                              order.orderType === 'delivery' 
                                ? "border-l-blue-500 bg-gradient-to-r from-blue-500/5 to-transparent"
                                : "border-l-purple-500 bg-gradient-to-r from-purple-500/5 to-transparent"
                            )}
                          >
                            <CardContent className="p-0">
                              {/* Order Header */}
                              <div className={cn(
                                "px-4 py-3 flex items-center justify-between",
                                order.orderType === 'delivery' 
                                  ? "bg-blue-500/10 border-b border-blue-500/20"
                                  : "bg-purple-500/10 border-b border-purple-500/20"
                              )}>
                                <div className="flex items-center gap-3">
                                  <div className={cn(
                                    "flex h-10 w-10 items-center justify-center rounded-xl",
                                    order.orderType === 'delivery' 
                                      ? "bg-blue-500/20"
                                      : "bg-purple-500/20"
                                  )}>
                                    {order.orderType === 'delivery' ? (
                                      <Home className="h-5 w-5 text-blue-400" />
                                    ) : (
                                      <Utensils className="h-5 w-5 text-purple-400" />
                                    )}
                                  </div>
                                  <div>
                                    <p className="font-bold text-foreground">{order.customer.name}</p>
                                    <p className="text-xs text-muted-foreground flex items-center gap-1">
                                      <Clock className="h-3 w-3" />
                                      {formatDate(order.createdAt)}
                                    </p>
                                  </div>
                                </div>
                                <div className="flex flex-col items-end gap-1">
                                  <Badge className={cn(
                                    "text-xs font-semibold",
                                    order.orderType === 'delivery' 
                                      ? "bg-blue-500 text-white border-0"
                                      : "bg-purple-500 text-white border-0"
                                  )}>
                                    {order.orderType === 'delivery' ? 'ENTREGA' : 'NO LOCAL'}
                                  </Badge>
                                  <Badge className={cn("border text-xs", getStatusColor(order.status))}>
                                    {getStatusLabel(order.status)}
                                  </Badge>
                                </div>
                              </div>
                              
                              {/* Order Body */}
                              <div className="p-4">
                                {/* Items */}
                                <div className="mb-4 space-y-1.5 rounded-lg bg-background/50 p-3">
                                  <p className="text-xs font-medium text-muted-foreground mb-2">Itens do pedido:</p>
                                  {order.items.map(item => (
                                    <div key={item.id} className="flex items-center justify-between text-sm">
                                      <span className="text-foreground">
                                        <span className="font-semibold text-primary">{item.quantity}x</span> {item.name}
                                      </span>
                                      <span className="text-muted-foreground">
                                        {formatPrice(item.price * item.quantity)}
                                      </span>
                                    </div>
                                  ))}
                                </div>
                                
                                {/* Footer */}
                                <div className="flex items-center justify-between pt-2 border-t border-border/30">
                                  <div>
                                    <p className="text-xs text-muted-foreground">Total do pedido</p>
                                    <p className="text-xl font-bold text-primary">{formatPrice(order.total)}</p>
                                  </div>
                                  <div className="flex items-center gap-2">
                                    <Button
                                      size="sm"
                                      variant="outline"
                                      onClick={() => handleMarkAsFiado(order.id)}
                                      className="gap-1 border-rose-500/30 text-rose-400 hover:bg-rose-500/10 text-xs h-10"
                                    >
                                      <CreditCard className="h-3.5 w-3.5" />
                                      Fiado
                                    </Button>
                                    <Select
                                      value={order.status}
                                      onValueChange={(value) => {
                                        if (value === 'credit') {
                                          handleMarkAsFiado(order.id)
                                        } else {
                                          updateOrderStatus(order.id, value as Order['status'])
                                        }
                                      }}
                                    >
                                      <SelectTrigger className={cn(
                                        "w-32 h-10 font-medium",
                                        order.status === 'pending' && "border-amber-500/50 text-amber-400",
                                        order.status === 'paid' && "border-emerald-500/50 text-emerald-400",
                                        order.status === 'credit' && "border-rose-500/50 text-rose-400"
                                      )}>
                                        <SelectValue />
                                      </SelectTrigger>
                                      <SelectContent>
                                        <SelectItem value="pending">Pendente</SelectItem>
                                        <SelectItem value="paid">Pago</SelectItem>
                                        <SelectItem value="credit">Fiado</SelectItem>
                                      </SelectContent>
                                    </Select>
                                  </div>
                                </div>
                              </div>
                            </CardContent>
                          </Card>
                        ))
                      )}
                    </div>
                  </TabsContent>

                  {/* Fiados Tab */}
                  <TabsContent value="fiados" className="flex-1 overflow-y-auto p-4 mt-0">
                    {/* Fiados Stats */}
                    <div className="grid grid-cols-2 gap-3 mb-6">
                      <Card className="border-rose-500/20 bg-rose-500/5">
                        <CardContent className="p-4">
                          <div className="flex items-center gap-3">
                            <div className="flex h-10 w-10 items-center justify-center rounded-full bg-rose-500/10">
                              <CreditCard className="h-5 w-5 text-rose-400" />
                            </div>
                            <div>
                              <p className="text-xs text-muted-foreground">Total Fiado</p>
                              <p className="text-lg font-bold text-rose-400">{formatPrice(fiadoOrders.reduce((acc, o) => acc + o.total, 0))}</p>
                            </div>
                          </div>
                        </CardContent>
                      </Card>
                      <Card className="border-amber-500/20 bg-amber-500/5">
                        <CardContent className="p-4">
                          <div className="flex items-center gap-3">
                            <div className="flex h-10 w-10 items-center justify-center rounded-full bg-amber-500/10">
                              <Users className="h-5 w-5 text-amber-400" />
                            </div>
                            <div>
                              <p className="text-xs text-muted-foreground">Pedidos Fiados</p>
                              <p className="text-lg font-bold text-amber-400">{fiadoOrders.length}</p>
                            </div>
                          </div>
                        </CardContent>
                      </Card>
                    </div>

                    <h3 className="font-semibold text-foreground text-lg mb-4">Pedidos em Fiado</h3>
                    
                    <div className="space-y-4">
                      {fiadoOrders.length === 0 ? (
                        <Card className="border-dashed border-border/30">
                          <CardContent className="flex flex-col items-center justify-center py-16">
                            <div className="mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-muted/20">
                              <CreditCard className="h-8 w-8 text-muted-foreground/40" />
                            </div>
                            <p className="text-muted-foreground font-medium">Nenhum pedido fiado</p>
                            <p className="text-xs text-muted-foreground/60 mt-1">Pedidos marcados como fiado aparecerao aqui</p>
                          </CardContent>
                        </Card>
                      ) : (
                        fiadoOrders.map(order => (
                          <Card 
                            key={order.id} 
                            className="overflow-hidden border-l-4 border-l-rose-500 bg-gradient-to-r from-rose-500/5 to-transparent transition-all hover:shadow-lg"
                          >
                            <CardContent className="p-0">
                              {/* Fiado Order Header */}
                              <div className="px-4 py-3 flex items-center justify-between bg-rose-500/10 border-b border-rose-500/20">
                                <div className="flex items-center gap-3">
                                  <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-rose-500/20">
                                    <CreditCard className="h-5 w-5 text-rose-400" />
                                  </div>
                                  <div>
                                    <p className="font-bold text-foreground">{order.customer.name}</p>
                                    <p className="text-xs text-muted-foreground flex items-center gap-1">
                                      <Clock className="h-3 w-3" />
                                      {formatDate(order.createdAt)}
                                    </p>
                                  </div>
                                </div>
                                <Badge className="bg-rose-500 text-white border-0 text-xs font-semibold">
                                  FIADO
                                </Badge>
                              </div>

                              {/* Fiado Order Body */}
                              <div className="p-4">
                                <div className="mb-4 space-y-1.5 rounded-lg bg-background/50 p-3">
                                  <p className="text-xs font-medium text-muted-foreground mb-2">Itens do pedido:</p>
                                  {order.items.map(item => (
                                    <div key={item.id} className="flex items-center justify-between text-sm">
                                      <span className="text-foreground">
                                        <span className="font-semibold text-primary">{item.quantity}x</span> {item.name}
                                      </span>
                                      <span className="text-muted-foreground">
                                        {formatPrice(item.price * item.quantity)}
                                      </span>
                                    </div>
                                  ))}
                                </div>

                                {/* Fiado Footer */}
                                <div className="flex items-center justify-between pt-2 border-t border-border/30">
                                  <div>
                                    <p className="text-xs text-muted-foreground">Total do pedido</p>
                                    <p className="text-xl font-bold text-rose-400">{formatPrice(order.total)}</p>
                                  </div>
                                  <div className="flex items-center gap-2">
                                    <Button
                                      size="sm"
                                      variant="outline"
                                      onClick={() => unmarkOrderAsFiado(order.id)}
                                      className="gap-1 border-emerald-500/30 text-emerald-400 hover:bg-emerald-500/10 text-xs h-10"
                                    >
                                      <Undo2 className="h-3.5 w-3.5" />
                                      Devolver
                                    </Button>
                                    <Button
                                      size="sm"
                                      onClick={() => {
                                        updateOrderStatus(order.id, 'paid')
                                        unmarkOrderAsFiado(order.id)
                                      }}
                                      className="gap-1 bg-emerald-500 text-white hover:bg-emerald-600 text-xs h-10"
                                    >
                                      <Check className="h-3.5 w-3.5" />
                                      Marcar Pago
                                    </Button>
                                  </div>
                                </div>
                              </div>
                            </CardContent>
                          </Card>
                        ))
                      )}
                    </div>
                  </TabsContent>

                  {/* Produtos Tab */}
                  <TabsContent value="produtos" className="flex-1 overflow-y-auto p-4 mt-0">
                    {/* Add Product Button */}
                    <Button
                      onClick={() => setShowAddProduct(!showAddProduct)}
                      className="w-full mb-4 gap-2 bg-primary text-primary-foreground"
                    >
                      {showAddProduct ? <ChevronUp className="h-4 w-4" /> : <Plus className="h-4 w-4" />}
                      {showAddProduct ? 'Fechar Formulario' : 'Adicionar Produto'}
                    </Button>

                    {/* Add Product Form */}
                    <AnimatePresence>
                      {showAddProduct && (
                        <motion.div
                          initial={{ opacity: 0, height: 0 }}
                          animate={{ opacity: 1, height: "auto" }}
                          exit={{ opacity: 0, height: 0 }}
                        >
                          <Card className="mb-4 border-primary/30">
                            <CardContent className="p-4 space-y-4">
                              <h3 className="font-semibold text-foreground">Novo Produto</h3>
                              
                              {/* Image Upload */}
                              <div>
                                <Label className="text-sm">Foto do Produto</Label>
                                <div className="mt-2 flex items-center gap-3">
                                  <div 
                                    onClick={() => fileInputRef.current?.click()}
                                    className="relative flex h-24 w-24 cursor-pointer items-center justify-center rounded-xl border-2 border-dashed border-border bg-secondary/30 hover:border-primary/50 transition-colors overflow-hidden"
                                  >
                                    {newProduct.imagePreview ? (
                                      <Image
                                        src={newProduct.imagePreview}
                                        alt="Preview"
                                        fill
                                        className="object-cover"
                                      />
                                    ) : (
                                      <div className="flex flex-col items-center text-muted-foreground">
                                        <ImagePlus className="h-6 w-6 mb-1" />
                                        <span className="text-[10px]">Adicionar</span>
                                      </div>
                                    )}
                                  </div>
                                  <input
                                    ref={fileInputRef}
                                    type="file"
                                    accept="image/*"
                                    capture="environment"
                                    onChange={handleImageSelect}
                                    className="hidden"
                                  />
                                  <Button
                                    type="button"
                                    variant="outline"
                                    size="sm"
                                    onClick={() => fileInputRef.current?.click()}
                                    className="gap-2"
                                  >
                                    <Camera className="h-4 w-4" />
                                    Tirar Foto
                                  </Button>
                                </div>
                              </div>

                              <div className="grid grid-cols-2 gap-3">
                                <div className="col-span-2">
                                  <Label className="text-sm">Nome</Label>
                                  <Input
                                    value={newProduct.name}
                                    onChange={(e) => setNewProduct(prev => ({ ...prev, name: e.target.value }))}
                                    placeholder="Nome do produto"
                                    className="mt-1.5"
                                  />
                                </div>
                                <div className="col-span-2">
                                  <Label className="text-sm">Descricao</Label>
                                  <Input
                                    value={newProduct.description}
                                    onChange={(e) => setNewProduct(prev => ({ ...prev, description: e.target.value }))}
                                    placeholder="Descricao do produto"
                                    className="mt-1.5"
                                  />
                                </div>
                                <div>
                                  <Label className="text-sm">Preco</Label>
                                  <Input
                                    type="number"
                                    value={newProduct.price}
                                    onChange={(e) => setNewProduct(prev => ({ ...prev, price: e.target.value }))}
                                    placeholder="0.00"
                                    className="mt-1.5"
                                  />
                                </div>
                                <div>
                                  <Label className="text-sm">Categoria</Label>
                                  <Select
                                    value={newProduct.category}
                                    onValueChange={(value) => setNewProduct(prev => ({ ...prev, category: value }))}
                                  >
                                    <SelectTrigger className="mt-1.5">
                                      <SelectValue placeholder="Selecione" />
                                    </SelectTrigger>
                                    <SelectContent>
                                      {categories.map(cat => (
                                        <SelectItem key={cat} value={cat}>{cat}</SelectItem>
                                      ))}
                                    </SelectContent>
                                  </Select>
                                </div>
                              </div>
                              <Button onClick={handleAddProduct} className="w-full gap-2 bg-primary">
                                <Plus className="h-4 w-4" />
                                Adicionar Produto
                              </Button>
                            </CardContent>
                          </Card>
                        </motion.div>
                      )}
                    </AnimatePresence>

                    {/* Products by Category */}
                    {categories.map(category => {
                      const categoryProducts = products.filter(p => p.category === category)
                      if (categoryProducts.length === 0) return null
                      return (
                        <div key={category} className="mb-6">
                          <h3 className="mb-3 flex items-center gap-2 font-semibold text-primary">
                            <Tags className="h-4 w-4" />
                            {category}
                            <Badge variant="secondary" className="ml-auto">{categoryProducts.length}</Badge>
                          </h3>
                          <div className="space-y-2">
                            {categoryProducts.map(product => (
                              <Card key={product.id} className="border-border/50">
                                <CardContent className="p-3">
                                  {editingProduct?.id === product.id ? (
                                    <div className="space-y-3">
                                      <div className="flex items-center gap-3">
                                        <div 
                                          onClick={() => editFileInputRef.current?.click()}
                                          className="relative h-16 w-16 cursor-pointer rounded-lg border border-dashed border-border overflow-hidden"
                                        >
                                          {editingProduct.image ? (
                                            <Image
                                              src={editingProduct.image}
                                              alt={editingProduct.name}
                                              fill
                                              className="object-cover"
                                            />
                                          ) : (
                                            <div className="flex h-full items-center justify-center">
                                              <ImagePlus className="h-5 w-5 text-muted-foreground" />
                                            </div>
                                          )}
                                        </div>
                                        <input
                                          ref={editFileInputRef}
                                          type="file"
                                          accept="image/*"
                                          capture="environment"
                                          onChange={handleEditImageSelect}
                                          className="hidden"
                                        />
                                        <div className="flex-1 space-y-2">
                                          <Input
                                            value={editingProduct.name}
                                            onChange={(e) => setEditingProduct(prev => prev ? { ...prev, name: e.target.value } : null)}
                                            className="h-8 text-sm"
                                          />
                                          <Input
                                            type="number"
                                            value={editingProduct.price}
                                            onChange={(e) => setEditingProduct(prev => prev ? { ...prev, price: parseFloat(e.target.value) } : null)}
                                            className="h-8 text-sm"
                                          />
                                        </div>
                                      </div>
                                      <div className="flex gap-2">
                                        <Button onClick={handleUpdateProduct} size="sm" className="flex-1 gap-1 bg-emerald-500 hover:bg-emerald-600">
                                          <Check className="h-3.5 w-3.5" />
                                          Salvar
                                        </Button>
                                        <Button onClick={() => setEditingProduct(null)} size="sm" variant="outline" className="flex-1">
                                          Cancelar
                                        </Button>
                                      </div>
                                    </div>
                                  ) : (
                                    <div className="flex items-center gap-3">
                                      <div className="relative h-14 w-14 rounded-lg bg-secondary/50 overflow-hidden shrink-0">
                                        {product.image ? (
                                          <Image
                                            src={product.image}
                                            alt={product.name}
                                            fill
                                            className="object-cover"
                                          />
                                        ) : (
                                          <div className="flex h-full items-center justify-center">
                                            <Package className="h-6 w-6 text-muted-foreground/30" />
                                          </div>
                                        )}
                                      </div>
                                      <div className="flex-1 min-w-0">
                                        <p className="font-medium text-foreground truncate">{product.name}</p>
                                        <p className="text-sm font-bold text-primary">{formatPrice(product.price)}</p>
                                      </div>
                                      <div className="flex gap-1">
                                        <Button
                                          onClick={() => setEditingProduct(product)}
                                          size="icon"
                                          variant="ghost"
                                          className="h-8 w-8"
                                        >
                                          <Edit3 className="h-4 w-4" />
                                        </Button>
                                        <Button
                                          onClick={() => deleteProduct(product.id)}
                                          size="icon"
                                          variant="ghost"
                                          className="h-8 w-8 text-destructive hover:text-destructive"
                                        >
                                          <Trash2 className="h-4 w-4" />
                                        </Button>
                                      </div>
                                    </div>
                                  )}
                                </CardContent>
                              </Card>
                            ))}
                          </div>
                        </div>
                      )
                    })}
                  </TabsContent>

                  {/* Categorias Tab */}
                  <TabsContent value="categorias" className="flex-1 overflow-y-auto p-4 mt-0">
                    <Button
                      onClick={() => setShowAddCategory(!showAddCategory)}
                      className="w-full mb-4 gap-2 bg-primary text-primary-foreground"
                    >
                      {showAddCategory ? <ChevronUp className="h-4 w-4" /> : <Plus className="h-4 w-4" />}
                      {showAddCategory ? 'Fechar Formulario' : 'Adicionar Categoria'}
                    </Button>

                    <AnimatePresence>
                      {showAddCategory && (
                        <motion.div
                          initial={{ opacity: 0, height: 0 }}
                          animate={{ opacity: 1, height: "auto" }}
                          exit={{ opacity: 0, height: 0 }}
                        >
                          <Card className="mb-4 border-primary/30">
                            <CardContent className="p-4 space-y-4">
                              <h3 className="font-semibold text-foreground">Nova Categoria</h3>
                              <div className="flex gap-2">
                                <Input
                                  value={newCategory}
                                  onChange={(e) => setNewCategory(e.target.value)}
                                  placeholder="Nome da categoria"
                                  onKeyDown={(e) => e.key === 'Enter' && handleAddCategory()}
                                />
                                <Button onClick={handleAddCategory} className="gap-2 bg-primary shrink-0">
                                  <Plus className="h-4 w-4" />
                                </Button>
                              </div>
                            </CardContent>
                          </Card>
                        </motion.div>
                      )}
                    </AnimatePresence>

                    <div className="space-y-2">
                      {categories.map(category => {
                        const count = products.filter(p => p.category === category).length
                        return (
                          <Card key={category} className="border-border/50">
                            <CardContent className="flex items-center justify-between p-4">
                              <div className="flex items-center gap-3">
                                <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10">
                                  <Tags className="h-5 w-5 text-primary" />
                                </div>
                                <div>
                                  <p className="font-medium text-foreground">{category}</p>
                                  <p className="text-xs text-muted-foreground">{count} produtos</p>
                                </div>
                              </div>
                              <Button
                                onClick={() => deleteCategory(category)}
                                size="icon"
                                variant="ghost"
                                className="text-destructive hover:text-destructive"
                              >
                                <Trash2 className="h-4 w-4" />
                              </Button>
                            </CardContent>
                          </Card>
                        )
                      })}
                    </div>
                  </TabsContent>

                  {/* Clientes Tab */}
                  <TabsContent value="clientes" className="flex-1 overflow-y-auto p-4 mt-0">
                    <Button
                      onClick={() => setShowAddCustomer(!showAddCustomer)}
                      className="w-full mb-4 gap-2 bg-primary text-primary-foreground"
                    >
                      {showAddCustomer ? <ChevronUp className="h-4 w-4" /> : <Plus className="h-4 w-4" />}
                      {showAddCustomer ? 'Fechar Formulario' : 'Adicionar Cliente'}
                    </Button>

                    <AnimatePresence>
                      {showAddCustomer && (
                        <motion.div
                          initial={{ opacity: 0, height: 0 }}
                          animate={{ opacity: 1, height: "auto" }}
                          exit={{ opacity: 0, height: 0 }}
                        >
                          <Card className="mb-4 border-primary/30">
                            <CardContent className="p-4 space-y-4">
                              <h3 className="font-semibold text-foreground">Novo Cliente</h3>
                              <div className="space-y-3">
                                <div>
                                  <Label className="text-sm">Nome</Label>
                                  <div className="relative mt-1.5">
                                    <User className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                                    <Input
                                      value={newCustomer.name}
                                      onChange={(e) => setNewCustomer(prev => ({ ...prev, name: e.target.value }))}
                                      placeholder="Nome do cliente"
                                      className="pl-10"
                                    />
                                  </div>
                                </div>
                                <div>
                                  <Label className="text-sm">Telefone</Label>
                                  <div className="relative mt-1.5">
                                    <Phone className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                                    <Input
                                      value={newCustomer.phone}
                                      onChange={(e) => setNewCustomer(prev => ({ ...prev, phone: e.target.value }))}
                                      placeholder="(00) 00000-0000"
                                      className="pl-10"
                                    />
                                  </div>
                                </div>
                                <Button onClick={handleAddCustomer} className="w-full gap-2 bg-primary">
                                  <Plus className="h-4 w-4" />
                                  Adicionar Cliente
                                </Button>
                              </div>
                            </CardContent>
                          </Card>
                        </motion.div>
                      )}
                    </AnimatePresence>

                    <div className="space-y-2">
                      {customers.length === 0 ? (
                        <Card className="border-dashed">
                          <CardContent className="flex flex-col items-center justify-center py-12">
                            <Users className="mb-3 h-12 w-12 text-muted-foreground/30" />
                            <p className="text-muted-foreground">Nenhum cliente cadastrado</p>
                          </CardContent>
                        </Card>
                      ) : (
                        customers.map(customer => (
                          <Card key={customer.id} className="border-border/50">
                            <CardContent className="flex items-center gap-3 p-4">
                              <div className="flex h-10 w-10 items-center justify-center rounded-full bg-primary/10">
                                <User className="h-5 w-5 text-primary" />
                              </div>
                              <div>
                                <p className="font-medium text-foreground">{customer.name}</p>
                                <p className="text-sm text-muted-foreground">{customer.phone}</p>
                              </div>
                            </CardContent>
                          </Card>
                        ))
                      )}
                    </div>
                  </TabsContent>

                  {/* Config Tab */}
                  <TabsContent value="config" className="flex-1 overflow-y-auto p-4 mt-0">
                    <div className="space-y-4">
                      {/* Informacoes do Estabelecimento */}
                      <Card className="border-border/50">
                        <CardContent className="p-5">
                          <div className="flex items-center gap-3 mb-5">
                            <div className="flex h-10 w-10 items-center justify-center rounded-full bg-primary/10">
                              <Package className="h-5 w-5 text-primary" />
                            </div>
                            <div>
                              <h3 className="font-semibold text-foreground">Informacoes do Estabelecimento</h3>
                              <p className="text-xs text-muted-foreground">Dados exibidos no cardapio</p>
                            </div>
                          </div>
                          <div className="grid gap-4 sm:grid-cols-2">
                            <div className="space-y-1.5">
                              <Label className="text-xs text-muted-foreground">Nome</Label>
                              <p className="font-medium">Ponto da Resenha</p>
                            </div>
                            <div className="space-y-1.5">
                              <Label className="text-xs text-muted-foreground">Tipo</Label>
                              <p className="font-medium">Petiscaria</p>
                            </div>
                            <div className="space-y-1.5">
                              <Label className="text-xs text-muted-foreground">WhatsApp</Label>
                              <p className="font-medium">{whatsappNumber.replace(/^55(\d{2})(\d{5})(\d{4})$/, '($1) $2-$3')}</p>
                            </div>
                            <div className="space-y-1.5">
                              <Label className="text-xs text-muted-foreground">Status</Label>
                              <div className="flex items-center gap-2">
                                <div className="h-2 w-2 rounded-full bg-emerald-500 animate-pulse" />
                                <span className="font-medium text-emerald-500">Online</span>
                              </div>
                            </div>
                          </div>
                        </CardContent>
                      </Card>

                      {/* Estatisticas */}
                      <Card className="border-border/50">
                        <CardContent className="p-5">
                          <div className="flex items-center gap-3 mb-5">
                            <div className="flex h-10 w-10 items-center justify-center rounded-full bg-blue-500/10">
                              <TrendingUp className="h-5 w-5 text-blue-500" />
                            </div>
                            <div>
                              <h3 className="font-semibold text-foreground">Resumo do Sistema</h3>
                              <p className="text-xs text-muted-foreground">Visao geral dos dados</p>
                            </div>
                          </div>
                          <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
                            <div className="rounded-lg bg-secondary/50 p-3 text-center">
                              <p className="text-2xl font-bold text-primary">{products.length}</p>
                              <p className="text-xs text-muted-foreground">Produtos</p>
                            </div>
                            <div className="rounded-lg bg-secondary/50 p-3 text-center">
                              <p className="text-2xl font-bold text-blue-500">{categories.length}</p>
                              <p className="text-xs text-muted-foreground">Categorias</p>
                            </div>
                            <div className="rounded-lg bg-secondary/50 p-3 text-center">
                              <p className="text-2xl font-bold text-emerald-500">{customers.length}</p>
                              <p className="text-xs text-muted-foreground">Clientes</p>
                            </div>
                            <div className="rounded-lg bg-secondary/50 p-3 text-center">
                              <p className="text-2xl font-bold text-amber-500">{orders.length}</p>
                              <p className="text-xs text-muted-foreground">Pedidos</p>
                            </div>
                          </div>
                        </CardContent>
                      </Card>

                      {/* WhatsApp */}
                      <Card className="border-border/50">
                        <CardContent className="p-5">
                          <div className="flex items-center gap-3 mb-5">
                            <div className="flex h-10 w-10 items-center justify-center rounded-full bg-green-500/10">
                              <Phone className="h-5 w-5 text-green-500" />
                            </div>
                            <div>
                              <h3 className="font-semibold text-foreground">WhatsApp para Pedidos</h3>
                              <p className="text-xs text-muted-foreground">Numero que recebera os pedidos</p>
                            </div>
                          </div>

                          <div className="space-y-3">
                            <div>
                              <Label className="text-xs text-muted-foreground">Numero atual</Label>
                              <p className="font-medium text-sm mt-1">
                                {whatsappNumber.replace(/^55(\d{2})(\d{5})(\d{4})$/, '($1) $2-$3')}
                              </p>
                            </div>
                            <div>
                              <Label className="text-xs text-muted-foreground">Novo numero (apenas numeros com DDD)</Label>
                              <Input
                                type="tel"
                                value={editWhatsapp}
                                onChange={(e) => { 
                                  setEditWhatsapp(e.target.value.replace(/\D/g, ''))
                                  setWhatsappSaved(false)
                                }}
                                placeholder="5517999999999"
                                className="mt-1.5"
                                maxLength={13}
                              />
                              <p className="text-[10px] text-muted-foreground mt-1">Ex: 5517997853416 (55 + DDD + numero)</p>
                            </div>

                            {whatsappSaved && (
                              <div className="flex items-center gap-2 rounded-lg bg-emerald-500/10 p-2.5 text-sm text-emerald-400">
                                <Check className="h-4 w-4 shrink-0" />
                                WhatsApp atualizado com sucesso!
                              </div>
                            )}

                            <Button
                              onClick={() => {
                                if (editWhatsapp.length >= 12) {
                                  setWhatsappNumber(editWhatsapp)
                                  setWhatsappSaved(true)
                                  setEditWhatsapp('')
                                }
                              }}
                              className="w-full gap-2"
                              disabled={editWhatsapp.length < 12}
                            >
                              <Phone className="h-4 w-4" />
                              Salvar WhatsApp
                            </Button>
                          </div>
                        </CardContent>
                      </Card>

                      {/* Taxa de Entrega */}
                      <Card className="border-border/50">
                        <CardContent className="p-5">
                          <div className="flex items-center gap-3 mb-5">
                            <div className="flex h-10 w-10 items-center justify-center rounded-full bg-orange-500/10">
                              <DollarSign className="h-5 w-5 text-orange-500" />
                            </div>
                            <div>
                              <h3 className="font-semibold text-foreground">Taxa de Entrega</h3>
                              <p className="text-xs text-muted-foreground">Valor cobrado nas entregas</p>
                            </div>
                          </div>

                          <div className="space-y-3">
                            <div className="flex items-center justify-between">
                              <div>
                                <Label className="text-xs text-muted-foreground">Taxa atual</Label>
                                <p className="font-medium text-sm mt-1 text-primary">
                                  {deliveryFee > 0 
                                    ? new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' }).format(deliveryFee)
                                    : 'Gratis'
                                  }
                                </p>
                              </div>
                              {deliveryFee > 0 && (
                                <Button
                                  variant="outline"
                                  size="sm"
                                  onClick={() => {
                                    setDeliveryFee(0)
                                    setDeliveryFeeSaved(true)
                                  }}
                                  className="text-xs text-destructive border-destructive/30 hover:bg-destructive/10"
                                >
                                  <Trash2 className="h-3 w-3 mr-1" />
                                  Remover
                                </Button>
                              )}
                            </div>
                            <div>
                              <Label className="text-xs text-muted-foreground">Nova taxa (R$)</Label>
                              <Input
                                type="number"
                                step="0.50"
                                min="0"
                                value={editDeliveryFee}
                                onChange={(e) => { 
                                  setEditDeliveryFee(e.target.value)
                                  setDeliveryFeeSaved(false)
                                }}
                                placeholder="5.00"
                                className="mt-1.5"
                              />
                            </div>

                            {deliveryFeeSaved && (
                              <div className="flex items-center gap-2 rounded-lg bg-emerald-500/10 p-2.5 text-sm text-emerald-400">
                                <Check className="h-4 w-4 shrink-0" />
                                Taxa de entrega atualizada!
                              </div>
                            )}

                            <Button
                              onClick={() => {
                                const fee = parseFloat(editDeliveryFee)
                                if (!isNaN(fee) && fee >= 0) {
                                  setDeliveryFee(fee)
                                  setDeliveryFeeSaved(true)
                                  setEditDeliveryFee('')
                                }
                              }}
                              className="w-full gap-2"
                              disabled={!editDeliveryFee || parseFloat(editDeliveryFee) < 0}
                            >
                              <DollarSign className="h-4 w-4" />
                              Salvar Taxa
                            </Button>
                          </div>
                        </CardContent>
                      </Card>

                      {/* Alterar Senha */}
                      <Card className="border-border/50">
                        <CardContent className="p-5">
                          <div className="flex items-center gap-3 mb-5">
                            <div className="flex h-10 w-10 items-center justify-center rounded-full bg-amber-500/10">
                              <Key className="h-5 w-5 text-amber-500" />
                            </div>
                            <div>
                              <h3 className="font-semibold text-foreground">Seguranca</h3>
                              <p className="text-xs text-muted-foreground">Alterar senha de acesso ao painel</p>
                            </div>
                          </div>

                          <div className="space-y-3">
                            <div>
                              <Label className="text-xs text-muted-foreground">Nova Senha</Label>
                              <Input
                                type="password"
                                value={newPassword}
                                onChange={(e) => { setNewPassword(e.target.value); setResetError(''); setResetSuccess('') }}
                                placeholder="••••••••"
                                className="mt-1.5"
                                autoComplete="new-password"
                              />
                            </div>
                            <div>
                              <Label className="text-xs text-muted-foreground">Confirmar Nova Senha</Label>
                              <Input
                                type="password"
                                value={confirmPassword}
                                onChange={(e) => { setConfirmPassword(e.target.value); setResetError(''); setResetSuccess('') }}
                                placeholder="••••••••"
                                className="mt-1.5"
                                autoComplete="new-password"
                              />
                            </div>

                            {resetError && (
                              <div className="flex items-center gap-2 rounded-lg bg-destructive/10 p-2.5 text-sm text-destructive">
                                <AlertCircle className="h-4 w-4 shrink-0" />
                                {resetError}
                              </div>
                            )}

                            {resetSuccess && (
                              <div className="flex items-center gap-2 rounded-lg bg-emerald-500/10 p-2.5 text-sm text-emerald-400">
                                <Check className="h-4 w-4 shrink-0" />
                                {resetSuccess}
                              </div>
                            )}

                            <Button
                              onClick={handleChangePassword}
                              className="w-full gap-2"
                              disabled={!newPassword || !confirmPassword}
                            >
                              <Key className="h-4 w-4" />
                              Salvar Nova Senha
                            </Button>
                          </div>
                        </CardContent>
                      </Card>

                      {/* Backup e Sincronizacao */}
                      <Card className="border-border/50">
                        <CardContent className="p-5">
                          <div className="flex items-center gap-3 mb-5">
                            <div className="flex h-10 w-10 items-center justify-center rounded-full bg-blue-500/10">
                              <Settings className="h-5 w-5 text-blue-500" />
                            </div>
                            <div>
                              <h3 className="font-semibold text-foreground">Sincronizar Configuracoes</h3>
                              <p className="text-xs text-muted-foreground">Exporte para compartilhar entre dispositivos</p>
                            </div>
                          </div>

                          <div className="space-y-3">
                            <div className="text-xs text-muted-foreground space-y-1 rounded-lg bg-secondary/30 p-2.5">
                              <p>💡 <strong>Como usar:</strong></p>
                              <p>1. Clique em "Exportar" para baixar arquivo com as configs</p>
                              <p>2. Compartilhe o arquivo entre dispositivos (email, cloud, etc)</p>
                              <p>3. Em outro dispositivo, clique em "Importar" e selecione o arquivo</p>
                            </div>

                            <div className="flex gap-2">
                              <Button
                                onClick={() => {
                                  const config = {
                                    adminPassword,
                                    whatsappNumber,
                                    deliveryFee,
                                    exportedAt: new Date().toLocaleString('pt-BR')
                                  }
                                  const json = JSON.stringify(config, null, 2)
                                  const blob = new Blob([json], { type: 'application/json' })
                                  const url = URL.createObjectURL(blob)
                                  const a = document.createElement('a')
                                  a.href = url
                                  a.download = `ponto-resenha-config-${Date.now()}.json`
                                  a.click()
                                  URL.revokeObjectURL(url)
                                }}
                                className="flex-1 gap-2"
                                variant="outline"
                              >
                                <Download className="h-4 w-4" />
                                Exportar
                              </Button>

                              <Button
                                onClick={() => {
                                  const input = document.createElement('input')
                                  input.type = 'file'
                                  input.accept = '.json'
                                  input.onchange = (e) => {
                                    const file = (e.target as HTMLInputElement).files?.[0]
                                    if (!file) return
                                    const reader = new FileReader()
                                    reader.onload = (event) => {
                                      try {
                                        const config = JSON.parse(event.target?.result as string)
                                        if (config.adminPassword) setAdminPassword(config.adminPassword)
                                        if (config.whatsappNumber) setWhatsappNumber(config.whatsappNumber)
                                        if (config.deliveryFee !== undefined) setDeliveryFee(config.deliveryFee)
                                        alert('Configuracoes importadas com sucesso!')
                                      } catch {
                                        alert('Erro ao importar arquivo. Verifique se e um arquivo valido.')
                                      }
                                    }
                                    reader.readAsText(file)
                                  }
                                  input.click()
                                }}
                                className="flex-1 gap-2"
                                variant="outline"
                              >
                                <Upload className="h-4 w-4" />
                                Importar
                              </Button>
                            </div>
                          </div>
                        </CardContent>
                      </Card>

                      {/* Sobre */}
                      <Card className="border-border/50">
                        <CardContent className="p-5">
                          <div className="flex items-center gap-3 mb-4">
                            <div className="flex h-10 w-10 items-center justify-center rounded-full bg-secondary">
                              <Settings className="h-5 w-5 text-muted-foreground" />
                            </div>
                            <div>
                              <h3 className="font-semibold text-foreground">Sobre o Sistema</h3>
                              <p className="text-xs text-muted-foreground">Informacoes do cardapio digital</p>
                            </div>
                          </div>
                          <div className="space-y-2 text-sm">
                            <div className="flex justify-between">
                              <span className="text-muted-foreground">Versao</span>
                              <span className="font-medium">1.0.0</span>
                            </div>
                            <div className="flex justify-between">
                              <span className="text-muted-foreground">Desenvolvido por</span>
                              <span className="font-medium text-primary">GV Software</span>
                            </div>
                            <div className="flex justify-between">
                              <span className="text-muted-foreground">Suporte</span>
                              <span className="font-medium">contato.gvsoftware@gmail.com</span>
                            </div>
                          </div>
                        </CardContent>
                      </Card>
                    </div>
                  </TabsContent>
                </Tabs>
              </div>
            )}
          </motion.div>
        </>
      )}
    </AnimatePresence>
  )
}

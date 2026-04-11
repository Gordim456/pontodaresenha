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
  Home,
  ImagePlus,
  Camera
} from 'lucide-react'
import { useStore, Product, Order } from '@/lib/store'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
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

const ADMIN_PASSWORD = "admin123"

export function AdminPanel({ isOpen, onClose }: AdminPanelProps) {
  const [isAuthenticated, setIsAuthenticated] = useState(false)
  const [password, setPassword] = useState('')
  const [showPassword, setShowPassword] = useState(false)
  const [error, setError] = useState('')
  const [isLoading, setIsLoading] = useState(false)

  const {
    products,
    addProduct,
    updateProduct,
    deleteProduct,
    categories,
    addCategory,
    deleteCategory,
    customers,
    orders,
    updateOrderStatus,
    setIsAdmin
  } = useStore()

  const [editingProduct, setEditingProduct] = useState<Product | null>(null)
  const [newProduct, setNewProduct] = useState({
    name: '',
    description: '',
    price: '',
    category: '',
    imagePreview: '' as string
  })
  const [newCategory, setNewCategory] = useState('')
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
    if (password === ADMIN_PASSWORD) {
      setIsAuthenticated(true)
      setPassword('')
    } else {
      setError('Senha incorreta. Tente novamente.')
    }
    setIsLoading(false)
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
      image: newProduct.imagePreview || '/products/default.jpg',
      category: newProduct.category
    })
    setNewProduct({ name: '', description: '', price: '', category: '', imagePreview: '' })
    if (fileInputRef.current) fileInputRef.current.value = ''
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

  const totalRevenue = orders.filter(o => o.status === 'paid').reduce((acc, o) => acc + o.total, 0)
  const pendingOrders = orders.filter(o => o.status === 'pending').length
  const totalCredit = orders.filter(o => o.status === 'credit').reduce((acc, o) => acc + o.total, 0)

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
            transition={{ type: "spring", damping: 25, stiffness: 300 }}
            className="fixed inset-0 z-50 flex flex-col overflow-hidden bg-card sm:inset-3 sm:rounded-2xl sm:border sm:border-border/50 sm:shadow-2xl md:inset-6 lg:inset-10"
          >
            {!isAuthenticated ? (
              /* ── LOGIN SCREEN ── */
              <div className="relative flex flex-1 flex-col items-center justify-center overflow-hidden p-6">
                <div className="pointer-events-none absolute inset-0">
                  <motion.div
                    className="absolute -left-24 -top-24 h-72 w-72 rounded-full bg-primary/10 blur-3xl"
                    animate={{ scale: [1, 1.2, 1], opacity: [0.3, 0.5, 0.3] }}
                    transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                  />
                  <motion.div
                    className="absolute -bottom-24 -right-24 h-72 w-72 rounded-full bg-amber-500/10 blur-3xl"
                    animate={{ scale: [1.2, 1, 1.2], opacity: [0.2, 0.4, 0.2] }}
                    transition={{ duration: 3.5, repeat: Infinity, ease: "easeInOut" }}
                  />
                </div>

                <motion.div
                  initial={{ scale: 0.85, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  transition={{ delay: 0.1, type: "spring", damping: 20 }}
                  className="relative z-10 w-full max-w-sm"
                >
                  {/* Logo */}
                  <div className="mb-8 flex flex-col items-center">
                    <motion.div
                      animate={{ y: [0, -8, 0] }}
                      transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
                      className="relative mb-5"
                    >
                      <div className="absolute -inset-4 rounded-full bg-primary/20 blur-2xl" />
                      <Image
                        src="/logo.png"
                        alt="Ponto da Resenha"
                        width={96}
                        height={96}
                        className="relative h-24 w-24 rounded-full border-2 border-primary object-cover shadow-2xl shadow-primary/30"
                      />
                    </motion.div>
                    <h1 className="font-serif text-2xl font-bold text-foreground">Painel Admin</h1>
                    <p className="mt-1 text-sm text-muted-foreground">Ponto da Resenha - Petiscaria</p>
                  </div>

                  {/* Card de login */}
                  <div className="rounded-2xl border border-border/30 bg-secondary/30 p-6 shadow-2xl backdrop-blur-xl">
                    {/* Icone de cadeado animado */}
                    <div className="mb-6 flex justify-center">
                      <motion.div
                        animate={{ scale: [1, 1.06, 1] }}
                        transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
                        className="relative"
                      >
                        <div className="absolute -inset-3 rounded-full bg-primary/15 blur-lg" />
                        <div className="relative flex h-14 w-14 items-center justify-center rounded-full bg-gradient-to-br from-primary/20 to-amber-500/20 ring-2 ring-primary/40">
                          <Lock className="h-7 w-7 text-primary" />
                        </div>
                      </motion.div>
                    </div>

                    <div className="space-y-4">
                      <div>
                        <Label className="text-sm font-medium text-foreground/90">Senha de Acesso</Label>
                        <div className="relative mt-2">
                          <Lock className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                          <Input
                            type={showPassword ? "text" : "password"}
                            value={password}
                            onChange={(e) => { setPassword(e.target.value); setError('') }}
                            onKeyDown={(e) => e.key === 'Enter' && handleLogin()}
                            placeholder="Digite a senha"
                            className="h-12 border-border/40 bg-background/60 pl-10 pr-12 text-base focus:border-primary"
                          />
                          <button
                            type="button"
                            onClick={() => setShowPassword(!showPassword)}
                            className="absolute right-3 top-1/2 -translate-y-1/2 rounded p-1 text-muted-foreground transition-colors hover:text-foreground"
                          >
                            {showPassword ? <EyeOff className="h-5 w-5" /> : <Eye className="h-5 w-5" />}
                          </button>
                        </div>
                      </div>

                      <AnimatePresence>
                        {error && (
                          <motion.div
                            initial={{ opacity: 0, y: -8, height: 0 }}
                            animate={{ opacity: 1, y: 0, height: "auto" }}
                            exit={{ opacity: 0, height: 0 }}
                            className="flex items-center gap-2 rounded-lg bg-destructive/10 px-3 py-2.5 text-sm text-destructive"
                          >
                            <AlertCircle className="h-4 w-4 shrink-0" />
                            {error}
                          </motion.div>
                        )}
                      </AnimatePresence>

                      <Button
                        onClick={handleLogin}
                        disabled={isLoading || !password}
                        className="h-12 w-full bg-gradient-to-r from-primary to-amber-500 text-base font-semibold text-primary-foreground shadow-lg shadow-primary/20 transition-all hover:brightness-110 disabled:opacity-50"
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

                      <p className="text-center text-xs text-muted-foreground/60">
                        Area restrita para administradores
                      </p>
                    </div>
                  </div>

                  <Button
                    variant="ghost"
                    onClick={handleClose}
                    className="mt-4 w-full text-muted-foreground hover:text-foreground"
                  >
                    Voltar ao catalogo
                  </Button>
                </motion.div>
              </div>
            ) : (
              /* ── DASHBOARD ── */
              <div className="flex h-full flex-col overflow-hidden">
                {/* Header fixo */}
                <div className="flex shrink-0 items-center justify-between border-b border-border/50 bg-secondary/20 px-4 py-3 md:px-6">
                  <div className="flex items-center gap-3">
                    <Image
                      src="/logo.png"
                      alt="Ponto da Resenha"
                      width={36}
                      height={36}
                      className="h-9 w-9 rounded-full border-2 border-primary object-cover"
                    />
                    <div>
                      <h2 className="font-serif text-base font-bold leading-tight text-foreground md:text-lg">
                        Painel Admin
                      </h2>
                      <p className="text-[10px] text-muted-foreground md:text-xs">
                        Ponto da Resenha
                      </p>
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={handleLogout}
                      className="gap-1.5 border-border/50 text-muted-foreground hover:border-destructive hover:text-destructive"
                    >
                      <LogOut className="h-3.5 w-3.5" />
                      <span className="hidden sm:inline text-xs">Sair</span>
                    </Button>
                    <Button variant="ghost" size="icon" onClick={handleClose} className="h-8 w-8 rounded-full">
                      <X className="h-4 w-4" />
                    </Button>
                  </div>
                </div>

                {/* Tabs — ocupam todo o espaco restante e scrollam internamente */}
                <Tabs defaultValue="home" className="flex min-h-0 flex-1 flex-col">
                  {/* TabsList fixo */}
                  <TabsList className="mx-3 mt-3 grid shrink-0 grid-cols-5 gap-0.5 bg-secondary/50 md:mx-6">
                    <TabsTrigger value="home" className="gap-1.5 text-xs data-[state=active]:bg-primary data-[state=active]:text-primary-foreground">
                      <Home className="h-3.5 w-3.5" />
                      <span className="hidden sm:inline">Inicio</span>
                    </TabsTrigger>
                    <TabsTrigger value="orders" className="gap-1.5 text-xs data-[state=active]:bg-primary data-[state=active]:text-primary-foreground">
                      <ShoppingBag className="h-3.5 w-3.5" />
                      <span className="hidden sm:inline">Pedidos</span>
                    </TabsTrigger>
                    <TabsTrigger value="products" className="gap-1.5 text-xs data-[state=active]:bg-primary data-[state=active]:text-primary-foreground">
                      <Package className="h-3.5 w-3.5" />
                      <span className="hidden sm:inline">Produtos</span>
                    </TabsTrigger>
                    <TabsTrigger value="categories" className="gap-1.5 text-xs data-[state=active]:bg-primary data-[state=active]:text-primary-foreground">
                      <Tags className="h-3.5 w-3.5" />
                      <span className="hidden sm:inline">Categ.</span>
                    </TabsTrigger>
                    <TabsTrigger value="customers" className="gap-1.5 text-xs data-[state=active]:bg-primary data-[state=active]:text-primary-foreground">
                      <Users className="h-3.5 w-3.5" />
                      <span className="hidden sm:inline">Clientes</span>
                    </TabsTrigger>
                  </TabsList>

                  {/* ── ABA INICIO (stats so aqui) ── */}
                  <TabsContent value="home" className="m-0 flex-1 overflow-y-auto">
                    <div className="p-4 md:p-6">
                      <p className="mb-4 text-xs font-semibold uppercase tracking-widest text-muted-foreground">
                        Resumo do dia
                      </p>
                      <div className="grid grid-cols-2 gap-3 md:grid-cols-4">
                        {[
                          { label: 'Receita', value: formatPrice(totalRevenue), icon: DollarSign, color: 'emerald' },
                          { label: 'Pendentes', value: pendingOrders, icon: Clock, color: 'amber' },
                          { label: 'Fiado', value: formatPrice(totalCredit), icon: TrendingUp, color: 'rose' },
                          { label: 'Produtos', value: products.length, icon: Package, color: 'primary' },
                        ].map(({ label, value, icon: Icon, color }, i) => (
                          <motion.div
                            key={label}
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: i * 0.08 }}
                          >
                            <Card className={cn(
                              "border-border/30",
                              color === 'emerald' && "bg-emerald-500/5",
                              color === 'amber' && "bg-amber-500/5",
                              color === 'rose' && "bg-rose-500/5",
                              color === 'primary' && "bg-primary/5",
                            )}>
                              <CardContent className="p-4">
                                <div className={cn(
                                  "mb-2 flex h-9 w-9 items-center justify-center rounded-full",
                                  color === 'emerald' && "bg-emerald-500/15",
                                  color === 'amber' && "bg-amber-500/15",
                                  color === 'rose' && "bg-rose-500/15",
                                  color === 'primary' && "bg-primary/15",
                                )}>
                                  <Icon className={cn(
                                    "h-4 w-4",
                                    color === 'emerald' && "text-emerald-400",
                                    color === 'amber' && "text-amber-400",
                                    color === 'rose' && "text-rose-400",
                                    color === 'primary' && "text-primary",
                                  )} />
                                </div>
                                <p className="text-xs text-muted-foreground">{label}</p>
                                <p className={cn(
                                  "mt-0.5 text-lg font-bold",
                                  color === 'emerald' && "text-emerald-400",
                                  color === 'amber' && "text-amber-400",
                                  color === 'rose' && "text-rose-400",
                                  color === 'primary' && "text-primary",
                                )}>
                                  {String(value)}
                                </p>
                              </CardContent>
                            </Card>
                          </motion.div>
                        ))}
                      </div>

                      {/* Ultimos pedidos resumo */}
                      {orders.length > 0 && (
                        <div className="mt-6">
                          <p className="mb-3 text-xs font-semibold uppercase tracking-widest text-muted-foreground">
                            Ultimos pedidos
                          </p>
                          <div className="space-y-2">
                            {orders.slice(0, 5).map((order) => (
                              <div
                                key={order.id}
                                className="flex items-center justify-between rounded-xl border border-border/30 bg-secondary/20 px-4 py-3"
                              >
                                <div>
                                  <p className="text-sm font-medium text-foreground">{order.customer.name}</p>
                                  <p className="text-xs text-muted-foreground">{formatDate(order.createdAt)}</p>
                                </div>
                                <div className="flex items-center gap-3">
                                  <p className="text-sm font-semibold text-primary">{formatPrice(order.total)}</p>
                                  <Badge className={cn("border text-xs", getStatusColor(order.status))}>
                                    {getStatusLabel(order.status)}
                                  </Badge>
                                </div>
                              </div>
                            ))}
                          </div>
                        </div>
                      )}
                    </div>
                  </TabsContent>

                  {/* ── ABA PEDIDOS ── */}
                  <TabsContent value="orders" className="m-0 flex-1 overflow-y-auto">
                    <div className="p-4 md:p-6">
                      {orders.length === 0 ? (
                        <motion.div
                          initial={{ opacity: 0 }}
                          animate={{ opacity: 1 }}
                          className="flex flex-col items-center justify-center py-20 text-center"
                        >
                          <div className="mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-secondary">
                            <ShoppingBag className="h-8 w-8 text-muted-foreground" />
                          </div>
                          <p className="text-muted-foreground">Nenhum pedido ainda</p>
                          <p className="mt-1 text-xs text-muted-foreground/60">Os pedidos aparecerao aqui</p>
                        </motion.div>
                      ) : (
                        <div className="space-y-3">
                          {orders.map((order, index) => (
                            <motion.div
                              key={order.id}
                              initial={{ opacity: 0, y: 16 }}
                              animate={{ opacity: 1, y: 0 }}
                              transition={{ delay: index * 0.04 }}
                            >
                              <Card className="border-border/30 bg-secondary/20">
                                <CardHeader className="pb-2 pt-4">
                                  <div className="flex items-start justify-between gap-3">
                                    <div>
                                      <CardTitle className="text-sm text-card-foreground">
                                        Pedido #{order.id.slice(-6)}
                                      </CardTitle>
                                      <p className="text-xs text-muted-foreground">
                                        {order.customer.name} · {formatDate(order.createdAt)}
                                      </p>
                                    </div>
                                    <Badge className={cn("shrink-0 border text-xs font-medium", getStatusColor(order.status))}>
                                      {getStatusLabel(order.status)}
                                    </Badge>
                                  </div>
                                </CardHeader>
                                <CardContent className="pb-4">
                                  <div className="mb-3 space-y-1 text-xs">
                                    {order.items.map((item) => (
                                      <div key={item.id} className="flex justify-between text-muted-foreground">
                                        <span>{item.quantity}x {item.name}</span>
                                        <span>{formatPrice(item.price * item.quantity)}</span>
                                      </div>
                                    ))}
                                    <div className="flex justify-between border-t border-border/30 pt-2 text-sm font-semibold text-foreground">
                                      <span>Total</span>
                                      <span className="text-primary">{formatPrice(order.total)}</span>
                                    </div>
                                  </div>
                                  <Select
                                    value={order.status}
                                    onValueChange={(v) => updateOrderStatus(order.id, v as Order['status'])}
                                  >
                                    <SelectTrigger className="h-9 border-border/30 bg-background/50 text-xs">
                                      <SelectValue />
                                    </SelectTrigger>
                                    <SelectContent>
                                      <SelectItem value="pending">Pendente</SelectItem>
                                      <SelectItem value="paid">Pago</SelectItem>
                                      <SelectItem value="credit">Fiado</SelectItem>
                                    </SelectContent>
                                  </Select>
                                </CardContent>
                              </Card>
                            </motion.div>
                          ))}
                        </div>
                      )}
                    </div>
                  </TabsContent>

                  {/* ── ABA PRODUTOS ── */}
                  <TabsContent value="products" className="m-0 flex-1 overflow-y-auto">
                    <div className="space-y-5 p-4 md:p-6">
                      {/* Formulario adicionar produto */}
                      <Card className="border-border/30 bg-secondary/20">
                        <CardHeader className="pb-3">
                          <CardTitle className="flex items-center gap-2 text-sm text-card-foreground">
                            <Plus className="h-4 w-4 text-primary" />
                            Adicionar Produto
                          </CardTitle>
                        </CardHeader>
                        <CardContent className="space-y-4">
                          {/* Upload de foto */}
                          <div>
                            <Label className="text-sm text-foreground">Foto do Produto</Label>
                            <input
                              ref={fileInputRef}
                              type="file"
                              accept="image/*"
                              capture="environment"
                              onChange={handleImageSelect}
                              className="hidden"
                            />
                            <button
                              type="button"
                              onClick={() => fileInputRef.current?.click()}
                              className="mt-2 flex w-full flex-col items-center justify-center gap-2 rounded-xl border-2 border-dashed border-border/50 bg-background/40 py-6 transition-colors hover:border-primary/50 hover:bg-primary/5"
                            >
                              {newProduct.imagePreview ? (
                                <div className="relative">
                                  <img
                                    src={newProduct.imagePreview}
                                    alt="Preview"
                                    className="h-28 w-28 rounded-xl object-cover shadow-md"
                                  />
                                  <div className="absolute -right-2 -top-2 flex h-6 w-6 items-center justify-center rounded-full bg-primary text-primary-foreground">
                                    <Check className="h-3 w-3" />
                                  </div>
                                </div>
                              ) : (
                                <>
                                  <div className="flex h-12 w-12 items-center justify-center rounded-full bg-secondary">
                                    <Camera className="h-6 w-6 text-muted-foreground" />
                                  </div>
                                  <div className="text-center">
                                    <p className="text-sm font-medium text-foreground">Enviar foto</p>
                                    <p className="text-xs text-muted-foreground">Toque para selecionar da galeria ou tirar foto</p>
                                  </div>
                                </>
                              )}
                            </button>
                            {newProduct.imagePreview && (
                              <button
                                type="button"
                                onClick={() => { setNewProduct(p => ({ ...p, imagePreview: '' })); if (fileInputRef.current) fileInputRef.current.value = '' }}
                                className="mt-1.5 text-xs text-muted-foreground underline underline-offset-2 hover:text-destructive"
                              >
                                Remover foto
                              </button>
                            )}
                          </div>

                          <div className="grid gap-3 sm:grid-cols-2">
                            <div>
                              <Label className="text-sm text-foreground">Nome *</Label>
                              <Input
                                value={newProduct.name}
                                onChange={(e) => setNewProduct({ ...newProduct, name: e.target.value })}
                                placeholder="Nome do produto"
                                className="mt-1.5 border-border/30 bg-background/50"
                              />
                            </div>
                            <div>
                              <Label className="text-sm text-foreground">Preco *</Label>
                              <Input
                                type="number"
                                value={newProduct.price}
                                onChange={(e) => setNewProduct({ ...newProduct, price: e.target.value })}
                                placeholder="0,00"
                                className="mt-1.5 border-border/30 bg-background/50"
                              />
                            </div>
                          </div>
                          <div>
                            <Label className="text-sm text-foreground">Descricao</Label>
                            <Input
                              value={newProduct.description}
                              onChange={(e) => setNewProduct({ ...newProduct, description: e.target.value })}
                              placeholder="Descricao opcional"
                              className="mt-1.5 border-border/30 bg-background/50"
                            />
                          </div>
                          <div>
                            <Label className="text-sm text-foreground">Categoria *</Label>
                            <Select
                              value={newProduct.category}
                              onValueChange={(v) => setNewProduct({ ...newProduct, category: v })}
                            >
                              <SelectTrigger className="mt-1.5 border-border/30 bg-background/50">
                                <SelectValue placeholder="Selecione uma categoria" />
                              </SelectTrigger>
                              <SelectContent>
                                {categories.map((cat) => (
                                  <SelectItem key={cat} value={cat}>{cat}</SelectItem>
                                ))}
                              </SelectContent>
                            </Select>
                          </div>
                          <Button
                            onClick={handleAddProduct}
                            disabled={!newProduct.name || !newProduct.price || !newProduct.category}
                            className="w-full gap-2 bg-primary text-primary-foreground hover:bg-primary/90 disabled:opacity-40"
                          >
                            <Plus className="h-4 w-4" />
                            Adicionar Produto
                          </Button>
                        </CardContent>
                      </Card>

                      {/* Lista de produtos */}
                      <div className="grid gap-3 sm:grid-cols-2">
                        {products.map((product, index) => (
                          <motion.div
                            key={product.id}
                            initial={{ opacity: 0, scale: 0.95 }}
                            animate={{ opacity: 1, scale: 1 }}
                            transition={{ delay: index * 0.03 }}
                          >
                            <Card className="border-border/30 bg-secondary/20 transition-all hover:border-primary/30">
                              <CardContent className="p-3">
                                {editingProduct?.id === product.id ? (
                                  <div className="space-y-3">
                                    {/* Troca de foto ao editar */}
                                    <input
                                      ref={editFileInputRef}
                                      type="file"
                                      accept="image/*"
                                      capture="environment"
                                      onChange={handleEditImageSelect}
                                      className="hidden"
                                    />
                                    <button
                                      type="button"
                                      onClick={() => editFileInputRef.current?.click()}
                                      className="flex w-full items-center gap-3 rounded-lg border border-dashed border-border/40 bg-background/40 p-2 text-left transition hover:border-primary/40"
                                    >
                                      {editingProduct.image && !editingProduct.image.includes('default') ? (
                                        <img src={editingProduct.image} alt="" className="h-12 w-12 rounded-lg object-cover" />
                                      ) : (
                                        <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-secondary">
                                          <ImagePlus className="h-5 w-5 text-muted-foreground" />
                                        </div>
                                      )}
                                      <span className="text-xs text-muted-foreground">Trocar foto</span>
                                    </button>
                                    <Input
                                      value={editingProduct.name}
                                      onChange={(e) => setEditingProduct({ ...editingProduct, name: e.target.value })}
                                      className="border-border/30 bg-background/50"
                                      placeholder="Nome"
                                    />
                                    <Input
                                      type="number"
                                      value={editingProduct.price}
                                      onChange={(e) => setEditingProduct({ ...editingProduct, price: parseFloat(e.target.value) })}
                                      className="border-border/30 bg-background/50"
                                      placeholder="Preco"
                                    />
                                    <div className="flex gap-2">
                                      <Button size="sm" onClick={handleUpdateProduct} className="flex-1 bg-primary text-primary-foreground">
                                        <Check className="mr-1.5 h-3.5 w-3.5" /> Salvar
                                      </Button>
                                      <Button size="sm" variant="outline" onClick={() => setEditingProduct(null)} className="border-border/30">
                                        <X className="h-3.5 w-3.5" />
                                      </Button>
                                    </div>
                                  </div>
                                ) : (
                                  <div className="flex items-start gap-3">
                                    {/* Miniatura da foto */}
                                    <div className="flex h-14 w-14 shrink-0 items-center justify-center overflow-hidden rounded-xl bg-secondary">
                                      {product.image && !product.image.includes('default') ? (
                                        <img src={product.image} alt={product.name} className="h-full w-full object-cover" />
                                      ) : (
                                        <Package className="h-6 w-6 text-primary/40" />
                                      )}
                                    </div>
                                    <div className="min-w-0 flex-1">
                                      <h4 className="truncate text-sm font-medium text-card-foreground">{product.name}</h4>
                                      <Badge variant="outline" className="mt-0.5 border-border/30 text-[10px]">
                                        {product.category}
                                      </Badge>
                                      <p className="mt-1 text-sm font-bold text-primary">{formatPrice(product.price)}</p>
                                    </div>
                                    <div className="flex shrink-0 flex-col gap-1">
                                      <Button
                                        size="icon"
                                        variant="ghost"
                                        className="h-7 w-7 text-muted-foreground hover:text-foreground"
                                        onClick={() => setEditingProduct(product)}
                                      >
                                        <Edit3 className="h-3.5 w-3.5" />
                                      </Button>
                                      <Button
                                        size="icon"
                                        variant="ghost"
                                        className="h-7 w-7 text-muted-foreground hover:bg-destructive/10 hover:text-destructive"
                                        onClick={() => deleteProduct(product.id)}
                                      >
                                        <Trash2 className="h-3.5 w-3.5" />
                                      </Button>
                                    </div>
                                  </div>
                                )}
                              </CardContent>
                            </Card>
                          </motion.div>
                        ))}
                      </div>
                    </div>
                  </TabsContent>

                  {/* ── ABA CATEGORIAS ── */}
                  <TabsContent value="categories" className="m-0 flex-1 overflow-y-auto">
                    <div className="space-y-5 p-4 md:p-6">
                      <Card className="border-border/30 bg-secondary/20">
                        <CardHeader className="pb-3">
                          <CardTitle className="flex items-center gap-2 text-sm text-card-foreground">
                            <Plus className="h-4 w-4 text-primary" />
                            Nova Categoria
                          </CardTitle>
                        </CardHeader>
                        <CardContent>
                          <div className="flex gap-3">
                            <Input
                              value={newCategory}
                              onChange={(e) => setNewCategory(e.target.value)}
                              onKeyDown={(e) => e.key === 'Enter' && handleAddCategory()}
                              placeholder="Nome da categoria"
                              className="border-border/30 bg-background/50"
                            />
                            <Button onClick={handleAddCategory} className="shrink-0 gap-2 bg-primary text-primary-foreground hover:bg-primary/90">
                              <Plus className="h-4 w-4" />
                              Adicionar
                            </Button>
                          </div>
                        </CardContent>
                      </Card>

                      <div className="grid gap-3 sm:grid-cols-2">
                        {categories.map((category, index) => (
                          <motion.div
                            key={category}
                            initial={{ opacity: 0, scale: 0.95 }}
                            animate={{ opacity: 1, scale: 1 }}
                            transition={{ delay: index * 0.05 }}
                          >
                            <Card className="border-border/30 bg-secondary/20 transition-all hover:border-primary/30">
                              <CardContent className="flex items-center justify-between p-4">
                                <div className="flex items-center gap-3">
                                  <div className="flex h-9 w-9 items-center justify-center rounded-full bg-primary/10">
                                    <Tags className="h-4 w-4 text-primary" />
                                  </div>
                                  <span className="font-medium text-card-foreground">{category}</span>
                                </div>
                                <Button
                                  size="icon"
                                  variant="ghost"
                                  className="h-8 w-8 text-muted-foreground hover:bg-destructive/10 hover:text-destructive"
                                  onClick={() => deleteCategory(category)}
                                >
                                  <Trash2 className="h-3.5 w-3.5" />
                                </Button>
                              </CardContent>
                            </Card>
                          </motion.div>
                        ))}
                      </div>
                    </div>
                  </TabsContent>

                  {/* ── ABA CLIENTES ── */}
                  <TabsContent value="customers" className="m-0 flex-1 overflow-y-auto">
                    <div className="p-4 md:p-6">
                      {customers.length === 0 ? (
                        <motion.div
                          initial={{ opacity: 0 }}
                          animate={{ opacity: 1 }}
                          className="flex flex-col items-center justify-center py-20 text-center"
                        >
                          <div className="mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-secondary">
                            <Users className="h-8 w-8 text-muted-foreground" />
                          </div>
                          <p className="text-muted-foreground">Nenhum cliente ainda</p>
                          <p className="mt-1 text-xs text-muted-foreground/60">Os clientes aparecerao aqui</p>
                        </motion.div>
                      ) : (
                        <div className="grid gap-3 sm:grid-cols-2">
                          {customers.map((customer, index) => (
                            <motion.div
                              key={customer.id}
                              initial={{ opacity: 0, y: 16 }}
                              animate={{ opacity: 1, y: 0 }}
                              transition={{ delay: index * 0.05 }}
                            >
                              <Card className="border-border/30 bg-secondary/20 transition-all hover:border-primary/30">
                                <CardContent className="flex items-center gap-3 p-4">
                                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-primary/10 text-lg font-bold text-primary">
                                    {customer.name.charAt(0).toUpperCase()}
                                  </div>
                                  <div className="min-w-0 flex-1">
                                    <h4 className="truncate font-medium text-card-foreground">{customer.name}</h4>
                                    <p className="truncate text-xs text-muted-foreground">{customer.phone}</p>
                                    {customer.address && (
                                      <p className="mt-0.5 truncate text-xs text-muted-foreground/60">{customer.address}</p>
                                    )}
                                  </div>
                                </CardContent>
                              </Card>
                            </motion.div>
                          ))}
                        </div>
                      )}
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

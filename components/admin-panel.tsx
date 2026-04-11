"use client"

import { useState } from 'react'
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
  EyeOff
} from 'lucide-react'
import { useStore, Product, Order } from '@/lib/store'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { ScrollArea } from '@/components/ui/scroll-area'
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
    category: ''
  })
  const [newCategory, setNewCategory] = useState('')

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
    
    await new Promise(resolve => setTimeout(resolve, 800))
    
    if (password === ADMIN_PASSWORD) {
      setIsAuthenticated(true)
      setPassword('')
    } else {
      setError('Senha incorreta')
    }
    setIsLoading(false)
  }

  const handleLogout = () => {
    setIsAuthenticated(false)
    setIsAdmin(false)
    onClose()
  }

  const handleAddProduct = () => {
    if (!newProduct.name || !newProduct.price || !newProduct.category) return

    addProduct({
      id: Date.now().toString(),
      name: newProduct.name,
      description: newProduct.description,
      price: parseFloat(newProduct.price),
      image: '/products/default.jpg',
      category: newProduct.category
    })

    setNewProduct({ name: '', description: '', price: '', category: '' })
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

  // Calculate stats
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
            className="fixed inset-2 z-50 flex flex-col overflow-hidden rounded-2xl border border-border/50 bg-card shadow-2xl sm:inset-4 md:inset-8 lg:inset-12"
          >
            {!isAuthenticated ? (
              // Login Screen
              <div className="relative flex flex-1 flex-col items-center justify-center p-6 overflow-hidden">
                {/* Background decorations */}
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
                  {/* Logo with glow */}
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

                  {/* Login Form Card */}
                  <Card className="border-border/30 bg-card/80 backdrop-blur-xl shadow-2xl">
                    <CardContent className="p-8">
                      {/* Lock icon with animated ring */}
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
                              className="h-12 bg-secondary/50 border-border/50 pl-10 pr-12 text-base placeholder:text-muted-foreground/50 focus:border-primary focus:ring-primary/20"
                            />
                            <button
                              type="button"
                              onClick={() => setShowPassword(!showPassword)}
                              className="absolute right-3 top-1/2 -translate-y-1/2 rounded-md p-1 text-muted-foreground transition-colors hover:bg-secondary hover:text-foreground"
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
                          className="h-12 w-full gap-2 bg-gradient-to-r from-primary to-amber-500 text-primary-foreground text-base font-semibold shadow-lg shadow-primary/25 transition-all hover:shadow-xl hover:shadow-primary/30 hover:brightness-110 disabled:opacity-50"
                        >
                          {isLoading ? (
                            <motion.div
                              animate={{ rotate: 360 }}
                              transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
                              className="h-5 w-5 rounded-full border-2 border-primary-foreground border-t-transparent"
                            />
                          ) : (
                            <>
                              Acessar Painel
                            </>
                          )}
                        </Button>

                        <p className="pt-2 text-center text-xs text-muted-foreground/70">
                          Area restrita para administradores
                        </p>
                      </div>
                    </CardContent>
                  </Card>

                  <Button
                    variant="ghost"
                    onClick={handleClose}
                    className="mt-4 w-full text-muted-foreground"
                  >
                    Voltar ao catalogo
                  </Button>
                </motion.div>
              </div>
            ) : (
              // Admin Dashboard
              <>
                <div className="flex items-center justify-between border-b border-border/50 bg-secondary/20 p-4 md:p-6">
                  <div className="flex items-center gap-3">
                    <Image
                      src="/logo.png"
                      alt="Ponto da Resenha"
                      width={40}
                      height={40}
                      className="h-10 w-10 rounded-full border-2 border-primary object-cover"
                    />
                    <div>
                      <h2 className="font-serif text-xl font-bold text-foreground">
                        Painel Admin
                      </h2>
                      <p className="text-xs text-muted-foreground">
                        Ponto da Resenha - Petiscaria
                      </p>
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <Button 
                      variant="outline" 
                      size="sm" 
                      onClick={handleLogout}
                      className="gap-2 border-border/50 text-muted-foreground hover:border-destructive hover:text-destructive"
                    >
                      <LogOut className="h-4 w-4" />
                      <span className="hidden sm:inline">Sair</span>
                    </Button>
                    <Button variant="ghost" size="icon" onClick={handleClose} className="rounded-full">
                      <X className="h-5 w-5" />
                    </Button>
                  </div>
                </div>

                {/* Stats Cards */}
                <div className="grid grid-cols-2 gap-3 p-4 md:grid-cols-4 md:p-6">
                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.1 }}
                  >
                    <Card className="border-border/30 bg-emerald-500/5">
                      <CardContent className="p-4">
                        <div className="flex items-center gap-3">
                          <div className="flex h-10 w-10 items-center justify-center rounded-full bg-emerald-500/10">
                            <DollarSign className="h-5 w-5 text-emerald-400" />
                          </div>
                          <div>
                            <p className="text-xs text-muted-foreground">Receita</p>
                            <p className="text-lg font-bold text-emerald-400">{formatPrice(totalRevenue)}</p>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  </motion.div>

                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.2 }}
                  >
                    <Card className="border-border/30 bg-amber-500/5">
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
                  </motion.div>

                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.3 }}
                  >
                    <Card className="border-border/30 bg-rose-500/5">
                      <CardContent className="p-4">
                        <div className="flex items-center gap-3">
                          <div className="flex h-10 w-10 items-center justify-center rounded-full bg-rose-500/10">
                            <TrendingUp className="h-5 w-5 text-rose-400" />
                          </div>
                          <div>
                            <p className="text-xs text-muted-foreground">Fiado</p>
                            <p className="text-lg font-bold text-rose-400">{formatPrice(totalCredit)}</p>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  </motion.div>

                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.4 }}
                  >
                    <Card className="border-border/30 bg-primary/5">
                      <CardContent className="p-4">
                        <div className="flex items-center gap-3">
                          <div className="flex h-10 w-10 items-center justify-center rounded-full bg-primary/10">
                            <Package className="h-5 w-5 text-primary" />
                          </div>
                          <div>
                            <p className="text-xs text-muted-foreground">Produtos</p>
                            <p className="text-lg font-bold text-primary">{products.length}</p>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  </motion.div>
                </div>

                <Tabs defaultValue="orders" className="flex flex-1 flex-col overflow-hidden">
                  <TabsList className="mx-4 grid w-auto grid-cols-4 bg-secondary/50 md:mx-6">
                    <TabsTrigger value="orders" className="gap-2 data-[state=active]:bg-primary data-[state=active]:text-primary-foreground">
                      <ShoppingBag className="h-4 w-4" />
                      <span className="hidden sm:inline">Pedidos</span>
                    </TabsTrigger>
                    <TabsTrigger value="products" className="gap-2 data-[state=active]:bg-primary data-[state=active]:text-primary-foreground">
                      <Package className="h-4 w-4" />
                      <span className="hidden sm:inline">Produtos</span>
                    </TabsTrigger>
                    <TabsTrigger value="categories" className="gap-2 data-[state=active]:bg-primary data-[state=active]:text-primary-foreground">
                      <Tags className="h-4 w-4" />
                      <span className="hidden sm:inline">Categorias</span>
                    </TabsTrigger>
                    <TabsTrigger value="customers" className="gap-2 data-[state=active]:bg-primary data-[state=active]:text-primary-foreground">
                      <Users className="h-4 w-4" />
                      <span className="hidden sm:inline">Clientes</span>
                    </TabsTrigger>
                  </TabsList>

                  <div className="flex-1 overflow-hidden p-4 md:p-6">
                    <TabsContent value="orders" className="m-0 h-full">
                      <ScrollArea className="h-full pr-4">
                        {orders.length === 0 ? (
                          <motion.div 
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            className="flex flex-col items-center justify-center py-16 text-center"
                          >
                            <div className="mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-secondary">
                              <ShoppingBag className="h-8 w-8 text-muted-foreground" />
                            </div>
                            <p className="text-muted-foreground">Nenhum pedido ainda</p>
                            <p className="mt-1 text-xs text-muted-foreground/70">Os pedidos aparecerao aqui</p>
                          </motion.div>
                        ) : (
                          <div className="grid gap-4">
                            {orders.map((order, index) => (
                              <motion.div
                                key={order.id}
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ delay: index * 0.05 }}
                              >
                                <Card className="border-border/30 bg-secondary/20 transition-colors hover:border-border/50">
                                  <CardHeader className="pb-3">
                                    <div className="flex items-start justify-between gap-4">
                                      <div>
                                        <CardTitle className="text-base text-card-foreground">
                                          Pedido #{order.id.slice(-6)}
                                        </CardTitle>
                                        <p className="text-sm text-muted-foreground">
                                          {order.customer.name} - {formatDate(order.createdAt)}
                                        </p>
                                      </div>
                                      <Badge className={cn("border font-medium", getStatusColor(order.status))}>
                                        {getStatusLabel(order.status)}
                                      </Badge>
                                    </div>
                                  </CardHeader>
                                  <CardContent>
                                    <div className="mb-4 space-y-1.5 text-sm">
                                      {order.items.map((item) => (
                                        <div key={item.id} className="flex justify-between text-muted-foreground">
                                          <span>{item.quantity}x {item.name}</span>
                                          <span>{formatPrice(item.price * item.quantity)}</span>
                                        </div>
                                      ))}
                                      <div className="flex justify-between border-t border-border/30 pt-2 font-semibold text-foreground">
                                        <span>Total</span>
                                        <span className="text-primary">{formatPrice(order.total)}</span>
                                      </div>
                                    </div>
                                    
                                    <Select
                                      value={order.status}
                                      onValueChange={(value) => updateOrderStatus(order.id, value as Order['status'])}
                                    >
                                      <SelectTrigger className="bg-background/50 border-border/30">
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
                      </ScrollArea>
                    </TabsContent>

                    <TabsContent value="products" className="m-0 h-full">
                      <ScrollArea className="h-full pr-4">
                        <div className="space-y-6">
                          {/* Add new product */}
                          <Card className="border-border/30 bg-secondary/20">
                            <CardHeader className="pb-4">
                              <CardTitle className="flex items-center gap-2 text-base text-card-foreground">
                                <Plus className="h-4 w-4 text-primary" />
                                Adicionar Produto
                              </CardTitle>
                            </CardHeader>
                            <CardContent className="space-y-4">
                              <div className="grid gap-4 sm:grid-cols-2">
                                <div>
                                  <Label className="text-sm text-foreground">Nome</Label>
                                  <Input
                                    value={newProduct.name}
                                    onChange={(e) => setNewProduct({ ...newProduct, name: e.target.value })}
                                    placeholder="Nome do produto"
                                    className="mt-1.5 bg-background/50 border-border/30"
                                  />
                                </div>
                                <div>
                                  <Label className="text-sm text-foreground">Preco</Label>
                                  <Input
                                    type="number"
                                    value={newProduct.price}
                                    onChange={(e) => setNewProduct({ ...newProduct, price: e.target.value })}
                                    placeholder="0,00"
                                    className="mt-1.5 bg-background/50 border-border/30"
                                  />
                                </div>
                              </div>
                              <div>
                                <Label className="text-sm text-foreground">Descricao</Label>
                                <Input
                                  value={newProduct.description}
                                  onChange={(e) => setNewProduct({ ...newProduct, description: e.target.value })}
                                  placeholder="Descricao do produto"
                                  className="mt-1.5 bg-background/50 border-border/30"
                                />
                              </div>
                              <div>
                                <Label className="text-sm text-foreground">Categoria</Label>
                                <Select
                                  value={newProduct.category}
                                  onValueChange={(value) => setNewProduct({ ...newProduct, category: value })}
                                >
                                  <SelectTrigger className="mt-1.5 bg-background/50 border-border/30">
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
                                className="w-full gap-2 bg-primary text-primary-foreground hover:bg-primary/90"
                              >
                                <Plus className="h-4 w-4" />
                                Adicionar Produto
                              </Button>
                            </CardContent>
                          </Card>

                          {/* Products list */}
                          <div className="grid gap-3 sm:grid-cols-2">
                            {products.map((product, index) => (
                              <motion.div
                                key={product.id}
                                initial={{ opacity: 0, scale: 0.95 }}
                                animate={{ opacity: 1, scale: 1 }}
                                transition={{ delay: index * 0.03 }}
                              >
                                <Card className="border-border/30 bg-secondary/20 transition-all hover:border-primary/30">
                                  <CardContent className="p-4">
                                    {editingProduct?.id === product.id ? (
                                      <div className="space-y-3">
                                        <Input
                                          value={editingProduct.name}
                                          onChange={(e) => setEditingProduct({ ...editingProduct, name: e.target.value })}
                                          className="bg-background/50 border-border/30"
                                        />
                                        <Input
                                          type="number"
                                          value={editingProduct.price}
                                          onChange={(e) => setEditingProduct({ ...editingProduct, price: parseFloat(e.target.value) })}
                                          className="bg-background/50 border-border/30"
                                        />
                                        <div className="flex gap-2">
                                          <Button size="sm" onClick={handleUpdateProduct} className="bg-primary text-primary-foreground">
                                            <Check className="h-4 w-4" />
                                          </Button>
                                          <Button size="sm" variant="outline" onClick={() => setEditingProduct(null)} className="border-border/30">
                                            <X className="h-4 w-4" />
                                          </Button>
                                        </div>
                                      </div>
                                    ) : (
                                      <div className="flex items-start justify-between gap-3">
                                        <div>
                                          <h4 className="font-medium text-card-foreground">{product.name}</h4>
                                          <Badge variant="outline" className="mt-1 border-border/30 text-xs">
                                            {product.category}
                                          </Badge>
                                          <p className="mt-2 text-base font-semibold text-primary">{formatPrice(product.price)}</p>
                                        </div>
                                        <div className="flex gap-1">
                                          <Button
                                            size="icon"
                                            variant="ghost"
                                            className="h-8 w-8 text-muted-foreground hover:text-foreground"
                                            onClick={() => setEditingProduct(product)}
                                          >
                                            <Edit3 className="h-4 w-4" />
                                          </Button>
                                          <Button
                                            size="icon"
                                            variant="ghost"
                                            className="h-8 w-8 text-muted-foreground hover:bg-destructive/10 hover:text-destructive"
                                            onClick={() => deleteProduct(product.id)}
                                          >
                                            <Trash2 className="h-4 w-4" />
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
                      </ScrollArea>
                    </TabsContent>

                    <TabsContent value="categories" className="m-0 h-full">
                      <ScrollArea className="h-full pr-4">
                        <div className="space-y-6">
                          <Card className="border-border/30 bg-secondary/20">
                            <CardHeader className="pb-4">
                              <CardTitle className="flex items-center gap-2 text-base text-card-foreground">
                                <Plus className="h-4 w-4 text-primary" />
                                Nova Categoria
                              </CardTitle>
                            </CardHeader>
                            <CardContent>
                              <div className="flex gap-3">
                                <Input
                                  value={newCategory}
                                  onChange={(e) => setNewCategory(e.target.value)}
                                  placeholder="Nome da categoria"
                                  className="bg-background/50 border-border/30"
                                />
                                <Button onClick={handleAddCategory} className="gap-2 bg-primary text-primary-foreground hover:bg-primary/90">
                                  <Plus className="h-4 w-4" />
                                  Adicionar
                                </Button>
                              </div>
                            </CardContent>
                          </Card>

                          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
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
                                      <div className="flex h-10 w-10 items-center justify-center rounded-full bg-primary/10">
                                        <Tags className="h-5 w-5 text-primary" />
                                      </div>
                                      <span className="font-medium text-card-foreground">{category}</span>
                                    </div>
                                    <Button
                                      size="icon"
                                      variant="ghost"
                                      className="h-8 w-8 text-muted-foreground hover:bg-destructive/10 hover:text-destructive"
                                      onClick={() => deleteCategory(category)}
                                    >
                                      <Trash2 className="h-4 w-4" />
                                    </Button>
                                  </CardContent>
                                </Card>
                              </motion.div>
                            ))}
                          </div>
                        </div>
                      </ScrollArea>
                    </TabsContent>

                    <TabsContent value="customers" className="m-0 h-full">
                      <ScrollArea className="h-full pr-4">
                        {customers.length === 0 ? (
                          <motion.div 
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            className="flex flex-col items-center justify-center py-16 text-center"
                          >
                            <div className="mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-secondary">
                              <Users className="h-8 w-8 text-muted-foreground" />
                            </div>
                            <p className="text-muted-foreground">Nenhum cliente cadastrado</p>
                            <p className="mt-1 text-xs text-muted-foreground/70">Os clientes aparecerao aqui</p>
                          </motion.div>
                        ) : (
                          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
                            {customers.map((customer, index) => (
                              <motion.div
                                key={customer.id}
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ delay: index * 0.05 }}
                              >
                                <Card className="border-border/30 bg-secondary/20 transition-all hover:border-primary/30">
                                  <CardContent className="p-4">
                                    <div className="flex items-center gap-3">
                                      <div className="flex h-11 w-11 items-center justify-center rounded-full bg-primary/10 text-lg font-semibold text-primary">
                                        {customer.name.charAt(0).toUpperCase()}
                                      </div>
                                      <div className="min-w-0 flex-1">
                                        <h4 className="truncate font-medium text-card-foreground">{customer.name}</h4>
                                        <p className="truncate text-sm text-muted-foreground">{customer.phone}</p>
                                        {customer.address && (
                                          <p className="mt-1 truncate text-xs text-muted-foreground/70">{customer.address}</p>
                                        )}
                                      </div>
                                    </div>
                                  </CardContent>
                                </Card>
                              </motion.div>
                            ))}
                          </div>
                        )}
                      </ScrollArea>
                    </TabsContent>
                  </div>
                </Tabs>
              </>
            )}
          </motion.div>
        </>
      )}
    </AnimatePresence>
  )
}

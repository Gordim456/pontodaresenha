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
  Wine,
  Check,
  AlertCircle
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

interface AdminPanelProps {
  isOpen: boolean
  onClose: () => void
}

export function AdminPanel({ isOpen, onClose }: AdminPanelProps) {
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
      case 'pending': return 'bg-yellow-500/10 text-yellow-500 border-yellow-500/20'
      case 'paid': return 'bg-green-500/10 text-green-500 border-green-500/20'
      case 'credit': return 'bg-red-500/10 text-red-500 border-red-500/20'
    }
  }

  const getStatusLabel = (status: Order['status']) => {
    switch (status) {
      case 'pending': return '🟡 Pendente'
      case 'paid': return '🟢 Pago'
      case 'credit': return '🔴 Fiado'
    }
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
            className="fixed inset-0 z-50 bg-background/90 backdrop-blur-md"
          />
          
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.95 }}
            className="fixed inset-4 z-50 flex flex-col overflow-hidden rounded-2xl border border-border bg-background shadow-2xl md:inset-8 lg:inset-16"
          >
            <div className="flex items-center justify-between border-b border-border p-4 md:p-6">
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-full bg-primary/10">
                  <Wine className="h-5 w-5 text-primary" />
                </div>
                <div>
                  <h2 className="font-serif text-xl font-bold text-foreground">
                    Painel Admin
                  </h2>
                  <p className="text-sm text-muted-foreground">
                    Gerencie sua loja
                  </p>
                </div>
              </div>
              <Button variant="ghost" size="icon" onClick={handleClose} className="rounded-full">
                <X className="h-5 w-5" />
              </Button>
            </div>

            <Tabs defaultValue="orders" className="flex flex-1 flex-col overflow-hidden">
              <TabsList className="mx-4 mt-4 grid w-auto grid-cols-4 md:mx-6">
                <TabsTrigger value="orders" className="gap-2">
                  <ShoppingBag className="h-4 w-4" />
                  <span className="hidden sm:inline">Pedidos</span>
                </TabsTrigger>
                <TabsTrigger value="products" className="gap-2">
                  <Package className="h-4 w-4" />
                  <span className="hidden sm:inline">Produtos</span>
                </TabsTrigger>
                <TabsTrigger value="categories" className="gap-2">
                  <Tags className="h-4 w-4" />
                  <span className="hidden sm:inline">Categorias</span>
                </TabsTrigger>
                <TabsTrigger value="customers" className="gap-2">
                  <Users className="h-4 w-4" />
                  <span className="hidden sm:inline">Clientes</span>
                </TabsTrigger>
              </TabsList>

              <div className="flex-1 overflow-hidden p-4 md:p-6">
                <TabsContent value="orders" className="m-0 h-full">
                  <ScrollArea className="h-full">
                    {orders.length === 0 ? (
                      <div className="flex flex-col items-center justify-center py-12 text-center">
                        <AlertCircle className="mb-4 h-12 w-12 text-muted-foreground/50" />
                        <p className="text-muted-foreground">Nenhum pedido ainda</p>
                      </div>
                    ) : (
                      <div className="grid gap-4">
                        {orders.map((order) => (
                          <Card key={order.id} className="border-border bg-card">
                            <CardHeader className="pb-3">
                              <div className="flex items-start justify-between gap-4">
                                <div>
                                  <CardTitle className="text-base text-card-foreground">
                                    Pedido #{order.id.slice(-6)}
                                  </CardTitle>
                                  <p className="text-sm text-muted-foreground">
                                    {order.customer.name} • {formatDate(order.createdAt)}
                                  </p>
                                </div>
                                <Badge className={cn("border", getStatusColor(order.status))}>
                                  {getStatusLabel(order.status)}
                                </Badge>
                              </div>
                            </CardHeader>
                            <CardContent>
                              <div className="mb-4 space-y-1 text-sm">
                                {order.items.map((item) => (
                                  <div key={item.id} className="flex justify-between text-muted-foreground">
                                    <span>{item.quantity}x {item.name}</span>
                                    <span>{formatPrice(item.price * item.quantity)}</span>
                                  </div>
                                ))}
                                <div className="flex justify-between border-t border-border pt-2 font-medium text-foreground">
                                  <span>Total</span>
                                  <span className="text-primary">{formatPrice(order.total)}</span>
                                </div>
                              </div>
                              
                              <div className="flex gap-2">
                                <Select
                                  value={order.status}
                                  onValueChange={(value) => updateOrderStatus(order.id, value as Order['status'])}
                                >
                                  <SelectTrigger className="bg-input border-border">
                                    <SelectValue />
                                  </SelectTrigger>
                                  <SelectContent>
                                    <SelectItem value="pending">🟡 Pendente</SelectItem>
                                    <SelectItem value="paid">🟢 Pago</SelectItem>
                                    <SelectItem value="credit">🔴 Fiado</SelectItem>
                                  </SelectContent>
                                </Select>
                              </div>
                            </CardContent>
                          </Card>
                        ))}
                      </div>
                    )}
                  </ScrollArea>
                </TabsContent>

                <TabsContent value="products" className="m-0 h-full">
                  <ScrollArea className="h-full">
                    <div className="space-y-6">
                      {/* Add new product */}
                      <Card className="border-border bg-card">
                        <CardHeader>
                          <CardTitle className="text-base text-card-foreground">Adicionar Produto</CardTitle>
                        </CardHeader>
                        <CardContent className="space-y-3">
                          <div className="grid gap-3 sm:grid-cols-2">
                            <div>
                              <Label className="text-foreground">Nome</Label>
                              <Input
                                value={newProduct.name}
                                onChange={(e) => setNewProduct({ ...newProduct, name: e.target.value })}
                                placeholder="Nome do produto"
                                className="mt-1 bg-input border-border"
                              />
                            </div>
                            <div>
                              <Label className="text-foreground">Preço</Label>
                              <Input
                                type="number"
                                value={newProduct.price}
                                onChange={(e) => setNewProduct({ ...newProduct, price: e.target.value })}
                                placeholder="0,00"
                                className="mt-1 bg-input border-border"
                              />
                            </div>
                          </div>
                          <div>
                            <Label className="text-foreground">Descrição</Label>
                            <Input
                              value={newProduct.description}
                              onChange={(e) => setNewProduct({ ...newProduct, description: e.target.value })}
                              placeholder="Descrição do produto"
                              className="mt-1 bg-input border-border"
                            />
                          </div>
                          <div>
                            <Label className="text-foreground">Categoria</Label>
                            <Select
                              value={newProduct.category}
                              onValueChange={(value) => setNewProduct({ ...newProduct, category: value })}
                            >
                              <SelectTrigger className="mt-1 bg-input border-border">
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
                            className="w-full gap-2 bg-primary text-primary-foreground"
                          >
                            <Plus className="h-4 w-4" />
                            Adicionar Produto
                          </Button>
                        </CardContent>
                      </Card>

                      {/* Products list */}
                      <div className="grid gap-3 sm:grid-cols-2">
                        {products.map((product) => (
                          <Card key={product.id} className="border-border bg-card">
                            <CardContent className="p-4">
                              {editingProduct?.id === product.id ? (
                                <div className="space-y-2">
                                  <Input
                                    value={editingProduct.name}
                                    onChange={(e) => setEditingProduct({ ...editingProduct, name: e.target.value })}
                                    className="bg-input border-border"
                                  />
                                  <Input
                                    type="number"
                                    value={editingProduct.price}
                                    onChange={(e) => setEditingProduct({ ...editingProduct, price: parseFloat(e.target.value) })}
                                    className="bg-input border-border"
                                  />
                                  <div className="flex gap-2">
                                    <Button size="sm" onClick={handleUpdateProduct} className="bg-primary text-primary-foreground">
                                      <Check className="h-4 w-4" />
                                    </Button>
                                    <Button size="sm" variant="outline" onClick={() => setEditingProduct(null)}>
                                      <X className="h-4 w-4" />
                                    </Button>
                                  </div>
                                </div>
                              ) : (
                                <div className="flex items-start justify-between gap-3">
                                  <div>
                                    <h4 className="font-medium text-card-foreground">{product.name}</h4>
                                    <p className="text-sm text-muted-foreground">{product.category}</p>
                                    <p className="text-sm font-semibold text-primary">{formatPrice(product.price)}</p>
                                  </div>
                                  <div className="flex gap-1">
                                    <Button
                                      size="icon"
                                      variant="ghost"
                                      className="h-8 w-8"
                                      onClick={() => setEditingProduct(product)}
                                    >
                                      <Edit3 className="h-4 w-4" />
                                    </Button>
                                    <Button
                                      size="icon"
                                      variant="ghost"
                                      className="h-8 w-8 text-destructive hover:bg-destructive/10"
                                      onClick={() => deleteProduct(product.id)}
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
                  </ScrollArea>
                </TabsContent>

                <TabsContent value="categories" className="m-0 h-full">
                  <ScrollArea className="h-full">
                    <div className="space-y-6">
                      <Card className="border-border bg-card">
                        <CardHeader>
                          <CardTitle className="text-base text-card-foreground">Nova Categoria</CardTitle>
                        </CardHeader>
                        <CardContent>
                          <div className="flex gap-2">
                            <Input
                              value={newCategory}
                              onChange={(e) => setNewCategory(e.target.value)}
                              placeholder="Nome da categoria"
                              className="bg-input border-border"
                            />
                            <Button onClick={handleAddCategory} className="gap-2 bg-primary text-primary-foreground">
                              <Plus className="h-4 w-4" />
                              Adicionar
                            </Button>
                          </div>
                        </CardContent>
                      </Card>

                      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
                        {categories.map((category) => (
                          <Card key={category} className="border-border bg-card">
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
                                className="h-8 w-8 text-destructive hover:bg-destructive/10"
                                onClick={() => deleteCategory(category)}
                              >
                                <Trash2 className="h-4 w-4" />
                              </Button>
                            </CardContent>
                          </Card>
                        ))}
                      </div>
                    </div>
                  </ScrollArea>
                </TabsContent>

                <TabsContent value="customers" className="m-0 h-full">
                  <ScrollArea className="h-full">
                    {customers.length === 0 ? (
                      <div className="flex flex-col items-center justify-center py-12 text-center">
                        <Users className="mb-4 h-12 w-12 text-muted-foreground/50" />
                        <p className="text-muted-foreground">Nenhum cliente cadastrado</p>
                      </div>
                    ) : (
                      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
                        {customers.map((customer) => (
                          <Card key={customer.id} className="border-border bg-card">
                            <CardContent className="p-4">
                              <div className="flex items-center gap-3">
                                <div className="flex h-10 w-10 items-center justify-center rounded-full bg-primary/10">
                                  <Users className="h-5 w-5 text-primary" />
                                </div>
                                <div>
                                  <p className="font-medium text-card-foreground">
                                    {customer.name} {customer.lastName}
                                  </p>
                                  <p className="text-sm text-muted-foreground">{customer.phone}</p>
                                </div>
                              </div>
                            </CardContent>
                          </Card>
                        ))}
                      </div>
                    )}
                  </ScrollArea>
                </TabsContent>
              </div>
            </Tabs>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  )
}

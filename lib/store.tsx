"use client"

import { createContext, useContext, useState, useCallback, useEffect, ReactNode } from 'react'

export interface ProductSize {
  label: string
  price: number
}

export interface Product {
  id: string
  name: string
  description: string
  price: number
  image: string
  category: string
  sizes?: ProductSize[]
}

export interface CartItem extends Product {
  quantity: number
  selectedSize?: string
  unitPrice: number
}

export interface Customer {
  id: string
  name: string
  lastName?: string
  phone: string
}

export interface Order {
  id: string
  items: CartItem[]
  total: number
  customer: {
    name: string
    lastName?: string
    phone: string
  }
  orderType: 'delivery' | 'pickup' | 'local'
  paymentMethod: 'cash' | 'card' | 'pix'
  cashAmount?: number
  status: 'pending' | 'paid' | 'credit'
  isFiado?: boolean
  createdAt: Date
}

export interface RevenueHistory {
  total_revenue: number
  total_orders: number
  total_delivery: number
  total_dinein: number
}

interface StoreContextType {
  // Products
  products: Product[]
  setProducts: (products: Product[]) => void
  addProduct: (product: Product) => void
  updateProduct: (product: Product) => void
  deleteProduct: (id: string) => void
  
  // Categories
  categories: string[]
  setCategories: (categories: string[]) => void
  addCategory: (category: string) => void
  deleteCategory: (category: string) => void
  
  // Cart
  cart: CartItem[]
  addToCart: (product: Product, selectedSize?: string) => void
  removeFromCart: (cartItemId: string) => void
  updateQuantity: (cartItemId: string, quantity: number) => void
  clearCart: () => void
  cartTotal: number
  cartCount: number
  
  // Customers
  customers: Customer[]
  addCustomer: (customer: Customer) => void
  
  // Orders
  orders: Order[]
  addOrder: (order: Order) => void
  updateOrderStatus: (id: string, status: Order['status']) => void
  clearTodayOrders: () => Promise<void>
  markOrderAsFiado: (id: string) => Promise<void>
  unmarkOrderAsFiado: (id: string) => Promise<void>
  
  // Revenue History
  revenueHistory: RevenueHistory
  loadRevenueHistory: () => Promise<void>
  
  // Admin
  isAdmin: boolean
  setIsAdmin: (value: boolean) => void
  adminPassword: string
  setAdminPassword: (password: string) => void
  
  // Config
  whatsappNumber: string
  setWhatsappNumber: (number: string) => void
  deliveryFee: number
  setDeliveryFee: (fee: number) => void
}

const StoreContext = createContext<StoreContextType | undefined>(undefined)

const initialProducts: Product[] = [
  // PORCOES
  { id: '1', name: 'Amendoim', description: 'Porcao de amendoim torrado', price: 20.00, image: '/products/amendoim.jpg', category: 'Porcoes' },
  { id: '2', name: 'Ovo de Codorna', description: 'Porcao de ovos de codorna', price: 16.00, image: '/products/ovo-codorna.jpg', category: 'Porcoes' },
  { id: '3', name: 'Azeitona', description: 'Porcao de azeitonas', price: 13.00, image: '/products/azeitona.jpg', category: 'Porcoes' },
  { id: '4', name: 'Torresmo', description: 'Torresmo crocante', price: 35.00, image: '/products/torresmo.jpg', category: 'Porcoes' },
  { id: '5', name: 'Tabua de Frios', description: 'Selecao de frios e queijos', price: 55.00, image: '/products/tabua-frios.jpg', category: 'Porcoes' },
  { id: '6', name: 'Batata Simples', description: 'Batata frita crocante', price: 8.00, image: '/products/batata-frita.jpg', category: 'Porcoes', sizes: [{ label: 'Individual', price: 8.00 }, { label: 'P', price: 22.00 }, { label: 'G', price: 30.00 }] },
  { id: '7', name: 'Batata Cheddar Bacon', description: 'Batata com cheddar e bacon', price: 30.00, image: '/products/batata-cheddar.jpg', category: 'Porcoes', sizes: [{ label: 'P', price: 30.00 }, { label: 'G', price: 39.00 }] },
  { id: '8', name: 'Batata Completa', description: 'Batata completa com todos os acompanhamentos', price: 34.00, image: '/products/batata-cheddar.jpg', category: 'Porcoes', sizes: [{ label: 'P', price: 34.00 }, { label: 'G', price: 42.00 }] },
  { id: '9', name: 'Anel de Cebola', description: 'Aneis de cebola empanados', price: 27.00, image: '/products/anel-cebola.jpg', category: 'Porcoes' },
  { id: '10', name: 'Mini Pasteis', description: 'Mini pasteis fritos', price: 26.00, image: '/products/pastel.jpg', category: 'Porcoes', sizes: [{ label: '8 unidades', price: 26.00 }, { label: '15 unidades', price: 40.00 }] },
  { id: '11', name: 'Quibe', description: 'Porcao de quibe frito', price: 39.00, image: '/products/quibe.jpg', category: 'Porcoes' },
  { id: '12', name: 'Quibe com Catupiry', description: 'Quibe recheado com catupiry', price: 41.00, image: '/products/quibe.jpg', category: 'Porcoes' },
  { id: '13', name: 'File de Tilapia', description: 'File de tilapia empanado', price: 60.00, image: '/products/tilapia.jpg', category: 'Porcoes' },
  { id: '14', name: 'Iscas de Frango', description: 'Iscas de frango empanadas', price: 42.00, image: '/products/frango.jpg', category: 'Porcoes' },
  { id: '15', name: 'Frango a Passarinho', description: 'Frango frito em pedacos', price: 32.00, image: '/products/frango.jpg', category: 'Porcoes' },
  { id: '16', name: 'Calabresa Acebolada', description: 'Calabresa grelhada com cebola', price: 40.00, image: '/products/calabresa.jpg', category: 'Porcoes' },
  { id: '17', name: 'Costelinha de Porco', description: 'Costelinha suina assada', price: 45.00, image: '/products/costelinha.jpg', category: 'Porcoes' },
  { id: '18', name: 'Contra File', description: 'Porcao de contra file grelhado', price: 70.00, image: '/products/contrafile.jpg', category: 'Porcoes' },
  { id: '19', name: 'Mandioca Frita', description: 'Mandioca frita crocante', price: 26.00, image: '/products/mandioca.jpg', category: 'Porcoes' },
  
  // ACOMPANHAMENTOS
  { id: '20', name: 'Arroz', description: 'Porcao de arroz branco', price: 12.00, image: '/products/arroz.jpg', category: 'Acompanhamentos' },
  { id: '21', name: 'Feijao', description: 'Porcao de feijao', price: 12.00, image: '/products/feijao.jpg', category: 'Acompanhamentos' },
  { id: '22', name: 'Vinagrete', description: 'Porcao de vinagrete', price: 4.00, image: '/products/vinagrete.jpg', category: 'Acompanhamentos' },
  
  // CERVEJAS
  { id: '23', name: 'Skol', description: 'Cerveja Skol', price: 3.50, image: '/products/cerveja-lata.jpg', category: 'Cervejas', sizes: [{ label: 'Romarinho', price: 3.50 }, { label: 'Lata', price: 5.00 }, { label: '600ml', price: 9.50 }, { label: 'Litrao', price: 11.50 }] },
  { id: '24', name: 'Antartica', description: 'Cerveja Antartica', price: 3.50, image: '/products/cerveja-lata.jpg', category: 'Cervejas', sizes: [{ label: 'Romarinho', price: 3.50 }, { label: 'Lata', price: 5.00 }, { label: '600ml', price: 9.50 }, { label: 'Litrao', price: 11.50 }] },
  { id: '25', name: 'Original', description: 'Cerveja Original', price: 4.00, image: '/products/cerveja-lata.jpg', category: 'Cervejas', sizes: [{ label: 'Romarinho', price: 4.00 }, { label: 'Lata', price: 5.00 }, { label: '600ml', price: 10.00 }] },
  { id: '26', name: 'Amstel Lata', description: 'Cerveja Amstel lata 350ml', price: 5.00, image: '/products/cerveja-lata.jpg', category: 'Cervejas' },
  { id: '27', name: 'Heineken Lata', description: 'Cerveja Heineken lata 350ml', price: 8.00, image: '/products/cerveja-lata.jpg', category: 'Cervejas' },
  { id: '28', name: 'Budweiser Lata', description: 'Cerveja Budweiser lata 350ml', price: 8.00, image: '/products/cerveja-lata.jpg', category: 'Cervejas' },
  { id: '29', name: 'Heineken Long Neck', description: 'Cerveja Heineken long neck', price: 10.00, image: '/products/cerveja-lata.jpg', category: 'Cervejas' },
  
  // AGUA
  { id: '30', name: 'Agua', description: 'Agua mineral 500ml', price: 2.50, image: '/products/agua.jpg', category: 'Bebidas' },
  { id: '31', name: 'Agua com Gas', description: 'Agua mineral com gas 500ml', price: 3.00, image: '/products/agua.jpg', category: 'Bebidas' },
  
  // SUCOS
  { id: '32', name: 'Suco', description: 'Suco natural', price: 10.00, image: '/products/suco.jpg', category: 'Sucos', sizes: [{ label: 'Copo', price: 10.00 }, { label: '1L', price: 20.00 }, { label: '1,5L', price: 25.00 }] },
  
  // CAIPIRINHAS
  { id: '33', name: 'Caipirinha Maracuja', description: 'Caipirinha de maracuja', price: 20.00, image: '/products/caipirinha.jpg', category: 'Caipirinhas' },
  { id: '34', name: 'Caipirinha Limao', description: 'Caipirinha tradicional de limao', price: 15.00, image: '/products/caipirinha.jpg', category: 'Caipirinhas' },
  
  // DOSES
  { id: '35', name: 'Dose Whisky', description: 'Dose de whisky', price: 25.00, image: '/products/dose-whisky.jpg', category: 'Doses' },
  { id: '36', name: 'Dose Campari', description: 'Dose de campari', price: 20.00, image: '/products/dose-whisky.jpg', category: 'Doses' },
  { id: '37', name: 'Dose Jurupinga', description: 'Dose de jurupinga', price: 17.00, image: '/products/dose-whisky.jpg', category: 'Doses' },
  
  // REFRIGERANTES
  { id: '38', name: 'Refrigerante', description: 'Refrigerante', price: 5.00, image: '/products/refrigerante.jpg', category: 'Refrigerantes', sizes: [{ label: 'Lata', price: 5.00 }, { label: '600ml', price: 8.00 }, { label: '2L', price: 10.00 }] },
  { id: '39', name: 'H2O', description: 'H2O 500ml', price: 6.00, image: '/products/agua.jpg', category: 'Refrigerantes' },
  { id: '40', name: 'Coca-Cola', description: 'Coca-Cola', price: 5.00, image: '/products/coca-cola.jpg', category: 'Refrigerantes', sizes: [{ label: 'Lata', price: 5.00 }, { label: '600ml', price: 8.00 }, { label: '1L', price: 10.00 }, { label: '2L', price: 14.00 }, { label: '2,5L', price: 15.50 }] },
]

const initialCategories = ['Porcoes', 'Acompanhamentos', 'Cervejas', 'Bebidas', 'Sucos', 'Caipirinhas', 'Doses', 'Refrigerantes']

export function StoreProvider({ children }: { children: ReactNode }) {
  const [products, setProductsState] = useState<Product[]>(initialProducts)
  const [categories, setCategories] = useState<string[]>(initialCategories)
  const [cart, setCart] = useState<CartItem[]>([])
  const [customers, setCustomers] = useState<Customer[]>([])
  const [orders, setOrders] = useState<Order[]>([])
  const [isAdmin, setIsAdmin] = useState(false)
  const [isLoading, setIsLoading] = useState(true)
  
  // Configuracoes persistidas no banco
  const [adminPassword, setAdminPasswordState] = useState('admin123')
  const [whatsappNumber, setWhatsappNumberState] = useState('')
  const [deliveryFee, setDeliveryFeeState] = useState(0)
  const [revenueHistory, setRevenueHistory] = useState<RevenueHistory>({
    total_revenue: 0,
    total_orders: 0,
    total_delivery: 0,
    total_dinein: 0,
  })
  
  // Carregar dados do banco na inicializacao
  useEffect(() => {
    const loadData = async () => {
      try {
        // Carregar produtos
        const productsRes = await fetch('/api/products')
        if (productsRes.ok) {
          const productsData = await productsRes.json()
          if (productsData.length > 0) {
            setProductsState(productsData.map((p: { id: number; name: string; description: string; price: string; image: string; category: string; sizes?: ProductSize[] | string }) => ({
              id: p.id.toString(),
              name: p.name,
              description: p.description,
              price: parseFloat(p.price),
              image: p.image,
              category: p.category,
              sizes: p.sizes ? (typeof p.sizes === 'string' ? JSON.parse(p.sizes) : p.sizes) : undefined
            })))
          }
        }
        
        // Carregar configuracoes
        const configRes = await fetch('/api/config')
        if (configRes.ok) {
          const config = await configRes.json()
          if (config.admin_password) setAdminPasswordState(config.admin_password)
          if (config.whatsapp_number) setWhatsappNumberState(config.whatsapp_number)
          if (config.delivery_fee) setDeliveryFeeState(parseFloat(config.delivery_fee))
        }
        
        // Carregar pedidos
        const ordersRes = await fetch('/api/orders')
        if (ordersRes.ok) {
          const ordersData = await ordersRes.json()
          setOrders(ordersData.map((o: { id: number; customer_name: string; customer_phone: string; items: CartItem[]; total: string; order_type: string; payment_method: string; status: string; created_at: string; is_fiado?: boolean }) => ({
            id: o.id.toString(),
            items: o.items,
            total: parseFloat(o.total),
            customer: { name: o.customer_name, phone: o.customer_phone },
            orderType: o.order_type as 'delivery' | 'pickup' | 'local',
            paymentMethod: o.payment_method as 'cash' | 'card' | 'pix',
            status: o.status as 'pending' | 'paid' | 'credit',
            isFiado: o.is_fiado || false,
            createdAt: new Date(o.created_at)
          })))
        }
        // Carregar historico de receita
        const revenueRes = await fetch('/api/revenue-history')
        if (revenueRes.ok) {
          const revenueData = await revenueRes.json()
          setRevenueHistory({
            total_revenue: parseFloat(revenueData.total_revenue) || 0,
            total_orders: parseInt(revenueData.total_orders) || 0,
            total_delivery: parseInt(revenueData.total_delivery) || 0,
            total_dinein: parseInt(revenueData.total_dinein) || 0,
          })
        }
      } catch (error) {
        console.error('[v0] Error loading data from database:', error)
      } finally {
        setIsLoading(false)
      }
    }
    
    loadData()
  }, [])
  
  // Funcao para atualizar produtos no estado
  const setProducts = useCallback((newProducts: Product[]) => {
    setProductsState(newProducts)
  }, [])
  
  // Funcoes que salvam no banco
  const setAdminPassword = useCallback(async (password: string) => {
    setAdminPasswordState(password)
    try {
      await fetch('/api/config', {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ key: 'admin_password', value: password })
      })
    } catch (error) {
      console.error('[v0] Error saving password:', error)
    }
  }, [])
  
  const setWhatsappNumber = useCallback(async (number: string) => {
    setWhatsappNumberState(number)
    try {
      await fetch('/api/config', {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ key: 'whatsapp_number', value: number })
      })
    } catch (error) {
      console.error('[v0] Error saving whatsapp:', error)
    }
  }, [])
  
  const setDeliveryFee = useCallback(async (fee: number) => {
    setDeliveryFeeState(fee)
    try {
      await fetch('/api/config', {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ key: 'delivery_fee', value: fee.toString() })
      })
    } catch (error) {
      console.error('[v0] Error saving delivery fee:', error)
    }
  }, [])

  const addProduct = useCallback(async (product: Product) => {
    setProductsState(prev => [...prev, product])
    try {
      await fetch('/api/products', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(product)
      })
    } catch (error) {
      console.error('[v0] Error adding product:', error)
    }
  }, [])

  const updateProduct = useCallback(async (product: Product) => {
    setProductsState(prev => prev.map(p => p.id === product.id ? product : p))
    try {
      await fetch('/api/products', {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...product, id: parseInt(product.id) })
      })
    } catch (error) {
      console.error('[v0] Error updating product:', error)
    }
  }, [])

  const deleteProduct = useCallback(async (id: string) => {
    setProductsState(prev => prev.filter(p => p.id !== id))
    try {
      await fetch(`/api/products?id=${id}`, { method: 'DELETE' })
    } catch (error) {
      console.error('[v0] Error deleting product:', error)
    }
  }, [])

  const addCategory = useCallback((category: string) => {
    setCategories(prev => [...prev, category])
  }, [])

  const deleteCategory = useCallback((category: string) => {
    setCategories(prev => prev.filter(c => c !== category))
  }, [])

  const addToCart = useCallback((product: Product, selectedSize?: string) => {
    const sizeObj = selectedSize && product.sizes ? product.sizes.find(s => s.label === selectedSize) : undefined
    const unitPrice = sizeObj ? sizeObj.price : product.price
    const cartItemId = selectedSize ? `${product.id}-${selectedSize}` : product.id

    setCart(prev => {
      const existing = prev.find(item => {
        const existingCartId = item.selectedSize ? `${item.id}-${item.selectedSize}` : item.id
        return existingCartId === cartItemId
      })
      if (existing) {
        return prev.map(item => {
          const existingCartId = item.selectedSize ? `${item.id}-${item.selectedSize}` : item.id
          return existingCartId === cartItemId
            ? { ...item, quantity: item.quantity + 1 }
            : item
        })
      }
      return [...prev, { ...product, quantity: 1, selectedSize, unitPrice }]
    })
  }, [])

  const removeFromCart = useCallback((cartItemId: string) => {
    setCart(prev => prev.filter(item => {
      const id = item.selectedSize ? `${item.id}-${item.selectedSize}` : item.id
      return id !== cartItemId
    }))
  }, [])

  const updateQuantity = useCallback((cartItemId: string, quantity: number) => {
    if (quantity <= 0) {
      setCart(prev => prev.filter(item => {
        const id = item.selectedSize ? `${item.id}-${item.selectedSize}` : item.id
        return id !== cartItemId
      }))
    } else {
      setCart(prev => prev.map(item => {
        const id = item.selectedSize ? `${item.id}-${item.selectedSize}` : item.id
        return id === cartItemId ? { ...item, quantity } : item
      }))
    }
  }, [])

  const clearCart = useCallback(() => {
    setCart([])
  }, [])

  const cartTotal = cart.reduce((sum, item) => sum + item.unitPrice * item.quantity, 0)
  const cartCount = cart.reduce((sum, item) => sum + item.quantity, 0)

  const addCustomer = useCallback((customer: Customer) => {
    setCustomers(prev => [...prev, customer])
  }, [])

  const addOrder = useCallback(async (order: Order) => {
    setOrders(prev => [order, ...prev])
    try {
      await fetch('/api/orders', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          customer_name: order.customer.name,
          customer_phone: order.customer.phone,
          customer_address: '',
          items: order.items,
          total: order.total,
          order_type: order.orderType,
          payment_method: order.paymentMethod,
          notes: ''
        })
      })
    } catch (error) {
      console.error('[v0] Error adding order:', error)
    }
  }, [])

  const updateOrderStatus = useCallback(async (id: string, status: Order['status']) => {
    setOrders(prev => prev.map(order =>
      order.id === id ? { ...order, status } : order
    ))
    try {
      await fetch('/api/orders', {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ id: parseInt(id), status })
      })
    } catch (error) {
      console.error('[v0] Error updating order status:', error)
    }
  }, [])

  const loadRevenueHistory = useCallback(async () => {
    try {
      const res = await fetch('/api/revenue-history')
      if (res.ok) {
        const data = await res.json()
        setRevenueHistory({
          total_revenue: parseFloat(data.total_revenue) || 0,
          total_orders: parseInt(data.total_orders) || 0,
          total_delivery: parseInt(data.total_delivery) || 0,
          total_dinein: parseInt(data.total_dinein) || 0,
        })
      }
    } catch (error) {
      console.error('[v0] Error loading revenue history:', error)
    }
  }, [])

  const clearTodayOrders = useCallback(async () => {
    // Calcular valores dos pedidos de hoje (que nao sao fiados) antes de excluir
    const today = new Date()
    const todayOrders = orders.filter(o => {
      const orderDate = new Date(o.createdAt)
      return orderDate.toDateString() === today.toDateString() && !o.isFiado
    })
    
    const todayRevenue = todayOrders.reduce((sum, o) => sum + o.total, 0)
    const todayDelivery = todayOrders.filter(o => o.orderType === 'delivery').length
    const todayDinein = todayOrders.filter(o => o.orderType === 'local' || o.orderType === 'pickup').length
    
    try {
      // Salvar snapshot da receita no banco antes de excluir
      if (todayOrders.length > 0) {
        await fetch('/api/revenue-history', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            total_revenue: todayRevenue,
            total_orders: todayOrders.length,
            total_delivery: todayDelivery,
            total_dinein: todayDinein,
          })
        })
      }
      
      // Excluir pedidos de hoje do banco (exceto fiados)
      await fetch('/api/orders', { method: 'DELETE' })
      
      // Remover do estado local (manter fiados)
      setOrders(prev => prev.filter(o => {
        const orderDate = new Date(o.createdAt)
        const isToday = orderDate.toDateString() === today.toDateString()
        return !isToday || o.isFiado
      }))
      
      // Recarregar historico
      await loadRevenueHistory()
    } catch (error) {
      console.error('[v0] Error clearing orders:', error)
    }
  }, [orders, loadRevenueHistory])

  const markOrderAsFiado = useCallback(async (id: string) => {
    setOrders(prev => prev.map(order =>
      order.id === id ? { ...order, isFiado: true } : order
    ))
    try {
      await fetch('/api/orders', {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ id: parseInt(id), is_fiado: true })
      })
    } catch (error) {
      console.error('[v0] Error marking order as fiado:', error)
    }
  }, [])

  const unmarkOrderAsFiado = useCallback(async (id: string) => {
    setOrders(prev => prev.map(order =>
      order.id === id ? { ...order, isFiado: false } : order
    ))
    try {
      await fetch('/api/orders', {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ id: parseInt(id), is_fiado: false })
      })
    } catch (error) {
      console.error('[v0] Error unmarking fiado:', error)
    }
  }, [])

  return (
    <StoreContext.Provider value={{
      products,
      setProducts,
      addProduct,
      updateProduct,
      deleteProduct,
      categories,
      setCategories,
      addCategory,
      deleteCategory,
      cart,
      addToCart,
      removeFromCart,
      updateQuantity,
      clearCart,
      cartTotal,
      cartCount,
      customers,
      addCustomer,
      orders,
      addOrder,
      updateOrderStatus,
      clearTodayOrders,
      markOrderAsFiado,
      unmarkOrderAsFiado,
      revenueHistory,
      loadRevenueHistory,
      isAdmin,
      setIsAdmin,
      adminPassword,
      setAdminPassword,
      whatsappNumber,
      setWhatsappNumber,
      deliveryFee,
      setDeliveryFee,
    }}>
      {children}
    </StoreContext.Provider>
  )
}

export function useStore() {
  const context = useContext(StoreContext)
  if (!context) {
    throw new Error('useStore must be used within a StoreProvider')
  }
  return context
}

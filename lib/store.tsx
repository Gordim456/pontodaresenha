"use client"

import { createContext, useContext, useState, useCallback, useEffect, ReactNode } from 'react'

export interface ProductVariant {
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
  variants?: ProductVariant[]
}

export interface CartItem extends Product {
  quantity: number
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
  addToCart: (product: Product) => void
  removeFromCart: (id: string) => void
  updateQuantity: (id: string, quantity: number) => void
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
  { id: '6', name: 'Batata Simples', description: 'Batata frita crocante', price: 8.00, image: '/products/batata-frita.jpg', category: 'Porcoes', variants: [
    { label: 'Individual', price: 8.00 },
    { label: 'Pequena', price: 22.00 },
    { label: 'Grande', price: 30.00 },
  ]},
  { id: '7', name: 'Batata Cheddar Bacon', description: 'Batata frita com cheddar e bacon', price: 30.00, image: '/products/batata-cheddar.jpg', category: 'Porcoes', variants: [
    { label: 'Pequena', price: 30.00 },
    { label: 'Grande', price: 39.00 },
  ]},
  { id: '8', name: 'Batata Completa', description: 'Batata frita completa', price: 34.00, image: '/products/batata-cheddar.jpg', category: 'Porcoes', variants: [
    { label: 'Pequena', price: 34.00 },
    { label: 'Grande', price: 42.00 },
  ]},
  { id: '9', name: 'Anel de Cebola', description: 'Aneis de cebola empanados', price: 27.00, image: '/products/anel-cebola.jpg', category: 'Porcoes' },
  { id: '10', name: 'Mini Pasteis', description: 'Mini pasteis fritos', price: 26.00, image: '/products/pastel.jpg', category: 'Porcoes', variants: [
    { label: '8 unidades', price: 26.00 },
    { label: '15 unidades', price: 40.00 },
  ]},
  { id: '11', name: 'Quibe', description: 'Porcao de quibe frito', price: 39.00, image: '/products/quibe.jpg', category: 'Porcoes', variants: [
    { label: 'Tradicional', price: 39.00 },
    { label: 'Com Catupiry', price: 41.00 },
  ]},
  { id: '12', name: 'File de Tilapia', description: 'File de tilapia empanado', price: 60.00, image: '/products/tilapia.jpg', category: 'Porcoes' },
  { id: '13', name: 'Iscas de Frango', description: 'Iscas de frango empanadas', price: 42.00, image: '/products/frango.jpg', category: 'Porcoes' },
  { id: '14', name: 'Frango a Passarinho', description: 'Frango frito em pedacos', price: 32.00, image: '/products/frango.jpg', category: 'Porcoes' },
  { id: '15', name: 'Calabresa Acebolada', description: 'Calabresa grelhada com cebola', price: 40.00, image: '/products/calabresa.jpg', category: 'Porcoes' },
  { id: '16', name: 'Costelinha de Porco', description: 'Costelinha suina assada', price: 45.00, image: '/products/costelinha.jpg', category: 'Porcoes' },
  { id: '17', name: 'Contra File', description: 'Porcao de contra file grelhado', price: 70.00, image: '/products/contrafile.jpg', category: 'Porcoes' },
  { id: '18', name: 'Mandioca Frita', description: 'Mandioca frita crocante', price: 26.00, image: '/products/mandioca.jpg', category: 'Porcoes' },

  // ACOMPANHAMENTOS
  { id: '19', name: 'Arroz', description: 'Porcao de arroz branco', price: 12.00, image: '/products/arroz.jpg', category: 'Acompanhamentos' },
  { id: '20', name: 'Feijao', description: 'Porcao de feijao', price: 12.00, image: '/products/feijao.jpg', category: 'Acompanhamentos' },
  { id: '21', name: 'Vinagrete', description: 'Porcao de vinagrete', price: 4.00, image: '/products/vinagrete.jpg', category: 'Acompanhamentos' },

  // CERVEJAS
  { id: '22', name: 'Skol', description: 'Cerveja Skol', price: 3.50, image: '/products/cerveja-lata.jpg', category: 'Cervejas', variants: [
    { label: 'Romarinho', price: 3.50 },
    { label: 'Lata 350ml', price: 5.00 },
    { label: '600ml', price: 9.50 },
    { label: 'Litrao 1L', price: 11.50 },
  ]},
  { id: '23', name: 'Antartica', description: 'Cerveja Antartica', price: 3.50, image: '/products/cerveja-lata.jpg', category: 'Cervejas', variants: [
    { label: 'Romarinho', price: 3.50 },
    { label: 'Lata 350ml', price: 5.00 },
    { label: '600ml', price: 9.50 },
    { label: 'Litrao 1L', price: 11.50 },
  ]},
  { id: '24', name: 'Original', description: 'Cerveja Original', price: 4.00, image: '/products/cerveja-lata.jpg', category: 'Cervejas', variants: [
    { label: 'Romarinho', price: 4.00 },
    { label: 'Lata 350ml', price: 5.00 },
    { label: '600ml', price: 10.00 },
  ]},
  { id: '25', name: 'Amstel', description: 'Cerveja Amstel lata 350ml', price: 5.00, image: '/products/cerveja-lata.jpg', category: 'Cervejas' },
  { id: '26', name: 'Heineken', description: 'Cerveja Heineken', price: 8.00, image: '/products/cerveja-lata.jpg', category: 'Cervejas', variants: [
    { label: 'Lata 350ml', price: 8.00 },
    { label: 'Long Neck', price: 10.00 },
  ]},
  { id: '27', name: 'Budweiser', description: 'Cerveja Budweiser lata 350ml', price: 8.00, image: '/products/cerveja-lata.jpg', category: 'Cervejas' },

  // BEBIDAS
  { id: '28', name: 'Agua', description: 'Agua mineral 500ml', price: 2.50, image: '/products/agua.jpg', category: 'Bebidas', variants: [
    { label: 'Sem Gas', price: 2.50 },
    { label: 'Com Gas', price: 3.00 },
  ]},

  // SUCOS
  { id: '29', name: 'Suco Natural', description: 'Suco natural de frutas', price: 10.00, image: '/products/suco.jpg', category: 'Sucos', variants: [
    { label: 'Copo', price: 10.00 },
    { label: '1 Litro', price: 20.00 },
    { label: '1,5 Litros', price: 25.00 },
  ]},

  // CAIPIRINHAS
  { id: '30', name: 'Caipirinha', description: 'Caipirinha artesanal', price: 15.00, image: '/products/caipirinha.jpg', category: 'Caipirinhas', variants: [
    { label: 'Limao', price: 15.00 },
    { label: 'Maracuja', price: 20.00 },
  ]},

  // DOSES
  { id: '31', name: 'Dose', description: 'Dose de destilado', price: 17.00, image: '/products/dose-whisky.jpg', category: 'Doses', variants: [
    { label: 'Jurupinga', price: 17.00 },
    { label: 'Campari', price: 20.00 },
    { label: 'Whisky', price: 25.00 },
  ]},

  // REFRIGERANTES
  { id: '32', name: 'Refrigerante', description: 'Refrigerante gelado', price: 5.00, image: '/products/refrigerante.jpg', category: 'Refrigerantes', variants: [
    { label: 'Lata 350ml', price: 5.00 },
    { label: '600ml', price: 8.00 },
    { label: '2 Litros', price: 10.00 },
  ]},
  { id: '33', name: 'Coca-Cola', description: 'Coca-Cola gelada', price: 5.00, image: '/products/coca-cola.jpg', category: 'Refrigerantes', variants: [
    { label: 'Lata 350ml', price: 5.00 },
    { label: '600ml', price: 8.00 },
    { label: '1 Litro', price: 10.00 },
    { label: '2 Litros', price: 14.00 },
    { label: '2,5 Litros', price: 15.50 },
  ]},
  { id: '34', name: 'H2O', description: 'H2O 500ml', price: 6.00, image: '/products/agua.jpg', category: 'Refrigerantes' },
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
        // Produtos sao carregados dos initialProducts (com variantes)
        // O banco ainda e usado para produtos adicionados via admin
        const productsRes = await fetch('/api/products')
        if (productsRes.ok) {
          const productsData = await productsRes.json()
          // Mesclar: usar initialProducts como base e adicionar produtos custom do banco
          const initialIds = new Set(initialProducts.map(p => p.id))
          const customProducts = productsData
            .filter((p: { id: number }) => !initialIds.has(p.id.toString()))
            .map((p: { id: number; name: string; description: string; price: string; image: string; category: string }) => ({
              id: p.id.toString(),
              name: p.name,
              description: p.description,
              price: parseFloat(p.price),
              image: p.image,
              category: p.category
            }))
          if (customProducts.length > 0) {
            setProductsState([...initialProducts, ...customProducts])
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

  const addToCart = useCallback((product: Product) => {
    setCart(prev => {
      const existing = prev.find(item => item.id === product.id)
      if (existing) {
        return prev.map(item =>
          item.id === product.id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        )
      }
      return [...prev, { ...product, quantity: 1 }]
    })
  }, [])

  const removeFromCart = useCallback((id: string) => {
    setCart(prev => prev.filter(item => item.id !== id))
  }, [])

  const updateQuantity = useCallback((id: string, quantity: number) => {
    if (quantity <= 0) {
      setCart(prev => prev.filter(item => item.id !== id))
    } else {
      setCart(prev => prev.map(item =>
        item.id === id ? { ...item, quantity } : item
      ))
    }
  }, [])

  const clearCart = useCallback(() => {
    setCart([])
  }, [])

  const cartTotal = cart.reduce((sum, item) => sum + item.price * item.quantity, 0)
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

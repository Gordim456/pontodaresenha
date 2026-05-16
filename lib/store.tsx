"use client"

import { createContext, useContext, useState, useCallback, useEffect, ReactNode } from 'react'

export interface Product {
  id: string
  name: string
  description: string
  price: number
  image: string
  category: string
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
  { id: '6', name: 'Batata Individual', description: 'Porcao individual de batata frita', price: 8.00, image: '/products/batata-frita.jpg', category: 'Porcoes' },
  { id: '7', name: 'Batata Simples P', description: 'Batata frita - Pequena', price: 22.00, image: '/products/batata-frita.jpg', category: 'Porcoes' },
  { id: '8', name: 'Batata Simples G', description: 'Batata frita - Grande', price: 30.00, image: '/products/batata-frita.jpg', category: 'Porcoes' },
  { id: '9', name: 'Batata Cheddar Bacon P', description: 'Batata com cheddar e bacon - Pequena', price: 30.00, image: '/products/batata-cheddar.jpg', category: 'Porcoes' },
  { id: '10', name: 'Batata Cheddar Bacon G', description: 'Batata com cheddar e bacon - Grande', price: 39.00, image: '/products/batata-cheddar.jpg', category: 'Porcoes' },
  { id: '11', name: 'Batata Completa P', description: 'Batata completa - Pequena', price: 34.00, image: '/products/batata-cheddar.jpg', category: 'Porcoes' },
  { id: '12', name: 'Batata Completa G', description: 'Batata completa - Grande', price: 42.00, image: '/products/batata-cheddar.jpg', category: 'Porcoes' },
  { id: '13', name: 'Anel de Cebola', description: 'Aneis de cebola empanados', price: 27.00, image: '/products/anel-cebola.jpg', category: 'Porcoes' },
  { id: '14', name: 'Mini Pasteis 8un', description: 'Mini pasteis - 8 unidades', price: 26.00, image: '/products/pastel.jpg', category: 'Porcoes' },
  { id: '15', name: 'Mini Pasteis 15un', description: 'Mini pasteis - 15 unidades', price: 40.00, image: '/products/pastel.jpg', category: 'Porcoes' },
  { id: '16', name: 'Quibe', description: 'Porcao de quibe frito', price: 39.00, image: '/products/quibe.jpg', category: 'Porcoes' },
  { id: '17', name: 'Quibe com Catupiry', description: 'Quibe recheado com catupiry', price: 41.00, image: '/products/quibe.jpg', category: 'Porcoes' },
  { id: '18', name: 'File de Tilapia', description: 'File de tilapia empanado', price: 60.00, image: '/products/tilapia.jpg', category: 'Porcoes' },
  { id: '19', name: 'Iscas de Frango', description: 'Iscas de frango empanadas', price: 42.00, image: '/products/frango.jpg', category: 'Porcoes' },
  { id: '20', name: 'Frango a Passarinho', description: 'Frango frito em pedacos', price: 32.00, image: '/products/frango.jpg', category: 'Porcoes' },
  { id: '21', name: 'Calabresa Acebolada', description: 'Calabresa grelhada com cebola', price: 40.00, image: '/products/calabresa.jpg', category: 'Porcoes' },
  { id: '22', name: 'Costelinha de Porco', description: 'Costelinha suina assada', price: 45.00, image: '/products/costelinha.jpg', category: 'Porcoes' },
  { id: '23', name: 'Contra File', description: 'Porcao de contra file grelhado', price: 70.00, image: '/products/contrafile.jpg', category: 'Porcoes' },
  { id: '24', name: 'Mandioca Frita', description: 'Mandioca frita crocante', price: 26.00, image: '/products/mandioca.jpg', category: 'Porcoes' },
  
  // ACOMPANHAMENTOS
  { id: '25', name: 'Arroz', description: 'Porcao de arroz branco', price: 12.00, image: '/products/arroz.jpg', category: 'Acompanhamentos' },
  { id: '26', name: 'Feijao', description: 'Porcao de feijao', price: 12.00, image: '/products/feijao.jpg', category: 'Acompanhamentos' },
  { id: '27', name: 'Vinagrete', description: 'Porcao de vinagrete', price: 4.00, image: '/products/vinagrete.jpg', category: 'Acompanhamentos' },
  
  // CERVEJAS LATA
  { id: '28', name: 'Skol Lata', description: 'Cerveja Skol lata 350ml', price: 5.00, image: '/products/cerveja-lata.jpg', category: 'Cervejas' },
  { id: '29', name: 'Antartica Lata', description: 'Cerveja Antartica lata 350ml', price: 5.00, image: '/products/cerveja-lata.jpg', category: 'Cervejas' },
  { id: '30', name: 'Original Lata', description: 'Cerveja Original lata 350ml', price: 5.00, image: '/products/cerveja-lata.jpg', category: 'Cervejas' },
  { id: '31', name: 'Amstel Lata', description: 'Cerveja Amstel lata 350ml', price: 5.00, image: '/products/cerveja-lata.jpg', category: 'Cervejas' },
  { id: '32', name: 'Heineken Lata', description: 'Cerveja Heineken lata 350ml', price: 8.00, image: '/products/cerveja-lata.jpg', category: 'Cervejas' },
  { id: '33', name: 'Budweiser Lata', description: 'Cerveja Budweiser lata 350ml', price: 8.00, image: '/products/cerveja-lata.jpg', category: 'Cervejas' },
  
  // ROMARINHO
  { id: '34', name: 'Skol Romarinho', description: 'Cerveja Skol romarinho', price: 3.50, image: '/products/cerveja-lata.jpg', category: 'Cervejas' },
  { id: '35', name: 'Antartica Romarinho', description: 'Cerveja Antartica romarinho', price: 3.50, image: '/products/cerveja-lata.jpg', category: 'Cervejas' },
  { id: '36', name: 'Original Romarinho', description: 'Cerveja Original romarinho', price: 4.00, image: '/products/cerveja-lata.jpg', category: 'Cervejas' },
  
  // 600ML
  { id: '37', name: 'Skol 600ml', description: 'Cerveja Skol garrafa 600ml', price: 9.50, image: '/products/cerveja-600.jpg', category: 'Cervejas' },
  { id: '38', name: 'Antartica 600ml', description: 'Cerveja Antartica garrafa 600ml', price: 9.50, image: '/products/cerveja-600.jpg', category: 'Cervejas' },
  { id: '39', name: 'Original 600ml', description: 'Cerveja Original garrafa 600ml', price: 10.00, image: '/products/cerveja-600.jpg', category: 'Cervejas' },
  
  // LITRAO
  { id: '40', name: 'Skol Litrao', description: 'Cerveja Skol litrao 1L', price: 11.50, image: '/products/cerveja-600.jpg', category: 'Cervejas' },
  { id: '41', name: 'Antartica Litrao', description: 'Cerveja Antartica litrao 1L', price: 11.50, image: '/products/cerveja-600.jpg', category: 'Cervejas' },
  
  // LONG NECK
  { id: '42', name: 'Heineken Long Neck', description: 'Cerveja Heineken long neck', price: 10.00, image: '/products/cerveja-lata.jpg', category: 'Cervejas' },
  
  // AGUA
  { id: '43', name: 'Agua', description: 'Agua mineral 500ml', price: 2.50, image: '/products/agua.jpg', category: 'Bebidas' },
  { id: '44', name: 'Agua com Gas', description: 'Agua mineral com gas 500ml', price: 3.00, image: '/products/agua.jpg', category: 'Bebidas' },
  
  // SUCOS
  { id: '45', name: 'Suco Copo', description: 'Suco natural - copo', price: 10.00, image: '/products/suco.jpg', category: 'Sucos' },
  { id: '46', name: 'Suco 1L', description: 'Suco natural - 1 litro', price: 20.00, image: '/products/suco.jpg', category: 'Sucos' },
  { id: '47', name: 'Suco 1,5L', description: 'Suco natural - 1,5 litros', price: 25.00, image: '/products/suco.jpg', category: 'Sucos' },
  
  // CAIPIRINHAS
  { id: '48', name: 'Caipirinha Maracuja', description: 'Caipirinha de maracuja', price: 20.00, image: '/products/caipirinha.jpg', category: 'Caipirinhas' },
  { id: '49', name: 'Caipirinha Limao', description: 'Caipirinha tradicional de limao', price: 15.00, image: '/products/caipirinha.jpg', category: 'Caipirinhas' },
  
  // DOSES
  { id: '50', name: 'Dose Whisky', description: 'Dose de whisky', price: 25.00, image: '/products/dose-whisky.jpg', category: 'Doses' },
  { id: '51', name: 'Dose Campari', description: 'Dose de campari', price: 20.00, image: '/products/dose-whisky.jpg', category: 'Doses' },
  { id: '52', name: 'Dose Jurupinga', description: 'Dose de jurupinga', price: 17.00, image: '/products/dose-whisky.jpg', category: 'Doses' },
  
  // REFRIGERANTES
  { id: '53', name: 'Refrigerante Lata', description: 'Refrigerante lata 350ml', price: 5.00, image: '/products/refrigerante.jpg', category: 'Refrigerantes' },
  { id: '54', name: 'Refrigerante 600ml', description: 'Refrigerante garrafa 600ml', price: 8.00, image: '/products/refrigerante.jpg', category: 'Refrigerantes' },
  { id: '55', name: 'Refrigerante 2L', description: 'Refrigerante garrafa 2 litros', price: 10.00, image: '/products/refrigerante.jpg', category: 'Refrigerantes' },
  { id: '56', name: 'H2O', description: 'H2O 500ml', price: 6.00, image: '/products/agua.jpg', category: 'Refrigerantes' },
  
  // COCA-COLA
  { id: '57', name: 'Coca-Cola Lata', description: 'Coca-Cola lata 350ml', price: 5.00, image: '/products/coca-cola.jpg', category: 'Refrigerantes' },
  { id: '58', name: 'Coca-Cola 600ml', description: 'Coca-Cola garrafa 600ml', price: 8.00, image: '/products/coca-cola.jpg', category: 'Refrigerantes' },
  { id: '59', name: 'Coca-Cola 1L', description: 'Coca-Cola garrafa 1 litro', price: 10.00, image: '/products/coca-cola.jpg', category: 'Refrigerantes' },
  { id: '60', name: 'Coca-Cola 2L', description: 'Coca-Cola garrafa 2 litros', price: 14.00, image: '/products/coca-cola.jpg', category: 'Refrigerantes' },
  { id: '61', name: 'Coca-Cola 2,5L', description: 'Coca-Cola garrafa 2,5 litros', price: 15.50, image: '/products/coca-cola.jpg', category: 'Refrigerantes' },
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
            setProductsState(productsData.map((p: { id: number; name: string; description: string; price: string; image: string; category: string }) => ({
              id: p.id.toString(),
              name: p.name,
              description: p.description,
              price: parseFloat(p.price),
              image: p.image,
              category: p.category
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

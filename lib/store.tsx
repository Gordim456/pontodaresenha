"use client"

import { createContext, useContext, useState, useCallback, ReactNode } from 'react'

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
  createdAt: Date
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
  
  // Admin
  isAdmin: boolean
  setIsAdmin: (value: boolean) => void
}

const StoreContext = createContext<StoreContextType | undefined>(undefined)

const initialProducts: Product[] = [
  {
    id: '1',
    name: 'Combo Premium',
    description: 'Whisky Red Label 1L + 4 Energeticos + Gelo',
    price: 189.90,
    image: '/products/combo-premium.jpg',
    category: 'Combos'
  },
  {
    id: '2',
    name: 'Combo Festa',
    description: 'Vodka Absolut 1L + 6 Sucos + Gelo',
    price: 159.90,
    image: '/products/combo-festa.jpg',
    category: 'Combos'
  },
  {
    id: '3',
    name: 'Whisky Red Label',
    description: 'Johnnie Walker Red Label 1L',
    price: 129.90,
    image: '/products/whisky-red.jpg',
    category: 'Whisky'
  },
  {
    id: '4',
    name: 'Whisky Black Label',
    description: 'Johnnie Walker Black Label 1L',
    price: 199.90,
    image: '/products/whisky-black.jpg',
    category: 'Whisky'
  },
  {
    id: '5',
    name: 'Vodka Absolut',
    description: 'Vodka Absolut Original 1L',
    price: 89.90,
    image: '/products/vodka-absolut.jpg',
    category: 'Vodka'
  },
  {
    id: '6',
    name: 'Vodka Smirnoff',
    description: 'Vodka Smirnoff 1L',
    price: 49.90,
    image: '/products/vodka-smirnoff.jpg',
    category: 'Vodka'
  },
  {
    id: '7',
    name: 'Gin Tanqueray',
    description: 'Gin Tanqueray London Dry 750ml',
    price: 119.90,
    image: '/products/gin-tanqueray.jpg',
    category: 'Drinks'
  },
  {
    id: '8',
    name: 'Aperol Spritz Kit',
    description: 'Aperol 750ml + Prosecco + Agua com gas',
    price: 169.90,
    image: '/products/aperol-kit.jpg',
    category: 'Drinks'
  },
  {
    id: '9',
    name: 'Combo Resenha',
    description: '2 Vodkas + 4 Energeticos + Gelo',
    price: 149.90,
    image: '/products/combo-festa.jpg',
    category: 'Combos'
  },
  {
    id: '10',
    name: 'Whisky Chivas 12',
    description: 'Chivas Regal 12 Anos 750ml',
    price: 189.90,
    image: '/products/whisky-black.jpg',
    category: 'Whisky'
  },
  {
    id: '11',
    name: 'Vodka Grey Goose',
    description: 'Grey Goose Original 750ml',
    price: 169.90,
    image: '/products/vodka-absolut.jpg',
    category: 'Vodka'
  },
  {
    id: '12',
    name: 'Gin Bombay',
    description: 'Bombay Sapphire 750ml',
    price: 129.90,
    image: '/products/gin-tanqueray.jpg',
    category: 'Drinks'
  },
  {
    id: '13',
    name: 'Combo VIP',
    description: 'Whisky Black + 6 Energeticos + Gelo Premium',
    price: 279.90,
    image: '/products/combo-premium.jpg',
    category: 'Combos'
  },
  {
    id: '14',
    name: 'Vodka Ciroc',
    description: 'Ciroc Original 750ml',
    price: 149.90,
    image: '/products/vodka-smirnoff.jpg',
    category: 'Vodka'
  },
  {
    id: '15',
    name: 'Whisky Jack Daniels',
    description: 'Jack Daniels Old No.7 1L',
    price: 179.90,
    image: '/products/whisky-red.jpg',
    category: 'Whisky'
  },
  {
    id: '16',
    name: 'Negroni Kit',
    description: 'Gin + Campari + Vermute + Gelo',
    price: 159.90,
    image: '/products/aperol-kit.jpg',
    category: 'Drinks'
  },
]

const initialCategories = ['Combos', 'Whisky', 'Vodka', 'Drinks']

export function StoreProvider({ children }: { children: ReactNode }) {
  const [products, setProducts] = useState<Product[]>(initialProducts)
  const [categories, setCategories] = useState<string[]>(initialCategories)
  const [cart, setCart] = useState<CartItem[]>([])
  const [customers, setCustomers] = useState<Customer[]>([])
  const [orders, setOrders] = useState<Order[]>([])
  const [isAdmin, setIsAdmin] = useState(false)

  const addProduct = useCallback((product: Product) => {
    setProducts(prev => [...prev, product])
  }, [])

  const updateProduct = useCallback((product: Product) => {
    setProducts(prev => prev.map(p => p.id === product.id ? product : p))
  }, [])

  const deleteProduct = useCallback((id: string) => {
    setProducts(prev => prev.filter(p => p.id !== id))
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

  const addOrder = useCallback((order: Order) => {
    setOrders(prev => [order, ...prev])
  }, [])

  const updateOrderStatus = useCallback((id: string, status: Order['status']) => {
    setOrders(prev => prev.map(order =>
      order.id === id ? { ...order, status } : order
    ))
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
      isAdmin,
      setIsAdmin,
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

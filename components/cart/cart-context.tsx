"use client"

import {
  createContext,
  useContext,
  useMemo,
  useState,
  type ReactNode,
} from "react"
import type { Product } from "@/lib/products"

export type CartItem = {
  id: string
  name: string
  image: string
  price: number
  type: Product["type"]
  color: string
  size: string
  quantity: number
}

type CartContextValue = {
  items: CartItem[]
  favorites: string[]
  addItem: (item: Omit<CartItem, "quantity">, quantity?: number) => void
  removeItem: (id: string, color: string, size: string) => void
  updateQuantity: (
    id: string,
    color: string,
    size: string,
    quantity: number,
  ) => void
  toggleFavorite: (id: string) => void
  clear: () => void
  count: number
  subtotal: number
}

const CartContext = createContext<CartContextValue | null>(null)

function keyOf(id: string, color: string, size: string) {
  return `${id}__${color}__${size}`
}

export function CartProvider({ children }: { children: ReactNode }) {
  const [items, setItems] = useState<CartItem[]>([])
  const [favorites, setFavorites] = useState<string[]>([])

  const addItem: CartContextValue["addItem"] = (item, quantity = 1) => {
    setItems((prev) => {
      const existing = prev.find(
        (i) => keyOf(i.id, i.color, i.size) === keyOf(item.id, item.color, item.size),
      )
      if (existing) {
        return prev.map((i) =>
          i === existing ? { ...i, quantity: i.quantity + quantity } : i,
        )
      }
      return [...prev, { ...item, quantity }]
    })
  }

  const removeItem: CartContextValue["removeItem"] = (id, color, size) => {
    setItems((prev) =>
      prev.filter((i) => keyOf(i.id, i.color, i.size) !== keyOf(id, color, size)),
    )
  }

  const updateQuantity: CartContextValue["updateQuantity"] = (
    id,
    color,
    size,
    quantity,
  ) => {
    setItems((prev) =>
      prev
        .map((i) =>
          keyOf(i.id, i.color, i.size) === keyOf(id, color, size)
            ? { ...i, quantity: Math.max(0, quantity) }
            : i,
        )
        .filter((i) => i.quantity > 0),
    )
  }

  const toggleFavorite: CartContextValue["toggleFavorite"] = (id) => {
    setFavorites((prev) =>
      prev.includes(id) ? prev.filter((f) => f !== id) : [...prev, id],
    )
  }

  const clear = () => setItems([])

  const value = useMemo<CartContextValue>(() => {
    const count = items.reduce((sum, i) => sum + i.quantity, 0)
    const subtotal = items
      .filter((i) => i.type === "buy")
      .reduce((sum, i) => sum + i.price * i.quantity, 0)
    return {
      items,
      favorites,
      addItem,
      removeItem,
      updateQuantity,
      toggleFavorite,
      clear,
      count,
      subtotal,
    }
  }, [items, favorites])

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>
}

export function useCart() {
  const ctx = useContext(CartContext)
  if (!ctx) throw new Error("useCart deve ser usado dentro de CartProvider")
  return ctx
}

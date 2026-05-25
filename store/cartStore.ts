import { create } from "zustand"

export type CartItem = {
  id: string
  nombre: string
  precio: number
  cantidad: number
  imagen?: string
  talla?: string
  color?: string
}

type CartState = {
  items: CartItem[]
  addItem: (item: Omit<CartItem, "cantidad">, cantidad?: number) => void
  removeItem: (id: string) => void
  updateQuantity: (id: string, cantidad: number) => void
  clearCart: () => void
  total: number
}

export const useCartStore = create<CartState>((set, get) => ({
  items: [],
  addItem: (item, cantidad = 1) => {
    if (cantidad <= 0) return
    set((state) => {
      const existing = state.items.find(
        (current) =>
          current.id === item.id &&
          current.talla === item.talla &&
          current.color === item.color
      )
      if (existing) {
        return {
          items: state.items.map((current) =>
            current.id === item.id &&
            current.talla === item.talla &&
            current.color === item.color
              ? { ...current, cantidad: current.cantidad + cantidad }
              : current
          ),
        }
      }
      return { items: [...state.items, { ...item, cantidad }] }
    })
  },
  removeItem: (id) =>
    set((state) => ({
      items: state.items.filter(
        (item) =>
          `${item.id}|${item.talla || ""}|${item.color || ""}` !== id
      ),
    })),
  updateQuantity: (id, cantidad) => {
    if (cantidad <= 0) {
      set((state) => ({
        items: state.items.filter(
          (item) =>
            `${item.id}|${item.talla || ""}|${item.color || ""}` !== id
        ),
      }))
      return
    }
    set((state) => ({
      items: state.items.map((item) =>
        `${item.id}|${item.talla || ""}|${item.color || ""}` === id
          ? { ...item, cantidad }
          : item
      ),
    }))
  },
  clearCart: () => set({ items: [] }),
  get total() {
    return get().items.reduce(
      (sum, item) => sum + item.precio * item.cantidad,
      0
    )
  },
}))

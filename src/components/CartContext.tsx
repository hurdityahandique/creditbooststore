'use client'

import React, { createContext, useContext, useReducer, useEffect } from 'react'
import type { DiamondPackage, WeeklyPass } from '@/data/mlbb-products'

export type CartItem = {
  id: string
  name: string
  price: number
  quantity: number
  type: 'diamond' | 'weekly-pass' | 'bundle'
  uid?: string
  server?: string
  badge?: string
}

type CartState = {
  items: CartItem[]
  coupon: string
  discount: number
  uid: string
  server: string
}

type CartAction =
  | { type: 'ADD_ITEM'; item: CartItem }
  | { type: 'REMOVE_ITEM'; id: string }
  | { type: 'UPDATE_QTY'; id: string; qty: number }
  | { type: 'CLEAR_CART' }
  | { type: 'SET_COUPON'; coupon: string; discount: number }
  | { type: 'SET_UID'; uid: string }
  | { type: 'SET_SERVER'; server: string }
  | { type: 'LOAD'; state: CartState }

const COUPONS: Record<string, number> = {
  MLBB10: 10,
  BOOST20: 20,
  NEWUSER: 15,
  BULK10: 10,
  VIP25: 25,
}

const initialState: CartState = {
  items: [],
  coupon: '',
  discount: 0,
  uid: '',
  server: '',
}

function cartReducer(state: CartState, action: CartAction): CartState {
  switch (action.type) {
    case 'ADD_ITEM': {
      const existing = state.items.find((i) => i.id === action.item.id)
      if (existing) {
        return {
          ...state,
          items: state.items.map((i) =>
            i.id === action.item.id ? { ...i, quantity: i.quantity + 1 } : i
          ),
        }
      }
      return { ...state, items: [...state.items, { ...action.item, quantity: 1 }] }
    }
    case 'REMOVE_ITEM':
      return { ...state, items: state.items.filter((i) => i.id !== action.id) }
    case 'UPDATE_QTY':
      if (action.qty <= 0) {
        return { ...state, items: state.items.filter((i) => i.id !== action.id) }
      }
      return {
        ...state,
        items: state.items.map((i) =>
          i.id === action.id ? { ...i, quantity: action.qty } : i
        ),
      }
    case 'CLEAR_CART':
      return { ...initialState }
    case 'SET_COUPON':
      return { ...state, coupon: action.coupon, discount: action.discount }
    case 'SET_UID':
      return { ...state, uid: action.uid }
    case 'SET_SERVER':
      return { ...state, server: action.server }
    case 'LOAD':
      return action.state
    default:
      return state
  }
}

type CartContextType = {
  state: CartState
  dispatch: React.Dispatch<CartAction>
  total: number
  discountedTotal: number
  itemCount: number
  applyCoupon: (code: string) => boolean
  addDiamond: (pkg: DiamondPackage) => void
  addWeeklyPass: (pass: WeeklyPass) => void
}

const CartContext = createContext<CartContextType | null>(null)

export function CartProvider({ children }: { children: React.ReactNode }) {
  const [state, dispatch] = useReducer(cartReducer, initialState)

  useEffect(() => {
    try {
      const saved = localStorage.getItem('cbs_cart')
      if (saved) dispatch({ type: 'LOAD', state: JSON.parse(saved) })
    } catch {}
  }, [])

  useEffect(() => {
    try {
      localStorage.setItem('cbs_cart', JSON.stringify(state))
    } catch {}
  }, [state])

  const total = state.items.reduce((sum, i) => sum + i.price * i.quantity, 0)
  const discountedTotal = total - (total * state.discount) / 100
  const itemCount = state.items.reduce((sum, i) => sum + i.quantity, 0)

  const applyCoupon = (code: string): boolean => {
    const upper = code.toUpperCase()
    if (COUPONS[upper]) {
      dispatch({ type: 'SET_COUPON', coupon: upper, discount: COUPONS[upper] })
      return true
    }
    return false
  }

  const addDiamond = (pkg: DiamondPackage) => {
    dispatch({
      type: 'ADD_ITEM',
      item: {
        id: pkg.id,
        name: `${pkg.diamonds + pkg.bonus} Diamonds`,
        price: pkg.price,
        quantity: 1,
        type: 'diamond',
        badge: pkg.badge,
      },
    })
  }

  const addWeeklyPass = (pass: WeeklyPass) => {
    dispatch({
      type: 'ADD_ITEM',
      item: {
        id: pass.id,
        name: pass.name,
        price: pass.price,
        quantity: 1,
        type: 'weekly-pass',
      },
    })
  }

  return (
    <CartContext.Provider
      value={{ state, dispatch, total, discountedTotal, itemCount, applyCoupon, addDiamond, addWeeklyPass }}
    >
      {children}
    </CartContext.Provider>
  )
}

export function useCart() {
  const ctx = useContext(CartContext)
  if (!ctx) throw new Error('useCart must be used within CartProvider')
  return ctx
}

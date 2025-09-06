import React, { createContext, useContext, useReducer, useEffect, ReactNode } from 'react';
import { User, Product, CartItem, Purchase } from '../types';

interface AppState {
  user: User | null;
  products: Product[];
  cart: CartItem[];
  purchases: Purchase[];
  isAuthenticated: boolean;
}

type Action =
  | { type: 'LOGIN'; payload: User }
  | { type: 'LOGOUT' }
  | { type: 'UPDATE_PROFILE'; payload: Partial<User> }
  | { type: 'ADD_PRODUCT'; payload: Product }
  | { type: 'UPDATE_PRODUCT'; payload: Product }
  | { type: 'DELETE_PRODUCT'; payload: string }
  | { type: 'SET_PRODUCTS'; payload: Product[] }
  | { type: 'ADD_TO_CART'; payload: string }
  | { type: 'REMOVE_FROM_CART'; payload: string }
  | { type: 'CLEAR_CART' }
  | { type: 'ADD_PURCHASE'; payload: Purchase }
  | { type: 'LOAD_DATA'; payload: Partial<AppState> };

const initialState: AppState = {
  user: null,
  products: [],
  cart: [],
  purchases: [],
  isAuthenticated: false,
};

const appReducer = (state: AppState, action: Action): AppState => {
  switch (action.type) {
    case 'LOGIN':
      return {
        ...state,
        user: action.payload,
        isAuthenticated: true,
      };
    case 'LOGOUT':
      return {
        ...state,
        user: null,
        isAuthenticated: false,
        cart: [],
      };
    case 'UPDATE_PROFILE':
      return {
        ...state,
        user: state.user ? { ...state.user, ...action.payload } : null,
      };
    case 'ADD_PRODUCT':
      return {
        ...state,
        products: [...state.products, action.payload],
      };
    case 'UPDATE_PRODUCT':
      return {
        ...state,
        products: state.products.map(p =>
          p.id === action.payload.id ? action.payload : p
        ),
      };
    case 'DELETE_PRODUCT':
      return {
        ...state,
        products: state.products.filter(p => p.id !== action.payload),
      };
    case 'SET_PRODUCTS':
      return {
        ...state,
        products: action.payload,
      };
    case 'ADD_TO_CART':
      const existingItem = state.cart.find(item => item.productId === action.payload);
      if (existingItem) {
        return {
          ...state,
          cart: state.cart.map(item =>
            item.productId === action.payload
              ? { ...item, quantity: item.quantity + 1 }
              : item
          ),
        };
      } else {
        return {
          ...state,
          cart: [...state.cart, { productId: action.payload, quantity: 1 }],
        };
      }
    case 'REMOVE_FROM_CART':
      return {
        ...state,
        cart: state.cart.filter(item => item.productId !== action.payload),
      };
    case 'CLEAR_CART':
      return {
        ...state,
        cart: [],
      };
    case 'ADD_PURCHASE':
      return {
        ...state,
        purchases: [...state.purchases, action.payload],
      };
    case 'LOAD_DATA':
      return {
        ...state,
        ...action.payload,
      };
    default:
      return state;
  }
};

const AppContext = createContext<{
  state: AppState;
  dispatch: React.Dispatch<Action>;
} | null>(null);

export const AppProvider = ({ children }: { children: ReactNode }) => {
  const [state, dispatch] = useReducer(appReducer, initialState);

  useEffect(() => {
    // Load data from localStorage on app start
    const savedUser = localStorage.getItem('ecofinds_user');
    const savedProducts = localStorage.getItem('ecofinds_products');
    const savedCart = localStorage.getItem('ecofinds_cart');
    const savedPurchases = localStorage.getItem('ecofinds_purchases');

    const loadedData: Partial<AppState> = {};

    if (savedUser) {
      const user = JSON.parse(savedUser);
      loadedData.user = user;
      loadedData.isAuthenticated = true;
    }

    if (savedProducts) {
      loadedData.products = JSON.parse(savedProducts);
    }

    if (savedCart) {
      loadedData.cart = JSON.parse(savedCart);
    }

    if (savedPurchases) {
      loadedData.purchases = JSON.parse(savedPurchases);
    }

    if (Object.keys(loadedData).length > 0) {
      dispatch({ type: 'LOAD_DATA', payload: loadedData });
    }
  }, []);

  useEffect(() => {
    // Save data to localStorage whenever state changes
    if (state.user) {
      localStorage.setItem('ecofinds_user', JSON.stringify(state.user));
    } else {
      localStorage.removeItem('ecofinds_user');
    }

    localStorage.setItem('ecofinds_products', JSON.stringify(state.products));
    localStorage.setItem('ecofinds_cart', JSON.stringify(state.cart));
    localStorage.setItem('ecofinds_purchases', JSON.stringify(state.purchases));
  }, [state]);

  return (
    <AppContext.Provider value={{ state, dispatch }}>
      {children}
    </AppContext.Provider>
  );
};

export const useApp = () => {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useApp must be used within an AppProvider');
  }
  return context;
};
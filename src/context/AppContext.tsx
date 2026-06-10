import React, { createContext, useContext, useState, useEffect } from 'react';
import { Product, CartItem } from '../types';
import { INITIAL_PRODUCTS } from '../data';
import { getActiveProducts } from '../services/products';

export interface ToastMessage {
  id: string;
  message: string;
  type: 'success' | 'info' | 'warning';
}

interface AppContextType {
  products: Product[];
  productsLoading: boolean;
  productsError: string | null;
  reloadProducts: () => Promise<void>;
  cart: CartItem[];
  activeTab: string;
  darkMode: boolean;
  toasts: ToastMessage[];
  setActiveTab: (tab: string) => void;
  setDarkMode: (dark: boolean) => void;
  addToCart: (product: Product) => void;
  removeFromCart: (productId: string) => void;
  updateCartQuantity: (productId: string, qty: number) => void;
  clearCart: () => void;
  updateProductStock: (productId: string, stock: number) => void;
  addProduct: (product: Omit<Product, 'id'>) => void;
  deleteProduct: (productId: string) => void;
  addToast: (message: string, type?: 'success' | 'info' | 'warning') => void;
  removeToast: (id: string) => void;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

export const AppProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [products, setProducts] = useState<Product[]>(INITIAL_PRODUCTS);
  const [productsLoading, setProductsLoading] = useState(true);
  const [productsError, setProductsError] = useState<string | null>(null);

  const [cart, setCart] = useState<CartItem[]>(() => {
    const saved = localStorage.getItem('sourcekita_cart');
    return saved ? JSON.parse(saved) : [];
  });

  const [activeTab, setActiveTabState] = useState<string>(() => {
    const saved = localStorage.getItem('sourcekita_active_tab');
    return saved && saved !== 'Admin Produk' ? saved : 'Beranda';
  });

  const [darkMode, setDarkModeState] = useState<boolean>(() => {
    return localStorage.getItem('sourcekita-theme') === 'dark';
  });

  const [toasts, setToasts] = useState<ToastMessage[]>([]);

  const reloadProducts = async () => {
    setProductsLoading(true);
    const result = await getActiveProducts();

    if (result.products.length > 0) {
      setProducts(result.products);
      setProductsError(null);
    } else {
      setProducts(INITIAL_PRODUCTS);
      setProductsError(result.error || 'Belum ada produk aktif di Supabase. Menampilkan produk fallback.');
    }

    setProductsLoading(false);
  };

  useEffect(() => {
    void reloadProducts();
  }, []);

  // LocalStorage Persistences
  useEffect(() => {
    localStorage.setItem('sourcekita_cart', JSON.stringify(cart));
  }, [cart]);

  useEffect(() => {
    localStorage.setItem('sourcekita_active_tab', activeTab);
  }, [activeTab]);

  useEffect(() => {
    document.documentElement.classList.toggle('dark', darkMode);
    document.body.classList.toggle('dark', darkMode);
    localStorage.setItem('sourcekita-theme', darkMode ? 'dark' : 'light');
    localStorage.setItem('sourcekita_dark_mode', JSON.stringify(darkMode));
  }, [darkMode]);

  const addToast = (message: string, type: 'success' | 'info' | 'warning' = 'success') => {
    const id = Date.now().toString();
    setToasts((prev) => [...prev, { id, message, type }]);
    setTimeout(() => {
      removeToast(id);
    }, 4000);
  };

  const removeToast = (id: string) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  };

  const setActiveTab = (tab: string) => {
    setActiveTabState(tab);
  };

  const setDarkMode = (dark: boolean) => {
    setDarkModeState(dark);
  };

  const addToCart = (product: Product) => {
    const currentProduct = products.find((p) => p.id === product.id);
    if (!currentProduct) {
      addToast('Produk tidak ditemukan!', 'warning');
      return;
    }

    const existing = cart.find((item) => item.product.id === product.id);

    setCart((prevCart) => {
      const prevExisting = prevCart.find((item) => item.product.id === product.id);
      if (prevExisting) {
        return prevCart.map((item) =>
          item.product.id === product.id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      }

      return [...prevCart, { product, quantity: 1 }];
    });

    addToast(
      existing
        ? `Kuantitas ${product.name} ditambah di keranjang!`
        : `Berhasil menambahkan ${product.name} ke keranjang!`,
      'success'
    );
  };

  const removeFromCart = (productId: string) => {
    setCart((prevCart) => prevCart.filter((item) => item.product.id !== productId));
    addToast('Produk dihapus dari keranjang', 'info');
  };

  const updateCartQuantity = (productId: string, qty: number) => {
    if (qty <= 0) {
      setCart((prevCart) => prevCart.filter((item) => item.product.id !== productId));
      return;
    }

    setCart((prevCart) =>
      prevCart.map((item) =>
        item.product.id === productId ? { ...item, quantity: qty } : item
      )
    );
  };

  const clearCart = () => {
    setCart([]);
  };

  const updateProductStock = (productId: string, stock: number) => {
    setProducts((prev) =>
      prev.map((p) => (p.id === productId ? { ...p, stock: Math.max(0, stock) } : p))
    );
    addToast('Stok produk berhasil diperbarui!', 'success');
  };

  const addProduct = (newProductData: Omit<Product, 'id'>) => {
    const id = newProductData.name.toLowerCase().replace(/[^a-z0-9]+/g, '-');
    const newProduct: Product = {
      ...newProductData,
      id: id || Date.now().toString(),
    };
    setProducts((prev) => [...prev, newProduct]);
    addToast(`Produk "${newProduct.name}" berhasil ditambahkan!`, 'success');
  };

  const deleteProduct = (productId: string) => {
    const prod = products.find(p => p.id === productId);
    setProducts((prev) => prev.filter((p) => p.id !== productId));
    // also remove from cart
    setCart((prev) => prev.filter((item) => item.product.id !== productId));
    if (prod) {
      addToast(`Produk "${prod.name}" berhasil dihapus!`, 'info');
    }
  };

  return (
    <AppContext.Provider
      value={{
        products,
        productsLoading,
        productsError,
        reloadProducts,
        cart,
        activeTab,
        darkMode,
        toasts,
        setActiveTab,
        setDarkMode,
        addToCart,
        removeFromCart,
        updateCartQuantity,
        clearCart,
        updateProductStock,
        addProduct,
        deleteProduct,
        addToast,
        removeToast,
      }}
    >
      {children}
    </AppContext.Provider>
  );
};

export const useApp = () => {
  const context = useContext(AppContext);
  if (context === undefined) {
    throw new Error('useApp must be used within an AppProvider');
  }
  return context;
};

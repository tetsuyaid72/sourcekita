import React, { useRef, useEffect } from 'react';
import { useApp } from '../context/AppContext';
import { motion, AnimatePresence } from 'motion/react';
import { X, Plus, Minus, Trash2, ShoppingBasket, MessageSquareCode } from 'lucide-react';

interface CartDrawerProps {
  isOpen: boolean;
  onClose: () => void;
}

export const CartDrawer: React.FC<CartDrawerProps> = ({ isOpen, onClose }) => {
  const { cart, updateCartQuantity, removeFromCart, addToast } = useApp();
  const sidebarRef = useRef<HTMLDivElement>(null);

  // Close on Escape
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    if (isOpen) {
      window.addEventListener('keydown', handleKeyDown);
    }
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  const totalAmount = cart.reduce((acc, item) => acc + item.product.price * item.quantity, 0);

  const formatPrice = (price: number) => {
    return new Intl.NumberFormat('id-ID', {
      style: 'currency',
      currency: 'IDR',
      minimumFractionDigits: 0,
    }).format(price);
  };

  const handleCheckout = () => {
    addToast('Fitur checkout masih demo — WhatsApp checkout akan dikonfigurasi!', 'info');
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop overlay */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 z-50 bg-[#1C1917]/50 dark:bg-[#1E1E1E]/75 backdrop-blur-xs"
          />

          {/* Drawer content */}
          <motion.div
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%', transition: { type: 'tween', duration: 0.2 } }}
            className="fixed inset-y-0 right-0 z-50 w-full max-w-md bg-[#FFF7ED] dark:bg-[#252526] border-l-2 border-[#1C1917] dark:border-[#3E3E42] shadow-2xl flex flex-col"
            ref={sidebarRef}
          >
            {/* Header */}
            <div className="p-4 border-b-2 border-[#1C1917] dark:border-[#3E3E42] bg-[#FFF7ED] dark:bg-[#252526] flex items-center justify-between">
              <div className="flex items-center gap-2">
                <ShoppingBasket className="w-5 h-5 text-[#F97316] dark:text-[#FB923C]" />
                <h2 className="font-extrabold text-[#1C1917] dark:text-[#F3F4F6] uppercase tracking-tight text-sm">
                  Keranjang Belanja
                </h2>
              </div>
              <button
                onClick={onClose}
                className="p-1 px-2 text-xs font-bold bg-white dark:bg-[#2D2D30] hover:bg-neutral-100 dark:hover:bg-[#333333] border-2 border-neutral-950 dark:border-[#3E3E42] text-[#1C1917] dark:text-[#D4D4D4] rounded-md shadow-[1px_1px_0px_0px_rgba(28,25,23,1)] dark:shadow-none transition flex items-center gap-1 cursor-pointer"
              >
                <X className="w-4 h-4" /> Tutup
              </button>
            </div>

            {/* List */}
            <div className="flex-1 overflow-y-auto p-4 space-y-3">
              {cart.length === 0 ? (
                <div className="flex flex-col items-center justify-center h-64 text-center p-6 space-y-3">
                  <div className="w-16 h-16 rounded-full bg-orange-50 dark:bg-neutral-805 flex items-center justify-center border-2 border-[#1C1917] dark:border-neutral-750">
                    <ShoppingBasket className="w-7 h-7 text-neutral-400 dark:text-neutral-550" />
                  </div>
                  <div>
                    <h3 className="font-bold text-[#1C1917] dark:text-white text-base">Keranjangmu Kosong</h3>
                    <p className="text-xs text-neutral-500 dark:text-neutral-400 mt-1 max-w-xs">
                      Silakan jelajahi daftar source code premium dan tambahkan produk yang kamu butuhkan.
                    </p>
                  </div>
                </div>
              ) : (
                cart.map((item) => (
                  <div
                    key={item.product.id}
                    className="flex gap-3 bg-white dark:bg-[#2D2D30] p-3 rounded-lg border-2 border-[#1C1917] dark:border-[#3E3E42] shadow-[2px_2px_0px_0px_rgba(28,25,23,1)] dark:shadow-[2px_2px_0px_0px_rgba(0,0,0,0.35)] flex-col sm:flex-row"
                  >
                    {/* Visual miniature representation */}
                    <div className="w-12 h-12 flex-shrink-0 rounded bg-gradient-to-br from-[#F97316] to-[#F59E0B] flex items-center justify-center border border-black/25">
                      <MessageSquareCode className="w-6 h-6 text-[#FFF7ED]" />
                    </div>

                    <div className="flex-1 min-w-0">
                      <h4 className="font-black text-xs text-[#1C1917] dark:text-[#F3F4F6] truncate">
                        {item.product.name}
                      </h4>
                      <p className="text-[11px] text-neutral-505 dark:text-neutral-400 font-bold mt-0.5">
                        {formatPrice(item.product.price)}
                      </p>

                      {/* Quantity operations */}
                      <div className="flex items-center gap-1.5 mt-2">
                        <button
                          onClick={() => updateCartQuantity(item.product.id, item.quantity - 1)}
                          className="p-0.5 px-1 bg-neutral-100 dark:bg-neutral-800 hover:bg-neutral-200 border border-neutral-950 dark:border-neutral-700 rounded text-xs cursor-pointer"
                        >
                          <Minus className="w-3 h-3" />
                         </button>
                        <span className="font-mono font-black text-xs min-w-6 text-center text-neutral-800 dark:text-neutral-100">
                          {item.quantity}
                        </span>
                        <button
                          onClick={() => updateCartQuantity(item.product.id, item.quantity + 1)}
                          className="p-0.5 px-1 bg-neutral-100 dark:bg-neutral-800 hover:bg-neutral-200 border border-neutral-950 dark:border-neutral-700 rounded text-xs cursor-pointer"
                        >
                          <Plus className="w-3 h-3" />
                        </button>
                      </div>
                    </div>

                    <div className="flex flex-row sm:flex-col items-end justify-between p-0.5">
                      <button
                        onClick={() => removeFromCart(item.product.id)}
                        className="text-neutral-400 hover:text-rose-600 dark:hover:text-rose-455 p-1 rounded-md hover:bg-neutral-100 dark:hover:bg-neutral-800 transition cursor-pointer"
                        title="Hapus Produk"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                      <p className="text-xs font-black text-neutral-900 dark:text-neutral-100">
                        {formatPrice(item.product.price * item.quantity)}
                      </p>
                    </div>
                  </div>
                ))
              )}
            </div>

            {/* Footer Summary & Checkout */}
            {cart.length > 0 && (
              <div className="p-4 border-t-2 border-[#1C1917] dark:border-[#3E3E42] bg-[#FFF7ED] dark:bg-[#252526] space-y-4">
                <div className="space-y-1.5">
                  <div className="flex justify-between text-xs text-neutral-500 dark:text-[#9CA3AF]">
                    <span>Total Item:</span>
                    <span className="font-bold">{cart.reduce((s, i) => s + i.quantity, 0)} item</span>
                  </div>
                  <div className="flex justify-between items-end border-t border-dashed border-neutral-300 dark:border-neutral-700 pt-2">
                    <span className="text-sm font-bold text-neutral-850 dark:text-[#D4D4D4]">Total Harga:</span>
                    <span className="text-lg font-black text-[#F97316] dark:text-[#FB923C] tracking-tight">
                      {formatPrice(totalAmount)}
                    </span>
                  </div>
                </div>

                <button
                  onClick={handleCheckout}
                  className="w-full py-3 bg-[#F97316] text-[#FFF7ED] hover:bg-[#EA580C] dark:bg-[#FB923C] dark:hover:bg-[#F97316] focus:ring-2 focus:ring-[#F97316]/50 text-xs font-black border-2 border-[#1C1917] dark:border-neutral-805 rounded-lg shadow-[3px_3px_0px_0px_rgba(28,25,23,1)] active:translate-y-[2px] active:shadow-[1px_1px_0px_0px_rgba(28,25,23,1)] transition flex items-center justify-center gap-2 uppercase tracking-wide cursor-pointer"
                >
                  <MessageSquareCode className="w-4 h-4" />
                  Checkout
                </button>
              </div>
            )}
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
};

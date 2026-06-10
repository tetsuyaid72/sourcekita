import React, { useState, useMemo } from 'react';
import { useApp } from '../context/AppContext';
import { ProductCard } from './ProductCard';
import { AVAILABLE_CATEGORIES } from '../data';
import { AlertCircle, Box, Loader2, Search, Undo2, Filter, ShoppingCart, CodeXml } from 'lucide-react';
import { motion } from 'motion/react';

export const ShopPage: React.FC = () => {
  const { products, productsLoading, productsError, cart } = useApp();
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('Semua Kategori');

  const totalCartItems = cart.reduce((acc, item) => acc + item.quantity, 0);
  const categories = useMemo(
    () => ['Semua Kategori', ...Array.from(new Set([...AVAILABLE_CATEGORIES.slice(1), ...products.map((product) => product.category)]))],
    [products]
  );

  // Filters logic
  const filteredProducts = useMemo(() => {
    const normalizedSearch = searchQuery.toLowerCase();

    return products.filter((product) => {
      const searchableText = [product.name, product.category, ...product.description]
        .join(' ')
        .toLowerCase();
      const matchSearch = searchableText.includes(normalizedSearch);
      const matchCategory =
        selectedCategory === 'Semua Kategori' || product.category === selectedCategory;
      return matchSearch && matchCategory;
    });
  }, [products, searchQuery, selectedCategory]);

  const handleClearFilters = () => {
    setSearchQuery('');
    setSelectedCategory('Semua Kategori');
  };

  return (
    <div className="w-full max-w-[1040px] mx-auto px-4 py-5 md:py-6 space-y-5" id="shop-page-view">
      {/* Page Header Area */}
      <div className="flex flex-col items-center text-center space-y-2">
        {/* Large icon box in the center */}
        <motion.div
          initial={{ rotate: -10, scale: 0.9 }}
          animate={{ rotate: 0, scale: 1 }}
          transition={{ type: 'spring', stiffness: 200, damping: 15 }}
          className="w-12 h-12 rounded-xl bg-white dark:bg-[#292524] border-2 border-[#1C1917] dark:border-neutral-800 shadow-[2px_2px_0px_0px_rgba(28,25,23,1)] flex items-center justify-center text-[#F97316] dark:text-[#FB923C]"
        >
          <CodeXml className="w-6 h-6 stroke-[2.5]" />
        </motion.div>

        <div>
          <h2 className="text-xl font-black text-[#1C1917] dark:text-white uppercase tracking-tight font-sans">
            Source Code
          </h2>
          <p className="text-xs text-neutral-550 dark:text-neutral-400 font-medium font-sans">
            Source code, template, dan sistem siap pakai untuk project kamu.
          </p>
        </div>

        {/* Info kecil dynamic cart indicator */}
        <div className="inline-flex items-center gap-1.5 px-3 py-1 bg-orange-50 dark:bg-orange-955/40 text-[#F97316] dark:text-orange-300 rounded-full border border-orange-200 dark:border-orange-950 text-[11px] font-bold font-sans">
          <ShoppingCart className="w-3.5 h-3.5 animate-pulse" />
          <span>
            {totalCartItems === 0
              ? 'Keranjang kosong — mulai belanja!'
              : `Menyimpan ${totalCartItems} item di keranjang belanja`}
          </span>
        </div>
      </div>

      {/* Search and Filters Segment (Center dashboard align) */}
      <div className="max-w-[740px] mx-auto w-full bg-white dark:bg-[#292524] p-3 rounded-xl border-2 border-[#1C1917] dark:border-neutral-850 shadow-[2px_2px_0px_0px_rgba(28,25,23,1)]">
        <div className="flex flex-col sm:flex-row gap-3 items-center">
          {/* Search box (compact width) */}
          <div className="relative w-full sm:flex-1">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-neutral-400" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Cari source code..."
              className="w-full h-11 pl-9 pr-3 bg-neutral-50 dark:bg-neutral-900 text-neutral-900 dark:text-white text-xs font-semibold rounded-lg border-2 border-neutral-200 dark:border-neutral-750 focus:border-[#F97316] dark:focus:border-[#FB923C] outline-none transition font-sans"
              id="product-search-input"
            />
          </div>

          {/* Category Dropdown picker */}
          <div className="relative w-full sm:w-auto min-w-[160px]">
            <select
              value={selectedCategory}
              onChange={(e) => setSelectedCategory(e.target.value)}
              className="w-full h-11 pl-3 pr-8 bg-neutral-50 dark:bg-neutral-900 text-neutral-900 dark:text-white text-xs font-black rounded-lg border-2 border-neutral-200 dark:border-neutral-750 focus:border-[#F97316] outline-none appearance-none transition-all font-sans"
              id="category-select-filter"
            >
              {categories.map((cat) => (
                <option key={cat} value={cat}>
                  {cat === 'Semua Kategori' ? '📁 Semua Kategori' : `📂 ${cat}`}
                </option>
              ))}
            </select>
            <div className="absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none text-neutral-400 font-sans">
              <Filter className="w-3.5 h-3.5" />
            </div>
          </div>
        </div>
      </div>

      {productsError && (
        <div className="max-w-[740px] mx-auto flex items-center gap-2 rounded-xl border-2 border-amber-300 dark:border-amber-700 bg-amber-50 dark:bg-amber-950/30 px-3 py-2 text-xs font-bold text-amber-800 dark:text-amber-200">
          <AlertCircle className="w-4 h-4 shrink-0" />
          <span>{productsError} Fallback dummy data tetap digunakan.</span>
        </div>
      )}

      {/* Product Grid Area */}
      {productsLoading ? (
        <div className="text-center py-16 bg-[#ffffff] dark:bg-[#292524] rounded-2xl border-2 border-[#1C1917] dark:border-neutral-800 p-8 max-w-md mx-auto space-y-3 shadow-[4px_4px_0px_0px_rgba(28,25,23,1)]">
          <Loader2 className="w-7 h-7 text-[#F97316] dark:text-[#FB923C] animate-spin mx-auto" />
          <p className="text-xs font-bold text-neutral-500 dark:text-neutral-400">Memuat produk dari Supabase...</p>
        </div>
      ) : filteredProducts.length === 0 ? (
        <div className="text-center py-16 bg-[#ffffff] dark:bg-[#292524] rounded-2xl border-2 border-[#1C1917] dark:border-neutral-800 p-8 max-w-md mx-auto space-y-4 shadow-[4px_4px_0px_0px_rgba(28,25,23,1)]">
          <div className="w-12 h-12 rounded-full bg-neutral-100 dark:bg-neutral-800 flex items-center justify-center mx-auto border border-neutral-300 dark:border-neutral-750">
            <Box className="w-6 h-6 text-neutral-400" />
          </div>
          <div className="space-y-1">
            <h3 className="font-bold text-neutral-850 dark:text-white text-base">Produk Tidak Ditemukan</h3>
            <p className="text-xs text-neutral-500 dark:text-neutral-400 max-w-xs mx-auto">
              Maaf, kata kunci pencarian atau filter kategori saat ini tidak cocok dengan produk mana pun.
            </p>
          </div>
          <button
            onClick={handleClearFilters}
            className="px-4 py-1.5 bg-[#FFF7ED] dark:bg-neutral-900 hover:bg-neutral-100 dark:hover:bg-neutral-855 border-2 border-[#1C1917] dark:border-neutral-700 text-xs font-black rounded-md shadow-[2px_2px_0px_0px_rgba(28,25,23,1)] transition inline-flex items-center gap-1.5 cursor-pointer font-sans"
          >
            <Undo2 className="w-3.5 h-3.5" />
            Reset Filter
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-7 justify-items-center items-stretch">
          {filteredProducts.map((product) => (
            <motion.div
              key={product.id}
              layout
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              className="w-full max-w-[310px]"
            >
              <ProductCard product={product} />
            </motion.div>
          ))}
        </div>
      )}
    </div>
  );
};

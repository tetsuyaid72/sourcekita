import React, { useState } from 'react';
import { Product } from '../types';
import { useApp } from '../context/AppContext';
import { Eye, ShoppingCart, Zap } from 'lucide-react';
import { motion } from 'motion/react';

interface ProductCardProps {
  product: Product;
}

export const ProductCard: React.FC<ProductCardProps> = ({ product }) => {
  const { addToCart } = useApp();
  const [imageFailed, setImageFailed] = useState(false);


  const formatPrice = (price: number) => {
    return new Intl.NumberFormat('id-ID', {
      style: 'currency',
      currency: 'IDR',
      minimumFractionDigits: 0,
    }).format(price);
  };

  const handleAddToCart = (e: React.MouseEvent<HTMLButtonElement>) => {
    e.stopPropagation();
    addToCart(product);
  };

  const handlePreview = (e: React.MouseEvent<HTMLButtonElement>) => {
    e.stopPropagation();
    if (!product.previewUrl) return;

    window.open(product.previewUrl, '_blank', 'noopener,noreferrer');
  };

  // Render a beautifully crafted dashboard mini mockup representing the source code structure
  const renderMiniMockup = () => {
    if (product.previewType === 'pos') {
      return (
        <div className="relative w-full h-full bg-gradient-to-br from-indigo-900 via-indigo-950 to-[#1e1b4b] flex flex-col justify-between p-2.5 text-white overflow-hidden text-[10px]">
          {/* Mock OSX Window Bar */}
          <div className="flex items-center justify-between border-b border-indigo-800/65 pb-1.5">
            <div className="flex gap-1">
              <span className="w-2 md:w-2.5 h-2 md:h-2.5 rounded-full bg-rose-500 inline-block"></span>
              <span className="w-2 md:w-2.5 h-2 md:h-2.5 rounded-full bg-amber-500 inline-block"></span>
              <span className="w-2 md:w-2.5 h-2 md:h-2.5 rounded-full bg-[#F97316] inline-block"></span>
            </div>
            <span className="text-[8px] opacity-40 font-mono">pos-kasir.ts</span>
            <span className="px-1.5 py-0.5 rounded bg-indigo-500/20 text-indigo-350 text-[7px] font-bold border border-indigo-550">
              NEXT.JS 14
            </span>
          </div>

          {/* Mini Cashier UI Mockup */}
          <div className="flex-1 grid grid-cols-12 gap-1.5 mt-2 overflow-hidden">
            <div className="col-span-8 bg-indigo-900/40 p-2 rounded border border-indigo-700/30 flex flex-col justify-between text-[8px]">
              <p className="font-extrabold text-[8px] text-orange-400">Warung Madura Kasir</p>
              <div className="mt-1 space-y-1">
                <div className="flex justify-between bg-indigo-950/70 p-1 rounded border border-indigo-800/50 text-[7px]">
                  <span>1x Beras 5KG</span>
                  <span className="font-mono text-orange-400 font-bold">75k</span>
                </div>
                <div className="flex justify-between bg-indigo-950/70 p-1 rounded border border-indigo-800/50 text-[7px]">
                  <span>2x Mi Instan</span>
                  <span className="font-mono text-orange-400 font-bold">6k</span>
                </div>
              </div>
              <div className="mt-1 pt-1 border-t border-indigo-850 flex justify-between font-bold text-[7px]">
                <span>Total:</span>
                <span className="text-amber-300">Rp 81.000</span>
              </div>
            </div>

            {/* Sidebar quick actions */}
            <div className="col-span-4 flex flex-col gap-1">
              <div className="bg-orange-500/10 p-1 rounded border border-orange-500/30 text-orange-350 text-center font-bold text-[7px]">
                [ WA ORDER ]
              </div>
              <div className="bg-orange-500/10 p-1 rounded border border-orange-500/30 text-orange-350 text-center font-bold text-[7px] flex-1 flex items-center justify-center">
                BAYAR
              </div>
            </div>
          </div>

        </div>
      );
    } else if (product.previewType === 'grosir') {
      return (
        <div className="relative w-full h-full bg-gradient-to-br from-orange-950 via-orange-900 to-[#1C1917] flex flex-col justify-between p-2.5 text-white overflow-hidden text-[10px]">
          {/* Mock Window Bar */}
          <div className="flex items-center justify-between border-b border-orange-850/65 pb-1.5">
            <div className="flex gap-1">
              <span className="w-2 h-2 rounded-full bg-rose-500 inline-block"></span>
              <span className="w-2 h-2 rounded-full bg-amber-500 inline-block"></span>
              <span className="w-2 h-2 rounded-full bg-[#F97316] inline-block"></span>
            </div>
            <span className="text-[8px] opacity-40 font-mono">grosir-catalog.ts</span>
            <span className="px-1.5 py-0.5 rounded bg-orange-550/20 text-orange-300 text-[7px] font-bold border border-orange-600">
              REACT + VITE
            </span>
          </div>

          {/* Mini Catalog Grid Mockup */}
          <div className="flex-1 mt-2 flex flex-col justify-between gap-1 text-[7px]">
            <div>
              <p className="font-extrabold text-[8px] text-amber-300">GrosirOrder Ecommerce Engine</p>
              <div className="grid grid-cols-2 gap-1 mt-1">
                <div className="bg-orange-950/85 p-1 rounded border border-orange-800/50">
                  <p className="font-bold truncate text-zinc-350">Minyak Goreng 2L</p>
                  <div className="flex justify-between items-center mt-1">
                    <span className="text-orange-400">Rp 34k</span>
                    <span className="text-[6px] bg-[#F97316] text-[#FFF7ED] px-0.5 rounded font-black">+</span>
                  </div>
                </div>
                <div className="bg-orange-950/85 p-1 rounded border border-orange-800/50">
                  <p className="font-bold truncate text-zinc-350">Gula Pasir 1KG</p>
                  <div className="flex justify-between items-center mt-1">
                    <span className="text-orange-400">Rp 16k</span>
                    <span className="text-[6px] bg-[#F97316] text-[#FFF7ED] px-0.5 rounded font-black">+</span>
                  </div>
                </div>
              </div>
            </div>
            <div className="bg-white/5 py-1 px-1.5 rounded border border-orange-800/50 flex justify-between items-center">
              <span>2 Barang Terpilih</span>
              <span className="bg-orange-550 text-white font-bold px-1 rounded text-[6px]">Beli via WA</span>
            </div>
          </div>

        </div>
      );
    } else {
      return (
        <div className="relative w-full h-full bg-gradient-to-br from-cyan-950 via-cyan-900 to-[#1C1917] flex flex-col justify-between p-2.5 text-white overflow-hidden text-[10px]">
          {/* Mock Window Bar */}
          <div className="flex items-center justify-between border-b border-[#57534E] pb-1.5">
            <div className="flex gap-1">
              <span className="w-2 h-2 rounded-full bg-rose-500 inline-block"></span>
              <span className="w-2 h-2 rounded-full bg-amber-500 inline-block"></span>
              <span className="w-2 h-2 rounded-full bg-orange-500 inline-block"></span>
            </div>
            <span className="text-[8px] opacity-40 font-mono">clinic-system.ts</span>
            <span className="px-1.5 py-0.5 rounded bg-cyan-500/20 text-cyan-300 text-[7px] font-bold border border-cyan-600">
              CLINICAL SUITE
            </span>
          </div>

          {/* Mini Patient medical board Mockup */}
          <div className="flex-1 mt-2 text-[7px] flex flex-col justify-between">
            <div>
              <p className="font-extrabold text-[8px] text-cyan-300">Electronic Health Records</p>
              <div className="grid grid-cols-12 gap-1 mt-1.5">
                <div className="col-span-8 bg-cyan-950/70 p-1.5 rounded border border-cyan-800/40 space-y-1">
                  <div className="flex justify-between pb-0.5 border-b border-cyan-800/50">
                    <span className="font-medium text-zinc-350">Pasien: Encep S.</span>
                    <span className="text-[6px] text-red-400">Demam Tinggi</span>
                  </div>
                  <p className="text-[6px] opacity-60">Resep: Parasetamol 500mg, Amoksisilin</p>
                </div>
                <div className="col-span-4 bg-cyan-950/70 p-1 rounded border border-[#57534E] flex flex-col justify-around items-center">
                  <span className="text-[6px] text-slate-405 uppercase font-black">ANTRIAN</span>
                  <span className="text-[10px] font-black text-rose-400">04</span>
                </div>
              </div>
            </div>
            <div className="flex justify-between items-center opacity-85 mt-1 border-t border-cyan-800/40 pt-1 text-[6px]">
              <span>Klinik Sehat Utama</span>
              <span className="bg-cyan-500/25 px-1 py-0.5 rounded text-cyan-300 font-bold">DOCTOR APP</span>
            </div>
          </div>

        </div>
      );
    }
  };

  return (
    <motion.div
      whileHover={{ y: -4, scale: 1.01 }}
      className={`
        relative w-full max-w-[310px] mx-auto flex flex-col bg-white dark:bg-[#2D2D30]
        border-2 border-[#1C1917] dark:border-[#3E3E42] rounded-xl overflow-hidden
        shadow-[3px_3px_0px_0px_rgba(28,25,23,1)] dark:shadow-[3px_3px_0px_0px_rgba(0,0,0,0.35)]
        transition-all duration-200 group h-full
      `}
      id={`product-card-${product.id}`}
    >
      {/* Product Image Area */}
      <div className="relative aspect-[16/10] w-full border-b-2 border-[#1C1917] dark:border-[#3E3E42] bg-neutral-150 dark:bg-[#252526] overflow-hidden">
        {product.imageUrl && !imageFailed ? (
          <img
            src={product.imageUrl}
            alt={product.name}
            className="w-full h-full object-cover bg-[#FFF7ED]"
            onError={() => setImageFailed(true)}
          />
        ) : (
          renderMiniMockup()
        )}

        {/* Categories/Tech tags directly styled */}
        <div className="absolute top-2 left-2 flex flex-wrap gap-1">
          <span className="text-[9px] font-extrabold bg-[#FFEDD5] dark:bg-[rgba(249,115,22,0.12)] text-[#F97316] dark:text-[#FB923C] border border-[#F97316] py-0.5 px-1.5 rounded-md shadow-[1px_1px_0px_0px_rgba(28,25,23,1)] dark:shadow-none">
            {product.category}
          </span>
        </div>

      </div>

      {/* Product Information Body */}
      <div className="flex-1 p-3.5 flex flex-col justify-between gap-2.5 bg-white dark:bg-[#2D2D30]">
        <div>
          {/* Product Title */}
          <h3 className="font-extrabold text-[#1C1917] dark:text-[#F3F4F6] text-sm line-clamp-2 leading-tight group-hover:text-[#F97316] dark:group-hover:text-[#FB923C] transition-colors">
            {product.name}
          </h3>

          {/* Description Bullet points (dengan titik orange) */}
          <ul className="mt-2.5 space-y-1">
            {product.description.map((feature, idx) => (
              <li key={idx} className="flex items-start gap-1.5 text-[10.5px] text-[#1C1917]/80 dark:text-[#D4D4D4] font-medium font-sans leading-snug">
                <span className="w-1.5 h-1.5 rounded-full bg-[#F97316] mt-1.5 flex-shrink-0" />
                <span>{feature}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* Footer Area with Price, Cart, and Preview button */}
        <div className="pt-2 border-t border-dashed border-neutral-200 dark:border-[#3E3E42] flex flex-col gap-1.5">
          <div className="flex items-center justify-between">
            <div className="font-mono text-[10px] font-bold text-neutral-400 uppercase tracking-widest">
              Lokal Source
            </div>
            <div className="bg-amber-100 dark:bg-[rgba(245,158,11,0.14)] text-amber-950 dark:text-amber-200 font-extrabold text-[10.5px] py-1 px-2 rounded-lg border-2 border-amber-900/40 dark:border-[#555555] shadow-[1px_1px_0px_0px_rgba(0,0,0,0.15)] flex items-center gap-1">
              <Zap className="w-3 h-3 text-amber-500 fill-amber-500 animate-pulse" />
              <span>{formatPrice(product.price)}</span>
            </div>
          </div>

          <div className="flex gap-2 items-center">
            {/* Action shop button */}
            <button
              onClick={handleAddToCart}
              className="flex-1 py-1.5 px-3 flex items-center justify-center gap-1.5 text-xs font-black border-2 border-[#1C1917] dark:border-[#3E3E42] rounded-lg transition-all cursor-pointer bg-[#F97316] text-[#FFF7ED] hover:bg-[#EA580C] dark:hover:bg-[#FB923C] shadow-[2px_2px_0px_0px_rgba(28,25,23,1)] dark:shadow-[2px_2px_0px_0px_rgba(0,0,0,0.35)] active:translate-y-[1px] active:shadow-[1px_1px_0px_0px_rgba(28,25,23,1)]"
              id={`add-to-cart-btn-${product.id}`}
            >
              <ShoppingCart className="w-3.5 h-3.5" />
              <span>Keranjang</span>
            </button>

            {/* Live preview button */}
            <button
              onClick={handlePreview}
              disabled={!product.previewUrl}
              className="p-1.5 hover:bg-[#FFEDD5] dark:hover:bg-[#333333] border-2 border-[#1C1917] dark:border-[#3E3E42] bg-white dark:bg-[#252526] text-[#1C1917] dark:text-[#D4D4D4] hover:text-[#F97316] dark:hover:text-[#FB923C] rounded-lg shadow-[2px_2px_0px_0px_rgba(28,25,23,1)] dark:shadow-none hover:translate-y-[1px] active:translate-y-[2px] cursor-pointer disabled:opacity-40 disabled:cursor-not-allowed disabled:hover:translate-y-0 disabled:hover:bg-white dark:disabled:hover:bg-[#252526] disabled:hover:text-[#1C1917] dark:disabled:hover:text-[#D4D4D4]"
              title={product.previewUrl ? 'Lihat preview' : 'Preview belum tersedia'}
              aria-label={product.previewUrl ? `Lihat preview ${product.name}` : `Preview ${product.name} belum tersedia`}
              id={`preview-btn-${product.id}`}
            >
              <Eye className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      </div>
    </motion.div>
  );
};

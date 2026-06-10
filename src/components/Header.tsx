import React from 'react';
import { useApp } from '../context/AppContext';
import { PanelLeftOpen, ShoppingCart, Sun, Moon } from 'lucide-react';

interface HeaderProps {
  onMenuToggle: () => void;
  onCartToggle: () => void;
  isSidebarOpen: boolean;
}

// Map active tab to page title label
const PAGE_TITLES: Record<string, string> = {
  'Beranda': 'Beranda',
  'Produk Digital': 'Source Code',
  'Source Code': 'Source Code',
  'Jasa Website': 'Jasa Website',
  'Bundle Source': 'Bundle Source',
  'Dokumentasi': 'Dokumentasi',
  'Lisensi': 'Lisensi',
  'Tanya Admin': 'Tanya Admin',
  'FAQ': 'FAQ',
  'Chat Admin': 'Chat Admin',
  'Roadmap': 'Roadmap',
};


export const Header: React.FC<HeaderProps> = ({ 
  onMenuToggle, 
  onCartToggle,
  isSidebarOpen,
}) => {
  const { cart, darkMode, setDarkMode, activeTab } = useApp();

  const totalCartItems = cart.reduce((acc, item) => acc + item.quantity, 0);
  const pageTitle = PAGE_TITLES[activeTab] || activeTab;

  return (
    <header className="sticky top-0 z-20 w-full h-14 flex items-center justify-between px-4 md:px-5 bg-[#ffffff]/90 dark:bg-[#252526]/92 backdrop-blur-md border-b-2 border-[#111111] dark:border-[#3E3E42] transition-colors">
      <div className="flex items-center gap-2.5">
        {!isSidebarOpen && (
          <button
            onClick={onMenuToggle}
            className="flex p-1.5 rounded-lg border-2 border-[#111111] dark:border-[#3E3E42] bg-[#fdfbf7] dark:bg-[#2D2D30] hover:bg-[#FFEDD5] dark:hover:bg-[#333333] text-[#1C1917] dark:text-[#D4D4D4] hover:text-[#F97316] transition cursor-pointer"
            aria-label="Buka Sidebar"
            id="open-sidebar-btn"
          >
            <PanelLeftOpen className="w-4.5 h-4.5" />
          </button>
        )}


        {/* Page title */}
        <div className="flex items-center gap-2 select-none">
          <h1 className="font-extrabold text-[#111111] dark:text-[#F3F4F6] tracking-tight text-sm">
            {pageTitle}
          </h1>
        </div>
      </div>

      <div className="flex items-center gap-2">
        {/* Dark Mode Toggle */}
        <button
          onClick={() => setDarkMode(!darkMode)}
          className="p-1.5 text-neutral-800 dark:text-[#D4D4D4] border-2 border-[#111111] dark:border-[#3E3E42] bg-[#fdfbf7] dark:bg-[#2D2D30] hover:bg-neutral-100 dark:hover:bg-[#333333] rounded-lg transition cursor-pointer"
          title={darkMode ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
          id="dark-mode-toggle"
        >
          {darkMode ? (
            <Sun className="w-4 h-4 text-amber-500 fill-amber-500" />
          ) : (
            <Moon className="w-4 h-4 text-neutral-800" />
          )}
        </button>

        {/* Cart Trigger Button */}
        <button
          onClick={onCartToggle}
          className="relative flex items-center gap-1.5 py-1.5 px-2 text-[#1C1917] bg-[#F97316] hover:bg-[#EA580C] dark:hover:bg-[#FB923C] border-2 border-[#111111] dark:border-[#3E3E42] rounded-lg shadow-[2px_2px_0px_0px_rgba(28,25,23,1)] dark:shadow-[2px_2px_0px_0px_rgba(0,0,0,0.35)] hover:translate-y-[1px] hover:shadow-[1px_1px_0px_0px_rgba(28,25,23,1)] transition active:translate-y-[2px] cursor-pointer"
          id="header-cart-icon-btn"
        >
          <ShoppingCart className="w-4 h-4 text-[#1C1917]" />
          <span className="hidden sm:inline text-xs font-extrabold">Keranjang</span>
          {totalCartItems > 0 && (
            <span className="absolute -top-2 -right-2 bg-[#F59E0B] dark:bg-amber-400 text-[#1C1917] text-[10px] font-black border-2 border-[#111111] w-5 h-5 flex items-center justify-center rounded-full animate-bounce">
              {totalCartItems}
            </span>
          )}
        </button>
      </div>
    </header>
  );
};

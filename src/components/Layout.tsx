import React, { useState } from 'react';
import { Sidebar } from './Sidebar';
import { Header } from './Header';
import { CartDrawer } from './CartDrawer';
import { ToastContainer } from './ToastContainer';
import { AnimatedBackground } from './AnimatedBackground';

interface LayoutProps {
  children: React.ReactNode;
}

export const Layout: React.FC<LayoutProps> = ({ children }) => {
  const [isSidebarOpen, setIsSidebarOpen] = useState(() => {
    if (typeof window === 'undefined') return true;
    return window.innerWidth >= 1024;
  });
  const [isCartOpen, setIsCartOpen] = useState(false);

  return (
    <div className="sourcekita-bg-shell min-h-screen flex flex-col bg-[#faf8f3] dark:bg-[#1E1E1E] text-[#111111] dark:text-[#D4D4D4] transition-colors duration-200 relative overflow-hidden">
      {/* Subtle background patterns */}
      <AnimatedBackground />
      <div className="absolute inset-0 tech-pattern-grid pointer-events-none z-0" />
      <div className="absolute inset-0 tech-pattern-lines pointer-events-none z-0 opacity-70" />
      <div className="bg-dev-orbit bg-float-slow w-36 h-36 top-[18%] right-[8%] opacity-70" />
      <div className="bg-dev-orbit bg-float-slow w-24 h-24 bottom-[14%] left-[18%] opacity-50 [--decor-rotate:-12deg]" />
      <span className="bg-dev-decor bg-float-slow text-2xl top-[24%] left-[8%] opacity-60 [--decor-rotate:-8deg]">{'{}'}</span>
      <span className="bg-dev-decor bg-float-slow is-optional text-xl bottom-[22%] right-[14%] opacity-60 [--decor-rotate:10deg]">{'</>'}</span>
      <span className="bg-dev-decor is-optional text-2xl top-[56%] right-[6%] opacity-50">+</span>
      <span className="bg-dev-decor bg-float-slow text-xl top-[38%] left-[3%] text-[#F59E0B]/35 [--decor-rotate:12deg]">*</span>
      <div className="bg-shape bg-shape-diamond bg-float-slow top-[12%] right-[18%] [--shape-size:18px] [--decor-rotate:18deg]" />
      <div className="bg-shape bg-shape-triangle bg-float-slow is-optional top-[46%] left-[12%] [--shape-size:22px] [--decor-rotate:-10deg]" />
      <div className="bg-shape bg-shape-square is-optional bottom-[32%] right-[24%] [--shape-size:16px] [--decor-rotate:22deg]" />
      <div className="bg-shape bg-shape-circle bg-float-slow bottom-[10%] right-[7%] [--shape-size:20px]" />
      <div className="bg-doodle-wave is-optional w-28 h-8 top-[68%] left-[5%]">
        <svg viewBox="0 0 120 32" fill="none" aria-hidden="true">
          <path d="M2 18C14 4 26 4 38 18C50 32 62 32 74 18C86 4 98 4 118 18" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" />
        </svg>
      </div>

      {/* Sidebar fixed left/mobile pop */}
      <Sidebar 
        isOpen={isSidebarOpen} 
        onClose={() => setIsSidebarOpen(false)} 
        onToggleSidebar={() => setIsSidebarOpen(false)}
      />

      {/* Main layout frame */}
      <div className={`relative z-10 flex-1 flex flex-col min-h-screen transition-all duration-300 ease-in-out ${
        isSidebarOpen ? 'lg:pl-[272px]' : 'lg:pl-0'
      }`}>
        {/* Header bar top */}
        <Header 
          onMenuToggle={() => setIsSidebarOpen(true)} 
          onCartToggle={() => setIsCartOpen(!isCartOpen)} 
          isSidebarOpen={isSidebarOpen}
        />

        {/* Dynamic page container view */}
        <main className="flex-1 overflow-x-hidden p-0">
          {children}
        </main>
      </div>

      {/* Cart Drawer overlay slider */}
      <CartDrawer 
        isOpen={isCartOpen} 
        onClose={() => setIsCartOpen(false)} 
      />

      {/* High-fidelity custom Toasts */}
      <ToastContainer />
    </div>
  );
};

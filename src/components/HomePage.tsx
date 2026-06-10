import React from 'react';
import { useApp } from '../context/AppContext';
import { SourceKitaLogo } from './SourceKitaLogo';
import { TestimonialSection } from './TestimonialSection';
import { 
  ArrowRight, 
  Sparkles, 
  Layers, 
  Code2, 
  Globe2,
  ShoppingCart, 
  BarChart3, 
  Activity, 
  TrendingUp, 
  Store,
  CheckCircle2,
  Gauge,
  Folder,
  Code,
  Package,
  Download,
  Terminal
} from 'lucide-react';

export const HomePage: React.FC = () => {
  const { setActiveTab } = useApp();

  return (
    <div className="home-page-view w-full overflow-x-hidden" id="home-page-view">
      
      {/* 1. Hero Section & Horizontal CSS Mockup Grid */}
      <section className="home-section section-container-wide grid grid-cols-1 md:grid-cols-12 gap-10 lg:gap-16 xl:gap-20 items-center relative" id="hero-section">
        {/* Subtle decorative radial glow blurs (soft orange, soft amber) */}
        <div className="absolute -top-10 left-0 w-72 h-72 bg-gradient-to-br from-[#F97316]/8 to-transparent dark:from-[#F97316]/4 rounded-full blur-[120px] pointer-events-none -z-10" />
        <div className="absolute -bottom-8 right-0 w-80 h-80 bg-gradient-to-br from-[#F59E0B]/8 to-transparent dark:from-[#FBBF24]/3 rounded-full blur-[135px] pointer-events-none -z-10" />
        <span className="bg-dev-decor bg-float-slow hidden lg:block text-2xl top-8 right-[30%] opacity-25 [--decor-rotate:8deg]">{'<>'}</span>
        <span className="bg-dev-decor hidden md:block text-xl bottom-10 left-[45%] opacity-20">+</span>
        <span className="bg-dev-decor bg-float-slow hidden md:block text-lg top-[58%] right-4 opacity-20 [--decor-rotate:-12deg]">{'{}'}</span>
        <div className="bg-dev-orbit bg-float-slow hidden lg:block w-16 h-16 top-4 right-8 opacity-30" />
        <div className="bg-shape bg-shape-hexagon bg-float-slow hidden md:block top-[18%] left-[48%] [--shape-size:24px] [--decor-rotate:10deg]" />
        <div className="bg-shape bg-shape-diamond bg-float-slow top-[72%] left-[2%] [--shape-size:16px] [--decor-rotate:18deg]" />
        <div className="bg-shape bg-shape-triangle hidden md:block right-[42%] bottom-4 [--shape-size:20px] [--decor-rotate:-20deg]" />
        <div className="bg-doodle-zigzag hidden md:block w-24 h-7 left-[38%] top-0 [--decor-rotate:-8deg]">
          <svg viewBox="0 0 96 28" fill="none" aria-hidden="true">
            <path d="M3 18L15 8L27 18L39 8L51 18L63 8L75 18L93 8" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </div>

        {/* Subtle handcrafted tech network mesh */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none -z-10 [mask-image:radial-gradient(ellipse_at_center,white_75%,transparent_100%)]">
          <svg className="w-full h-full opacity-40 dark:opacity-20" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 400" fill="none">
            {/* Connection paths */}
            <path d="M80,60 L220,130 L390,70 L610,160" stroke="url(#hero-net-grad-1)" strokeWidth="0.8" strokeDasharray="3 3" />
            <path d="M140,270 L220,130 L340,240 L510,140 L610,160 L710,70" stroke="url(#hero-net-grad-2)" strokeWidth="0.8" />
            <path d="M390,70 L510,140 M340,240 L410,310" stroke="url(#hero-net-grad-1)" strokeWidth="0.6" strokeDasharray="4 4" />
            
            {/* Minimal node points */}
            <circle cx="80" cy="60" r="2" className="fill-orange-400/40" />
            <circle cx="220" cy="130" r="3.5" className="fill-[#F97316]/50" />
            <circle cx="390" cy="70" r="2.5" className="fill-amber-400/40" />
            <circle cx="610" cy="160" r="4" className="fill-[#F97316]/40" />
            <circle cx="140" cy="270" r="2" className="fill-amber-500/40" />
            <circle cx="340" cy="240" r="3.5" className="fill-orange-400/50" />
            <circle cx="510" cy="140" r="2" className="fill-orange-300/45" />
            <circle cx="710" cy="70" r="2" className="fill-amber-300/40" />
            <circle cx="410" cy="310" r="2.5" className="fill-orange-400/40" />

            {/* Micro-animations */}
            <circle cx="220" cy="130" r="7" stroke="rgba(249, 115, 22, 0.15)" strokeWidth="1" className="animate-pulse" />
            <circle cx="610" cy="160" r="9" stroke="rgba(249, 115, 22, 0.12)" strokeWidth="1" />

            <defs>
              <linearGradient id="hero-net-grad-1" x1="0" y1="0" x2="800" y2="400" gradientUnits="userSpaceOnUse">
                <stop offset="0%" stopColor="#F97316" stopOpacity="0.02" />
                <stop offset="50%" stopColor="#F97316" stopOpacity="0.25" />
                <stop offset="100%" stopColor="#F59E0B" stopOpacity="0.02" />
              </linearGradient>
              <linearGradient id="hero-net-grad-2" x1="0" y1="0" x2="800" y2="400" gradientUnits="userSpaceOnUse">
                <stop offset="0%" stopColor="#F59E0B" stopOpacity="0.02" />
                <stop offset="50%" stopColor="#F97316" stopOpacity="0.2" />
                <stop offset="100%" stopColor="#F97316" stopOpacity="0.02" />
              </linearGradient>
            </defs>
          </svg>
        </div>

        {/* Hero Copywriting */}
        <div className="md:col-span-7 space-y-6 text-left max-w-[610px]">
          {/* Badge */}
          <div className="inline-flex items-center gap-1.5 px-3 py-1 bg-[#FFEDD5] dark:bg-[#431407]/60 border border-orange-200 dark:border-orange-955 rounded-full text-[11px] font-black text-[#F97316] uppercase tracking-wider">
            <SourceKitaLogo size={14} />
            <span>SOURCE CODE SIAP PAKAI</span>
          </div>

          {/* Heading */}
          <h1 className="text-4xl md:text-5.55xl md:text-5xl font-black text-[#1C1917] dark:text-white tracking-tight leading-tight uppercase font-sans">
            Bangun Aplikasi <br />
            Lebih Cepat dengan{' '}
            <span className="text-[#F97316] dark:text-[#FB923C] relative inline-block">
              SourceKita
              <span className="absolute left-0 right-0 bottom-1 h-2 bg-[#F97316]/15 -z-10 rounded-full" />
            </span>
          </h1>

          {/* Subtitle */}
          <p className="text-xs md:text-sm text-[#78716C] dark:text-neutral-400 font-medium leading-relaxed max-w-[480px]">
            Temukan source code premium, template dashboard modular, dan sistem digital siap pakai yang didesain rapi untuk agency, freelancer, dan developer sibuk.
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-wrap gap-4 pt-2">
            <button
              onClick={() => setActiveTab('Source Code')}
              className="py-3 px-6 bg-[#F97316] hover:bg-[#EA580C] dark:bg-[#FB923C] dark:hover:bg-[#F97316] text-[#FFF7ED] text-xs font-black border-2 border-[#1C1917] rounded-lg shadow-[4px_4px_0px_0px_rgba(28,25,23,1)] hover:translate-y-[1px] hover:shadow-[3px_3px_0px_0px_rgba(28,25,23,1)] active:translate-y-[2px] transition-all flex items-center gap-2 cursor-pointer uppercase tracking-wider font-sans"
              id="hero-cta-shop"
            >
              <span>Belanja Source Code</span>
              <ArrowRight className="w-4 h-4" />
            </button>
            <button
              onClick={() => setActiveTab('Jasa Website')}
              className="py-3 px-6 bg-white dark:bg-[#292524] text-[#1C1917] dark:text-neutral-200 hover:bg-neutral-50 dark:hover:bg-neutral-800 text-xs font-black border-2 border-[#1C1917] dark:border-neutral-700 rounded-lg shadow-[4px_4px_0px_0px_rgba(28,25,23,1)] dark:shadow-[4px_4px_0px_0px_rgba(255,255,255,0.15)] hover:translate-y-[1px] hover:shadow-[3px_3px_0px_0px_rgba(28,25,23,1)] active:translate-y-[2px] transition-all cursor-pointer uppercase tracking-wider font-sans"
              id="hero-cta-website-service"
            >
              <span>Jasa Pembuatan Website</span>
            </button>
          </div>
        </div>

        {/* Hero Visual Card Mockup (Enhanced Size & Details) */}
        <div className="md:col-span-5 relative" id="hero-mini-mockup-wrapper">
          <div className="w-full max-w-[430px] mx-auto md:ml-auto bg-[#ffffff] dark:bg-[#14151e] border-2 border-[#1C1917] dark:border-neutral-800 rounded-2xl shadow-[6px_6px_0px_0px_rgba(28,25,23,1)] dark:shadow-[4px_4px_0px_0px_rgba(255,255,255,0.15)] overflow-hidden transition-transform duration-300 hover:scale-[1.02]">
            {/* Header / OSX window dots */}
            <div className="px-4 py-2.5 border-b-2 border-neutral-900 dark:border-neutral-800 bg-[#faf8f3] dark:bg-[#1a1b24] flex items-center justify-between">
              <div className="flex gap-1.5">
                <span className="w-2.5 h-2.5 rounded-full bg-rose-500 inline-block border border-black/10"></span>
                <span className="w-2.5 h-2.5 rounded-full bg-amber-500 inline-block border border-black/10"></span>
                <span className="w-2.5 h-2.5 rounded-full bg-orange-500 inline-block border border-black/10"></span>
              </div>
              <span className="text-[10px] font-mono text-neutral-500 dark:text-neutral-400 tracking-wider font-bold">
                SourceKita Library
              </span>
              <span className="w-3.5 h-3.5 text-[#F97316]">
                <Sparkles className="w-3.5 h-3.5 fill-current" />
              </span>
            </div>

            {/* Catalog list preview mockup inside */}
            <div className="p-4 space-y-3.5 bg-neutral-50 dark:bg-[#111218]">
              {/* Product Badge */}
              <div className="flex justify-between items-center text-[10px] pb-1 border-b border-neutral-200 dark:border-neutral-800">
                <span className="text-[#1C1917] dark:text-white font-black flex items-center gap-1.5">
                  <Package className="w-3.5 h-3.5 text-[#F97316]" />
                  <span>CATALOG PREVIEW</span>
                </span>
                <span className="bg-orange-100 dark:bg-orange-950 text-[#F97316] font-bold px-1.5 py-0.5 rounded text-[8px] font-mono">
                  3 READY ITEMS
                </span>
              </div>

              {/* 3 mini cards */}
              <div className="space-y-2.5">
                {/* Mini card 1 */}
                <div className="p-2.5 bg-white dark:bg-[#1b1c26] rounded-xl border-2 border-[#1C1917] dark:border-neutral-800 shadow-[2px_2px_0px_0px_rgba(28,25,23,1)] dark:shadow-[1px_1px_0px_0px_rgba(255,255,255,0.1)] flex items-center justify-between gap-2.5 transition-all hover:translate-y-[-1px]">
                  <div className="flex items-center gap-2">
                    <div className="w-8 h-8 rounded-lg bg-orange-50 dark:bg-orange-950/40 border border-[#F97316]/30 flex items-center justify-center text-[#F97316]">
                      <Folder className="w-4 h-4 animate-pulse" />
                    </div>
                    <div>
                      <h6 className="text-[11px] font-black text-[#1C1917] dark:text-white leading-tight">POS Warung Madura</h6>
                      <p className="text-[9px] text-[#78716C] dark:text-neutral-400 font-medium leading-none mt-0.5">Kasir UMKM siap pakai</p>
                    </div>
                  </div>
                  <div className="flex flex-col items-end gap-1">
                    <span className="text-[8px] bg-neutral-100 dark:bg-neutral-800 border border-neutral-200 dark:border-neutral-700 px-1 py-0.2 rounded font-mono font-bold text-neutral-600 dark:text-neutral-400 uppercase tracking-wider">
                      NEXT.JS
                    </span>
                    <span className="text-[7.5px] text-emerald-600 dark:text-emerald-400 font-bold flex items-center gap-0.5">
                      <Download className="w-2.5 h-2.5" /> READY
                    </span>
                  </div>
                </div>

                {/* Mini card 2 */}
                <div className="p-2.5 bg-white dark:bg-[#1b1c26] rounded-xl border-2 border-[#1C1917] dark:border-neutral-800 shadow-[2px_2px_0px_0px_rgba(28,25,23,1)] dark:shadow-[1px_1px_0px_0px_rgba(255,255,255,0.1)] flex items-center justify-between gap-2.5 transition-all hover:translate-y-[-1px]">
                  <div className="flex items-center gap-2">
                    <div className="w-8 h-8 rounded-lg bg-amber-50 dark:bg-amber-950/40 border border-amber-500/30 flex items-center justify-center text-amber-500">
                      <Code className="w-4 h-4" />
                    </div>
                    <div>
                      <h6 className="text-[11px] font-black text-[#1C1917] dark:text-white leading-tight">GrosirOrder</h6>
                      <p className="text-[9px] text-[#78716C] dark:text-neutral-400 font-medium leading-none mt-0.5">Katalog grosir + checkout WA</p>
                    </div>
                  </div>
                  <div className="flex flex-col items-end gap-1">
                    <span className="text-[8px] bg-neutral-100 dark:bg-neutral-800 border border-neutral-200 dark:border-neutral-700 px-1 py-0.2 rounded font-mono font-bold text-neutral-600 dark:text-neutral-400 uppercase tracking-wider">
                      TAILWIND
                    </span>
                    <span className="text-[7.5px] text-emerald-600 dark:text-emerald-400 font-bold flex items-center gap-0.5">
                      <Download className="w-2.5 h-2.5" /> READY
                    </span>
                  </div>
                </div>

                {/* Mini card 3 */}
                <div className="p-2.5 bg-white dark:bg-[#1b1c26] rounded-xl border-2 border-[#1C1917] dark:border-neutral-800 shadow-[2px_2px_0px_0px_rgba(28,25,23,1)] dark:shadow-[1px_1px_0px_0px_rgba(255,255,255,0.1)] flex items-center justify-between gap-2.5 transition-all hover:translate-y-[-1px]">
                  <div className="flex items-center gap-2">
                    <div className="w-8 h-8 rounded-lg bg-orange-100 dark:bg-orange-900/30 border border-orange-400/30 flex items-center justify-center text-[#F97316]">
                      <Package className="w-4 h-4" />
                    </div>
                    <div>
                      <h6 className="text-[11px] font-black text-[#1C1917] dark:text-white leading-tight">Website Klinik</h6>
                      <p className="text-[9px] text-[#78716C] dark:text-neutral-400 font-medium leading-none mt-0.5">Rekam medis & dashboard dokter</p>
                    </div>
                  </div>
                  <div className="flex flex-col items-end gap-1">
                    <span className="text-[8px] bg-neutral-100 dark:bg-neutral-800 border border-neutral-200 dark:border-neutral-700 px-1 py-0.2 rounded font-mono font-bold text-neutral-600 dark:text-neutral-400 uppercase tracking-wider">
                      REACT
                    </span>
                    <span className="text-[7.5px] text-emerald-600 dark:text-emerald-400 font-bold flex items-center gap-0.5">
                      <Download className="w-2.5 h-2.5" /> READY
                    </span>
                  </div>
                </div>
              </div>

              {/* Developer Terminal Snippet Panel */}
              <div className="bg-[#1C1917] text-amber-500 font-mono p-3 rounded-lg text-[10px] space-y-1 block text-left border-2 border-neutral-900 relative shadow-inner overflow-hidden">
                <div className="flex justify-between items-center pb-1 text-neutral-500 border-b border-white/5 select-none text-[8px] font-bold">
                  <div className="flex gap-1 items-center">
                    <span className="w-1.5 h-1.5 rounded-full bg-rose-500/70 inline-block"></span>
                    <span className="w-1.5 h-1.5 rounded-full bg-amber-500/70 inline-block"></span>
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-500/70 inline-block"></span>
                    <span className="ml-1 text-[8px] text-neutral-400">setup_app.sh</span>
                  </div>
                  <Terminal className="w-3.5 h-3.5 text-neutral-555 text-neutral-500" />
                </div>
                <div className="space-y-0.5 pt-1.5 text-neutral-300">
                  <div><span className="text-orange-400">const</span> app = <span className="text-emerald-400">"ready"</span>;</div>
                  <div><span className="text-neutral-500 select-none">$</span> npm run dev</div>
                  <div className="text-emerald-400 font-bold select-none">&gt; ready_to_deploy: true</div>
                </div>
              </div>

              {/* Badges footer tags inside mockup */}
              <div className="flex flex-wrap gap-1.5 justify-center pt-1 border-t border-neutral-200 dark:border-neutral-800">
                <span className="text-[8px] bg-white dark:bg-neutral-800 px-2 py-0.5 border border-neutral-300 dark:border-neutral-700 font-black text-neutral-600 dark:text-neutral-400 rounded-md uppercase tracking-wider font-mono">
                  SOURCE CODE
                </span>
                <span className="text-[8px] bg-orange-50 dark:bg-orange-950 px-2 py-0.5 border border-orange-200 dark:border-orange-900 font-extrabold text-[#F97316] dark:text-orange-400 rounded-md font-mono">
                  READY TO USE
                </span>
                <span className="text-[8px] bg-amber-50 dark:bg-amber-950 px-2 py-0.5 border border-amber-200 dark:border-amber-900 font-extrabold text-[#F59E0B] dark:text-amber-400 rounded-md font-mono">
                  SHADCN/UI
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. Statistik Ringkas (Neo-brutalism Compact Premium Cards with lighter shadow) */}
      <section className="home-section-compact section-container grid grid-cols-1 sm:grid-cols-3 gap-6" id="home-stats-grid">
        {/* Stat 1 */}
        <div className="bg-white dark:bg-[#292524] p-4.5 p-4 rounded-xl border-2 border-[#1C1917] dark:border-neutral-700 shadow-[2px_2px_0px_0px_rgba(28,25,23,1)] dark:shadow-[2px_2px_0px_0px_rgba(255,255,255,0.06)] flex items-center gap-3">
          <div className="w-10 h-10 rounded-lg bg-orange-50 dark:bg-orange-950/45 border-2 border-[#1C1917] dark:border-neutral-700 flex items-center justify-center text-[#F97316]">
            <Layers className="w-5 h-5 pointer-events-none" />
          </div>
          <div className="space-y-0.5">
            <h4 className="font-black text-sm text-[#1C1917] dark:text-white leading-none">3 Core Paket</h4>
            <p className="text-[9px] text-[#78716C] dark:text-neutral-400 font-black uppercase tracking-widest leading-none font-sans">
              Source Code Premium
            </p>
          </div>
        </div>

        {/* Stat 2 */}
        <div className="bg-white dark:bg-[#292524] p-4.5 p-4 rounded-xl border-2 border-[#1C1917] dark:border-neutral-700 shadow-[2px_2px_0px_0px_rgba(28,25,23,1)] dark:shadow-[2px_2px_0px_0px_rgba(255,255,255,0.06)] flex items-center gap-3">
          <div className="w-10 h-10 rounded-lg bg-amber-50 dark:bg-yellow-950/45 border-2 border-[#1C1917] dark:border-neutral-700 flex items-center justify-center text-amber-500">
            <Sparkles className="w-4 h-4 fill-current pointer-events-none" />
          </div>
          <div className="space-y-0.5">
            <h4 className="font-black text-sm text-[#1C1917] dark:text-white leading-none">100% Modul Aktif</h4>
            <p className="text-[9px] text-[#78716C] dark:text-neutral-400 font-black uppercase tracking-widest leading-none font-sans">
              Interaktif & responsive
            </p>
          </div>
        </div>

        {/* Stat 3 */}
        <div className="bg-white dark:bg-[#292524] p-4.5 p-4 rounded-xl border-2 border-[#1C1917] dark:border-neutral-700 shadow-[2px_2px_0px_0px_rgba(28,25,23,1)] dark:shadow-[2px_2px_0px_0px_rgba(255,255,255,0.06)] flex items-center gap-3">
          <div className="w-10 h-10 rounded-lg bg-orange-100 dark:bg-[#431407]/60 border-2 border-[#1C1917] dark:border-neutral-700 flex items-center justify-center text-[#F97316]">
            <Code2 className="w-5 h-5 pointer-events-none" />
          </div>
          <div className="space-y-0.5">
            <h4 className="font-black text-sm text-[#1C1917] dark:text-white leading-none">Instan Selesai</h4>
            <p className="text-[9px] text-[#78716C] dark:text-neutral-400 font-black uppercase tracking-widest leading-none font-sans">
              Template Struktur Rapi
            </p>
          </div>
        </div>
      </section>

      <section className="section-container py-5" id="website-service-banner">
        <div className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-white to-[#FFEDD5] dark:from-[#252526] dark:to-[#2D2D30] border-2 border-[#1C1917] dark:border-[#3E3E42] shadow-[4px_4px_0px_0px_rgba(28,25,23,1)] dark:shadow-[4px_4px_0px_0px_rgba(0,0,0,0.35)] p-4 md:p-5">
          <div className="absolute -top-10 -right-8 w-24 h-24 rounded-full bg-[#F97316]/12 blur-2xl pointer-events-none" />
          <div className="absolute right-5 top-4 text-[#F59E0B]/25 font-mono font-black text-xl pointer-events-none">+</div>
          <div className="relative z-10 flex flex-col md:flex-row md:items-center gap-4 md:gap-6">
            <div className="w-[52px] h-[52px] md:w-14 md:h-14 shrink-0 rounded-xl bg-[#FFEDD5] dark:bg-[rgba(249,115,22,0.12)] border-2 border-[#1C1917] dark:border-[#3E3E42] shadow-[2px_2px_0px_0px_rgba(28,25,23,1)] dark:shadow-[2px_2px_0px_0px_rgba(0,0,0,0.35)] flex items-center justify-center text-[#F97316]">
              <Globe2 className="w-6 h-6" />
            </div>

            <div className="flex-1 space-y-1.5">
              <div className="flex flex-wrap items-center gap-2">
                <h3 className="text-lg md:text-xl font-black text-[#1C1917] dark:text-[#F3F4F6] uppercase tracking-tight">Jasa Pembuatan Website</h3>
                <span className="px-2 py-0.5 rounded-full bg-[#D1FAE5] text-[#047857] text-[9px] font-black uppercase tracking-wider border border-emerald-200">Baru</span>
              </div>
              <p className="text-xs md:text-sm text-[#78716C] dark:text-[#9CA3AF] font-semibold leading-relaxed max-w-2xl">
                Nggak mau ribet ngoding? SourceKita bisa bantu buatkan website siap pakai sesuai kebutuhanmu.
              </p>
              <span className="inline-flex px-2.5 py-1 rounded-md bg-[#FEF3C7] text-[#1C1917] text-[11px] font-black border border-[#1C1917]">
                Mulai Rp 25.000-an
              </span>
            </div>

            <button
              type="button"
              onClick={() => setActiveTab('Jasa Website')}
              className="w-full md:w-auto h-11 px-5 bg-[#F97316] hover:bg-[#EA580C] text-[#FFF7ED] text-xs font-black uppercase tracking-wider border-2 border-[#1C1917] dark:border-[#3E3E42] rounded-xl shadow-[2px_2px_0px_0px_rgba(28,25,23,1)] dark:shadow-[2px_2px_0px_0px_rgba(0,0,0,0.35)] transition-all active:translate-y-[1px] flex items-center justify-center gap-2 cursor-pointer"
            >
              Order Sekarang
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </section>

      {/* 4. Section Kategori Products */}
      <section className="home-section section-container space-y-8 relative" id="product-categories-grid">
        <div className="absolute -top-10 -left-16 w-44 h-44 rounded-full bg-[#F97316]/[0.06] blur-3xl pointer-events-none -z-10" />
        <div className="bg-dev-orbit hidden md:block w-28 h-28 -right-12 top-10 opacity-45" />
        <span className="bg-dev-decor is-optional hidden md:block text-xl -left-8 bottom-8 opacity-35">{'</>'}</span>
        <div className="bg-shape bg-shape-square hidden md:block -left-6 top-16 [--shape-size:18px] [--decor-rotate:18deg]" />
        <div className="bg-shape bg-shape-circle hidden md:block right-[18%] -top-3 [--shape-size:16px]" />
        <div className="bg-doodle-wave is-optional hidden md:block w-24 h-7 right-0 bottom-2">
          <svg viewBox="0 0 104 30" fill="none" aria-hidden="true">
            <path d="M2 16C12 6 22 6 32 16C42 26 52 26 62 16C72 6 82 6 102 16" stroke="currentColor" strokeWidth="2.25" strokeLinecap="round" />
          </svg>
        </div>
        <div className="text-center max-w-lg mx-auto space-y-1.5">
          <h3 className="text-xl font-black text-neutral-900 dark:text-white uppercase tracking-tight">
            Kategori Utama
          </h3>
          <p className="text-xs text-[#78716C] dark:text-neutral-400">
            Didesain modular untuk memicu kemudahan eksplorasi, kustomisasi produk, dan deploy aplikasi cepat.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {/* Category Card 1 */}
          <div className="bg-[#ffffff] dark:bg-[#292524] p-5 rounded-xl border-2 border-[#1C1917] dark:border-[#57534E] shadow-[2px_2px_0px_0px_rgba(28,25,23,1)] hover:-translate-y-1 hover:shadow-[4px_4px_0px_0px_rgba(28,25,23,1)] transition-all duration-200 flex flex-col justify-between min-h-[148px] text-left">
            <div className="flex justify-between items-start">
              <span className="w-10 h-10 rounded-lg bg-orange-50 dark:bg-orange-950/60 flex items-center justify-center text-[#F97316] border border-[#F97316]">
                <Store className="w-5 h-5" />
              </span>
              <span className="text-[9px] font-mono font-bold text-neutral-400">POS</span>
            </div>
            <div className="mt-3.5">
              <h5 className="font-extrabold text-sm text-[#1C1917] dark:text-white uppercase tracking-normal">POS & Kasir</h5>
              <p className="text-[12px] text-[#78716C] dark:text-neutral-400 mt-1 line-clamp-2 leading-relaxed font-medium">
                Aplikasi kasir kelontong, manajemen stok, dan export data terintegrasi WhatsApp.
              </p>
            </div>
          </div>

          {/* Category Card 2 */}
          <div className="bg-[#ffffff] dark:bg-[#292524] p-5 rounded-xl border-2 border-[#1C1917] dark:border-[#57534E] shadow-[2px_2px_0px_0px_rgba(28,25,23,1)] hover:-translate-y-1 hover:shadow-[4px_4px_0px_0px_rgba(28,25,23,1)] transition-all duration-200 flex flex-col justify-between min-h-[148px] text-left">
            <div className="flex justify-between items-start">
              <span className="w-10 h-10 rounded-lg bg-amber-50 dark:bg-amber-950/60 flex items-center justify-center text-amber-600 border border-amber-500">
                <ShoppingCart className="w-5 h-5" />
              </span>
              <span className="text-[9px] font-mono font-bold text-neutral-400">CART</span>
            </div>
            <div className="mt-3.5">
              <h5 className="font-extrabold text-sm text-[#1C1917] dark:text-white uppercase tracking-normal">E-Commerce</h5>
              <p className="text-[12px] text-[#78716C] dark:text-neutral-400 mt-1 line-clamp-2 leading-relaxed font-medium">
                Katalog produk grosir multi-kategori dengan keranjang order WhatsApp instan.
              </p>
            </div>
          </div>

          {/* Category Card 3 */}
          <div className="bg-[#ffffff] dark:bg-[#292524] p-5 rounded-xl border-2 border-[#1C1917] dark:border-[#57534E] shadow-[2px_2px_0px_0px_rgba(28,25,23,1)] hover:-translate-y-1 hover:shadow-[4px_4px_0px_0px_rgba(28,25,23,1)] transition-all duration-200 flex flex-col justify-between min-h-[148px] text-left">
            <div className="flex justify-between items-start">
              <span className="w-10 h-10 rounded-lg bg-orange-100 dark:bg-orange-950/60 flex items-center justify-center text-[#F97316] border border-[#F97316]">
                <Activity className="w-5 h-5" />
              </span>
              <span className="text-[9px] font-mono font-bold text-neutral-400">MEDIC</span>
            </div>
            <div className="mt-3.5">
              <h5 className="font-extrabold text-sm text-[#1C1917] dark:text-white uppercase tracking-normal">Sistem Klinik</h5>
              <p className="text-[12px] text-[#78716C] dark:text-neutral-400 mt-1 line-clamp-2 leading-relaxed font-medium">
                Manajemen rekam medis pasien terintegrasi, antrian tiket, and resep obat praktis.
              </p>
            </div>
          </div>

          {/* Category Card 4 */}
          <div className="bg-[#ffffff] dark:bg-[#292524] p-5 rounded-xl border-2 border-[#1C1917] dark:border-[#57534E] shadow-[2px_2px_0px_0px_rgba(28,25,23,1)] hover:-translate-y-1 hover:shadow-[4px_4px_0px_0px_rgba(28,25,23,1)] transition-all duration-200 flex flex-col justify-between min-h-[148px] text-left">
            <div className="flex justify-between items-start">
              <span className="w-10 h-10 rounded-lg bg-amber-100 dark:bg-yellow-950/45 flex items-center justify-center text-amber-555 text-amber-600 border border-amber-500">
                <Gauge className="w-5 h-5" />
              </span>
              <span className="text-[9px] font-mono font-bold text-neutral-400">PANEL</span>
            </div>
            <div className="mt-3.5">
              <h5 className="font-extrabold text-sm text-[#1C1917] dark:text-white uppercase tracking-normal">Dashboard Admin</h5>
              <p className="text-[12px] text-[#78716C] dark:text-neutral-400 mt-1 line-clamp-2 leading-relaxed font-medium">
                Visualisasi data, panel inventory, export excel, and metrics sales siap pasang.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 5. Section Kenapa SourceKita */}
      <section className="home-section section-container space-y-8 relative overflow-hidden" id="why-benefits-section">
        <div className="absolute inset-0 tech-pattern-grid opacity-[0.18] dark:opacity-[0.08] pointer-events-none" />
        <div className="absolute -top-16 right-10 w-40 h-40 bg-[#F97316]/[0.05] rounded-full blur-3xl pointer-events-none" />
        <div className="absolute bottom-4 left-8 w-16 h-16 border border-[#F97316]/10 rounded-full pointer-events-none" />
        <div className="bg-shape bg-shape-diamond hidden md:block right-8 top-8 [--shape-size:14px] [--decor-rotate:45deg]" />
        <span className="bg-dev-decor is-optional hidden md:block text-lg left-8 top-8 opacity-25">*</span>
        <div className="text-center max-w-md mx-auto space-y-1.5 relative z-10">
          <h3 className="text-xl font-black text-neutral-900 dark:text-white uppercase tracking-tight">
            Kenapa pilih SourceKita?
          </h3>
          <p className="text-xs text-[#78716C] dark:text-neutral-400">
            Kami menjamin setiap baris kode dibuat dengan standard industri terbaik.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 pt-2 relative z-10">
          {/* Benefit 1 */}
          <div className="space-y-2.5 text-left bg-white dark:bg-[#2D2D30] border-2 border-[#1C1917] dark:border-[#3E3E42] rounded-xl p-5 shadow-[2px_2px_0px_0px_rgba(28,25,23,1)] dark:shadow-[2px_2px_0px_0px_rgba(0,0,0,0.35)]">
            <div className="flex items-center gap-2.5 text-[#F97316] dark:text-[#FB923C]">
              <span className="w-8 h-8 rounded-full bg-orange-50 dark:bg-orange-950 flex items-center justify-center border border-orange-200 dark:border-orange-900">
                <CheckCircle2 className="w-4 h-4 text-[#F97316] dark:text-[#FB923C]" />
              </span>
              <h5 className="font-black text-xs uppercase tracking-tight text-[#1C1917] dark:text-white">Hemat Waktu Dev</h5>
            </div>
            <p className="text-[12px] text-[#78716C] dark:text-neutral-400 leading-relaxed font-medium">
              Lewati setup boilerplates & integrasi UI yang melelahkan. Fokus langsung kembangkan logika server & webhook spesifik milik klien kamu.
            </p>
          </div>

          {/* Benefit 2 */}
          <div className="space-y-2.5 text-left bg-white dark:bg-[#2D2D30] border-2 border-[#1C1917] dark:border-[#3E3E42] rounded-xl p-5 shadow-[2px_2px_0px_0px_rgba(28,25,23,1)] dark:shadow-[2px_2px_0px_0px_rgba(0,0,0,0.35)]">
            <div className="flex items-center gap-2.5 text-[#F97316] dark:text-[#FB923C]">
              <span className="w-8 h-8 rounded-full bg-orange-50 dark:bg-orange-950 flex items-center justify-center border border-orange-200 dark:border-orange-900">
                <CheckCircle2 className="w-4 h-4 text-[#F97316] dark:text-[#FB923C]" />
              </span>
              <h5 className="font-black text-xs uppercase tracking-tight text-[#1C1917] dark:text-white">Mudah Dipelajari</h5>
            </div>
            <p className="text-[12px] text-[#78716C] dark:text-neutral-400 leading-relaxed font-medium">
              Mulai coding dengan kerangka kerja standar dunia: React statis & Tailwind CSS modern. Didesain rapi untuk memicu motivasi belajar koding instan.
            </p>
          </div>

          {/* Benefit 3 */}
          <div className="space-y-2.5 text-left bg-white dark:bg-[#2D2D30] border-2 border-[#1C1917] dark:border-[#3E3E42] rounded-xl p-5 shadow-[2px_2px_0px_0px_rgba(28,25,23,1)] dark:shadow-[2px_2px_0px_0px_rgba(0,0,0,0.35)]">
            <div className="flex items-center gap-2.5 text-[#F97316] dark:text-[#FB923C]">
              <span className="w-8 h-8 rounded-full bg-orange-50 dark:bg-orange-950 flex items-center justify-center border border-orange-200 dark:border-orange-900">
                <CheckCircle2 className="w-4 h-4 text-[#F97316] dark:text-[#FB923C]" />
              </span>
              <h5 className="font-black text-xs uppercase tracking-tight text-[#1C1917] dark:text-white">Responsive Ringan</h5>
            </div>
            <p className="text-[12px] text-[#78716C] dark:text-neutral-400 leading-relaxed font-medium">
              Kompatibel penuh di layar gawai kecil, tablet, hingga display monitor lebar. Mematuhi rasio layout & grid pixel yang seimbang dan aman.
            </p>
          </div>
        </div>
      </section>

      <TestimonialSection />

      {/* 6. Section CTA Bawah (Vibrant Highlight Premium Box) */}
      <section className="home-section-compact section-container relative overflow-hidden bg-gradient-to-br from-[#F97316] to-[#F59E0B] dark:from-[#EA580C] dark:to-[#F59E0B] rounded-2xl border-2 border-[#1C1917] dark:border-[#555555] shadow-[4px_4px_0px_0px_rgba(28,25,23,1)] dark:shadow-[4px_4px_0px_0px_rgba(0,0,0,0.35)] px-8 md:px-12 py-14 md:py-16 text-center text-[#1C1917] mb-14" id="cta-bottom-banner">
        {/* Subtle lines overlay to make it look highly tech/SaaS oriented */}
        <div className="absolute inset-0 tech-pattern-lines opacity-10 pointer-events-none" />
        <div className="absolute -top-12 -left-12 w-48 h-48 bg-white/10 rounded-full blur-2xl pointer-events-none" />
        <div className="absolute -bottom-16 -right-16 w-56 h-56 bg-amber-900/40 rounded-full blur-3xl pointer-events-none" />

        <span className="bg-dev-decor hidden md:block text-3xl top-6 left-8 text-orange-950/20 [--decor-rotate:-8deg]">{'{}'}</span>
        <span className="bg-dev-decor hidden md:block text-xl right-10 bottom-8 text-orange-950/20">+</span>
        <div className="absolute right-8 top-8 w-5 h-5 border-2 border-orange-950/15 rotate-45 pointer-events-none" />
        <div className="absolute left-12 bottom-8 w-0 h-0 border-l-[9px] border-r-[9px] border-b-[16px] border-l-transparent border-r-transparent border-b-orange-950/15 pointer-events-none" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_35%_20%,rgba(255,255,255,0.18),transparent_28%),radial-gradient(circle_at_75%_80%,rgba(28,25,23,0.12),transparent_24%)] pointer-events-none" />

        <div className="max-w-xl mx-auto space-y-5 relative z-10">
          <h3 className="text-2xl md:text-[2rem] font-black uppercase tracking-tight leading-tight">
            Mulai Kembangkan Proyek <br />Impian Kamu Hari Ini!
          </h3>
          <p className="text-xs text-orange-950 dark:text-orange-950 max-w-sm mx-auto leading-relaxed font-bold">
            Pilih source code premium yang kamu butuhkan dan pakai langsung tanpa batas. Akses tautan unduh instan!
          </p>
          <div className="pt-3">
            <button
              onClick={() => setActiveTab('Source Code')}
              className="py-3 px-6 mx-auto bg-[#1C1917] dark:bg-[#252526] hover:bg-[#1C1917]/90 dark:hover:bg-[#2D2D30] text-white dark:text-[#F3F4F6] text-xs font-black border-2 border-neutral-900 dark:border-[#3E3E42] rounded-lg shadow-[3px_3px_0px_0px_rgba(28,25,23,1)] dark:shadow-[3px_3px_0px_0px_rgba(0,0,0,0.35)] hover:translate-y-[-1px] hover:shadow-[4px_4px_0px_0px_rgba(28,25,23,1)] active:translate-y-[1px] transition-all flex items-center gap-2 cursor-pointer uppercase tracking-wider font-sans"
              id="cta-bottom-shop-btn"
            >
              <ShoppingCart className="w-4 h-4 fill-current text-[#FB923C]" />
              <span>Belanja Source Code</span>
            </button>
          </div>
        </div>
      </section>

    </div>
  );
};

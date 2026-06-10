import React from 'react';
import { useApp } from '../context/AppContext';
import { SourceKitaLogo } from './SourceKitaLogo';
import { 
  Home,
  Code2,
  Globe2,
  Layers,
  BookOpen,
  ShieldCheck,
  FileText,
  Send,
  Rocket,
  X,
  PanelLeftClose
} from 'lucide-react';

interface SidebarProps {
  isOpen: boolean;
  onClose: () => void;
  onToggleSidebar: () => void;
}

export const Sidebar: React.FC<SidebarProps> = ({
  isOpen,
  onClose,
  onToggleSidebar
}) => {
  const { activeTab, setActiveTab } = useApp();

  const sections = [
    {
      title: 'Main Menu',
      items: [
        { name: 'Beranda', icon: Home, badge: '' },
        { name: 'Source Code', icon: Code2, badge: '' },
        { name: 'Jasa Website', icon: Globe2, badge: '' },
        { name: 'Bundle Source', icon: Layers, badge: 'New' },
        { name: 'Dokumentasi', icon: BookOpen, badge: '' },
        { name: 'Lisensi', icon: ShieldCheck, badge: '' },
      ]
    },
    {
      title: 'Support',
      items: [
        { name: 'FAQ', icon: FileText, badge: '' },
        { name: 'Chat Admin', icon: Send, badge: '' },
      ]
    },
    {
      title: 'Info / Management',
      items: [
        { name: 'Roadmap', icon: Rocket, badge: '' },
      ]
    }
  ];

  const handleMenuClick = (item: { name: string; icon: any; badge: string }) => {
    setActiveTab(item.name);
    if (window.innerWidth < 1024) {
      onClose();
    }
  };

  const containerClasses = `
    fixed inset-y-0 left-0 z-40 flex flex-col bg-[#fdfbf7] dark:bg-[#252526]
    transition-all duration-300 ease-in-out overflow-hidden
    ${isOpen
      ? 'w-64 lg:w-[272px] border-r-2 border-[#111111] dark:border-[#3E3E42] translate-x-0'
      : 'w-64 -translate-x-full border-r-2 border-[#111111] dark:border-[#3E3E42] lg:w-0 lg:border-r-0 lg:translate-x-0 lg:pointer-events-none'
    }
  `;

  return (
    <>
      {isOpen && (
        <div 
          className="fixed inset-0 z-30 bg-[#111111]/40 dark:bg-black/60 lg:hidden"
          onClick={onClose}
        />
      )}

      <aside className={containerClasses} id="sidebar-container" aria-hidden={!isOpen}>
        <div className="h-14 flex items-center justify-between gap-3 px-4 border-b-2 border-[#111111] dark:border-[#3E3E42] bg-[#fbf9f4] dark:bg-[#252526] transition-all duration-300">
          <div className="flex items-center min-w-0 overflow-hidden">
            <SourceKitaLogo size={28} showText={true} />
          </div>

          <button
            onClick={onToggleSidebar}
            className="hidden lg:flex w-9 h-9 shrink-0 items-center justify-center bg-white hover:bg-[#FFEDD5] dark:bg-[#2D2D30] dark:hover:bg-[#333333] text-[#1C1917] dark:text-[#D4D4D4] hover:text-[#F97316] rounded-lg border-2 border-neutral-900 dark:border-[#3E3E42] cursor-pointer transition"
            title="Tutup Sidebar"
            aria-label="Tutup Sidebar"
          >
            <PanelLeftClose className="w-4 h-4" />
          </button>

          <button 
            onClick={onClose}
            className="lg:hidden shrink-0 p-1.5 bg-white hover:bg-[#FFEDD5] dark:bg-[#2D2D30] text-[#1C1917] dark:text-[#D4D4D4] hover:text-[#F97316] rounded-md border-2 border-neutral-900 dark:border-[#3E3E42] transition cursor-pointer"
            aria-label="Tutup Menu"
            id="close-sidebar-mobile-btn"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto py-4 px-3 space-y-4 transition-all duration-300">
          {sections.map((sec, secIndex) => (
            <div key={secIndex} className="space-y-1" id={`sidebar-section-${sec.title.toLowerCase().replace(/\s+/g, '-')}`}>
              <h4 className="px-4 text-[10px] font-mono font-black text-neutral-400 dark:text-[#9CA3AF] uppercase tracking-widest transition-all duration-200">
                {sec.title}
              </h4>

              <div className="space-y-1">
                {sec.items.map((item, itemIndex) => {
                  const isActive = activeTab === item.name || (item.name === 'Source Code' && activeTab === 'Produk Digital');
                  return (
                    <button
                      key={itemIndex}
                      onClick={() => handleMenuClick(item)}
                      className={`
                        w-full px-4 py-2 gap-3 flex items-center font-bold rounded-lg transition-all duration-200
                        border-2 group relative overflow-hidden
                        ${isActive
                          ? 'bg-[#FFEDD5] dark:bg-[rgba(249,115,22,0.12)] text-[#F97316] dark:text-[#FB923C] border-[#F97316] shadow-[1px_1px_0px_0px_rgba(249,115,22,1)] dark:shadow-none'
                          : 'text-[#111111] dark:text-[#D4D4D4] border-transparent hover:border-[#111111] dark:hover:border-[#3E3E42] hover:bg-[#faf8f3] dark:hover:bg-[#2D2D30]'
                        }
                      `}
                      id={`sidebar-item-${item.name.toLowerCase().replace(/\s+/g, '-')}`}
                    >
                      <item.icon className={`w-4 h-4 shrink-0 transition-colors duration-150 ${isActive ? 'text-[#F97316] dark:text-[#FB923C]' : 'text-neutral-500 group-hover:text-black dark:group-hover:text-white'}`} />
                      <span className="flex-1 text-xs text-left transition-all duration-200">{item.name}</span>

                      {item.badge && (
                        <span className={`
                          text-[8px] font-mono font-black uppercase px-1.5 py-0.5 rounded-md border shrink-0
                          ${item.badge === 'New'
                            ? 'bg-[#FFEDD5] dark:bg-[#431407]/60 text-[#F97316] dark:text-[#FB923C] border-orange-200 dark:border-orange-950'
                            : 'bg-amber-100 dark:bg-amber-950 text-amber-700 dark:text-amber-300 border-amber-200 dark:border-amber-900'
                          }
                        `}>
                          {item.badge}
                        </span>
                      )}
                    </button>
                  );
                })}
              </div>
            </div>
          ))}
        </div>

        <div className="p-4 border-t-2 bg-[#fbf9f4] dark:bg-[#252526] border-[#111111] dark:border-[#3E3E42] transition-all duration-300 flex flex-col items-center justify-center gap-1">
          <p className="text-[11px] font-mono font-bold text-[#78716C] dark:text-[#9CA3AF] text-center uppercase tracking-wider">
            SOURCEKITA &bull; 2026
          </p>
          <p className="text-[9px] font-mono text-neutral-400 text-center">
            SourceKita &mdash; v1.0.0
          </p>
        </div>
      </aside>
    </>
  );
};

import React, { useState } from 'react';
import {
  BarChart3,
  CheckCircle2,
  CircleHelp,
  ClipboardList,
  Code2,
  FileText,
  Globe2,
  Home,
  Layers,
  LogOut,
  MessageSquare,
  PackageCheck,
  Settings,
  ShieldCheck,
  ShoppingBag,
  Star,
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { AdminProductsPage } from './AdminProductsPage';
import { SourceKitaLogo } from './SourceKitaLogo';

interface AdminDashboardPageProps {
  onLogout: () => void;
}

type AdminSection =
  | 'dashboard'
  | 'source-code'
  | 'bundle'
  | 'orders'
  | 'jasa-website'
  | 'documentation'
  | 'license'
  | 'faq'
  | 'testimonial'
  | 'settings';

export const AdminDashboardPage: React.FC<AdminDashboardPageProps> = ({ onLogout }) => {
  const { products, setActiveTab, addToast } = useApp();
  const [activeAdminSection, setActiveAdminSection] = useState<AdminSection>('dashboard');

  const goHome = () => {
    setActiveTab('Beranda');
    window.history.pushState({}, '', '/');
    window.dispatchEvent(new PopStateEvent('popstate'));
  };

  const sourceCodeCount = products.length;
  const activeBundles = 1;
  const totalProducts = sourceCodeCount + activeBundles;

  const stats = [
    { label: 'Total Source Code', value: sourceCodeCount, icon: Code2, note: 'Katalog aktif' },
    { label: 'Bundle', value: activeBundles, icon: Layers, note: 'Paket penjualan' },
    { label: 'Total Produk', value: totalProducts, icon: PackageCheck, note: 'Item digital' },
    { label: 'Website Online', value: 'Online', icon: CheckCircle2, note: 'Status sistem' },
    { label: 'Order Pending', value: 3, icon: ShoppingBag, note: 'Menunggu proses' },
    { label: 'Request Jasa Website', value: 2, icon: Globe2, note: 'Lead baru' },
  ];

  const navSections: Array<{ title: string; items: Array<{ id: AdminSection; label: string; icon: React.ElementType }> }> = [
    {
      title: 'Main',
      items: [
        { id: 'dashboard', label: 'Dashboard', icon: BarChart3 },
        { id: 'source-code', label: 'Source Code', icon: Code2 },
        { id: 'bundle', label: 'Bundle Source', icon: Layers },
        { id: 'orders', label: 'Order Masuk', icon: ClipboardList },
        { id: 'jasa-website', label: 'Jasa Website', icon: Globe2 },
      ],
    },
    {
      title: 'Content',
      items: [
        { id: 'documentation', label: 'Dokumentasi', icon: FileText },
        { id: 'license', label: 'Lisensi', icon: ShieldCheck },
        { id: 'faq', label: 'FAQ', icon: CircleHelp },
        { id: 'testimonial', label: 'Testimonial', icon: Star },
      ],
    },
    {
      title: 'System',
      items: [
        { id: 'settings', label: 'Pengaturan', icon: Settings },
      ],
    },
  ];

  const showSoonToast = (feature: string) => addToast(`${feature} segera tersedia.`, 'warning');

  return (
    <main className="min-h-screen overflow-x-hidden bg-[#faf8f3] dark:bg-[#1E1E1E] text-[#1C1917] dark:text-[#F3F4F6] transition-colors duration-200">
      <div className="min-h-screen lg:block">
        <aside className="shrink-0 border-b-2 border-[#111111] bg-[#fdfbf7] dark:border-[#3E3E42] dark:bg-[#252526] lg:fixed lg:left-0 lg:top-0 lg:z-30 lg:h-screen lg:w-[272px] lg:border-b-0 lg:border-r-2">
          <div className="flex h-full flex-col">
            <div className="flex h-14 items-center justify-between gap-3 border-b-2 border-[#111111] bg-[#fbf9f4] px-4 dark:border-[#3E3E42] dark:bg-[#252526]">
              <SourceKitaLogo size={28} showText={true} />
              <span className="rounded-md border border-[#F97316]/30 bg-[#FFEDD5] px-2 py-1 text-[9px] font-black uppercase tracking-widest text-[#F97316] dark:bg-[rgba(249,115,22,0.12)] dark:text-[#FB923C]">
                Admin Panel
              </span>
            </div>

            <nav className="flex flex-1 gap-3 overflow-x-auto px-3 py-4 lg:flex-col lg:overflow-y-auto lg:overflow-x-hidden">
              {navSections.map((section) => (
                <div key={section.title} className="flex gap-2 lg:flex-col">
                  <p className="hidden px-4 text-[10px] font-mono font-black uppercase tracking-widest text-neutral-400 dark:text-[#9CA3AF] lg:block">
                    {section.title}
                  </p>
                  {section.items.map((item) => {
                    const isActive = activeAdminSection === item.id;
                    return (
                      <button
                        key={item.id}
                        type="button"
                        onClick={() => setActiveAdminSection(item.id)}
                        className={`group flex min-w-max items-center gap-3 rounded-lg border-2 px-4 py-2.5 text-left text-xs font-bold transition-all duration-200 ${
                          isActive
                            ? 'border-[#F97316] bg-[#FFEDD5] text-[#F97316] shadow-[1px_1px_0px_0px_rgba(249,115,22,1)] dark:bg-[rgba(249,115,22,0.14)] dark:text-[#FB923C] dark:shadow-none'
                            : 'border-transparent text-[#111111] hover:border-[#111111] hover:bg-[#faf8f3] dark:text-[#D4D4D4] dark:hover:border-[#3E3E42] dark:hover:bg-[#2D2D30]'
                        }`}
                      >
                        <item.icon className="h-4 w-4 shrink-0" />
                        <span>{item.label}</span>
                      </button>
                    );
                  })}
                </div>
              ))}
            </nav>

            <div className="mt-auto border-t-2 border-[#111111] bg-[#fbf9f4] p-4 dark:border-[#3E3E42] dark:bg-[#252526]">
              <div className="mb-3 flex items-center justify-between rounded-xl border-2 border-[#111111] bg-white px-3 py-2 dark:border-[#3E3E42] dark:bg-[#2D2D30]">
                <span className="text-[10px] font-black uppercase tracking-widest text-neutral-500 dark:text-[#9CA3AF]">Status</span>
                <span className="rounded-full bg-emerald-100 px-2 py-0.5 text-[9px] font-black text-emerald-700 dark:bg-emerald-950/40 dark:text-emerald-300">Online</span>
              </div>
              <div className="grid grid-cols-2 gap-2 lg:grid-cols-1">
                <button
                  onClick={goHome}
                  className="flex items-center justify-center gap-2 rounded-lg border-2 border-[#111111] bg-white px-3 py-2.5 text-xs font-black text-[#1C1917] transition hover:bg-[#FFEDD5] dark:border-[#3E3E42] dark:bg-[#2D2D30] dark:text-[#D4D4D4] dark:hover:bg-[#333333] lg:justify-start cursor-pointer"
                >
                  <Home className="h-4 w-4" />
                  Lihat Website
                </button>
                <button
                  onClick={onLogout}
                  className="flex items-center justify-center gap-2 rounded-lg border-2 border-[#111111] bg-[#1C1917] px-3 py-2.5 text-xs font-black text-[#FFF7ED] transition hover:bg-[#F97316] dark:border-[#3E3E42] dark:bg-[#2D2D30] dark:text-[#D4D4D4] dark:hover:bg-[#333333] lg:justify-start cursor-pointer"
                >
                  <LogOut className="h-4 w-4" />
                  Logout
                </button>
              </div>
            </div>
          </div>
        </aside>

        <section className="relative min-w-0 overflow-x-hidden lg:pl-[272px]">
          <div className="absolute inset-0 tech-pattern-grid pointer-events-none opacity-70" />
          <div className="absolute inset-0 tech-pattern-lines pointer-events-none opacity-60" />
          <div className="relative mx-auto w-full max-w-[1200px] px-4 py-5 sm:px-6 sm:py-7 lg:px-8 lg:py-8">
            {activeAdminSection === 'dashboard' && <DashboardOverview stats={stats} />}
            {activeAdminSection === 'source-code' && <AdminProductsPage />}
            {activeAdminSection === 'bundle' && <BundleSection onSoon={showSoonToast} />}
            {activeAdminSection === 'orders' && <OrdersSection />}
            {activeAdminSection === 'jasa-website' && <WebsiteRequestsSection />}
            {activeAdminSection === 'documentation' && <SimpleCollectionSection title="Kelola Dokumentasi" subtitle="Atur panduan instalasi, deploy, dan edit template." buttonLabel="Tambah Dokumentasi" items={[['Setup Project', 'Panduan install dan konfigurasi awal.'], ['Cara Deploy', 'Instruksi deploy ke hosting/VPS.'], ['Cara Edit Template', 'Panduan kustomisasi tampilan dan konten.']]} onSoon={() => showSoonToast('Fitur dokumentasi')} />}
            {activeAdminSection === 'license' && <SimpleCollectionSection title="Kelola Lisensi" subtitle="Atur jenis lisensi dan aturan penggunaan source code." buttonLabel="Tambah Lisensi" items={[['Personal License', 'Untuk penggunaan pribadi dan client tunggal.'], ['Commercial License', 'Untuk project bisnis dan komersial.'], ['Resale Rules', 'Aturan distribusi ulang dan resale.']]} onSoon={() => showSoonToast('Fitur lisensi')} />}
            {activeAdminSection === 'faq' && <FAQSection onSoon={() => showSoonToast('Fitur FAQ')} />}
            {activeAdminSection === 'testimonial' && <TestimonialSection onSoon={() => showSoonToast('Fitur testimonial')} />}
            {activeAdminSection === 'settings' && <SettingsSection onSave={() => addToast('Pengaturan berhasil disimpan', 'success')} onReset={() => addToast('Pengaturan direset ke default.', 'success')} />}
          </div>
        </section>
      </div>
    </main>
  );
};

const SectionCard: React.FC<{ title: string; subtitle: string; badge?: string; children: React.ReactNode; action?: React.ReactNode }> = ({ title, subtitle, badge, children, action }) => (
  <div className="space-y-4">
    <header className="rounded-2xl border-2 border-[#1C1917] bg-[#fdfbf7] p-5 shadow-[5px_5px_0px_0px_rgba(28,25,23,1)] dark:border-[#3E3E42] dark:bg-[#2D2D30] dark:shadow-none sm:p-6">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          {badge && <p className="mb-2 inline-flex rounded-full border border-[#F97316] bg-[#FFEDD5] px-3 py-1 text-[10px] font-black uppercase tracking-[0.2em] text-[#F97316] dark:bg-[rgba(249,115,22,0.14)] dark:text-[#FB923C]">{badge}</p>}
          <h1 className="text-2xl font-black tracking-tight text-[#1C1917] dark:text-[#F3F4F6] sm:text-3xl">{title}</h1>
          <p className="mt-2 max-w-2xl text-sm font-semibold leading-relaxed text-[#78716C] dark:text-[#9CA3AF]">{subtitle}</p>
        </div>
        {action}
      </div>
    </header>
    {children}
  </div>
);

const AdminButton: React.FC<{ children: React.ReactNode; onClick?: () => void }> = ({ children, onClick }) => (
  <button onClick={onClick} className="h-11 rounded-lg border-2 border-[#1C1917] bg-[#F97316] px-4 text-xs font-black text-[#FFF7ED] shadow-[2px_2px_0px_0px_rgba(28,25,23,1)] transition hover:bg-[#EA580C] dark:border-[#3E3E42] dark:bg-[#FB923C] dark:text-[#1C1917] dark:shadow-none cursor-pointer">
    {children}
  </button>
);

const DashboardOverview: React.FC<{ stats: Array<{ label: string; value: string | number; icon: React.ElementType; note: string }> }> = ({ stats }) => (
  <SectionCard title="Admin SourceKita" subtitle="Kelola katalog source code, bundle, harga, order, dan request jasa website dari satu dashboard." badge="Dashboard Overview">
    <section className="grid grid-cols-1 gap-3 sm:grid-cols-2 xl:grid-cols-3">
      {stats.map((stat) => (
        <div key={stat.label} className="min-h-[112px] rounded-xl border-2 border-[#1C1917] bg-white p-4 shadow-[3px_3px_0px_0px_rgba(28,25,23,1)] dark:border-[#3E3E42] dark:bg-[#2D2D30] dark:shadow-none">
          <div className="flex items-start justify-between gap-3">
            <div>
              <span className="text-[10px] font-black uppercase tracking-wider text-neutral-500 dark:text-[#9CA3AF]">{stat.label}</span>
              <p className="mt-2 text-2xl font-black text-[#1C1917] dark:text-[#F3F4F6]">{stat.value}</p>
            </div>
            <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-[#FFEDD5] text-[#F97316] dark:bg-[rgba(249,115,22,0.14)] dark:text-[#FB923C]">
              <stat.icon className="h-4 w-4" />
            </div>
          </div>
          <span className="mt-2 block text-[10px] font-bold text-neutral-400 dark:text-[#9CA3AF]">{stat.note}</span>
        </div>
      ))}
    </section>
    <div className="rounded-2xl border-2 border-[#1C1917] bg-white p-4 shadow-[3px_3px_0px_0px_rgba(28,25,23,1)] dark:border-[#3E3E42] dark:bg-[#2D2D30] dark:shadow-none">
      <h2 className="text-sm font-black text-[#1C1917] dark:text-[#F3F4F6]">Aktivitas Terbaru</h2>
      <div className="mt-3 grid gap-2 text-xs font-semibold text-[#78716C] dark:text-[#9CA3AF]">
        {['Order POS Warung Madura masuk dan menunggu pembayaran.', 'Request jasa website company profile diterima.', 'Produk Website Klinik diperbarui di katalog.'].map((item) => (
          <div key={item} className="rounded-xl border border-neutral-200 bg-[#FFF7ED] px-3 py-2 dark:border-[#3E3E42] dark:bg-[#252526]">{item}</div>
        ))}
      </div>
    </div>
  </SectionCard>
);

const BundleSection: React.FC<{ onSoon: (feature: string) => void }> = ({ onSoon }) => (
  <SimpleCollectionSection
    title="Kelola Bundle Source"
    subtitle="Atur paket bundling source code untuk penawaran hemat."
    buttonLabel="Tambah Bundle"
    items={[["Bundle UMKM Go-Digital", "POS + katalog order untuk bisnis kecil."], ["Bundle Dashboard Suite", "Template admin dan dashboard reporting."], ["SaaS Fullstart Edition", "Starter kit SaaS untuk MVP cepat."]]}
    onSoon={() => onSoon('Fitur bundle')}
  />
);

const SimpleCollectionSection: React.FC<{ title: string; subtitle: string; buttonLabel: string; items: string[][]; onSoon: () => void }> = ({ title, subtitle, buttonLabel, items, onSoon }) => (
  <SectionCard title={title} subtitle={subtitle} action={<AdminButton onClick={onSoon}>{buttonLabel}</AdminButton>}>
    <div className="grid grid-cols-1 gap-3 md:grid-cols-3">
      {items.map(([title, desc]) => (
        <article key={title} className="rounded-2xl border-2 border-[#1C1917] bg-white p-4 shadow-[3px_3px_0px_0px_rgba(28,25,23,1)] dark:border-[#3E3E42] dark:bg-[#2D2D30] dark:shadow-none">
          <h3 className="text-sm font-black text-[#1C1917] dark:text-[#F3F4F6]">{title}</h3>
          <p className="mt-2 text-xs font-semibold leading-relaxed text-[#78716C] dark:text-[#9CA3AF]">{desc}</p>
        </article>
      ))}
    </div>
  </SectionCard>
);

const OrdersSection: React.FC = () => {
  const orders = [
    ['Raka Pratama', 'Source Code POS Warung Madura', 'Rp 199.000', 'pending', '2026-06-10'],
    ['Maya Sari', 'Website Klinik', 'Rp 279.000', 'paid', '2026-06-09'],
    ['Dimas Putra', 'Bundle UMKM Go-Digital', 'Rp 349.000', 'delivered', '2026-06-08'],
  ];
  return <DataTableSection title="Order Masuk" subtitle="Pantau pembelian source code dan status pengiriman." headers={['Nama Customer', 'Produk', 'Total', 'Status', 'Tanggal', 'Aksi']} rows={orders} actionLabel="Detail" />;
};

const WebsiteRequestsSection: React.FC = () => {
  const rows = [
    ['Nabila', '081234567890', 'Company Profile', 'Rp 3-5 juta', '2 Minggu', 'baru'],
    ['Arman', '089876543210', 'Toko Online', 'Rp 7-10 juta', '1 Bulan', 'diproses'],
    ['Sinta', '087711223344', 'Landing Page', 'Rp 1-2 juta', '1 Minggu', 'selesai'],
  ];
  return <DataTableSection title="Request Jasa Website" subtitle="Preview Mode: data request jasa website memakai dummy sampai backend tersedia." badge="Preview Mode" headers={['Nama', 'WhatsApp', 'Jenis Website', 'Budget', 'Deadline', 'Status', 'Aksi']} rows={rows} actionLabel="Hubungi WA" />;
};

const openWhatsApp = (phone: string, message: string) => {
  const digits = phone.replace(/\D/g, '');
  const normalized = digits.startsWith('08') ? `62${digits.slice(1)}` : digits;
  window.open(`https://wa.me/${normalized}?text=${encodeURIComponent(message)}`, '_blank', 'noopener,noreferrer');
};

const DataTableSection: React.FC<{ title: string; subtitle: string; badge?: string; headers: string[]; rows: string[][]; action?: React.ReactNode; actionLabel?: string }> = ({ title, subtitle, badge, headers, rows, action, actionLabel = 'Detail' }) => (
  <SectionCard title={title} subtitle={subtitle} badge={badge} action={action}>
    <div className="overflow-hidden rounded-2xl border-2 border-[#1C1917] bg-white shadow-[4px_4px_0px_0px_rgba(28,25,23,1)] dark:border-[#3E3E42] dark:bg-[#2D2D30] dark:shadow-none">
      <div className="overflow-x-auto">
        <table className="w-full min-w-[760px] text-left text-xs">
          <thead className="bg-[#FFF7ED] text-neutral-500 dark:bg-[#252526] dark:text-[#9CA3AF]">
            <tr>{headers.map((header) => <th key={header} className="px-4 py-3 font-black uppercase tracking-wider">{header}</th>)}</tr>
          </thead>
          <tbody className="divide-y divide-neutral-200 dark:divide-[#3E3E42]">
            {rows.map((row) => (
              <tr key={row.join('-')} className="hover:bg-[#FFF7ED]/70 dark:hover:bg-[#252526]">
                {row.map((cell, index) => (
                  <td key={`${cell}-${index}`} className="px-4 py-3 font-semibold text-[#1C1917] dark:text-[#D4D4D4]">
                    <CellValue value={cell} />
                  </td>
                ))}
                <td className="px-4 py-3"><TableActions action={actionLabel} onClick={() => actionLabel.toLowerCase().includes('wa') ? openWhatsApp(row[1], `Halo ${row[0]}, saya dari SourceKita. Saya ingin menindaklanjuti request kamu.`) : window.alert(`Detail ${row[0]}: ${row.join(' | ')}`)} /></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  </SectionCard>
);

const CellValue: React.FC<{ value: string }> = ({ value }) => {
  const isStatus = ['pending', 'paid', 'delivered', 'baru', 'diproses', 'selesai', 'aktif'].includes(value);
  if (!isStatus) return <>{value}</>;
  return <span className="rounded-full border border-[#F97316]/25 bg-[#FFEDD5] px-2 py-1 text-[10px] font-black uppercase text-[#F97316] dark:bg-[rgba(249,115,22,0.14)] dark:text-[#FB923C]">{value}</span>;
};

const TableActions: React.FC<{ action: string; onClick: () => void }> = ({ action, onClick }) => (
  <button onClick={onClick} className="rounded-lg border border-[#1C1917] bg-white px-2.5 py-1 text-[10px] font-black text-[#1C1917] hover:bg-[#FFEDD5] dark:border-[#3E3E42] dark:bg-[#252526] dark:text-[#D4D4D4] dark:hover:bg-[#333333] cursor-pointer">{action}</button>
);

const FAQSection: React.FC<{ onSoon: () => void }> = ({ onSoon }) => (
  <DataTableSection title="Kelola FAQ" subtitle="Kelola pertanyaan, jawaban, dan status tampil FAQ." headers={['Pertanyaan', 'Jawaban', 'Status Aktif', 'Aksi']} rows={[["Apakah source code bisa diedit?", 'Bisa, semua file bisa dikustomisasi.', 'aktif'], ['Apakah ada support?', 'Support dasar tersedia via WhatsApp.', 'aktif']]} action={<AdminButton onClick={onSoon}>Tambah FAQ</AdminButton>} actionLabel="Edit" />
);

const TestimonialSection: React.FC<{ onSoon: () => void }> = ({ onSoon }) => (
  <SectionCard title="Kelola Testimonial" subtitle="Atur review pelanggan yang tampil di halaman public." action={<AdminButton onClick={onSoon}>Tambah Testimonial</AdminButton>}>
    <div className="grid gap-3 md:grid-cols-2">
      {['Rapi, cepat dipahami, dan mudah di-deploy.', 'Template-nya membantu mempercepat project client.'].map((review, index) => (
        <article key={review} className="rounded-2xl border-2 border-[#1C1917] bg-white p-4 shadow-[3px_3px_0px_0px_rgba(28,25,23,1)] dark:border-[#3E3E42] dark:bg-[#2D2D30] dark:shadow-none">
          <div className="flex items-center justify-between">
            <h3 className="text-sm font-black text-[#1C1917] dark:text-[#F3F4F6]">Customer {index + 1}</h3>
            <span className="flex items-center gap-1 text-xs font-black text-[#F97316]"><MessageSquare className="h-3.5 w-3.5" /> 5/5</span>
          </div>
          <p className="mt-2 text-xs font-semibold text-[#78716C] dark:text-[#9CA3AF]">{review}</p>
          <span className="mt-3 inline-flex rounded-full bg-emerald-100 px-2 py-1 text-[10px] font-black text-emerald-700 dark:bg-emerald-950/40 dark:text-emerald-300">tampil</span>
        </article>
      ))}
    </div>
  </SectionCard>
);

const SettingsSection: React.FC<{ onSave: () => void; onReset: () => void }> = ({ onSave, onReset }) => {
  const defaultSettings = ['Nama Brand: SourceKita', 'Nomor WhatsApp Admin: 6281234567890', 'Status Website: Online', 'Default Theme: System', 'Instagram: @sourcekita', 'GitHub: sourcekita'];

  const saveSettings = () => {
    localStorage.setItem('sourcekita_admin_settings', JSON.stringify({ savedAt: new Date().toISOString(), mode: 'local' }));
    onSave();
  };

  const resetSettings = () => {
    if (!window.confirm('Reset pengaturan ke default?')) return;
    localStorage.removeItem('sourcekita_admin_settings');
    onReset();
  };

  const testWhatsApp = () => {
    openWhatsApp('6281234567890', 'Halo SourceKita, ini test link WhatsApp.');
  };

  return (
    <SectionCard
      title="Pengaturan Website"
      subtitle="Pengaturan dasar brand, kontak, status, tema, dan sosial media."
      action={(
        <div className="flex flex-wrap gap-2">
          <AdminButton onClick={saveSettings}>Simpan Pengaturan</AdminButton>
          <button onClick={resetSettings} className="h-11 rounded-lg border-2 border-[#1C1917] bg-white px-4 text-xs font-black text-[#1C1917] hover:bg-[#FFEDD5] dark:border-[#3E3E42] dark:bg-[#252526] dark:text-[#D4D4D4] dark:hover:bg-[#333333] cursor-pointer">Reset</button>
          <button onClick={testWhatsApp} className="h-11 rounded-lg border-2 border-[#1C1917] bg-white px-4 text-xs font-black text-[#1C1917] hover:bg-[#FFEDD5] dark:border-[#3E3E42] dark:bg-[#252526] dark:text-[#D4D4D4] dark:hover:bg-[#333333] cursor-pointer">Test WhatsApp</button>
        </div>
      )}
    >
      <div className="grid gap-4 rounded-2xl border-2 border-[#1C1917] bg-white p-5 shadow-[4px_4px_0px_0px_rgba(28,25,23,1)] dark:border-[#3E3E42] dark:bg-[#2D2D30] dark:shadow-none md:grid-cols-2">
        {defaultSettings.map((item) => (
          <label key={item} className="space-y-1.5">
            <span className="text-[10px] font-black uppercase tracking-wider text-[#78716C] dark:text-[#9CA3AF]">{item.split(':')[0]}</span>
            <input defaultValue={item.split(': ')[1]} className="admin-input" />
          </label>
        ))}
      </div>
    </SectionCard>
  );
};

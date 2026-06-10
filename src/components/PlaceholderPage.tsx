import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { 
  Layers, 
  BookOpen, 
  ShieldCheck, 
  Rocket, 
  HelpCircle, 
  FileText, 
  Send,
  Sparkles,
  ShoppingBag,
  ArrowRight,
  CheckCircle2,
  Lock,
  ChevronDown,
  MessageSquare,
  Bot,
  Compass
} from 'lucide-react';

interface PlaceholderPageProps {
  title: string;
}

export const PlaceholderPage: React.FC<PlaceholderPageProps> = ({ title }) => {
  const { setActiveTab, addToast } = useApp();

  // Accordion active state for FAQ page
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(0);

  // States for Tanya Admin Form
  const [askName, setAskName] = useState('');
  const [askTopic, setAskTopic] = useState('Lisensi & Hak Cipta');
  const [askMsg, setAskMsg] = useState('');

  // States for Chat Admin
  const [chatInput, setChatInput] = useState('');
  const [chatMessages, setChatMessages] = useState<Array<{ sender: 'user' | 'support'; text: string; time: string }>>([
    { 
      sender: 'support', 
      text: 'Halo kak! Selamat datang di support SourceKita. Ada yang bisa kami bantu seputar setup template, kustomisasi source code, atau pembelian bundle?', 
      time: 'Baru saja' 
    }
  ]);
  const [isTyping, setIsTyping] = useState(false);

  // Handlers
  const handleAskSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!askName || !askMsg) {
      addToast('Harap isi Nama dan Pesan pertanyaan Anda!', 'warning');
      return;
    }
    addToast('Pertanyaan sukses dikirim! Tim SourceKita akan merespons dalam 1x24 jam.', 'success');
    setAskName('');
    setAskMsg('');
  };

  const handleSendChat = (e: React.FormEvent) => {
    e.preventDefault();
    if (!chatInput.trim()) return;

    const userMsg = chatInput.trim();
    setChatMessages(prev => [...prev, { sender: 'user', text: userMsg, time: 'Baru saja' }]);
    setChatInput('');
    setIsTyping(true);

    // Simulate admin reply
    setTimeout(() => {
      setIsTyping(false);
      setChatMessages(prev => [
        ...prev, 
        { 
          sender: 'support', 
          text: 'Terima kasih atas pesannya! Tim support kami telah mencatat pertanyaan Anda. Untuk respons instan, Anda juga bisa klik tombol Hubungi WA di bawah.', 
          time: 'Baru saja' 
        }
      ]);
    }, 1500);
  };

  // Dedicated Render views based on Title
  const renderContent = () => {
    switch (title) {
      case 'Bundle Source':
        return (
          <div className="space-y-6" id="bundle-view">
            <p className="text-xs text-neutral-550 dark:text-neutral-400 mt-2 max-w-md mx-auto leading-relaxed">
              Hemat biaya development hingga 40% dengan paket bundling siap pasang. Sempurna untuk agency, freelancer, and developer sibuk.
            </p>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 pt-4">
              {/* Bundle 1 */}
              <div className="bg-white dark:bg-[#292524] p-5 rounded-xl border-2 border-[#1C1917] dark:border-[#57534E] shadow-[3px_3px_0px_0px_rgba(28,25,23,1)] flex flex-col justify-between space-y-4 text-left">
                <div className="space-y-2">
                  <div className="inline-block text-[9px] font-black uppercase tracking-wider text-[#F97316] bg-orange-50 dark:bg-orange-950/60 px-2 py-0.5 rounded border border-orange-200 dark:border-orange-900 font-sans">
                    SAVE 30%
                  </div>
                  <h4 className="font-extrabold text-sm text-[#1C1917] dark:text-white leading-snug">Bundle UMKM Go-Digital</h4>
                  <p className="text-[10px] text-neutral-450 font-bold uppercase">POS Kasir + Catalog WA</p>
                  <p className="text-[11px] text-neutral-500 dark:text-neutral-400 leading-relaxed font-sans">
                    Kombinasi aplikasi kasir offline-first terintegrasi and katalog katalog order WhatsApp lengkap.
                  </p>
                </div>
                <div>
                  <div className="flex items-baseline gap-1 py-1">
                    <span className="text-xs font-bold text-neutral-400 line-through">Rp 420K</span>
                    <span className="text-lg font-black text-[#F97316] dark:text-[#FB923C]">Rp 299.000</span>
                  </div>
                  <button 
                    onClick={() => addToast('Bundle ditambahkan! Hubungi WA untuk download tautan zip.', 'success')}
                    className="w-full mt-2 py-1.5 bg-[#F97316] text-[#FFF7ED] hover:bg-[#EA580C] dark:bg-[#FB923C] dark:hover:bg-[#F97316] text-[11px] font-black tracking-wide border-2 border-neutral-900 rounded-md transition cursor-pointer"
                  >
                    Beli Paket Bundle
                  </button>
                </div>
              </div>

              {/* Bundle 2 */}
              <div className="bg-white dark:bg-[#292524] p-5 rounded-xl border-2 border-[#1C1917] dark:border-[#57534E] shadow-[3px_3px_0px_0px_rgba(28,25,23,1)] flex flex-col justify-between space-y-4 text-left">
                <div className="space-y-2">
                  <div className="inline-block text-[9px] font-black uppercase tracking-wider text-[#F97316] bg-orange-50 dark:bg-orange-950/60 px-2 py-0.5 rounded border border-orange-200 dark:border-orange-900 font-sans">
                    SAVE 25%
                  </div>
                  <h4 className="font-extrabold text-sm text-[#1C1917] dark:text-white leading-snug">Bundle Dashboard Suite</h4>
                  <p className="text-[10px] text-neutral-455 font-bold uppercase">Admin Panel + Stock System</p>
                  <p className="text-[11px] text-neutral-500 dark:text-neutral-400 leading-relaxed font-sans">
                    Sistem inventory lengkap dibaurkan dengan visualisasi charts, sales metrics, and export data.
                  </p>
                </div>
                <div>
                  <div className="flex items-baseline gap-1 py-1">
                    <span className="text-xs font-bold text-neutral-400 line-through">Rp 460K</span>
                    <span className="text-lg font-black text-[#F97316] dark:text-[#FB923C]">Rp 349.000</span>
                  </div>
                  <button 
                    onClick={() => addToast('Bundle ditambahkan! Hubungi WA untuk download tautan zip.', 'success')}
                    className="w-full mt-2 py-1.5 bg-[#F97316] text-[#FFF7ED] hover:bg-[#EA580C] dark:bg-[#FB923C] dark:hover:bg-[#F97316] text-[11px] font-black tracking-wide border-2 border-neutral-900 rounded-md transition cursor-pointer"
                  >
                    Beli Paket Bundle
                  </button>
                </div>
              </div>

              {/* Bundle 3 */}
              <div className="bg-white dark:bg-[#292524] p-5 rounded-xl border-2 border-[#1C1917] dark:border-[#57534E] shadow-[3px_3px_0px_0px_rgba(28,25,23,1)] flex flex-col justify-between space-y-4 text-left">
                <div className="space-y-2">
                  <div className="inline-block text-[9px] font-black uppercase tracking-wider text-amber-600 bg-amber-100 dark:bg-amber-[#431407]/60 px-2 py-0.5 rounded border border-amber-250 dark:border-orange-900 font-sans">
                    SAVE 40% (DEV KIT)
                  </div>
                  <h4 className="font-extrabold text-sm text-[#1C1917] dark:text-white leading-snug">SaaS Fullstart Edition</h4>
                  <p className="text-[10px] text-neutral-455 font-bold uppercase">Klinik + POS + Catalog</p>
                  <p className="text-[11px] text-neutral-500 dark:text-neutral-400 leading-relaxed font-sans">
                    Koleksi lengkap seluruh source code premium and landing pages SourceKita siap modifikasi instan.
                  </p>
                </div>
                <div>
                  <div className="flex items-baseline gap-1 py-1">
                    <span className="text-xs font-bold text-neutral-400 line-through">Rp 750K</span>
                    <span className="text-lg font-black text-[#F97316] dark:text-[#FB923C]">Rp 450.000</span>
                  </div>
                  <button 
                    onClick={() => addToast('Bundle ditambahkan! Hubungi WA untuk download tautan zip.', 'success')}
                    className="w-full mt-2 py-1.5 bg-[#F97316] text-[#FFF7ED] hover:bg-[#EA580C] dark:bg-[#FB923C] dark:hover:bg-[#F97316] text-[11px] font-black tracking-wide border-2 border-neutral-900 rounded-md transition cursor-pointer"
                  >
                    Beli Paket Bundle
                  </button>
                </div>
              </div>
            </div>
          </div>
        );

      case 'Dokumentasi':
        return (
          <div className="space-y-6 text-left" id="documentation-view">
            <p className="text-xs text-neutral-500 dark:text-neutral-400 mt-2 text-center max-w-md mx-auto leading-relaxed">
              Ikuti 3 tahapan kustomisasi standar di bawah untuk menjalankan, mendeploy, dan meluncurkan server source code.
            </p>

            <div className="space-y-4 pt-4 max-w-lg mx-auto">
              <div className="bg-white dark:bg-[#292524] p-4 rounded-xl border-2 border-[#1C1917] dark:border-[#57534E] shadow-[3px_3px_0px_0px_rgba(28,25,23,1)] flex gap-3.5">
                <div className="w-8 h-8 rounded-full bg-orange-50 dark:bg-orange-950 text-[#F97316] flex items-center justify-center font-black text-xs border border-neutral-900 flex-shrink-0">
                  1
                </div>
                <div className="space-y-1">
                  <h4 className="font-extrabold text-sm text-[#1C1917] dark:text-white">Ekstraksi & Setup Libs</h4>
                  <p className="text-[11px] text-neutral-500 dark:text-neutral-400 leading-relaxed font-sans">
                    Ekstrak file `.zip` source code. Buka terminal di folder project, dan jalankan perintah <code className="px-1.5 py-0.5 bg-neutral-100 dark:bg-neutral-850 border rounded font-mono text-[10px] text-[#F97316] dark:text-[#FB923C]">npm install</code> untuk mengunduh modul node_modules.
                  </p>
                </div>
              </div>

              <div className="bg-white dark:bg-[#292524] p-4 rounded-xl border-2 border-[#1C1917] dark:border-[#57534E] shadow-[3px_3px_0px_0px_rgba(28,25,23,1)] flex gap-3.5">
                <div className="w-8 h-8 rounded-full bg-orange-50 dark:bg-orange-950 text-[#F97316] flex items-center justify-center font-black text-xs border border-neutral-900 flex-shrink-0">
                  2
                </div>
                <div className="space-y-1">
                  <h4 className="font-extrabold text-sm text-[#1C1917] dark:text-white">Konfigurasi .env Variabel</h4>
                  <p className="text-[11px] text-neutral-500 dark:text-neutral-400 leading-relaxed font-sans">
                    Salin file <code className="px-1 py-0.5 bg-neutral-100 dark:bg-neutral-850 rounded font-mono text-[10px]">.env.example</code> menjadi nama <code className="px-1 py-0.5 bg-neutral-100 dark:bg-neutral-850 rounded font-mono text-[10px]">.env</code> di root folder, kemudian sesuaikan parameter token WhatsApp and database url yang Anda perlukan.
                  </p>
                </div>
              </div>

              <div className="bg-white dark:bg-[#292524] p-4 rounded-xl border-2 border-[#1C1917] dark:border-[#57534E] shadow-[3px_3px_0px_0px_rgba(28,25,23,1)] flex gap-3.5">
                <div className="w-8 h-8 rounded-full bg-orange-50 dark:bg-orange-950 text-[#F97316] flex items-center justify-center font-black text-xs border border-neutral-900 flex-shrink-0">
                  3
                </div>
                <div className="space-y-1">
                  <h4 className="font-extrabold text-sm text-[#1C1917] dark:text-white">Jalankan Live Dev Server</h4>
                  <p className="text-[11px] text-neutral-500 dark:text-neutral-400 leading-relaxed font-sans">
                    Gunakan perintah <code className="px-1.5 py-0.5 bg-neutral-100 dark:bg-neutral-850 border rounded font-mono text-[10px] text-orange-600 dark:text-orange-450 font-bold">npm run dev</code> untuk menguji visual secara interaktif di browser lokal Anda. Project Anda kini sudah siap di-deploy ke hosting / Vercel / VPS!
                  </p>
                </div>
              </div>
            </div>
          </div>
        );

      case 'Lisensi':
        return (
          <div className="space-y-6" id="license-view">
            <p className="text-xs text-neutral-500 dark:text-neutral-400 mt-2 max-w-md mx-auto leading-relaxed">
              Pelajari hak cipta penggunaan source code SourceKita. Kami memberlakukan lisensi yang adil demi melindungi kualitas software developer lokal.
            </p>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 pt-4 text-left">
              <div className="bg-white dark:bg-[#292524] p-4 rounded-xl border-2 border-[#1C1917] dark:border-[#57534E] shadow-[3px_3px_0px_0px_rgba(28,25,23,1)] space-y-2">
                <div className="flex items-center gap-1.5 text-orange-500">
                  <CheckCircle2 className="w-4 h-4 flex-shrink-0" />
                  <h4 className="font-extrabold text-xs uppercase text-[#1C1917] dark:text-white">Proyek Personal/Client</h4>
                </div>
                <p className="text-[11px] text-neutral-500 dark:text-neutral-400 leading-relaxed font-sans">
                  Bebas digunakan untuk satu proyek milik individu pribadi/portofolio and dideploy ke satu instansi klien tunggal yang memesan jasa Anda.
                </p>
              </div>

              <div className="bg-white dark:bg-[#292524] p-4 rounded-xl border-2 border-[#1C1917] dark:border-[#57534E] shadow-[3px_3px_0px_0px_rgba(28,25,23,1)] space-y-2">
                <div className="flex items-center gap-1.5 text-[#FB923C] dark:text-[#FBBF24]">
                  <CheckCircle2 className="w-4 h-4 flex-shrink-0" />
                  <h4 className="font-extrabold text-xs uppercase text-[#1C1917] dark:text-white">Proyek Belajar</h4>
                </div>
                <p className="text-[11px] text-neutral-500 dark:text-neutral-400 leading-relaxed font-sans">
                  Bebas memecah-mecah atau menggabungkan baris kode untuk media belajar vibecoding, menguji rendering UI, atau bereksperimen dengan API.
                </p>
              </div>

              <div className="bg-[#fff1f2] dark:bg-red-950/20 p-4 rounded-xl border-2 border-red-500 shadow-[3px_3px_0px_0px_rgba(239,68,68,1)] space-y-2">
                <div className="flex items-center gap-1.5 text-red-500">
                  <Lock className="w-4 h-4 flex-shrink-0" />
                  <h4 className="font-extrabold text-xs uppercase text-red-800 dark:text-red-350 font-sans">Dilarang Dijual Ulang</h4>
                </div>
                <p className="text-[11px] text-red-700 dark:text-red-400 leading-relaxed font-sans">
                  Dilarang keras mendistribusikan ulang file zip mentah, memperbanyak template di situs bajakan, atau menjual kembali source code mentah tanpa modifikasi kode yang signifikan.
                </p>
              </div>
            </div>
          </div>
        );

      case 'Roadmap':
        return (
          <div className="space-y-6 text-left" id="roadmap-view">
            <p className="text-xs text-neutral-500 dark:text-neutral-400 mt-2 text-center max-w-sm mx-auto leading-relaxed">
              Ikuti perkembangan ekspansi platform digital SourceKita. Kami konsisten melakukan pembaharuan mingguan.
            </p>

            <div className="max-w-md mx-auto space-y-4 pt-4">
              {/* Q3 */}
              <div className="p-4 bg-white dark:bg-[#292524] rounded-xl border-2 border-[#1C1917] dark:border-[#57534E] shadow-[3px_3px_0px_0px_rgba(28,25,23,1)] flex items-start gap-4">
                <span className="px-2 py-0.5 bg-orange-50 dark:bg-[#431407] border border-orange-200 text-[#F97316] text-[9px] font-black rounded uppercase">
                  Q3 2026
                </span>
                <div className="space-y-1">
                  <span className="text-[9px] font-black uppercase text-amber-500 bg-amber-100 dark:bg-amber-950/50 px-1 py-0.2 rounded border border-amber-350">
                    SEDANG DIBUAT
                  </span>
                  <h5 className="font-extrabold text-xs text-neutral-900 dark:text-white mt-1">Midtrans Auto Payment Proxy</h5>
                  <p className="text-[11px] text-neutral-500 dark:text-neutral-400 leading-relaxed font-sans">
                    Integrasi payment gateway lokal otomatis dan webhook transaksi tanpa perlu coding config server yang rumit.
                  </p>
                </div>
              </div>

              {/* Q4 */}
              <div className="p-4 bg-white dark:bg-[#292524] rounded-xl border-2 border-[#1C1917] dark:border-[#57534E] shadow-[3px_3px_0px_0px_rgba(28,25,23,1)] flex items-start gap-4">
                <span className="px-2 py-0.5 bg-neutral-100 dark:bg-neutral-800 border border-neutral-300 text-neutral-500 text-[9px] font-black rounded uppercase">
                  Q4 2026
                </span>
                <div className="space-y-1">
                  <span className="text-[9px] font-black uppercase text-neutral-450 bg-neutral-100 dark:bg-neutral-900 px-1 py-0.2 rounded border border-neutral-300">
                    PERENCANAAN
                  </span>
                  <h5 className="font-extrabold text-xs text-neutral-900 dark:text-white mt-1">Sistem Download Otomatis Member</h5>
                  <p className="text-[11px] text-neutral-500 dark:text-neutral-400 leading-relaxed font-sans font-sans">
                    Pemberian akses download langsung ke dashboard pembeli, integrasi secure cloud storage, and status invoice terverifikasi.
                  </p>
                </div>
              </div>

              {/* Q1 */}
              <div className="p-4 bg-white dark:bg-[#292524] rounded-xl border-2 border-[#1C1917] dark:border-[#57534E] shadow-[3px_3px_0px_0px_rgba(28,25,23,1)] flex items-start gap-4">
                <span className="px-2 py-0.5 bg-neutral-100 dark:bg-neutral-800 border border-neutral-300 text-neutral-500 text-[9px] font-black rounded uppercase">
                  Q1 2027
                </span>
                <div className="space-y-1">
                  <span className="text-[9px] font-black uppercase text-neutral-450 bg-neutral-100 dark:bg-neutral-900 px-1 py-0.2 rounded border border-neutral-300">
                    IDE BARU
                  </span>
                  <h5 className="font-extrabold text-xs text-neutral-900 dark:text-white mt-1">AI Assistant Customizer</h5>
                  <p className="text-[11px] text-neutral-500 dark:text-neutral-400 leading-relaxed font-sans">
                    Asisten pintar untuk memandu deploy server script, mengedit warna dasar CSS, and integrasi WhatsApp sekali klik.
                  </p>
                </div>
              </div>
            </div>
          </div>
        );

      case 'Tanya Admin':
        return (
          <div className="space-y-5" id="ask-admin-view">
            <p className="text-xs text-neutral-500 dark:text-neutral-400 mt-2 max-w-sm mx-auto leading-relaxed">
              Isi data detail di bawah. Tim tech-developer kami siap merespons pertanyaan krusial Anda.
            </p>

            <form onSubmit={handleAskSubmit} className="bg-white dark:bg-[#292524] p-5 rounded-xl border-2 border-[#1C1917] dark:border-[#57534E] shadow-[4px_4px_0px_0px_rgba(28,25,23,1)] max-w-md mx-auto text-left space-y-3.5">
              <div className="space-y-1">
                <label className="text-[10px] font-black text-neutral-600 dark:text-neutral-400 uppercase tracking-wider block">Nama Anda</label>
                <input 
                  type="text" 
                  value={askName}
                  onChange={e => setAskName(e.target.value)}
                  placeholder="Contoh: Rian Pratama"
                  className="w-full text-xs p-2 rounded-lg border-2 border-neutral-[#1C1917] dark:border-neutral-700 bg-neutral-50 dark:bg-neutral-800 dark:text-white focus:outline-none focus:border-[#F97316] font-bold"
                />
              </div>

              <div className="space-y-1">
                <label className="text-[10px] font-black text-neutral-600 dark:text-neutral-400 uppercase tracking-wider block font-sans">Topik Pertanyaan</label>
                <select 
                  value={askTopic}
                  onChange={e => setAskTopic(e.target.value)}
                  className="w-full text-xs p-2 rounded-lg border-2 border-neutral-[#1C1917] dark:border-neutral-700 bg-neutral-50 dark:bg-neutral-800 dark:text-white focus:outline-none focus:border-[#F97316] font-bold font-sans"
                >
                  <option>Detail Fitur POS Kasir</option>
                  <option>Katalog WA & Order Whatsapp</option>
                  <option>Sistem Klinik & Antrian Dokter</option>
                  <option>Ketentuan Lisensi Developer</option>
                  <option>Permintaan Jasa Custom Project</option>
                </select>
              </div>

              <div className="space-y-1">
                <label className="text-[10px] font-black text-neutral-600 dark:text-neutral-400 uppercase tracking-wider block font-sans">Pesan / Detail Kendala</label>
                <textarea 
                  rows={3}
                  value={askMsg}
                  onChange={e => setAskMsg(e.target.value)}
                  placeholder="Tulis pesan pertanyaanmu disini dengan lengkap..."
                  className="w-full text-xs p-2 rounded-lg border-2 border-neutral-[#1C1917] dark:border-neutral-700 bg-neutral-50 dark:bg-neutral-800 dark:text-white focus:outline-none focus:border-[#F97316]"
                />
              </div>

              <button 
                type="submit"
                className="w-full py-2 bg-[#F97316] text-[#FFF7ED] hover:bg-[#EA580C] dark:bg-[#FB923C] dark:hover:bg-[#F97316] text-xs font-black border-2 border-neutral-900 rounded-lg shadow-[3px_3px_0px_0px_rgba(28,25,23,1)] active:translate-y-[1.5px] transition cursor-pointer"
              >
                Kirim Pertanyaan
              </button>
            </form>
          </div>
        );

      case 'FAQ':
        const faqs = [
          {
            q: "Apakah saya mendapatkan pembaruan gratis jika ada modul baru?",
            a: "Ya! Semua zip source code yang telah kamu checkout bisa didownload kembali dengan versi terbaru secara gratis seumur hidup melalui tautan download awal Anda."
          },
          {
            q: "Bagaimana cara melakukan kustomisasi warna brand & nama?",
            a: "Template kami ditenagai penuh oleh Tailwind CSS. Kamu tinggal membuka file konfigurasi tailwind dan merubah warna primer atau mengganti logo aset di folder public."
          },
          {
            q: "Apakah SourceKita melayani bantuan instalasi jarak jauh?",
            a: "Tentu! File panduan telah kami tulis dengan sangat mendalam. Namun bila Anda mengalami kesulitan teknis, tim engineering kami siap memandu langsung."
          },
          {
            q: "Apakah layout dan script didesain responsif untuk mobile?",
            a: "Ya, semuanya 100% responsif. Telah diuji di browser smartphone (iOS/Android), tablet layar medium, hingga laptop ultra-wide dengan pixel grid rapi."
          }
        ];
        return (
          <div className="space-y-5 max-w-lg mx-auto text-left" id="faq-view">
            <p className="text-xs text-neutral-500 dark:text-neutral-400 mt-2 text-center leading-relaxed">
              Temukan jawaban cepat seputar unduh source code, lisensi client, and support engineering.
            </p>

            <div className="space-y-3.5 pt-4">
              {faqs.map((f, i) => {
                const isOpen = openFaqIndex === i;
                return (
                  <div key={i} className="bg-white dark:bg-[#292524] rounded-xl border-2 border-[#1C1917] dark:border-[#57534E] shadow-[2px_2px_0px_0px_rgba(28,25,23,1)] overflow-hidden">
                    <button 
                      onClick={() => setOpenFaqIndex(isOpen ? null : i)}
                      className="w-full p-4 flex justify-between items-center bg-neutral-50 dark:bg-neutral-900/40 text-left cursor-pointer"
                    >
                      <span className="font-extrabold text-xs text-[#1C1917] dark:text-white">{f.q}</span>
                      <ChevronDown className={`w-4 h-4 text-neutral-500 transition-transform ${isOpen ? 'rotate-180' : ''}`} />
                    </button>
                    {isOpen && (
                      <div className="p-4 border-t-2 border-neutral-100 dark:border-neutral-800 text-[11px] text-neutral-600 dark:text-neutral-400 leading-relaxed bg-white dark:bg-[#2a2625] font-sans">
                        {f.a}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        );

      case 'Chat Admin':
        return (
          <div className="space-y-5 max-w-md mx-auto" id="chat-admin-view">
            <p className="text-xs text-neutral-500 dark:text-neutral-400 mt-2 text-center leading-relaxed">
              Tanyakan seputar bug fixes, request custom webhook, atau diskon dev kit melalui obrolan langsung.
            </p>

            {/* Chat Sandbox Window */}
            <div className="bg-[#FFF7ED] dark:bg-[#1C1917] border-2 border-[#1C1917] rounded-2xl shadow-[4px_4px_0px_0px_rgba(28,25,23,1)] overflow-hidden">
              {/* Box Header */}
              <div className="p-3 bg-white dark:bg-[#292524] border-b-2 border-neutral-900 dark:border-neutral-800 flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <div className="relative">
                    <span className="w-8 h-8 rounded-full bg-orange-50 dark:bg-orange-950 flex items-center justify-center border-2 border-[#1C1917] text-[#F97316]">
                      <Bot className="w-5 h-5" />
                    </span>
                    <span className="absolute bottom-0 right-0 w-2.5 h-2.5 bg-[#F97316] border-2 border-white rounded-full"></span>
                  </div>
                  <div className="text-left">
                    <p className="text-[11px] font-black text-neutral-800 dark:text-white leading-none">Rian &bull; Tech Envoy</p>
                    <p className="text-[8px] font-mono font-bold text-[#F97316] mt-1 uppercase">Aktif 24 Jam</p>
                  </div>
                </div>
                <span className="text-[9px] bg-orange-50 dark:bg-orange-950 text-[#F97316] font-bold py-0.5 px-2 rounded-md border border-orange-200">
                  ONLINE HELP
                </span>
              </div>

              {/* Chat Message Scroll Area */}
              <div className="p-4 h-[190px] overflow-y-auto space-y-3 bg-[#FFF7ED] dark:bg-[#1c1917]/40">
                {chatMessages.map((m, i) => {
                  const isUser = m.sender === 'user';
                  return (
                    <div key={i} className={`flex ${isUser ? 'justify-end' : 'justify-start'}`}>
                      <div className={`
                        max-w-[80%] p-2.5 rounded-xl border border-neutral-300 dark:border-neutral-750 text-[11px] text-left font-sans
                        ${isUser 
                          ? 'bg-[#F97316] text-[#FFF7ED] rounded-tr-none' 
                          : 'bg-white dark:bg-[#292524] text-neutral-800 dark:text-neutral-200 rounded-tl-none'
                        }
                      `}>
                        <p className="leading-relaxed">{m.text}</p>
                        <span className="block text-[8px] mt-1 text-right opacity-60 font-mono">{m.time}</span>
                      </div>
                    </div>
                  );
                })}
                {isTyping && (
                  <div className="flex justify-start">
                    <div className="bg-white dark:bg-[#292524] border border-neutral-300 p-2 rounded-xl text-[10px] text-neutral-400 italic">
                      Rian sedang mengetik tanggapan...
                    </div>
                  </div>
                )}
              </div>

              {/* Chat Input form */}
              <form onSubmit={handleSendChat} className="p-2 bg-white dark:bg-[#292524] border-t-2 border-neutral-900 dark:border-neutral-800 flex gap-1.5">
                <input 
                  type="text" 
                  value={chatInput}
                  onChange={e => setChatInput(e.target.value)}
                  placeholder="Ketik pesan konsultasimu di sini..."
                  className="flex-1 text-xs px-2 py-1.5 border-2 border-neutral-800 dark:border-neutral-750 dark:bg-neutral-800 dark:text-white rounded-lg focus:outline-none focus:border-[#F97316]"
                />
                <button 
                  type="submit"
                  className="bg-[#F97316] text-[#FFF7ED] p-1.5 px-3 rounded-lg border-2 border-neutral-900 shadow-[1px_1px_0px_0px_rgba(28,25,23,1)] hover:translate-y-[0.5px] transition cursor-pointer"
                >
                  <Send className="w-3.5 h-3.5" />
                </button>
              </form>
            </div>

            {/* Direct WhatsApp Option */}
            <button
              onClick={() => {
                addToast('Membuka chat WhatsApp di tab baru...', 'success');
              }}
              className="py-1.5 px-4 mx-auto bg-[#F97316] hover:bg-[#EA580C] text-white text-[11px] font-black tracking-wide border-2 border-neutral-900 rounded-lg shadow-[2px_2px_0px_0px_rgba(28,25,23,1)] active:translate-y-[1px] active:shadow-[1px_1px_0px_0px_rgba(28,25,23,1)] transition-all flex items-center gap-1.5 cursor-pointer justify-center max-w-[200px]"
            >
              <MessageSquare className="w-3.5 h-3.5 fill-current text-white" />
              Hubungi WA Langsung
            </button>
          </div>
        );

      default:
        return (
          <div className="space-y-3 py-6" id="under-construction-view">
            <p className="text-xs text-neutral-500 dark:text-neutral-400 max-w-sm mx-auto leading-relaxed mt-2 text-center">
              Kami sedang mematangkan tata letak and script fungsional untuk halaman premium <strong>{title}</strong> ini.
            </p>
          </div>
        );
    }
  };

  // Get Custom title icon on header based on path name
  const getHeaderIcon = () => {
    switch (title) {
      case 'Bundle Source': return <Layers className="w-9 h-9 stroke-[1.5]" />;
      case 'Dokumentasi': return <BookOpen className="w-9 h-9 stroke-[1.5]" />;
      case 'Lisensi': return <ShieldCheck className="w-9 h-9 stroke-[1.5]" />;
      case 'Roadmap': return <Rocket className="w-9 h-9 stroke-[1.5]" />;
      case 'Tanya Admin': return <HelpCircle className="w-9 h-9 stroke-[1.5]" />;
      case 'FAQ': return <FileText className="w-9 h-9 stroke-[1.5]" />;
      case 'Chat Admin': return <Send className="w-9 h-9 stroke-[1.5]" />;
      default: return <Compass className="w-9 h-9 stroke-[1.5]" />;
    }
  };

  return (
    <div className="w-full max-w-[950px] mx-auto px-4 py-8 space-y-8" id="placeholder-container-panel">
      
      {/* 1. Header Information Area card */}
      <div className="bg-white dark:bg-[#292524] p-5 rounded-2xl border-2 border-[#1C1917] dark:border-[#57534E] shadow-[4px_4px_0px_0px_rgba(28,25,23,1)] dark:shadow-[3px_3px_0px_0px_rgba(255,255,255,0.1)] flex flex-col sm:flex-row items-center gap-4 text-center sm:text-left">
        <div className="w-16 h-16 rounded-xl bg-orange-50 dark:bg-orange-950/45 border-2 border-[#1C1917] flex items-center justify-center text-[#F97316] dark:text-[#FB923C]">
          {getHeaderIcon()}
        </div>
        <div className="space-y-1.5 flex-1">
          <div className="flex flex-wrap items-center justify-center sm:justify-start gap-2">
            <h2 className="text-lg font-black text-[#1C1917] dark:text-white uppercase tracking-tight font-sans">
              {title}
            </h2>
            <span className="inline-flex items-center gap-1.5 px-2 py-0.5 bg-orange-50 dark:bg-orange-95s/40 text-[9px] font-mono font-bold text-[#F97316] border border-orange-200 dark:border-orange-950 rounded-md uppercase tracking-wider">
              <Sparkles className="w-2.5 h-2.5 animate-pulse" /> Live Page
            </span>
          </div>
          <p className="text-xs text-neutral-500 font-medium leading-relaxed font-sans">
            {title === 'Bundle Source' && "Paket source code hemat untuk membangun project lebih cepat."}
            {title === 'Dokumentasi' && "Panduan install, setup, dan penggunaan source code yang kamu beli."}
            {title === 'Lisensi' && "Aturan penggunaan source code SourceKita."}
            {title === 'Roadmap' && "Rencana update produk dan fitur berikutnya."}
            {title === 'Tanya Admin' && "Ada pertanyaan spesifik mengenai detail source code? Kirimkan pertanyaanmu langsung!"}
            {title === 'FAQ' && "Jawaban cepat untuk pertanyaan yang sering ditanyakan pembeli."}
            {title === 'Chat Admin' && "Hubungi tim technical support SourceKita melalui live chat interaktif."}
            {!['Bundle Source','Dokumentasi','Lisensi','Roadmap','Tanya Admin','FAQ','Chat Admin'].includes(title) && `Halaman khusus untuk menunjang kebutuhan bertransaksi ${title}.`}
          </p>
        </div>
      </div>

      {/* 2. Page Specific Content */}
      <section className="bg-[#FFF7ED] dark:bg-[#1C1917]/50 p-4 rounded-xl border-2 border-dashed border-neutral-300 dark:border-neutral-850">
        {renderContent()}
      </section>

      {/* 3. Global Shop Back CTA Banner */}
      <div className="flex flex-col sm:flex-row items-center justify-between p-4 bg-white dark:bg-[#292524] rounded-xl border-2 border-[#1C1917] dark:border-[#57534E] shadow-[3px_3px_0px_0px_rgba(28,25,23,1)] gap-4 text-center sm:text-left">
        <div className="space-y-0.5 text-left">
          <h5 className="font-extrabold text-xs text-[#1C1917] dark:text-white">Ingin langsung melihat daftar Source Code kami?</h5>
          <p className="text-[10px] text-neutral-400">Tersedia 3 source code premium siap unduh instan dan bergaransi.</p>
        </div>
        <button
          onClick={() => setActiveTab('Source Code')}
          className="py-2 px-4 bg-[#F97316] hover:bg-[#EA580C] dark:bg-[#FB923C] dark:hover:bg-[#F97316] text-[#FFF7ED] text-xs font-black border-2 border-[#1C1917] rounded-lg shadow-[2px_2px_0px_0px_rgba(28,25,23,1)] active:translate-y-[1px] transition-all flex items-center gap-1.5 cursor-pointer text-center"
          id="placeholder-back-btn"
        >
          <ShoppingBag className="w-4 h-4" />
          <span>Lihat Source Code</span>
          <ArrowRight className="w-3.5 h-3.5" />
        </button>
      </div>

    </div>
  );
};

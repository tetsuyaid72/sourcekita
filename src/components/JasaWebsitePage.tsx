import React, { useState } from 'react';
import { ArrowRight, Globe2, MessageCircle, PanelsTopLeft, Sparkles } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { SOURCEKITA_WHATSAPP } from '../config/contact';

const websiteTypes = [
  'Landing Page Sederhana',
  'Website Profil Usaha',
  'Katalog Produk',
  'Form Order WhatsApp',
  'Website Portfolio',
  'Website UMKM',
  'Website Custom',
];

const budgetRanges = [
  'Rp 25.000 - Rp 50.000',
  'Rp 50.000 - Rp 100.000',
  'Rp 100.000 - Rp 250.000',
  'Rp 250.000+',
  'Diskusi dengan admin',
];

const deadlineOptions = [
  'Santai / fleksibel',
  '1-2 hari',
  '3-5 hari',
  '1 minggu',
  'Diskusi dulu',
];

const portfolioProjects = [
  {
    title: 'Warung Madura POS',
    category: 'Aplikasi Kasir',
    description: 'Sistem kasir UMKM dengan katalog produk, keranjang, riwayat transaksi, dan checkout WhatsApp.',
    tech: ['Next.js', 'Tailwind', 'Supabase'],
  },
  {
    title: 'GrosirOrder',
    category: 'Website Katalog',
    description: 'Website katalog produk grosir dengan cart order, kategori produk, dan checkout langsung ke WhatsApp.',
    tech: ['React', 'Tailwind', 'WhatsApp Flow'],
  },
  {
    title: 'Website Klinik',
    category: 'Sistem Klinik',
    description: 'Sistem sederhana untuk data pasien, rekam medis, manajemen obat, dan dashboard dokter.',
    tech: ['Next.js', 'shadcn/ui', 'Dashboard'],
  },
  {
    title: 'Landing Page SaaS',
    category: 'Landing Page',
    description: 'Landing page modern untuk promosi aplikasi digital, lengkap dengan hero, pricing, FAQ, dan CTA.',
    tech: ['React', 'Tailwind', 'Responsive UI'],
  },
];

export const JasaWebsitePage: React.FC = () => {
  const { addToast } = useApp();
  const [form, setForm] = useState({
    name: '',
    whatsapp: '',
    websiteType: '',
    description: '',
    budget: '',
    deadline: 'Santai / fleksibel',
    reference: '',
  });

  const updateForm = (key: keyof typeof form, value: string) => {
    setForm((prev) => ({ ...prev, [key]: value }));
  };

  const handleConsultation = () => {
    const message = 'Halo SourceKita, saya ingin konsultasi jasa website seperti portofolio yang ditampilkan.';
    window.open(`https://wa.me/${SOURCEKITA_WHATSAPP}?text=${encodeURIComponent(message)}`, '_blank', 'noopener,noreferrer');
  };

  const handleSubmit = (event: React.FormEvent) => {
    event.preventDefault();

    if (!form.name.trim() || !form.whatsapp.trim() || !form.websiteType || !form.description.trim() || !form.budget) {
      addToast('Lengkapi nama, WhatsApp, jenis website, deskripsi, dan budget dulu ya.', 'warning');
      return;
    }

    const message = `Halo SourceKita, saya ingin order jasa website.\n\nNama: ${form.name.trim()}\nWhatsApp: ${form.whatsapp.trim()}\nJenis Website: ${form.websiteType}\nBudget: ${form.budget}\nDeadline: ${form.deadline}\nReferensi: ${form.reference.trim() || '-'}\n\nDeskripsi Kebutuhan:\n${form.description.trim()}\n\nMohon bantu konsultasi ya.`;

    const whatsappUrl = `https://wa.me/${SOURCEKITA_WHATSAPP}?text=${encodeURIComponent(message)}`;
    window.open(whatsappUrl, '_blank', 'noopener,noreferrer');
    addToast('Order jasa website siap dikirim ke WhatsApp admin.', 'success');
  };

  return (
    <section className="w-full max-w-[980px] mx-auto px-4 py-8 md:py-10 space-y-8" id="jasa-website-page">
      <div className="max-w-[640px] mx-auto text-center space-y-3">
        <div className="mx-auto w-14 h-14 rounded-2xl bg-[#FFEDD5] dark:bg-[rgba(249,115,22,0.12)] border-2 border-[#1C1917] dark:border-[#3E3E42] shadow-[3px_3px_0px_0px_rgba(28,25,23,1)] dark:shadow-[3px_3px_0px_0px_rgba(0,0,0,0.35)] flex items-center justify-center text-[#F97316]">
          <Globe2 className="w-7 h-7" />
        </div>
        <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#FFEDD5] dark:bg-[rgba(249,115,22,0.12)] border border-orange-200 dark:border-[#3E3E42] text-[#F97316] dark:text-[#FB923C] text-[11px] font-black uppercase tracking-wider">
          <Sparkles className="w-3.5 h-3.5" />
          Mulai Rp 25.000
        </div>
        <h2 className="text-3xl md:text-4xl font-black text-[#1C1917] dark:text-[#F3F4F6] uppercase tracking-tight">
          Order Jasa Website
        </h2>
        <p className="text-sm text-[#78716C] dark:text-[#9CA3AF] font-medium leading-relaxed">
          Buat landing page, katalog produk, form order, atau website sederhana sesuai kebutuhanmu. Ceritakan kebutuhanmu, nanti admin SourceKita bantu arahkan paket yang paling cocok.
        </p>
      </div>

      <form onSubmit={handleSubmit} className="max-w-[640px] mx-auto bg-white dark:bg-[#2D2D30] border-2 border-[#1C1917] dark:border-[#3E3E42] rounded-2xl shadow-[5px_5px_0px_0px_rgba(28,25,23,1)] dark:shadow-[5px_5px_0px_0px_rgba(0,0,0,0.35)] p-5 md:p-6 space-y-4">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <Field label="Nama">
            <input value={form.name} onChange={(event) => updateForm('name', event.target.value)} className="service-input" placeholder="Nama kamu" />
          </Field>
          <Field label="Nomor WhatsApp">
            <input value={form.whatsapp} onChange={(event) => updateForm('whatsapp', event.target.value)} className="service-input" placeholder="08xxxxxxxxxx" inputMode="tel" />
          </Field>
        </div>

        <Field label="Jenis Website">
          <select value={form.websiteType} onChange={(event) => updateForm('websiteType', event.target.value)} className="service-input appearance-none">
            <option value="">Pilih jenis website</option>
            {websiteTypes.map((type) => <option key={type} value={type}>{type}</option>)}
          </select>
        </Field>

        <Field label="Deskripsi Kebutuhan">
          <textarea value={form.description} onChange={(event) => updateForm('description', event.target.value)} className="service-input min-h-[120px] py-3 resize-y" placeholder="Jelaskan website yang kamu inginkan..." />
        </Field>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <Field label="Budget Range">
            <select value={form.budget} onChange={(event) => updateForm('budget', event.target.value)} className="service-input appearance-none">
              <option value="">Pilih budget</option>
              {budgetRanges.map((budget) => <option key={budget} value={budget}>{budget}</option>)}
            </select>
          </Field>
          <Field label="Deadline">
            <select value={form.deadline} onChange={(event) => updateForm('deadline', event.target.value)} className="service-input appearance-none">
              {deadlineOptions.map((deadline) => <option key={deadline} value={deadline}>{deadline}</option>)}
            </select>
          </Field>
        </div>

        <Field label="Referensi Website" helper="Opsional">
          <input value={form.reference} onChange={(event) => updateForm('reference', event.target.value)} className="service-input" placeholder="Link referensi jika ada" />
        </Field>

        <button type="submit" className="w-full h-12 bg-[#F97316] hover:bg-[#EA580C] dark:hover:bg-[#FB923C] text-[#FFF7ED] text-xs font-black uppercase tracking-wider border-2 border-[#1C1917] dark:border-[#3E3E42] rounded-xl shadow-[3px_3px_0px_0px_rgba(28,25,23,1)] dark:shadow-[3px_3px_0px_0px_rgba(0,0,0,0.35)] active:translate-y-[1px] transition-all flex items-center justify-center gap-2 cursor-pointer">
          <MessageCircle className="w-4 h-4" />
          Kirim Order ke WhatsApp
        </button>
      </form>

      <section className="max-w-[920px] mx-auto space-y-5" id="jasa-website-portfolio">
        <div className="text-center max-w-[640px] mx-auto space-y-2">
          <div className="inline-flex items-center gap-2 text-[#F97316] dark:text-[#FB923C]">
            <PanelsTopLeft className="w-5 h-5" />
            <h3 className="text-xl font-black text-[#1C1917] dark:text-[#F3F4F6] uppercase tracking-tight">Project yang Pernah Dibuat</h3>
          </div>
          <p className="text-xs md:text-sm text-[#78716C] dark:text-[#9CA3AF] font-medium leading-relaxed">
            Beberapa website dan sistem yang pernah dibuat sebagai referensi kualitas pengerjaan SourceKita.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
          {portfolioProjects.map((project, index) => (
            <article key={project.title} className="group bg-white dark:bg-[#2D2D30] border-2 border-[#1C1917] dark:border-[#3E3E42] rounded-xl overflow-hidden shadow-[3px_3px_0px_0px_rgba(28,25,23,1)] dark:shadow-[3px_3px_0px_0px_rgba(0,0,0,0.35)] hover:-translate-y-1 transition-all duration-200">
              <div className="relative h-32 border-b-2 border-[#1C1917] dark:border-[#3E3E42] bg-gradient-to-br from-[#FFF7ED] via-[#FFEDD5] to-[#F59E0B]/30 dark:from-[#252526] dark:via-[#2D2D30] dark:to-[rgba(249,115,22,0.18)] p-3 overflow-hidden">
                <div className="absolute top-2 left-2 flex gap-1.5">
                  <span className="w-2.5 h-2.5 rounded-full bg-rose-400 border border-black/10" />
                  <span className="w-2.5 h-2.5 rounded-full bg-amber-400 border border-black/10" />
                  <span className="w-2.5 h-2.5 rounded-full bg-[#F97316] border border-black/10" />
                </div>
                <span className="absolute top-2 right-2 text-[8px] font-mono font-black px-1.5 py-0.5 rounded bg-white/80 dark:bg-[#1E1E1E]/70 border border-[#1C1917]/20 dark:border-[#3E3E42] text-[#F97316]">PROJECT</span>
                <div className="mt-8 grid grid-cols-12 gap-2 h-[74px]">
                  <div className="col-span-5 rounded-lg bg-white/80 dark:bg-[#1E1E1E]/80 border border-[#1C1917]/20 dark:border-[#3E3E42] p-2 space-y-1.5">
                    <span className="block h-2 w-10 rounded bg-[#F97316]/70" />
                    <span className="block h-1.5 w-full rounded bg-[#1C1917]/15 dark:bg-white/15" />
                    <span className="block h-1.5 w-2/3 rounded bg-[#1C1917]/15 dark:bg-white/15" />
                    <span className="block h-5 w-full rounded bg-[#F59E0B]/25 border border-[#F97316]/20" />
                  </div>
                  <div className="col-span-7 rounded-lg bg-white/70 dark:bg-[#333333]/70 border border-[#1C1917]/20 dark:border-[#3E3E42] p-2 grid grid-cols-2 gap-1.5">
                    {[0, 1, 2, 3].map((item) => (
                      <span key={`${project.title}-${item}`} className={`rounded border border-[#1C1917]/10 dark:border-white/10 ${item === index % 4 ? 'bg-[#F97316]/45' : 'bg-white/70 dark:bg-[#2D2D30]'}`} />
                    ))}
                  </div>
                </div>
              </div>

              <div className="p-4 space-y-3">
                <span className="inline-flex text-[9px] font-black uppercase tracking-wider px-2 py-0.5 rounded-full bg-[#FFEDD5] dark:bg-[rgba(249,115,22,0.12)] border border-[#F97316]/50 text-[#F97316] dark:text-[#FB923C]">
                  {project.category}
                </span>
                <div className="space-y-1.5">
                  <h4 className="font-black text-sm text-[#1C1917] dark:text-[#F3F4F6] leading-tight">{project.title}</h4>
                  <p className="text-[11px] text-[#78716C] dark:text-[#9CA3AF] leading-relaxed font-medium">{project.description}</p>
                </div>
                <div className="flex flex-wrap gap-1.5">
                  {project.tech.map((tech) => (
                    <span key={tech} className="text-[8px] font-mono font-black px-1.5 py-0.5 rounded-md bg-neutral-100 dark:bg-[#252526] border border-neutral-200 dark:border-[#3E3E42] text-neutral-600 dark:text-[#D4D4D4]">
                      {tech}
                    </span>
                  ))}
                </div>
                <button type="button" onClick={handleConsultation} className="w-full h-9 bg-white dark:bg-[#252526] hover:bg-[#FFEDD5] dark:hover:bg-[#333333] border-2 border-[#1C1917] dark:border-[#3E3E42] rounded-lg text-[10px] font-black uppercase tracking-wider text-[#1C1917] dark:text-[#D4D4D4] transition flex items-center justify-center gap-1.5 cursor-pointer">
                  Lihat Detail
                  <ArrowRight className="w-3.5 h-3.5 text-[#F97316]" />
                </button>
              </div>
            </article>
          ))}
        </div>

        <div className="bg-[#FFF7ED]/80 dark:bg-[#252526]/90 border-2 border-[#1C1917] dark:border-[#3E3E42] rounded-2xl p-5 shadow-[3px_3px_0px_0px_rgba(28,25,23,1)] dark:shadow-[3px_3px_0px_0px_rgba(0,0,0,0.35)] flex flex-col md:flex-row md:items-center md:justify-between gap-4">
          <div className="space-y-1">
            <h4 className="text-lg font-black text-[#1C1917] dark:text-[#F3F4F6] uppercase tracking-tight">Ingin website seperti ini?</h4>
            <p className="text-xs text-[#78716C] dark:text-[#9CA3AF] font-medium leading-relaxed max-w-xl">
              Ceritakan kebutuhanmu lewat form di atas, nanti admin SourceKita bantu arahkan solusi yang paling cocok.
            </p>
          </div>
          <button type="button" onClick={handleConsultation} className="h-11 px-4 bg-[#F97316] hover:bg-[#EA580C] dark:hover:bg-[#FB923C] text-[#FFF7ED] border-2 border-[#1C1917] dark:border-[#3E3E42] rounded-xl text-xs font-black uppercase tracking-wider shadow-[2px_2px_0px_0px_rgba(28,25,23,1)] dark:shadow-[2px_2px_0px_0px_rgba(0,0,0,0.35)] transition flex items-center justify-center gap-2 cursor-pointer shrink-0">
            <MessageCircle className="w-4 h-4" />
            Konsultasi via WhatsApp
          </button>
        </div>
      </section>
    </section>
  );
};

const Field: React.FC<{ label: string; helper?: string; children: React.ReactNode }> = ({ label, helper, children }) => (
  <label className="block space-y-1.5">
    <span className="text-[11px] font-black uppercase tracking-wider text-[#78716C] dark:text-[#9CA3AF]">
      {label} {helper && <span className="font-bold normal-case opacity-80">({helper})</span>}
    </span>
    {children}
  </label>
);

import React, { useEffect, useMemo, useState } from 'react';
import { AlertCircle, CheckCircle2, FileEdit, ImagePlus, Layers, Loader2, PlusCircle, Power, PowerOff, ShieldAlert, Trash2, Upload, X } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { useApp } from '../context/AppContext';
import { createProduct, deleteProduct as deleteSupabaseProduct, getAdminProducts, ProductPayload, setProductActive, SupabaseProduct, updateProduct, uploadProductImage } from '../services/products';

const emptyForm = {
  title: '',
  slug: '',
  category: 'POS',
  short_description: '',
  description: '',
  features: '',
  price: '199000',
  image_url: '',
  preview_url: '',
  tech_stack: 'React, TypeScript, Tailwind',
  license_type: 'personal',
  is_active: true,
};

type ProductFormState = typeof emptyForm;

const slugify = (value: string) =>
  value
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');

const lines = (value: string) => value.split('\n').map((item) => item.trim()).filter(Boolean);
const commaList = (value: string) => value.split(',').map((item) => item.trim()).filter(Boolean);

export const AdminProductsPage: React.FC = () => {
  const { addToast, reloadProducts } = useApp();
  const [adminProducts, setAdminProducts] = useState<SupabaseProduct[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [isSaving, setIsSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [showModal, setShowModal] = useState(false);
  const [editingProduct, setEditingProduct] = useState<SupabaseProduct | null>(null);
  const [form, setForm] = useState<ProductFormState>(emptyForm);
  const [selectedImageFile, setSelectedImageFile] = useState<File | null>(null);
  const [isUploadingImage, setIsUploadingImage] = useState(false);
  const [imageUploadError, setImageUploadError] = useState<string | null>(null);
  const [productToDelete, setProductToDelete] = useState<SupabaseProduct | null>(null);
  const [isDeleting, setIsDeleting] = useState(false);

  const totalProducts = adminProducts.length;
  const activeProducts = adminProducts.filter((product) => product.is_active).length;
  const inactiveProducts = totalProducts - activeProducts;

  const categories = useMemo(
    () => Array.from(new Set(['POS', 'E-Commerce', 'Sistem', 'Website', ...adminProducts.map((product) => product.category)])),
    [adminProducts]
  );

  const formatPrice = (price: number) =>
    new Intl.NumberFormat('id-ID', { style: 'currency', currency: 'IDR', minimumFractionDigits: 0 }).format(price);

  const loadAdminProducts = async () => {
    setIsLoading(true);
    setError(null);

    try {
      setAdminProducts(await getAdminProducts());
    } catch (loadError) {
      const message = loadError instanceof Error ? loadError.message : 'Gagal memuat produk admin.';
      setError(message);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    void loadAdminProducts();
  }, []);

  const openCreateModal = () => {
    setEditingProduct(null);
    setForm(emptyForm);
    setSelectedImageFile(null);
    setSubmitError(null);
    setImageUploadError(null);
    setShowModal(true);
  };

  const openEditModal = (product: SupabaseProduct) => {
    setEditingProduct(product);
    setSelectedImageFile(null);
    setSubmitError(null);
    setImageUploadError(null);
    setForm({
      title: product.title,
      slug: product.slug,
      category: product.category,
      short_description: product.short_description,
      description: product.description || '',
      features: (product.features || []).join('\n'),
      price: String(product.price),
      image_url: product.image_url || '',
      preview_url: product.preview_url || '',
      tech_stack: (product.tech_stack || []).join(', '),
      license_type: product.license_type || 'personal',
      is_active: Boolean(product.is_active),
    });
    setShowModal(true);
  };

  const updateForm = (key: keyof ProductFormState, value: string | boolean) => {
    setForm((prev) => ({ ...prev, [key]: value }));
  };

  const handleTitleChange = (value: string) => {
    setForm((prev) => ({ ...prev, title: value, slug: prev.slug || slugify(value) }));
  };

  const handleImageFileChange = async (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0] || null;
    event.target.value = '';

    if (!file) {
      setSelectedImageFile(null);
      return;
    }

    const allowedTypes = ['image/jpeg', 'image/png', 'image/webp'];
    if (!allowedTypes.includes(file.type)) {
      addToast('File harus berupa JPG, PNG, atau WebP.', 'warning');
      return;
    }

    if (file.size > 3 * 1024 * 1024) {
      addToast('Ukuran gambar maksimal 3MB.', 'warning');
      return;
    }

    const uploadSlug = slugify(form.slug || form.title || 'product');
    setSelectedImageFile(file);
    setImageUploadError(null);
    setIsUploadingImage(true);

    console.log('Selected file:', file.name);

    try {
      const publicUrl = await uploadProductImage(file, uploadSlug);
      console.log('Uploaded image public URL:', publicUrl);
      setForm((prev) => ({ ...prev, image_url: publicUrl }));
      setSelectedImageFile(null);
      addToast('Gambar berhasil diupload', 'success');
    } catch (uploadError) {
      const message = uploadError instanceof Error ? uploadError.message : 'Upload gambar gagal.';
      console.error('Upload gambar gagal:', uploadError);
      setImageUploadError(message);
      addToast(`Upload gambar gagal: ${message}`, 'warning');
    } finally {
      setIsUploadingImage(false);
    }
  };

  const buildPayload = (): ProductPayload | null => {
    if (!form.title.trim() || !form.slug.trim() || !form.category.trim() || !form.short_description.trim() || !form.price.trim()) {
      setSubmitError('Title, slug, kategori, deskripsi singkat, dan harga wajib diisi.');
      addToast('Title, slug, kategori, deskripsi singkat, dan harga wajib diisi.', 'warning');
      return null;
    }

    const price = Number(form.price);
    if (!Number.isInteger(price) || price < 0) {
      setSubmitError('Harga harus berupa integer valid. Gunakan angka tanpa titik, contoh: 199000.');
      addToast('Harga harus berupa integer valid.', 'warning');
      return null;
    }

    const payload = {
      title: form.title.trim(),
      slug: slugify(form.slug),
      category: form.category.trim(),
      short_description: form.short_description.trim(),
      description: form.description.trim() || null,
      features: lines(form.features),
      price,
      image_url: form.image_url.trim() || null,
      preview_url: form.preview_url.trim() || null,
      tech_stack: commaList(form.tech_stack),
      license_type: form.license_type.trim() || 'personal',
      is_active: form.is_active,
    };

    console.log('Product payload image_url:', payload.image_url);
    return payload;
  };

  const handleSubmit = async (event: React.FormEvent) => {
    event.preventDefault();
    const payload = buildPayload();
    if (!payload) return;

    setSubmitError(null);
    setIsSaving(true);
    try {
      const finalPayload = { ...payload };

      if (selectedImageFile) {
        try {
          finalPayload.image_url = await uploadProductImage(selectedImageFile, payload.slug);
          setForm((prev) => ({ ...prev, image_url: finalPayload.image_url || '' }));
        } catch (uploadError) {
          const message = uploadError instanceof Error ? uploadError.message : 'Upload gambar gagal.';
          setSubmitError(`Upload gambar gagal: ${message}`);
          addToast(`Upload gambar gagal: ${message}`, 'warning');
          return;
        }
      }

      if (editingProduct) {
        await updateProduct(editingProduct.id, finalPayload);
        addToast('Produk berhasil diperbarui.', 'success');
      } else {
        await createProduct(finalPayload);
        addToast('Produk baru berhasil ditambahkan.', 'success');
      }

      setShowModal(false);
      await loadAdminProducts();
      await reloadProducts();
    } catch (saveError) {
      const message = saveError instanceof Error ? saveError.message : 'Gagal menyimpan produk.';
      const friendlyMessage = message.includes('Bucket not found') || message.includes('bucket')
        ? 'Upload gambar gagal karena bucket Supabase Storage product-images belum dibuat atau belum public. Buat bucket itu dulu, atau kosongkan pilihan file gambar dan pakai Image URL manual.'
        : message;
      setSubmitError(friendlyMessage);
      addToast(friendlyMessage, 'warning');
    } finally {
      setIsSaving(false);
    }
  };

  const handleToggleActive = async (product: SupabaseProduct, nextActive: boolean) => {
    if (!nextActive && !window.confirm('Yakin ingin menonaktifkan produk ini?')) return;

    try {
      await setProductActive(product.id, nextActive);
      addToast(nextActive ? 'Produk berhasil diaktifkan.' : 'Produk berhasil dinonaktifkan.', 'success');
      await loadAdminProducts();
      await reloadProducts();
    } catch (toggleError) {
      addToast(toggleError instanceof Error ? toggleError.message : 'Gagal mengubah status produk.', 'warning');
    }
  };

  const handleDeleteProduct = async () => {
    if (!productToDelete?.id) {
      addToast('Gagal menghapus produk: ID produk tidak valid.', 'warning');
      return;
    }

    setIsDeleting(true);
    try {
      // TODO: Bersihkan file image_url dari Supabase Storage jika diperlukan nanti.
      await deleteSupabaseProduct(productToDelete.id);
      addToast('Produk berhasil dihapus', 'success');
      setProductToDelete(null);
      await loadAdminProducts();
      await reloadProducts();
    } catch (deleteError) {
      const message = deleteError instanceof Error ? deleteError.message : 'Terjadi kesalahan tidak diketahui.';
      addToast(`Gagal menghapus produk: ${message}`, 'warning');
    } finally {
      setIsDeleting(false);
    }
  };

  return (
    <section className="w-full space-y-4" id="admin-products-crud">
      <div className="flex flex-col gap-3 rounded-2xl border-2 border-[#1C1917] bg-[#fdfbf7] p-4 shadow-[4px_4px_0px_0px_rgba(28,25,23,1)] dark:border-[#3E3E42] dark:bg-[#2D2D30] dark:shadow-none sm:flex-row sm:items-center sm:justify-between sm:p-5">
        <div>
          <h2 className="flex items-center gap-2 text-xl font-black tracking-tight text-[#1C1917] dark:text-[#F3F4F6] font-sans">
            <ShieldAlert className="w-5 h-5 text-[#F97316] dark:text-[#FB923C]" />
            Kelola Source Code
          </h2>
          <p className="mt-1 text-xs text-neutral-500 dark:text-[#9CA3AF] font-medium font-sans">
            Tambah, edit, aktifkan, atau nonaktifkan produk digital SourceKita.
          </p>
        </div>
        <button onClick={openCreateModal} className="h-11 px-4 bg-[#F97316] text-[#FFF7ED] hover:bg-[#EA580C] dark:bg-[#FB923C] dark:hover:bg-[#F97316] text-xs font-black border-2 border-[#1C1917] dark:border-[#3E3E42] rounded-lg shadow-[2px_2px_0px_0px_rgba(28,25,23,1)] dark:shadow-none transition-all flex items-center justify-center gap-2 cursor-pointer">
          <PlusCircle className="w-4 h-4" />
          Tambah Produk
        </button>
      </div>

      <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
        {[{ label: 'Total Produk', value: totalProducts, icon: Layers }, { label: 'Produk Aktif', value: activeProducts, icon: CheckCircle2 }, { label: 'Nonaktif', value: inactiveProducts, icon: PowerOff }].map((stat) => (
          <div key={stat.label} className="min-h-[92px] bg-white dark:bg-[#2D2D30] p-4 rounded-xl border-2 border-[#1C1917] dark:border-[#3E3E42] shadow-[2px_2px_0px_0px_rgba(28,25,23,1)] dark:shadow-none">
            <div className="flex justify-between items-center text-[#F97316] dark:text-[#FB923C]">
              <span className="text-[10px] font-black uppercase tracking-wider text-neutral-500 dark:text-[#9CA3AF]">{stat.label}</span>
              <stat.icon className="w-4 h-4" />
            </div>
            <p className="text-xl font-black text-[#1C1917] dark:text-[#F3F4F6] mt-2">{stat.value}</p>
          </div>
        ))}
      </div>

      <div className="bg-white dark:bg-[#2D2D30] rounded-2xl border-2 border-[#1C1917] dark:border-[#3E3E42] shadow-[4px_4px_0px_0px_rgba(28,25,23,1)] dark:shadow-none overflow-hidden">
        <div className="p-4 bg-[#FFF7ED] dark:bg-[#252526] border-b-2 border-[#1C1917] dark:border-[#3E3E42] flex justify-between items-center gap-3">
          <h3 className="font-black text-xs uppercase tracking-wider text-neutral-800 dark:text-neutral-200">Daftar Produk Source Code</h3>
          <span className="text-[10px] font-mono py-0.5 px-2 bg-[#FFEDD5] dark:bg-[rgba(249,115,22,0.12)] rounded text-[#F97316] dark:text-[#FB923C] border border-[#F97316]/30">Supabase CRUD</span>
        </div>

        {error && (
          <div className="m-4 flex items-center gap-2 rounded-lg border-2 border-red-300 bg-red-50 dark:bg-red-950/30 px-3 py-2 text-xs font-bold text-red-600 dark:text-red-300">
            <AlertCircle className="w-4 h-4" />
            {error}
          </div>
        )}

        {isLoading ? (
          <div className="py-12 flex justify-center items-center gap-2 text-xs font-bold text-neutral-500">
            <Loader2 className="w-5 h-5 animate-spin text-[#F97316]" />
            Memuat produk...
          </div>
        ) : adminProducts.length === 0 ? (
          <div className="text-center py-12 p-4">
            <p className="text-sm text-neutral-500">Belum ada produk. Klik Tambah Produk untuk mulai.</p>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse text-xs min-w-[780px]">
              <thead>
                <tr className="bg-[#faf8f3] dark:bg-[#252526] text-neutral-500 dark:text-[#9CA3AF] font-bold border-b border-neutral-200 dark:border-[#3E3E42]">
                  <th className="px-4 py-3">Produk</th>
                  <th className="px-4 py-3">Kategori</th>
                  <th className="px-4 py-3">Harga</th>
                  <th className="px-4 py-3">Lisensi</th>
                  <th className="px-4 py-3 text-center">Status</th>
                  <th className="px-4 py-3 text-right">Aksi</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-neutral-200 dark:divide-[#3E3E42] font-medium">
                {adminProducts.map((product) => (
                  <tr key={product.id} className="hover:bg-[#FFF7ED]/70 dark:hover:bg-[#252526]">
                    <td className="px-4 py-3 max-w-xs">
                      <div className="flex flex-col gap-1">
                        <span className="font-extrabold text-neutral-900 dark:text-[#F3F4F6] text-sm">{product.title}</span>
                        <span className="text-[10px] text-neutral-400 font-mono truncate">/{product.slug}</span>
                        <span className="text-[11px] text-neutral-500 dark:text-neutral-400 line-clamp-2">{product.short_description}</span>
                      </div>
                    </td>
                    <td className="px-4 py-3"><span className="px-2 py-0.5 bg-neutral-100 dark:bg-[#252526] rounded border border-neutral-300 dark:border-[#3E3E42] font-mono text-[10px]">{product.category}</span></td>
                    <td className="px-4 py-3 font-mono font-bold text-neutral-800 dark:text-neutral-200">{formatPrice(product.price)}</td>
                    <td className="px-4 py-3 text-neutral-500 dark:text-[#9CA3AF]">{product.license_type || 'personal'}</td>
                    <td className="px-4 py-3 text-center">
                      <span className={`inline-flex px-2 py-1 rounded-full border text-[10px] font-black ${product.is_active ? 'bg-emerald-50 text-emerald-700 border-emerald-200 dark:bg-emerald-950/30 dark:text-emerald-300 dark:border-emerald-800' : 'bg-neutral-100 text-neutral-500 border-neutral-300 dark:bg-neutral-900 dark:border-neutral-700'}`}>
                        {product.is_active ? 'Aktif' : 'Nonaktif'}
                      </span>
                    </td>
                    <td className="px-4 py-3 text-right">
                      <div className="flex justify-end gap-1.5">
                        <button onClick={() => openEditModal(product)} className="p-1.5 px-2.5 text-[10px] font-bold border border-neutral-900 dark:border-[#3E3E42] bg-white dark:bg-[#252526] rounded text-neutral-800 dark:text-neutral-200 hover:bg-[#FFEDD5] dark:hover:bg-[#333333] flex items-center gap-1 cursor-pointer">
                          <FileEdit className="w-3 h-3" /> Edit
                        </button>
                        {product.is_active ? (
                          <button onClick={() => handleToggleActive(product, false)} className="p-1 px-2.5 text-[10px] font-bold border border-rose-300 bg-rose-50 dark:bg-rose-950/20 rounded text-rose-600 hover:bg-rose-100 flex items-center gap-1 cursor-pointer">
                            <Trash2 className="w-3 h-3" /> Nonaktifkan
                          </button>
                        ) : (
                          <button onClick={() => handleToggleActive(product, true)} className="p-1 px-2.5 text-[10px] font-bold border border-emerald-300 bg-emerald-50 dark:bg-emerald-950/20 rounded text-emerald-700 dark:text-emerald-300 hover:bg-emerald-100 flex items-center gap-1 cursor-pointer">
                            <Power className="w-3 h-3" /> Aktifkan
                          </button>
                        )}
                        <button
                          type="button"
                          onClick={() => setProductToDelete(product)}
                          title="Hapus produk"
                          aria-label={`Hapus produk ${product.title}`}
                          className="w-7 h-7 shrink-0 border border-[#FCA5A5] bg-[#FEF2F2] text-[#DC2626] hover:bg-[#FFE4E6] hover:border-[#FB7185] rounded flex items-center justify-center transition cursor-pointer dark:bg-rose-950/20 dark:border-rose-800 dark:text-rose-300 dark:hover:bg-rose-900/40"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      <AnimatePresence>
        {productToDelete && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => !isDeleting && setProductToDelete(null)}
            className="fixed inset-0 z-50 bg-[#1C1917]/45 backdrop-blur-sm flex items-center justify-center p-4"
          >
            <motion.div
              initial={{ scale: 0.96, y: 18 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.96, y: 18 }}
              onClick={(event) => event.stopPropagation()}
              className="w-full max-w-md rounded-xl border-2 border-[#1C1917] bg-[#FFF7ED] p-5 text-[#1C1917] shadow-[6px_6px_0px_0px_rgba(28,25,23,1)] dark:border-[#57534E] dark:bg-[#292524] dark:text-[#FAFAF9] dark:shadow-none"
            >
              <div className="flex items-start gap-3">
                <div className="w-10 h-10 shrink-0 rounded-xl border-2 border-[#FCA5A5] bg-[#FEF2F2] text-[#DC2626] flex items-center justify-center">
                  <Trash2 className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="text-lg font-black">Yakin ingin menghapus produk ini secara permanen?</h3>
                  <p className="mt-2 text-sm font-semibold text-[#78716C] dark:text-[#A8A29E]">Tindakan ini tidak bisa dibatalkan.</p>
                  <p className="mt-3 text-xs font-bold text-neutral-500 dark:text-neutral-400">Produk: {productToDelete.title}</p>
                </div>
              </div>
              <div className="mt-6 flex flex-col-reverse gap-2 sm:flex-row sm:justify-end">
                <button
                  type="button"
                  onClick={() => setProductToDelete(null)}
                  disabled={isDeleting}
                  className="h-10 px-4 rounded-lg border-2 border-[#1C1917] bg-white text-xs font-black text-[#1C1917] hover:bg-[#FFEDD5] disabled:opacity-60 dark:border-[#57534E] dark:bg-[#1C1917] dark:text-[#FAFAF9] dark:hover:bg-[#3A312C] cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="button"
                  onClick={handleDeleteProduct}
                  disabled={isDeleting}
                  className="h-10 px-4 rounded-lg border-2 border-[#7F1D1D] bg-[#DC2626] text-xs font-black text-white hover:bg-[#B91C1C] disabled:opacity-60 cursor-pointer flex items-center justify-center gap-2"
                >
                  {isDeleting && <Loader2 className="w-4 h-4 animate-spin" />}
                  Hapus
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}

        {showModal && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setShowModal(false)}
            className="fixed inset-0 z-50 bg-[#1C1917]/45 backdrop-blur-sm flex items-center justify-center p-3 sm:p-5"
          >
            <motion.div
              initial={{ scale: 0.96, y: 18 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.96, y: 18 }}
              onClick={(event) => event.stopPropagation()}
              className="w-full max-w-[880px] max-h-[85vh] bg-[#FFF7ED] dark:bg-[#1C1917] text-[#1C1917] dark:text-[#FAFAF9] rounded-[18px] border-2 border-[#1C1917] dark:border-[#57534E] shadow-[7px_7px_0px_0px_rgba(28,25,23,1)] dark:shadow-[5px_5px_0px_0px_rgba(0,0,0,0.75)] overflow-hidden flex flex-col"
            >
              <div className="px-5 sm:px-6 py-5 bg-[#FFF7ED] dark:bg-[#292524] border-b-2 border-[#1C1917] dark:border-[#57534E] flex items-start justify-between gap-4">
                <div className="flex items-start gap-3">
                  <div className="w-11 h-11 rounded-xl bg-[#FFEDD5] dark:bg-[#431407] border-2 border-[#1C1917] dark:border-[#57534E] flex items-center justify-center shadow-[2px_2px_0px_0px_rgba(28,25,23,1)] dark:shadow-none">
                    <PlusCircle className="w-5 h-5 text-[#F97316]" />
                  </div>
                  <div>
                    <h3 className="text-xl font-black tracking-tight text-[#1C1917] dark:text-[#FAFAF9]">
                      {editingProduct ? 'Edit Source Code' : 'Tambah Source Code'}
                    </h3>
                    <p className="mt-1 text-xs sm:text-sm font-semibold text-[#78716C] dark:text-[#A8A29E]">
                      Lengkapi detail produk yang akan tampil di katalog SourceKita.
                    </p>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => setShowModal(false)}
                  className="w-9 h-9 shrink-0 bg-white dark:bg-[#1C1917] hover:bg-[#FFEDD5] dark:hover:bg-[#3A312C] text-[#1C1917] dark:text-[#FAFAF9] border-2 border-[#1C1917] dark:border-[#57534E] rounded-xl flex items-center justify-center transition cursor-pointer"
                  aria-label="Tutup form produk"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              <form onSubmit={handleSubmit} className="flex-1 overflow-y-auto bg-[#FFF7ED] dark:bg-[#1C1917]">
                <div className="p-5 sm:p-6 space-y-5">
                  {submitError && (
                    <div className="rounded-xl border-2 border-red-300 bg-red-50 px-4 py-3 text-sm font-bold text-red-700 flex items-start gap-2">
                      <AlertCircle className="w-4 h-4 mt-0.5 shrink-0" />
                      <span>{submitError}</span>
                    </div>
                  )}

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <Field label="Title" required>
                      <input required value={form.title} onChange={(e) => handleTitleChange(e.target.value)} className="admin-input" placeholder="Source Code POS Warung Madura" />
                    </Field>
                    <Field label="Slug" required helper="Contoh: source-code-pos-warung-madura">
                      <input required value={form.slug} onChange={(e) => updateForm('slug', slugify(e.target.value))} className="admin-input" placeholder="source-code-pos-warung-madura" />
                    </Field>
                    <Field label="Category" required>
                      <input required list="admin-product-categories" value={form.category} onChange={(e) => updateForm('category', e.target.value)} className="admin-input" placeholder="POS" />
                      <datalist id="admin-product-categories">{categories.map((cat) => <option key={cat} value={cat} />)}</datalist>
                    </Field>
                    <Field label="Price" required helper="Gunakan angka tanpa titik, contoh: 199000">
                      <input required type="number" min="0" step="1" value={form.price} onChange={(e) => updateForm('price', e.target.value)} className="admin-input" placeholder="199000" />
                    </Field>
                    <Field label="Image URL" helper="Bisa isi URL manual atau upload gambar di bawah.">
                      <input value={form.image_url} onChange={(e) => updateForm('image_url', e.target.value)} className="admin-input" placeholder="Opsional" />
                    </Field>
                    <Field label="Preview URL" helper="Opsional. Link demo/live preview produk.">
                      <input type="url" value={form.preview_url} onChange={(e) => updateForm('preview_url', e.target.value)} className="admin-input" placeholder="https://domain-demo.com" />
                    </Field>
                    <Field label="License Type">
                      <input value={form.license_type} onChange={(e) => updateForm('license_type', e.target.value)} className="admin-input" placeholder="personal" />
                    </Field>
                  </div>

                  <div className="rounded-2xl bg-white dark:bg-[#292524] border-2 border-[#1C1917] dark:border-[#57534E] p-4 shadow-[3px_3px_0px_0px_rgba(28,25,23,1)] dark:shadow-none">
                    <div className="flex flex-col md:flex-row gap-4 md:items-center md:justify-between">
                      <div className="flex items-start gap-3">
                        <div className="w-11 h-11 rounded-xl bg-[#FFEDD5] border-2 border-[#1C1917] flex items-center justify-center">
                          <ImagePlus className="w-5 h-5 text-[#F97316]" />
                        </div>
                        <div>
                          <p className="text-sm font-black text-[#1C1917] dark:text-[#FAFAF9]">Upload Gambar Produk</p>
                          <p className="mt-1 text-xs font-semibold text-[#78716C] dark:text-[#A8A29E]">Upload ke Supabase Storage bucket <span className="font-mono">product-images</span>. Maksimal 2MB.</p>
                          {selectedImageFile && (
                            <p className="mt-2 text-xs font-bold text-[#F97316]">File dipilih: {selectedImageFile.name}</p>
                          )}
                          {form.image_url && (
                            <p className="mt-2 break-all text-[10px] font-bold text-emerald-700 dark:text-emerald-300">URL tersimpan: {form.image_url}</p>
                          )}
                          {imageUploadError && (
                            <p className="mt-2 text-xs font-bold text-red-600 dark:text-red-300">Upload gagal: {imageUploadError}</p>
                          )}
                        </div>
                      </div>
                      <label className={`h-11 px-4 bg-[#F97316] hover:bg-[#EA580C] text-[#FFF7ED] border-2 border-[#1C1917] rounded-xl shadow-[2px_2px_0px_0px_rgba(28,25,23,1)] text-xs font-black flex items-center justify-center gap-2 shrink-0 ${isUploadingImage ? 'opacity-70 cursor-wait' : 'cursor-pointer'}`}>
                        {isUploadingImage ? <Loader2 className="w-4 h-4 animate-spin" /> : <Upload className="w-4 h-4" />}
                        {isUploadingImage ? 'Mengupload...' : 'Pilih Gambar'}
                        <input type="file" accept="image/jpeg,image/png,image/webp" onChange={handleImageFileChange} disabled={isUploadingImage} className="hidden" />
                      </label>
                    </div>
                    {form.image_url && (
                      <div className="mt-4 overflow-hidden rounded-xl border-2 border-[#1C1917] bg-[#FFF7ED]">
                        <img src={form.image_url} alt="Preview produk" className="h-36 w-full object-cover" />
                      </div>
                    )}
                  </div>

                  <Field label="Short Description" required>
                    <textarea required value={form.short_description} onChange={(e) => updateForm('short_description', e.target.value)} className="admin-input min-h-[90px]" placeholder="Ringkasan singkat produk source code." />
                  </Field>
                  <Field label="Description">
                    <textarea value={form.description} onChange={(e) => updateForm('description', e.target.value)} className="admin-input min-h-[110px]" placeholder="Deskripsi lengkap, manfaat, dan konteks penggunaan produk." />
                  </Field>
                  <Field label="Features" helper="Tulis satu fitur per baris">
                    <textarea value={form.features} onChange={(e) => updateForm('features', e.target.value)} className="admin-input min-h-[110px]" placeholder={'Dashboard admin\nCheckout WhatsApp\nResponsive layout'} />
                  </Field>
                  <Field label="Tech Stack" helper="Pisahkan dengan koma, contoh: React, TypeScript, Tailwind">
                    <textarea value={form.tech_stack} onChange={(e) => updateForm('tech_stack', e.target.value)} className="admin-input min-h-[80px]" placeholder="React, TypeScript, Tailwind" />
                  </Field>

                  <label className="inline-flex items-center gap-2 rounded-xl bg-white dark:bg-[#292524] border-2 border-[#1C1917] dark:border-[#57534E] px-3 py-2 text-xs font-black text-[#1C1917] dark:text-[#FAFAF9] cursor-pointer">
                    <input type="checkbox" checked={form.is_active} onChange={(e) => updateForm('is_active', e.target.checked)} className="accent-[#F97316]" />
                    Produk aktif dan tampil di halaman Source Code publik
                  </label>
                </div>

                <div className="sticky bottom-0 bg-[#FFF7ED] dark:bg-[#292524] border-t-2 border-[#1C1917] dark:border-[#57534E] px-5 sm:px-6 py-4 space-y-3">
                  {submitError && (
                    <div className="rounded-xl border-2 border-red-300 bg-red-50 px-3 py-2 text-xs font-bold text-red-700 flex items-start gap-2">
                      <AlertCircle className="w-4 h-4 mt-0.5 shrink-0" />
                      <span>{submitError}</span>
                    </div>
                  )}
                  <div className="flex flex-col-reverse sm:flex-row sm:justify-end gap-2.5">
                  <button
                    type="button"
                    onClick={() => setShowModal(false)}
                    className="h-11 px-5 bg-white dark:bg-[#1C1917] hover:bg-[#FFEDD5] dark:hover:bg-[#3A312C] border-2 border-[#1C1917] dark:border-[#57534E] text-xs font-black rounded-xl cursor-pointer text-[#1C1917] dark:text-[#FAFAF9] transition"
                  >
                    Batal
                  </button>
                  <button
                    type="submit"
                    disabled={isSaving || isUploadingImage}
                    className="h-11 px-6 bg-[#F97316] text-[#FFF7ED] hover:bg-[#EA580C] disabled:opacity-60 text-xs font-black border-2 border-[#1C1917] rounded-xl shadow-[3px_3px_0px_0px_rgba(28,25,23,1)] transition cursor-pointer"
                  >
                    {isSaving ? 'Menyimpan...' : 'Simpan Produk'}
                  </button>
                  </div>
                </div>
              </form>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};

const Field: React.FC<{ label: string; required?: boolean; helper?: string; children: React.ReactNode }> = ({
  label,
  required,
  helper,
  children,
}) => (
  <label className="space-y-1.5 block">
    <span className="text-[11px] font-bold uppercase text-[#78716C] dark:text-[#A8A29E] tracking-wider">
      {label}
      {required && <span className="text-[#F97316]"> *</span>}
    </span>
    {children}
    {helper && <span className="block text-[11px] font-semibold text-[#78716C]/80 dark:text-[#A8A29E] leading-snug">{helper}</span>}
  </label>
);


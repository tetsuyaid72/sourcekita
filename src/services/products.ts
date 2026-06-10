import { supabase, isSupabaseConfigured } from '../lib/supabase';
import { Product } from '../types';

export type SupabaseProduct = {
  id: string;
  title: string;
  slug: string;
  category: string;
  short_description: string;
  description: string | null;
  features: string[] | null;
  price: number;
  image_url: string | null;
  preview_url?: string | null;
  tech_stack: string[] | null;
  license_type: string | null;
  is_active?: boolean;
};

export type ProductPayload = {
  title: string;
  slug: string;
  category: string;
  short_description: string;
  description: string | null;
  features: string[];
  price: number;
  image_url: string | null;
  preview_url: string | null;
  tech_stack: string[];
  license_type: string;
  is_active: boolean;
};

const productSelect = 'id, title, slug, category, short_description, description, features, price, image_url, preview_url, tech_stack, license_type, is_active';

const getPreviewType = (category: string): Product['previewType'] => {
  const normalized = category.toLowerCase();

  if (normalized.includes('pos')) return 'pos';
  if (normalized.includes('commerce') || normalized.includes('grosir')) return 'grosir';
  return 'klinik';
};

const mapSupabaseProduct = (product: SupabaseProduct): Product => {
  const mappedProduct: Product = {
    id: product.id,
    name: product.title,
    slug: product.slug,
    price: product.price,
    // Legacy field kept for older admin/cart code. Public product availability uses is_active in Supabase.
    stock: 1,
    category: product.category,
    description: product.features?.length ? product.features : [product.short_description],
    shortDescription: product.short_description,
    imageUrl: product.image_url || undefined,
    previewUrl: product.preview_url || undefined,
    techStack: product.tech_stack || [],
    licenseType: product.license_type || 'personal',
    previewType: getPreviewType(product.category),
  };

  console.log('Mapped product imageUrl:', mappedProduct.imageUrl);
  return mappedProduct;
};

export const getActiveProducts = async () => {
  if (!isSupabaseConfigured) {
    return { products: [] as Product[], error: 'Supabase belum dikonfigurasi.' };
  }

  try {
    const { data, error } = await supabase
      .from('products')
      .select(productSelect)
      .eq('is_active', true)
      .order('created_at', { ascending: false });

    if (error) {
      return { products: [] as Product[], error: error.message };
    }

    return { products: (data || []).map(mapSupabaseProduct), error: null };
  } catch (error) {
    const message = error instanceof Error ? error.message : 'Gagal mengambil data produk dari Supabase.';
    return { products: [] as Product[], error: message };
  }
};

export const getAdminProducts = async () => {
  const { data, error } = await supabase
    .from('products')
    .select(productSelect)
    .order('created_at', { ascending: false });

  if (error) throw error;
  return (data || []) as SupabaseProduct[];
};

export const createProduct = async (payload: ProductPayload) => {
  const { error } = await supabase.from('products').insert(payload);
  if (error) throw error;
};

export const updateProduct = async (id: string, payload: ProductPayload) => {
  const { error } = await supabase.from('products').update(payload).eq('id', id);
  if (error) throw error;
};

export const setProductActive = async (id: string, isActive: boolean) => {
  const { error } = await supabase.from('products').update({ is_active: isActive }).eq('id', id);
  if (error) throw error;
};

export const deleteProduct = async (id: string) => {
  const { error } = await supabase.from('products').delete().eq('id', id);
  if (error) throw error;
};

export const uploadProductImage = async (file: File, slug: string) => {
  if (!isSupabaseConfigured) {
    throw new Error('Supabase belum dikonfigurasi. Cek VITE_SUPABASE_URL dan VITE_SUPABASE_ANON_KEY.');
  }

  const extension = file.name.split('.').pop()?.toLowerCase() || 'jpg';
  const safeSlug = (slug || 'product')
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '') || 'product';
  const filePath = `products/${safeSlug}-${Date.now()}.${extension}`;

  const { error } = await supabase.storage
    .from('product-images')
    .upload(filePath, file, {
      cacheControl: '3600',
      contentType: file.type,
      upsert: true,
    });

  if (error) {
    throw new Error(`${error.message} (bucket: product-images, path: ${filePath})`);
  }

  const { data } = supabase.storage.from('product-images').getPublicUrl(filePath);
  if (!data.publicUrl) throw new Error('Gagal mengambil public URL gambar produk.');

  return data.publicUrl;
};

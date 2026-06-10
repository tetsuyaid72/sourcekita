import { Product } from './types';

export const INITIAL_PRODUCTS: Product[] = [
  {
    id: 'pos-warung-madura',
    name: 'Source Code POS Warung Madura',
    price: 199000,
    stock: 25,
    category: 'POS',
    previewUrl: 'https://warungmadura-pos.web.id',
    previewType: 'pos',
    description: [
      'Sistem kasir UMKM',
      'Manajemen produk',
      'Keranjang belanja',
      'Riwayat transaksi',
      'Checkout WhatsApp'
    ]
  },
  {
    id: 'grosir-order',
    name: 'Source Code GrosirOrder',
    price: 299000,
    stock: 12,
    category: 'E-Commerce',
    previewUrl: 'https://example.com/warung-jablay',
    previewType: 'grosir',
    description: [
      'Katalog produk grosir',
      'Keranjang order',
      'Checkout WhatsApp',
      'Dashboard admin',
      'Manajemen stok'
    ]
  },
  {
    id: 'website-klinik',
    name: 'Source Code Website Klinik',
    price: 279000,
    stock: 0, // Let's start clinical source code with 0 stock to demonstrate the gorgeous STOK HABIS stempel on load! 
    // And let the user increase/decrease stock in the Admin panel! This is an AMAZING way to showcase the state beautifully!
    category: 'Sistem',
    previewUrl: 'https://example.com/website-klinik',
    previewType: 'klinik',
    description: [
      'Data pasien',
      'Rekam medis',
      'Manajemen obat',
      'Dashboard dokter',
      'UI modern responsive'
    ]
  }
];

export const AVAILABLE_CATEGORIES = ['Semua Kategori', 'POS', 'E-Commerce', 'Sistem'];

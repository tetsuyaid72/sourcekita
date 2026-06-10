/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export interface Product {
  id: string;
  name: string;
  slug?: string;
  price: number;
  stock: number;
  category: string;
  description: string[];
  shortDescription?: string;
  imageUrl?: string;
  techStack?: string[];
  licenseType?: string;
  previewUrl?: string;
  previewType: 'pos' | 'grosir' | 'klinik';
}

export interface CartItem {
  product: Product;
  quantity: number;
}

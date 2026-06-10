import { boolean, integer, pgTable, text, timestamp, uuid } from 'drizzle-orm/pg-core';

export const products = pgTable('products', {
  id: uuid('id').defaultRandom().primaryKey(),
  title: text('title').notNull(),
  slug: text('slug').notNull().unique(),
  category: text('category').notNull(),
  shortDescription: text('short_description').notNull(),
  description: text('description'),
  features: text('features').array().default([]),
  price: integer('price').notNull().default(0),
  imageUrl: text('image_url'),
  previewUrl: text('preview_url'),
  techStack: text('tech_stack').array().default([]),
  licenseType: text('license_type').default('personal'),
  downloadUrl: text('download_url'),
  isActive: boolean('is_active').default(true).notNull(),
  createdAt: timestamp('created_at', { withTimezone: true }).defaultNow().notNull(),
  updatedAt: timestamp('updated_at', { withTimezone: true }).defaultNow().notNull(),
});

export type ProductRow = typeof products.$inferSelect;
export type NewProductRow = typeof products.$inferInsert;

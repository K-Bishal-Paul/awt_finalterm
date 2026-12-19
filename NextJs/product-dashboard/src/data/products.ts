import type { Product } from "@/types/product";

/**
 * Mock data for Lab 01.
 * 8 products in 5 categories, one inactive product (id 6) and one product
 * without a description (id 4). In Lab 02 this file is replaced by the API.
 */
export const products: Product[] = [
  {
    id: 1,
    name: "iPhone 15 Pro",
    description:
      "Titanium body, A17 Pro chip and a 48 MP main camera. 256 GB storage.",
    price: 1099.99,
    stock: 30,
    category: "Electronics",
    isActive: true,
    createdAt: "2026-11-02T09:15:00.000Z",
    updatedAt: "2026-12-10T11:40:00.000Z",
  },
  {
    id: 2,
    name: "Galaxy S24 Ultra",
    description:
      "6.8 inch AMOLED display, 200 MP camera and a built-in S Pen.",
    price: 1199.5,
    stock: 18,
    category: "Electronics",
    isActive: true,
    createdAt: "2026-11-05T13:05:00.000Z",
    updatedAt: "2026-12-08T08:20:00.000Z",
  },
  {
    id: 3,
    name: "Noise-Cancelling Headphones",
    description:
      "Over-ear headphones with active noise cancelling and 40 hours of battery life.",
    price: 299.99,
    stock: 42,
    category: "Audio",
    isActive: true,
    createdAt: "2026-11-11T10:00:00.000Z",
    updatedAt: "2026-12-01T15:30:00.000Z",
  },
  {
    id: 4,
    name: "Wireless Mouse",
    description: null,
    price: 39.99,
    stock: 120,
    category: "Accessories",
    isActive: true,
    createdAt: "2026-11-14T07:45:00.000Z",
    updatedAt: "2026-11-14T07:45:00.000Z",
  },
  {
    id: 5,
    name: "Mechanical Keyboard",
    description:
      "Hot-swappable switches, RGB backlight and a detachable USB-C cable.",
    price: 129,
    stock: 0,
    category: "Accessories",
    isActive: true,
    createdAt: "2026-11-20T16:10:00.000Z",
    updatedAt: "2026-12-12T09:00:00.000Z",
  },
  {
    id: 6,
    name: "Ceramic Coffee Mug",
    description: "350 ml stoneware mug, dishwasher and microwave safe.",
    price: 14.5,
    stock: 75,
    category: "Home & Kitchen",
    isActive: false,
    createdAt: "2026-10-28T12:25:00.000Z",
    updatedAt: "2026-11-30T14:15:00.000Z",
  },
  {
    id: 7,
    name: "Stainless Steel Water Bottle",
    description: "Double-wall insulated bottle that keeps drinks cold for 24 hours.",
    price: 24.99,
    stock: 60,
    category: "Home & Kitchen",
    isActive: true,
    createdAt: "2026-12-02T06:35:00.000Z",
    updatedAt: "2026-12-02T06:35:00.000Z",
  },
  {
    id: 8,
    name: "A5 Hardcover Notebook",
    description: "192 dotted pages, 100 gsm paper and an elastic closure band.",
    price: 9.75,
    stock: 200,
    category: "Stationery",
    isActive: true,
    createdAt: "2026-12-06T17:50:00.000Z",
    updatedAt: "2026-12-15T10:05:00.000Z",
  },
];

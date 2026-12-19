/**
 * One product of the inventory.
 * The field names match the backend entity (Lab 02), so the same type
 * can be reused when the data comes from the API instead of the mock file.
 */
export type Product = {
  id: number;
  name: string;
  description: string | null;
  price: number;
  stock: number;
  category: string;
  isActive: boolean;
  createdAt: string;
  updatedAt: string;
};

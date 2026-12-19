import type { Metadata } from "next";
import ProductCard from "@/custom_components/ProductCard";
import { products } from "@/data/products";

export const metadata: Metadata = {
  title: "Products",
  description: "Every product in the inventory, one card per product.",
};

export default function ProductsPage() {
  return (
    <div className="page">
      <header className="page-header">
        <h1 className="page-title">Products</h1>
        <p className="page-subtitle">
          {products.length} products in the inventory. Select a card to see all of its fields.
        </p>
      </header>

      <section className="product-grid" aria-label="Product list">
        {products.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </section>
    </div>
  );
}

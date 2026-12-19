import Link from "next/link";
import { products } from "@/data/products";

export default function HomePage() {
  // The numbers are calculated from the product array, never typed by hand.
  const totalProducts = products.length;
  const activeProducts = products.filter((product) => product.isActive).length;
  const totalStock = products.reduce((sum, product) => sum + product.stock, 0);

  const stats = [
    { label: "Total products", value: totalProducts },
    { label: "Active products", value: activeProducts },
    { label: "Total stock", value: totalStock },
  ];

  return (
    <div className="page">
      <section className="hero">
        <h1 className="page-title">Product Inventory Dashboard</h1>
        <p className="page-subtitle">
          One place to see every product, its price, stock level and category — built with the
          Next.js App Router.
        </p>
        <div className="hero-actions">
          <Link className="button" href="/products">
            Browse products
          </Link>
          <Link className="button button-secondary" href="/about">
            About this project
          </Link>
        </div>
      </section>

      <section className="stats" aria-label="Inventory summary">
        {stats.map((stat) => (
          <article className="stat" key={stat.label}>
            <span className="stat-value">{stat.value}</span>
            <span className="stat-label">{stat.label}</span>
          </article>
        ))}
      </section>
    </div>
  );
}

import Link from "next/link";
import type { Product } from "@/types/product";
import { formatPrice } from "@/utils/format";
import styles from "./ProductCard.module.css";

type ProductCardProps = {
  /** The whole product object, not name/price/stock separately. */
  product: Product;
};

export default function ProductCard({ product }: ProductCardProps) {
  const { id, name, description, price, stock, category, isActive } = product;

  return (
    <article className={styles.card}>
      <div className={styles.header}>
        <h2 className={styles.name}>{name}</h2>
        <span
          className={isActive ? styles.active : styles.inactive}
          aria-label={isActive ? "Product is active" : "Product is inactive"}
        >
          {isActive ? "Active" : "Inactive"}
        </span>
      </div>

      <span className={styles.category}>{category}</span>

      <p className={styles.description}>{description ?? "No description"}</p>

      <dl className={styles.meta}>
        <div className={styles.metaRow}>
          <dt className={styles.metaLabel}>Price</dt>
          <dd className={styles.metaValue}>{formatPrice(price)}</dd>
        </div>
        <div className={styles.metaRow}>
          <dt className={styles.metaLabel}>Stock</dt>
          <dd className={styles.metaValue}>{stock}</dd>
        </div>
      </dl>

      <Link className={styles.link} href={`/products/${id}`}>
        View details
      </Link>
    </article>
  );
}

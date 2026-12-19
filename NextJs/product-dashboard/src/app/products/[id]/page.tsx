import Link from "next/link";
import { notFound } from "next/navigation";
import { products } from "@/data/products";
import { formatDate, formatPrice } from "@/utils/format";

// This page reads the id from the URL with await params, so navigation to it
// is allowed to block (opts out of Next.js 16 instant-navigation validation).
export const instant = false;

// Pre-render the details page of every mock product at build time.
export function generateStaticParams() {
  return products.map((product) => ({ id: String(product.id) }));
}

export default async function ProductDetailsPage({ params }: PageProps<"/products/[id]">) {
  // The id in the URL is always a string, and params must be awaited.
  const { id } = await params;
  const product = products.find((item) => item.id === Number(id));

  // No product with this id: render the not-found page (/products/999).
  if (!product) {
    notFound();
  }

  const { name, description, price, stock, category, isActive, createdAt, updatedAt } = product;

  return (
    <div className="page">
      <Link className="back-link" href="/products">
        ← Back to products
      </Link>

      <article className="panel">
        <header className="detail-header">
          <h1 className="detail-name">{name}</h1>
          <span className={isActive ? "badge-active" : "badge-inactive"}>
            {isActive ? "Active" : "Inactive"}
          </span>
        </header>

        <dl className="field-list">
          <div className="field">
            <dt className="field-label">ID</dt>
            <dd className="field-value">{product.id}</dd>
          </div>

          <div className="field">
            <dt className="field-label">Name</dt>
            <dd className="field-value">{name}</dd>
          </div>

          <div className="field">
            <dt className="field-label">Category</dt>
            <dd className="field-value">{category}</dd>
          </div>

          <div className="field">
            <dt className="field-label">Price</dt>
            <dd className="field-value">{formatPrice(price)}</dd>
          </div>

          <div className="field">
            <dt className="field-label">Stock</dt>
            <dd className="field-value">{stock}</dd>
          </div>

          <div className="field">
            <dt className="field-label">Is active</dt>
            <dd className="field-value">{isActive ? "Yes" : "No"}</dd>
          </div>

          <div className="field field-wide">
            <dt className="field-label">Description</dt>
            <dd className="field-value">{description ?? "No description"}</dd>
          </div>

          <div className="field">
            <dt className="field-label">Created at</dt>
            <dd className="field-value">
              <time dateTime={createdAt}>{formatDate(createdAt)}</time>
            </dd>
          </div>

          <div className="field">
            <dt className="field-label">Updated at</dt>
            <dd className="field-value">
              <time dateTime={updatedAt}>{formatDate(updatedAt)}</time>
            </dd>
          </div>
        </dl>
      </article>
    </div>
  );
}

import Link from "next/link";

export default function NotFound() {
  return (
    <div className="page">
      <section className="not-found">
        <p className="not-found-code">404</p>
        <h1 className="page-title">Product not found</h1>
        <p className="page-subtitle">
          The product you are looking for does not exist. It may have been removed from the
          inventory, or the id in the URL is wrong.
        </p>
        <Link className="button" href="/products">
          Back to products
        </Link>
      </section>
    </div>
  );
}

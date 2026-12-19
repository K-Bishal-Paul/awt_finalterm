import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Help",
  description: "How to use the Product Inventory dashboard.",
};

const questions = [
  {
    question: "Where does the product data come from?",
    answer:
      "In Lab 01 every screen reads a local mock array (src/data/products.ts). Lab 02 replaces that array with GET requests to the NestJS API, so the screens stay the same.",
  },
  {
    question: "How do I open a single product?",
    answer:
      "Use the “View details” link on any card. The link points to /products/[id], a dynamic route that reads the id from the URL and shows every field of that product.",
  },
  {
    question: "Why does an unknown id show a 404 page?",
    answer:
      "The details page calls notFound() when no product matches the id, so /products/999 renders the app/not-found.tsx page instead of an empty screen.",
  },
  {
    question: "How are the numbers on the home page calculated?",
    answer:
      "Total products, active products and total stock are computed from the product array with length, filter and reduce — they are never typed by hand.",
  },
];

export default function HelpPage() {
  return (
    <div className="page">
      <header className="page-header">
        <h1 className="page-title">Help</h1>
        <p className="page-subtitle">Short answers about how this dashboard works.</p>
      </header>

      <section className="panel">
        {questions.map((item) => (
          <div className="faq-item" key={item.question}>
            <h2 className="faq-question">{item.question}</h2>
            <p className="faq-answer">{item.answer}</p>
          </div>
        ))}
      </section>

      <Link className="back-link" href="/products">
        ← Back to products
      </Link>
    </div>
  );
}

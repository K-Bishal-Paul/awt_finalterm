import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "About",
  description: "About the Product Inventory dashboard and its author.",
};

export default function AboutPage() {
  return (
    <div className="page">
      <header className="page-header">
        <h1 className="page-title">About this project</h1>
        <p className="page-subtitle">
          Product Inventory Dashboard is a Next.js App Router practice project for the Advanced Web
          Technology course. Lab 01 builds the screens with components, props, mock data and dynamic
          routes. The next labs connect the same screens to a NestJS API with Axios, style them with
          Tailwind CSS and compare client-side and server-side rendering.
        </p>
      </header>

      <section className="panel">
        <h2 className="section-title">Author</h2>
        <dl className="info-list">
          <div className="info-item">
            <dt className="info-term">Name</dt>
            <dd className="info-detail">Bishal Kumar Paul</dd>
          </div>
          <div className="info-item">
            <dt className="info-term">Student ID</dt>
            <dd className="info-detail">23-53478-3</dd>
          </div>
          <div className="info-item">
            <dt className="info-term">Course</dt>
            <dd className="info-detail">Advanced Web Technology</dd>
          </div>
          <div className="info-item">
            <dt className="info-term">Built with</dt>
            <dd className="info-detail">Next.js App Router, TypeScript and CSS Modules</dd>
          </div>
        </dl>
      </section>

      <Link className="back-link" href="/products">
        ← Back to products
      </Link>
    </div>
  );
}

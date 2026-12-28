import { Suspense } from "react";
import { notFound } from "next/navigation";
import { CategoryView } from "@/components/category-view";
import { categories } from "@/lib/products";

export function generateStaticParams() {
  return categories.map(({ slug }) => ({ slug }));
}

export default function CategoryPage({ params }: { params: Promise<{ slug: string }> }) {
  return <Suspense fallback={<main className="page-wrap page-main"><div className="skeleton-grid"><div className="skeleton-card" /><div className="skeleton-card" /></div></main>}><CategoryContent params={params} /></Suspense>;
}

async function CategoryContent({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  if (!categories.some((category) => category.slug === slug)) notFound();
  return <CategoryView slug={slug} />;
}
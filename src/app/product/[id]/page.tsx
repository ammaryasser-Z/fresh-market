import { Suspense } from "react";
import { notFound } from "next/navigation";
import { ProductDetailView } from "@/components/product-detail-view";
import { getProduct, products } from "@/lib/products";

export function generateStaticParams() {
  return products.map(({ id }) => ({ id }));
}

export default function ProductPage({ params }: { params: Promise<{ id: string }> }) {
  return <Suspense fallback={<main className="page-wrap page-main"><div className="skeleton-card" /></main>}><ProductContent params={params} /></Suspense>;
}

async function ProductContent({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const product = getProduct(id);
  if (!product) notFound();
  return <ProductDetailView key={product.id} product={product} />;
}
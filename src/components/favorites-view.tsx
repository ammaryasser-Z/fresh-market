"use client";

import Link from "next/link";
import { Heart } from "lucide-react";
import { products } from "@/lib/products";
import { ProductCard } from "@/components/product-card";
import { useStore } from "@/components/store-provider";

export function FavoritesView() {
  const { favorites, ready } = useStore();
  if (!ready) return <main className="page-wrap page-main"><div className="skeleton-grid"><div className="skeleton-card" /><div className="skeleton-card" /></div></main>;
  const saved = products.filter((product) => favorites.includes(product.id));
  return <main className="page-wrap page-main">
    <div className="breadcrumb"><Link href="/">الرئيسية</Link><span>/</span><span>المفضلة</span></div>
    <div className="page-title-row"><div><h1>قائمة المفضلة</h1><p>احتفظ بالمنتجات اللي تحبها في مكان واحد.</p></div></div>
    {saved.length ? <div className="product-grid">{saved.map((product) => <ProductCard key={product.id} product={product} />)}</div> : <div className="empty-state"><Heart size={30} /><h2>ما أضفت شيء للمفضلة بعد</h2><p>اضغط على القلب عند المنتج عشان تحفظه هنا.</p><Link href="/category/fruits" className="primary-button">تصفّح المنتجات</Link></div>}
  </main>;
}
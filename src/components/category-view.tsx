"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { Search } from "lucide-react";
import { categories, getCategory, products } from "@/lib/products";
import { ProductCard } from "@/components/product-card";

export function CategoryView({ slug }: { slug: string }) {
  const category = getCategory(slug);
  const [query, setQuery] = useState("");
  const [sort, setSort] = useState("popular");
  const [offersOnly, setOffersOnly] = useState(false);
  const visibleProducts = useMemo(() => {
    const filtered = products.filter((product) => product.category === slug)
      .filter((product) => product.name.toLocaleLowerCase().includes(query.trim().toLocaleLowerCase()))
      .filter((product) => !offersOnly || Boolean(product.originalPrice));
    return filtered.sort((first, second) => {
      if (sort === "low") return Math.min(...Object.values(first.unitPrices)) - Math.min(...Object.values(second.unitPrices));
      if (sort === "high") return Math.max(...Object.values(second.unitPrices)) - Math.max(...Object.values(first.unitPrices));
      return Number(Boolean(second.featured)) - Number(Boolean(first.featured));
    });
  }, [offersOnly, query, slug, sort]);

  if (!category) return <div className="page-wrap page-main"><EmptyProducts title="هذا القسم غير موجود" message="تصفّح الأقسام المتاحة للعثور على ما تحتاجه." /></div>;
  return <main className="page-wrap page-main">
    <div className="breadcrumb"><Link href="/">الرئيسية</Link><span>/</span><span>{category.name}</span></div>
    <div className="page-title-row"><div><h1>{category.name}</h1><p>منتجات مختارة بعناية لتكون طازجة على مائدتك.</p></div><Link href="/search" className="text-link">تصفّح كل المنتجات</Link></div>
    <div className="filters-bar">
      <label className="filter-search"><Search size={16} /><input placeholder="ابحث داخل القسم" value={query} onChange={(event) => setQuery(event.target.value)} /></label>
      <label className="filter-check"><input type="checkbox" checked={offersOnly} onChange={(event) => setOffersOnly(event.target.checked)} /> العروض فقط</label>
      <select className="select-control" aria-label="ترتيب المنتجات" value={sort} onChange={(event) => setSort(event.target.value)}>
        <option value="popular">الأكثر طلباً</option><option value="low">السعر: الأقل أولاً</option><option value="high">السعر: الأعلى أولاً</option>
      </select>
    </div>
    <p className="results-note">{visibleProducts.length} منتجات</p>
    {visibleProducts.length ? <div className="product-grid">{visibleProducts.map((product) => <ProductCard key={product.id} product={product} />)}</div> : <EmptyProducts title="ما لقينا منتجات مطابقة" message="جرّب كلمة ثانية أو غيّر خيارات التصفية." />}
    <div className="section category-more"><h2>أقسام أخرى</h2><div className="category-shortcuts">{categories.filter((item) => item.slug !== slug).map((item) => <Link key={item.slug} href={`/category/${item.slug}`}>{item.shortName}</Link>)}</div></div>
  </main>;
}

export function EmptyProducts({ title, message }: { title: string; message: string }) {
  return <div className="empty-state"><Search size={28} /><h2>{title}</h2><p>{message}</p><Link href="/category/fruits" className="primary-button">تصفّح المنتجات</Link></div>;
}
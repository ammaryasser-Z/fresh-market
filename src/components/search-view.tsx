"use client";

import { useMemo, useState } from "react";
import { Search } from "lucide-react";
import { categories, products } from "@/lib/products";
import { ProductCard } from "@/components/product-card";
import { EmptyProducts } from "@/components/category-view";

export function SearchView({ initialQuery, offersOnly = false }: { initialQuery: string; offersOnly?: boolean }) {
  const [query, setQuery] = useState(initialQuery);
  const results = useMemo(() => {
    const normalized = query.trim().toLocaleLowerCase();
    return products.filter((product) => {
      const categoryName = categories.find((category) => category.slug === product.category)?.name ?? "";
      const matchesText = !normalized || `${product.name} ${product.description} ${categoryName}`.toLocaleLowerCase().includes(normalized);
      return matchesText && (!offersOnly || Boolean(product.originalPrice));
    });
  }, [offersOnly, query]);

  return <main className="page-wrap page-main">
    <div className="page-title-row"><div><h1>{offersOnly ? "عروض الأسبوع" : "ابحث عن المنتجات"}</h1><p>اكتب اسم المنتج أو القسم اللي تدور عليه.</p></div></div>
    {!offersOnly && <label className="filters-bar filter-search search-bar"><Search size={17} /><input autoFocus aria-label="ابحث في المنتجات" placeholder="مثال: فراولة، ألبان..." value={query} onChange={(event) => setQuery(event.target.value)} /></label>}
    <p className="results-note">{results.length} منتجات</p>
    {results.length ? <div className="product-grid">{results.map((product) => <ProductCard key={product.id} product={product} />)}</div> : <div className="search-empty"><EmptyProducts title="ما لقينا نتائج" message="جرّب كتابة اسم مختلف أو تصفّح الأقسام." /></div>}
  </main>;
}
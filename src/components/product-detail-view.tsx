"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { Check, Minus, Plus, ShieldCheck, Truck } from "lucide-react";
import { formatPrice, getAvailableUnits, getCategory, getProductPrice, products, type Product, type Unit } from "@/lib/products";
import { ProductCard } from "@/components/product-card";
import { useStore } from "@/components/store-provider";

const unitNames: Record<Unit, string> = { piece: "بالحبة", kg: "بالكيلوغرام" };

export function ProductDetailView({ product }: { product: Product }) {
  const availableUnits = getAvailableUnits(product);
  const [unit, setUnit] = useState<Unit>(availableUnits[0]);
  const [quantity, setQuantity] = useState(1);
  const { addToCart } = useStore();
  const category = getCategory(product.category);
  const related = products.filter((item) => item.category === product.category && item.id !== product.id).slice(0, 4);

  return <main className="page-wrap page-main">
    <div className="breadcrumb"><Link href="/">الرئيسية</Link><span>/</span><Link href={`/category/${product.category}`}>{category?.name}</Link><span>/</span><span>{product.name}</span></div>
    <section className="detail-layout">
      <div className="detail-image"><Image src={product.image} alt={product.name} fill priority sizes="(max-width: 700px) 100vw, 52vw" /></div>
      <div className="detail-copy">
        {category && <Link className="detail-category" href={`/category/${category.slug}`}>{category.name}</Link>}
        <h1>{product.name}</h1><p className="detail-description">{product.description}</p>
        <div className="detail-price">{formatPrice(getProductPrice(product, unit))} <small>ر.س / {unit === "kg" ? "كغ" : "حبة"}</small>{product.originalPrice && unit === availableUnits[0] && <del>{formatPrice(product.originalPrice)} ر.س</del>}</div>
        {availableUnits.length > 1 && <><span className="detail-label">اختر طريقة الشراء</span><div className="unit-options">{availableUnits.map((availableUnit) => <button key={availableUnit} type="button" className={`unit-option ${unit === availableUnit ? "active" : ""}`} onClick={() => { setUnit(availableUnit); setQuantity(1); }}>{unitNames[availableUnit]}</button>)}</div></>}
        <span className="detail-label">الكمية</span>
        <div className="quantity-row"><div className="quantity-control"><button type="button" aria-label="تقليل الكمية" onClick={() => setQuantity((value) => Math.max(unit === "kg" ? 0.25 : 1, value - (unit === "kg" ? 0.25 : 1)))}><Minus size={15} /></button><output>{formatPrice(quantity)}</output><button type="button" aria-label="زيادة الكمية" onClick={() => setQuantity((value) => value + (unit === "kg" ? 0.25 : 1))}><Plus size={15} /></button></div><button type="button" className="primary-button detail-add" onClick={() => addToCart(product.id, unit, quantity)}><Plus size={17} /> أضف إلى السلة</button></div>
        <div className="detail-promises"><span><Truck size={15} /> توصيل سريع</span><span><ShieldCheck size={15} /> جودة مضمونة</span><span><Check size={15} /> اختيار يومي</span></div>
      </div>
    </section>
    {related.length > 0 && <section className="section"><div className="section-heading"><div><h2>منتجات من نفس القسم</h2><p>يمكن تعجبك أيضاً</p></div></div><div className="product-grid">{related.map((item) => <ProductCard key={item.id} product={item} />)}</div></section>}
  </main>;
}
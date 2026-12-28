"use client";

import Image from "next/image";
import Link from "next/link";
import { Apple, ArrowLeft, Beef, Carrot, Check, Clock3, Cookie, Croissant, Droplets, GlassWater, Milk, Sparkles, Snowflake, Truck } from "lucide-react";
import { categories, products } from "@/lib/products";
import { ProductCard } from "@/components/product-card";

const categoryIcons = [Apple, Carrot, Beef, Milk, Croissant, Snowflake, GlassWater, Cookie, Sparkles, Droplets];

export function HomeView() {
  const offers = products.filter((product) => product.originalPrice).slice(0, 5);
  const featured = products.filter((product) => product.featured).slice(0, 5);
  return <div className="page-wrap home-main">
    <section className="hero">
      <div className="hero-copy"><span className="hero-eyebrow"><Sparkles size={14} /> اختيار اليوم</span><h1>الطزاجة اللي تحبها، صارت أقرب</h1><p>خضار وفواكه طازجة، ومستلزمات بيتك كلها في مكان واحد.</p><Link href="/category/fruits" className="hero-link">تسوّق المنتجات الطازجة <ArrowLeft size={17} /></Link></div>
      <div className="hero-visual"><Image src="https://images.unsplash.com/photo-1542838132-92c53300491e?auto=format&fit=crop&w=1400&q=90" alt="خضار وفواكه طازجة في سوقنا" fill priority sizes="(max-width: 700px) 100vw, 52vw" /><div className="hero-stamp"><strong>طازج</strong><span>كل صباح</span></div></div>
    </section>
    <section className="benefits" aria-label="مزايا التسوق">
      <div className="benefit"><Truck size={21} /><span>توصيل سريع<small>لباب بيتك في نفس اليوم</small></span></div><div className="benefit"><Check size={21} /><span>جودة مضمونة<small>اختيار يومي بعناية</small></span></div><div className="benefit"><Clock3 size={21} /><span>اطلب في أي وقت<small>نحن جاهزون على مدار الساعة</small></span></div>
    </section>
    <section className="section"><div className="section-heading"><div><h2>تسوّق حسب القسم</h2><p>كل اللي تحتاجه، مرتب وواضح</p></div><Link href="/category/fruits" className="text-link">كل الأقسام <ArrowLeft size={15} /></Link></div>
      <div className="category-grid">{categories.map((category, index) => { const Icon = categoryIcons[index]; return <Link key={category.slug} className="category-tile" href={`/category/${category.slug}`}><span className="category-art" style={{ backgroundColor: category.color, ["--tile-tone" as string]: category.tone }}><Icon /></span><span>{category.shortName}</span></Link>; })}</div>
    </section>
    <section className="section"><div className="offer-strip"><div><h2>أشياء حلوة، بأسعار أحلى</h2><p>تسوّق عروض الأسبوع قبل ما تخلص.</p></div><Link href="/search?offers=1" className="text-link">اكتشف العروض <ArrowLeft size={15} /></Link></div></section>
    <section className="section"><div className="section-heading"><div><h2>عروض تستاهل</h2><p>وفّر على اختياراتك اليومية</p></div><Link href="/search?offers=1" className="text-link">كل العروض <ArrowLeft size={15} /></Link></div><div className="product-grid">{offers.map((product) => <ProductCard key={product.id} product={product} />)}</div></section>
    <section className="section"><div className="section-heading"><div><h2>اختيارات أهل البيت</h2><p>منتجاتكم المفضلة لهذا الأسبوع</p></div><Link href="/search?q=" className="text-link">تسوّق الكل <ArrowLeft size={15} /></Link></div><div className="product-grid">{featured.map((product) => <ProductCard key={product.id} product={product} />)}</div></section>
  </div>;
}
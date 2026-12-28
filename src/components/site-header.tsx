"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useState, type FormEvent } from "react";
import { Heart, Leaf, Menu, Search, ShoppingBasket, X } from "lucide-react";
import { categories } from "@/lib/products";
import { useStore } from "@/components/store-provider";

export function SiteHeader() {
  const pathname = usePathname();
  const router = useRouter();
  const { cart, favorites } = useStore();
  const [query, setQuery] = useState("");
  const [menuOpen, setMenuOpen] = useState(false);
  const itemCount = cart.reduce((total, line) => total + line.quantity, 0);

  function search(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const value = query.trim();
    if (value) router.push(`/search?q=${encodeURIComponent(value)}`);
  }

  return (
    <>
      <div className="announcement"><span>توصيل مجاني للطلبات فوق ١٥٠ ر.س</span><strong>طازج لباب بيتك</strong></div>
      <header className="site-header">
        <div className="header-main">
          <Link href="/" className="brand" aria-label="سوقنا، الصفحة الرئيسية">
            <span className="brand-mark"><Leaf size={23} /></span>
            <span className="brand-copy"><strong>سوقنا</strong><small>كل يوم طازج</small></span>
          </Link>
          <button type="button" className="mobile-menu-button" aria-label={menuOpen ? "إغلاق القائمة" : "فتح القائمة"} onClick={() => setMenuOpen((open) => !open)}>{menuOpen ? <X size={19} /> : <Menu size={19} />}</button>
          <form className="header-search" onSubmit={search} role="search"><Search size={17} /><input aria-label="ابحث عن المنتجات" placeholder="عن ماذا تبحث اليوم؟" value={query} onChange={(event) => setQuery(event.target.value)} /></form>
          <div className="header-actions">
            <Link href="/favorites" className="header-action" aria-label="المفضلة" title="المفضلة"><Heart size={19} />{favorites.length > 0 && <span className="action-count">{favorites.length}</span>}</Link>
            <Link href="/cart" className="header-action" aria-label="سلة التسوق" title="سلة التسوق"><ShoppingBasket size={19} />{itemCount > 0 && <span className="action-count">{Math.ceil(itemCount)}</span>}</Link>
          </div>
        </div>
        <nav className={`nav-row ${menuOpen ? "mobile-open" : ""}`} aria-label="الأقسام"><div className="nav-inner">
          <Link href="/" className={`nav-link ${pathname === "/" ? "active" : ""}`} onClick={() => setMenuOpen(false)}>الرئيسية</Link>
          {categories.map((category) => <Link key={category.slug} href={`/category/${category.slug}`} className={`nav-link ${pathname === `/category/${category.slug}` ? "active" : ""}`} onClick={() => setMenuOpen(false)}>{category.shortName}</Link>)}
        </div></nav>
      </header>
    </>
  );
}

export function SiteFooter() {
  return <footer className="site-footer"><div className="footer-inner"><div className="footer-brand"><Leaf size={19} /> سوقنا</div><span className="footer-copy">طازج من اختيارنا، إلى باب بيتك.</span><span className="footer-copy">© ٢٠٢٦ سوقنا</span></div></footer>;
}

export function MobileBottomNav() {
  const pathname = usePathname();
  return <nav className="mobile-bottom-nav" aria-label="تنقل سريع">
    <Link href="/" className={pathname === "/" ? "active" : ""}><Leaf size={18} /><span>الرئيسية</span></Link>
    <Link href="/category/fruits" className={pathname.startsWith("/category") ? "active" : ""}><Search size={18} /><span>تسوّق</span></Link>
    <Link href="/favorites" className={pathname === "/favorites" ? "active" : ""}><Heart size={18} /><span>المفضلة</span></Link>
    <Link href="/cart" className={pathname === "/cart" || pathname === "/checkout" ? "active" : ""}><ShoppingBasket size={18} /><span>السلة</span></Link>
  </nav>;
}
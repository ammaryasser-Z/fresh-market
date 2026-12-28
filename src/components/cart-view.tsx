"use client";

import Image from "next/image";
import Link from "next/link";
import { Minus, Plus, ShoppingBasket, Trash2 } from "lucide-react";
import { formatPrice, getAvailableUnits, getProduct, getProductPrice, type Unit } from "@/lib/products";
import { getCartSubtotal, getCartTotal, getDeliveryFee } from "@/lib/cart";
import { useStore } from "@/components/store-provider";

const unitNames: Record<Unit, string> = { piece: "حبة", kg: "كغ" };

export function CartView() {
  const { cart, ready, setQuantity, removeFromCart, addToCart } = useStore();
  if (!ready) return <main className="page-wrap page-main"><div className="skeleton-grid"><div className="skeleton-card" /><div className="skeleton-card" /></div></main>;
  const lines = cart.flatMap((line) => {
    const product = getProduct(line.productId);
    return product ? [{ line, product }] : [];
  });
  const subtotal = getCartSubtotal(cart);

  if (lines.length === 0) return <main className="page-wrap page-main"><div className="breadcrumb"><Link href="/">الرئيسية</Link><span>/</span><span>سلة التسوق</span></div><div className="empty-state"><ShoppingBasket size={31} /><h2>سلتك تنتظر اختياراتك</h2><p>أضف المنتجات اللي تحبها، ونجهزها لك طازجة.</p><Link href="/category/fruits" className="primary-button">ابدأ التسوق</Link></div></main>;

  return <main className="page-wrap page-main">
    <div className="breadcrumb"><Link href="/">الرئيسية</Link><span>/</span><span>سلة التسوق</span></div>
    <div className="page-title-row"><div><h1>سلة التسوق</h1><p>{lines.length} منتجات في سلتك</p></div><Link href="/search" className="text-link">واصل التسوق</Link></div>
    <div className="cart-layout">
      <div className="cart-list">{lines.map(({ line, product }) => {
        const units = getAvailableUnits(product);
        const step = line.unit === "kg" ? 0.25 : 1;
        return <article className="cart-line" key={`${line.productId}-${line.unit}`}>
          <Link className="cart-image" href={`/product/${product.id}`}><Image src={product.image} alt={product.name} fill sizes="94px" /></Link>
          <div><Link href={`/product/${product.id}`}><h3>{product.name}</h3></Link><p>{formatPrice(getProductPrice(product, line.unit))} ر.س / {unitNames[line.unit]}</p>
            <div className="cart-line-controls">
              <div className="quantity-control"><button type="button" aria-label="تقليل الكمية" onClick={() => setQuantity(line.productId, line.unit, Math.max(line.unit === "kg" ? 0.25 : 1, line.quantity - step))}><Minus size={13} /></button><output>{formatPrice(line.quantity)}</output><button type="button" aria-label="زيادة الكمية" onClick={() => setQuantity(line.productId, line.unit, line.quantity + step)}><Plus size={13} /></button></div>
              {units.length > 1 && <select className="unit-select-small" aria-label="وحدة القياس" value={line.unit} onChange={(event) => { const nextUnit = event.target.value as Unit; setQuantity(line.productId, line.unit, 0); addToCart(line.productId, nextUnit, line.quantity); }}>{units.map((unit) => <option key={unit} value={unit}>{unitNames[unit]}</option>)}</select>}
            </div>
          </div>
          <div className="cart-line-end"><strong>{formatPrice(getProductPrice(product, line.unit) * line.quantity)} ر.س</strong><button className="icon-text-button" type="button" onClick={() => removeFromCart(line.productId, line.unit)}><Trash2 size={14} /> إزالة</button></div>
        </article>;
      })}</div>
      <aside className="summary-panel"><h2>ملخص الطلب</h2><div className="summary-row"><span>المجموع الفرعي</span><span>{formatPrice(subtotal)} ر.س</span></div><div className="summary-row"><span>التوصيل</span><span>{getDeliveryFee(subtotal) ? `${formatPrice(getDeliveryFee(subtotal))} ر.س` : "مجاناً"}</span></div><div className="summary-row total"><span>الإجمالي</span><span>{formatPrice(getCartTotal(cart))} ر.س</span></div><Link href="/checkout" className="primary-button">متابعة إلى الدفع</Link><p className="summary-hint">توصيل مجاني للطلبات فوق ١٥٠ ر.س</p></aside>
    </div>
  </main>;
}
"use client";

import Link from "next/link";
import { useState, type FormEvent } from "react";
import { CheckCircle2, ShoppingBasket } from "lucide-react";
import { formatPrice, getProduct, getProductPrice, type Unit } from "@/lib/products";
import { getCartSubtotal, getCartTotal, getDeliveryFee } from "@/lib/cart";
import { useStore } from "@/components/store-provider";

const unitNames: Record<Unit, string> = { piece: "حبة", kg: "كغ" };

export function CheckoutView() {
  const { cart, ready, clearCart } = useStore();
  const [orderNumber, setOrderNumber] = useState("");
  const subtotal = getCartSubtotal(cart);

  function submitOrder(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!event.currentTarget.reportValidity()) return;
    setOrderNumber(`SQ-${Math.floor(100000 + Math.random() * 900000)}`);
    clearCart();
  }

  if (!ready) return <main className="page-wrap page-main"><div className="skeleton-card" /></main>;
  if (orderNumber) return <main className="page-wrap page-main"><div className="empty-state success-state"><CheckCircle2 size={42} /><h2>تم استلام طلبك بنجاح</h2><p>شكراً لتسوقك من سوقنا. طلبك الآن قيد التجهيز.</p><div className="success-number">رقم الطلب: {orderNumber}</div><Link href="/" className="primary-button">العودة إلى الرئيسية</Link></div></main>;
  if (cart.length === 0) return <main className="page-wrap page-main"><div className="empty-state"><ShoppingBasket size={31} /><h2>سلتك فارغة</h2><p>أضف منتجاتك أولاً ثم ارجع لإكمال الطلب.</p><Link href="/category/fruits" className="primary-button">تصفّح المنتجات</Link></div></main>;

  return <main className="page-wrap page-main">
    <div className="breadcrumb"><Link href="/">الرئيسية</Link><span>/</span><Link href="/cart">السلة</Link><span>/</span><span>إتمام الطلب</span></div>
    <div className="page-title-row"><div><h1>إتمام الطلب</h1><p>أدخل بيانات التوصيل لإكمال طلبك.</p></div></div>
    <form className="checkout-layout" onSubmit={submitOrder}>
      <div className="form-panel">
        <h2>بيانات التوصيل</h2>
        <div className="form-grid">
          <div className="form-field"><label htmlFor="full-name">الاسم الكامل</label><input id="full-name" name="name" autoComplete="name" required minLength={2} placeholder="الاسم كما يظهر على الباب" /></div>
          <div className="form-field"><label htmlFor="phone">رقم الجوال</label><input id="phone" name="phone" type="tel" autoComplete="tel" required minLength={8} maxLength={16} pattern="\+?[0-9]{8,15}" placeholder="05xxxxxxxx" /></div>
          <div className="form-field full"><label htmlFor="address">العنوان بالتفصيل</label><input id="address" name="address" autoComplete="street-address" required minLength={6} placeholder="الحي، الشارع، رقم المبنى" /></div>
          <div className="form-field"><label htmlFor="city">المدينة</label><input id="city" name="city" autoComplete="address-level2" required placeholder="المدينة" /></div>
          <div className="form-field"><label htmlFor="delivery-time">موعد التوصيل</label><select id="delivery-time" name="deliveryTime" defaultValue="soon"><option value="soon">أقرب موعد متاح</option><option value="morning">اليوم، ٩ ص - ١ م</option><option value="evening">اليوم، ٤ م - ٩ م</option></select></div>
          <div className="form-field full"><label htmlFor="notes">ملاحظات للسائق (اختياري)</label><textarea id="notes" name="notes" placeholder="علامة مميزة أو تعليمات إضافية" /></div>
          <fieldset className="form-field full payment-options"><legend className="detail-label">طريقة الدفع</legend><label className="payment-option"><input type="radio" name="payment" value="cash" defaultChecked /> الدفع عند الاستلام</label><label className="payment-option"><input type="radio" name="payment" value="card" /> بطاقة عند الاستلام</label></fieldset>
        </div>
      </div>
      <aside className="summary-panel"><h2>ملخص الطلب</h2>{cart.map((line) => { const product = getProduct(line.productId); return product ? <div className="summary-row" key={`${line.productId}-${line.unit}`}><span>{product.name} · {formatPrice(line.quantity)} {unitNames[line.unit]}</span><span>{formatPrice(getProductPrice(product, line.unit) * line.quantity)} ر.س</span></div> : null; })}<div className="summary-row"><span>المجموع الفرعي</span><span>{formatPrice(subtotal)} ر.س</span></div><div className="summary-row"><span>التوصيل</span><span>{getDeliveryFee(subtotal) ? `${formatPrice(getDeliveryFee(subtotal))} ر.س` : "مجاناً"}</span></div><div className="summary-row total"><span>الإجمالي</span><span>{formatPrice(getCartTotal(cart))} ر.س</span></div><button className="primary-button" type="submit">تأكيد الطلب</button><p className="summary-hint">طلب تجريبي محفوظ على هذا الجهاز فقط.</p></aside>
    </form>
  </main>;
}
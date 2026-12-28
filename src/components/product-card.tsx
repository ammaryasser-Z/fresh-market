"use client";

import Image from "next/image";
import Link from "next/link";
import { Heart, Plus } from "lucide-react";
import { formatPrice, getAvailableUnits, getProductPrice, type Product } from "@/lib/products";
import { useStore } from "@/components/store-provider";

export function ProductCard({ product }: { product: Product }) {
  const { addToCart, favorites, toggleFavorite } = useStore();
  const units = getAvailableUnits(product);
  const unit = units[0];
  const favorite = favorites.includes(product.id);

  return (
    <article className="product-card">
      <div className="product-image-wrap">
        <Link href={`/product/${product.id}`} aria-label={`عرض ${product.name}`} className="product-image-link">
          <Image src={product.image} alt={product.name} fill sizes="(max-width: 640px) 48vw, (max-width: 1024px) 30vw, 220px" className="product-image" />
        </Link>
        {product.tag && <span className="product-tag">{product.tag}</span>}
        <button
          className={`favorite-button ${favorite ? "is-favorite" : ""}`}
          type="button"
          aria-label={favorite ? "إزالة من المفضلة" : "أضف إلى المفضلة"}
          title={favorite ? "إزالة من المفضلة" : "أضف إلى المفضلة"}
          onClick={() => toggleFavorite(product.id)}
        >
          <Heart size={17} fill={favorite ? "currentColor" : "none"} />
        </button>
      </div>
      <div className="product-info">
        <Link href={`/product/${product.id}`} className="product-name">{product.name}</Link>
        <p className="product-unit">{unit === "kg" ? "للكيلوغرام" : "للحبة"}</p>
        <div className="product-price-row">
          <div className="price-stack">
            <strong>{formatPrice(getProductPrice(product, unit))} <small>ر.س</small></strong>
            {product.originalPrice && <del>{formatPrice(product.originalPrice)} ر.س</del>}
          </div>
          <button className="add-button" type="button" title="أضف إلى السلة" aria-label={`أضف ${product.name} إلى السلة`} onClick={() => addToCart(product.id, unit)}>
            <Plus size={19} />
          </button>
        </div>
      </div>
    </article>
  );
}
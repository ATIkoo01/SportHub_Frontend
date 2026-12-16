import { useState } from "react";
import { Link } from "react-router-dom";
import { ArrowUpRight, Heart, ShoppingBasket, Star, Store } from "lucide-react";
import { useLanguage } from "../context/LanguageContext";

const money = (v) => new Intl.NumberFormat("ru-RU").format(Number(v || 0));
const KEY = "sporthub_favorites";

const readFavs = () => {
  try { return JSON.parse(localStorage.getItem(KEY)) || []; } catch { return []; }
};

export default function ProductCard({ product }) {
  const { t } = useLanguage();
  const [fav, setFav] = useState(() => readFavs().includes(product.id));
  const inStock = product.stock > 0;
  const rating = Number(product.rating ?? product.average_rating ?? 0);
  const to = `/catalog?search=${encodeURIComponent(product.name || "")}`;

  const toggleFav = () => {
    const list = readFavs();
    const next = fav ? list.filter((id) => id !== product.id) : [...list, product.id];
    try { localStorage.setItem(KEY, JSON.stringify(next)); } catch { /* private mode */ }
    setFav(!fav);
  };

  return (
    <article className="sh-product">
      <div className="sh-product-visual">
        {product.image_url ? (
          <img src={product.image_url} alt={product.name} loading="lazy" />
        ) : (
          <div className="sh-product-placeholder"><ShoppingBasket size={42} /><span>SPORTHUB</span></div>
        )}
        <span className={`sh-stock ${inStock ? "available" : ""}`}>
          {inStock ? t("inStock") : t("outOfStock")}
        </span>
        {inStock && product.stock <= 3 && <span className="sh-low">{t("left")} {product.stock}</span>}
        <button type="button" className={`sh-fav ${fav ? "is-on" : ""}`} onClick={toggleFav}
          aria-pressed={fav} aria-label={t("favorites")}>
          <Heart size={18} />
        </button>
        <span className="sh-product-arrow"><ArrowUpRight size={19} /></span>
      </div>

      <div className="sh-product-meta">
        <span>{product.brand_name || "SPORT EQUIPMENT"}</span>
        <h3 className="sh-product-title"><Link to={to}>{product.name}</Link></h3>
        {product.shop_name && <p className="sh-product-shop"><Store size={13} /> {product.shop_name}</p>}
        {rating > 0 && <p className="sh-rating"><Star size={13} fill="currentColor" /> {rating.toFixed(1)}</p>}
        <div>
          <strong>{money(product.price)} {t("som")}</strong>
          <small>{t("details")} <ArrowUpRight size={14} /></small>
        </div>
      </div>
    </article>
  );
}

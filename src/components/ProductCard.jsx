
import { Link } from "react-router-dom";
import { Heart, ArrowUpRight } from "lucide-react";

export default function ProductCard({ product }) {
  return (
    <article className="market-product-card">
      <div className="market-product-image">
        {product.image_url ? (
          <img src={product.image_url} alt={product.name} loading="lazy" />
        ) : (
          <div className="market-product-no-image">
            <span>SPORT HUB</span>
          </div>
        )}

        <button
          className="product-favorite"
          type="button"
          aria-label="Добавить в избранное"
          onClick={(event) => event.preventDefault()}
        >
          <Heart size={18} />
        </button>

        <span className="market-product-tag">
          {product.stock > 0 ? "В наличии" : "Нет в наличии"}
        </span>
      </div>

      <div className="market-product-info">
        <span className="market-product-brand">
          {product.brand_name || "SPORT EQUIPMENT"}
        </span>

        <Link to={`/catalog?search=${encodeURIComponent(product.name)}`}>
          <h3>{product.name}</h3>
        </Link>

        <div className="market-product-bottom">
          <strong>
            {new Intl.NumberFormat("ru-RU").format(Number(product.price || 0))} сом
          </strong>
          <Link
            to={`/catalog?search=${encodeURIComponent(product.name)}`}
            aria-label="Посмотреть товар"
          >
            <ArrowUpRight size={18} />
          </Link>
        </div>
      </div>
    </article>
  );
}
